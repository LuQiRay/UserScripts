import { createSnapshot } from '../shared/bookmark-model.js';
import { BaiduClient } from '../providers/baidu-client.js';
import { OneDriveClient } from '../providers/onedrive-client.js';
import { sendFeishu,nativeFeishuTransport } from '../shared/feishu.js';
import { syncSettings } from '../shared/settings-sync.js';
import { syncCollaborative, readCollaborativeProvider } from '../shared/collaborative-sync.js';
import { RecoveryManager } from '../shared/recovery.js';
import { listDeletedNodes, mergeDocuments, resolveConflict, restoreNode, restoreDocumentVersion } from '../shared/collaborative-bookmarks.js';
import { decryptSnapshot, encryptSnapshot, parseEnvelope, serializeEnvelope } from '../shared/crypto.js';
import { ICloudDriveClient } from '../providers/icloud-drive-client.js';
import { applyDocumentToEdge } from './edge-adapter.js';

const LOCAL_CONFIG_KEY = 'luqiBookmarkSyncConfig';
const SESSION_PASSPHRASE_KEY = 'luqiBookmarkSyncPassphrase';
const STATUS_KEY = 'luqiBookmarkSyncStatus';
const PENDING_KEY = 'luqiBookmarkSyncPending';
const ACTOR_ID_KEY = 'luqiBookmarkSyncActorId';
const SUPPRESS_UNTIL_KEY = 'luqiBookmarkSyncSuppressUntil';
const BASELINE_KEY = 'bdBaselineV1';
const STAMP_KEY='bdSyncStampV1';

function getChrome() {
  if (!globalThis.chrome?.storage || !globalThis.chrome?.bookmarks) throw new Error('Edge extension APIs are unavailable');
  return globalThis.chrome;
}

export async function getConfig(){return (await getChrome().storage.local.get('unified:bdconfig'))['unified:bdconfig']??null;}
export async function saveConfig(){throw new Error('请在插件设置中授权同步服务');}
async function getPassphrase(){return (await getChrome().storage.local.get('unified:bdpass'))['unified:bdpass']??null;}
export async function unlock(){throw new Error('请在插件设置中输入密码');}
export async function lock(){await getChrome().storage.local.remove('unified:bdpass');return {unlocked:false};}
function createClient(config,filename='bookmarks.enc.json'){const nativeFetch=(url,options)=>fetch(url,{...options,credentials:'omit',...(config.provider==='onedrive'?{redirect:'error',signal:AbortSignal.timeout(30000)}:{})});const onToken=async c=>{const current=await getConfig();if(current?.uid===c.uid&&current?.clientId===c.clientId)await getChrome().storage.local.set({'unified:bdconfig':c});};return config.provider==='onedrive'?new OneDriveClient(config,nativeFetch,onToken,filename):new BaiduClient(config,nativeFetch,onToken,filename);}
const providerLabel=c=>c?.provider==='onedrive'?'OneDrive':'百度网盘';
const identity=c=>JSON.stringify([c.uid,c.clientId,c.dir]);
async function fingerprint(){const t=await getChrome().bookmarks.getTree();const stable=n=>[String(n.id),n.title,n.url??null,(n.children??[]).map(stable)];return JSON.stringify(t.map(stable));}

async function getActorId() {
  const storage = getChrome().storage.local;
  const stored = await storage.get(ACTOR_ID_KEY);
  if (stored[ACTOR_ID_KEY]) return stored[ACTOR_ID_KEY];
  const actorId = `edge-${crypto.randomUUID()}`;
  await storage.set({ [ACTOR_ID_KEY]: actorId });
  return actorId;
}

function createRecoveryManager(passphrase) {
  const storage = getChrome().storage.local;
  return new RecoveryManager({
    storage: { get: (key) => storage.get(key), set: (value) => storage.set(value) },
    passphrase,
    limit: 30,
  });
}

async function saveBaseline(document, passphrase) {
  const envelope = serializeEnvelope(await encryptSnapshot(document, passphrase));
  await getChrome().storage.local.set({ [BASELINE_KEY]: envelope });
}

function createProviders(config){return [{id:config.provider==='onedrive'?'onedrive':'baidu',label:providerLabel(config),client:createClient(config)}];}

export async function verifyICloudConfig() {
  const result = await new ICloudDriveClient().verifyPrivateRepository();
  return { ok: true, directory: result.directory, filename: result.filename };
}

export async function verifyGitHubConfig(){const config=await getConfig();if(!config)throw new Error('请先授权同步服务');return createClient(config).verifyPrivateRepository();}

export async function getStatus() {
  const chromeApi = getChrome();
  const stored = await chromeApi.storage.local.get([STATUS_KEY, PENDING_KEY]);
  const config = await getConfig();
  const passphrase = await getPassphrase();
  const status = stored[STATUS_KEY] ?? { state: 'not-configured', message: '尚未配置同步源' };
  return {
    ...status,
    configured: Boolean(config?.uid),
    githubEnabled: false,
    unlocked: Boolean(passphrase),
    pending: Boolean(stored[PENDING_KEY]),
    repository: config?.uid?providerLabel(config):null,
    icloudEnabled: false,
    syncMode: 'collaborative-v2',
  };
}

async function setStatus(status, pending = false) {
  await getChrome().storage.local.set({ [STATUS_KEY]: status, [PENDING_KEY]: pending });
}

async function applyRemoteDocument(document) {
  const chromeApi = getChrome();
  await chromeApi.storage.session.set({ [SUPPRESS_UNTIL_KEY]: Date.now() + 5000 });
  try {
    return await applyDocumentToEdge(document, chromeApi);
  } finally {
    await chromeApi.storage.session.set({ [SUPPRESS_UNTIL_KEY]: Date.now() + 5000 });
  }
}

export async function shouldSuppressBookmarkEvents() {
  const stored = await getChrome().storage.session.get(SUPPRESS_UNTIL_KEY);
  return Number(stored[SUPPRESS_UNTIL_KEY] ?? 0) > Date.now();
}

async function syncCloudSettings(config,pass){const storage=getChrome().storage.local;const read=async(k,f=null)=>(await storage.get('unified:'+k))['unified:'+k]??f;const write=(k,v)=>storage.set({['unified:'+k]:v});const client=createClient(config,'settings.enc.json');return syncSettings({client,pass,actor:await getActorId(),read,write});}
async function notifySync(kind){try{const cfg=(await getChrome().storage.local.get('unified:feishu'))['unified:feishu'];await sendFeishu(cfg,kind,'Edge 后台',nativeFeishuTransport);}catch(e){console.warn('Feishu notification failed:',e.message);}}
export async function syncNow() {
  const chromeApi = getChrome();
  const config = await getConfig();
  const passphrase = await getPassphrase();
  if (!config?.uid) throw new Error('请先配置至少一个同步源');
  if (!passphrase) {
    await setStatus({ state: 'locked', message: '请在插件设置中记住同步密码' }, true);
    throw new Error('请在插件设置中记住同步密码');
  }
  await setStatus({state:'syncing',message:'正在检查 '+providerLabel(config)+' 账号和文件版本…',startedAt:new Date().toISOString()},true);
  try {
  const client=createClient(config);await client.verifyPrivateRepository();try{await syncCloudSettings(config,passphrase);}catch(e){console.warn('Settings sync failed:',e.message);}const meta=await client.stat();const before=await fingerprint();const stamp=(await chromeApi.storage.local.get(STAMP_KEY))[STAMP_KEY];const same=stamp?.identity===identity(config);if(same&&stamp.sha&&!meta)throw new Error('云端文件消失，停止同步');if(same&&stamp.sha===meta?.sha&&stamp.local===before){await setStatus({state:'success',message:'已检查，本地与云端无变化',completedAt:new Date().toISOString()},false);return {ok:true,unchanged:true};}
  await setStatus({ state: 'syncing', message: '正在合并多端书签、处理删除标记和版本冲突…', startedAt: new Date().toISOString() }, true);
    const edgeTree = await chromeApi.bookmarks.getTree();
    const snapshot = createSnapshot(edgeTree);
    const actorId = await getActorId();
    const baselineStored = await chromeApi.storage.local.get(BASELINE_KEY);
    let baselineDocument = null;
    if (same && baselineStored[BASELINE_KEY]) {
      try { baselineDocument = await decryptSnapshot(parseEnvelope(baselineStored[BASELINE_KEY]), passphrase); }
      catch { throw new Error('本机基线无法解密，请检查密码'); }
    }
    const result = await syncCollaborative({
      providers: createProviders(config),
      edgeSnapshot: snapshot,
      actorId,
      passphrase,
      baselineDocument,
      recoveryManager: createRecoveryManager(passphrase),
      applyDocument: applyRemoteDocument,
    });
    await saveBaseline(result.document, passphrase);
    const written=result.providers[0]?.result?.sha;if(!written)throw new Error('未确认云端版本');await chromeApi.storage.local.set({[STAMP_KEY]:{identity:identity(config),sha:written,local:await fingerprint()}});
    const activeNodes = Object.values(result.document.nodes).filter((node) => !node.deleted);
    const counts = {
      bookmarks: activeNodes.filter((node) => node.type === 'bookmark').length,
      folders: activeNodes.filter((node) => node.type === 'folder').length,
      total: activeNodes.length,
    };
    const completedAt = new Date().toISOString();
    await setStatus({
      state: result.partial ? 'partial' : 'success',
      message: result.partial ? '部分云端同步成功；请检查失败的存储源' : '多端书签已合并并同步完成',
      completedAt,
      counts,
      revision: result.revision,
      conflictCount: result.conflicts.length,
      deletedCount: result.deleted,
      providers: result.providers.map(({ id, label, ok, error }) => ({ id, label, ok, error: error ?? null })),
    }, result.partial);
    await notifySync('success');
    return { ok: true, partial: result.partial, revision: result.revision, counts, conflictCount: result.conflicts.length, deletedCount: result.deleted, providers: result.providers };
  } catch (error) {
    await setStatus({ state: 'error', message: error?.message || '同步失败', failedAt: new Date().toISOString() }, true);
    await notifySync('failure');
    throw error;
  }
}

export async function listRecoveryPoints() {
  const passphrase = await getPassphrase();
  if (!passphrase) throw new Error('请先解锁同步密码');
  return createRecoveryManager(passphrase).list();
}

export async function restoreRecoveryPoint(id) {
  const chromeApi = getChrome();
  const config = await getConfig();
  const passphrase = await getPassphrase();
  if (!passphrase) throw new Error('请先解锁同步密码');
  if (!config) throw new Error('尚未配置同步源');
  const providers = createProviders(config);
  const actorId = await getActorId();
  const recovery = createRecoveryManager(passphrase);
  const remoteStates = await Promise.all(providers.map((provider) => readCollaborativeProvider(provider, passphrase, actorId)));
  for (const state of remoteStates) if (state.document) await recovery.create(state.document, { reason: 'before-restore' });
  const historical = await recovery.restore(id);
  const currentDocs = remoteStates.filter((state) => state.document).map((state) => state.document);
  const current = currentDocs.slice(1).reduce((acc, item) => mergeDocuments(acc, item), currentDocs[0] ?? historical);
  const restored = restoreDocumentVersion(current, historical, { actorId });
  const applied = await applyRemoteDocument(restored);
  await saveBaseline(applied, passphrase);
  const envelope = serializeEnvelope(await encryptSnapshot(applied, passphrase));
  const results = [];
  for (const state of remoteStates) {
    const result = await state.provider.client.writeFile(envelope, { sha: state.file?.sha ?? null, message: `Restore bookmark recovery point ${id}` });
    results.push({ provider: state.provider.id, result });
  }
  await setStatus({ state: 'success', message: '已恢复指定书签版本并同步到云端', completedAt: new Date().toISOString(), revision: applied.revision }, false);
  return { restored: true, revision: applied.revision, providers: results };
}

export async function listConflicts() {
  const config = await getConfig();
  const passphrase = await getPassphrase();
  if (!config || !passphrase) throw new Error('请先配置并解锁同步源');
  const actorId = await getActorId();
  const states = await Promise.all(createProviders(config).map((provider) => readCollaborativeProvider(provider, passphrase, actorId)));
  const docs = states.filter((state) => state.document).map((state) => state.document);
  if (!docs.length) return [];
  const merged = docs.slice(1).reduce((acc, item) => mergeDocuments(acc, item), docs[0]);
  return merged.conflicts.filter((item) => !item.resolved);
}

export async function resolveConflictNow(conflictKey, choice) {
  const config = await getConfig();
  const passphrase = await getPassphrase();
  if (!config || !passphrase) throw new Error('请先配置并解锁同步源');
  const actorId = await getActorId();
  const providers = createProviders(config);
  const states = await Promise.all(providers.map((provider) => readCollaborativeProvider(provider, passphrase, actorId)));
  const docs = states.filter((state) => state.document).map((state) => state.document);
  if (!docs.length) throw new Error('云端尚无书签文档');
  const merged = docs.slice(1).reduce((acc, item) => mergeDocuments(acc, item), docs[0]);
  await createRecoveryManager(passphrase).create(merged, { reason: 'before-conflict-resolution' });
  const resolved = resolveConflict(merged, conflictKey, choice, { actorId });
  const applied = await applyRemoteDocument(resolved);
  await saveBaseline(applied, passphrase);
  const envelope = serializeEnvelope(await encryptSnapshot(applied, passphrase));
  for (const state of states) await state.provider.client.writeFile(envelope, { sha: state.file?.sha ?? null, message: `Resolve bookmark conflict ${conflictKey}` });
  return { resolved: true, remaining: applied.conflicts.filter((item) => !item.resolved).length };
}

export async function listDeletedBookmarks() {
  const config = await getConfig();
  const passphrase = await getPassphrase();
  if (!config || !passphrase) throw new Error('请先配置并解锁同步源');
  const actorId = await getActorId();
  const states = await Promise.all(createProviders(config).map((provider) => readCollaborativeProvider(provider, passphrase, actorId)));
  const docs = states.filter((state) => state.document).map((state) => state.document);
  if (!docs.length) return [];
  const merged = docs.slice(1).reduce((acc, item) => mergeDocuments(acc, item), docs[0]);
  return listDeletedNodes(merged);
}

export async function restoreDeletedBookmark(nodeId) {
  const config = await getConfig();
  const passphrase = await getPassphrase();
  if (!config || !passphrase) throw new Error('请先配置并解锁同步源');
  const actorId = await getActorId();
  const providers = createProviders(config);
  const states = await Promise.all(providers.map((provider) => readCollaborativeProvider(provider, passphrase, actorId)));
  const docs = states.filter((state) => state.document).map((state) => state.document);
  if (!docs.length) throw new Error('云端尚无书签文档');
  const merged = docs.slice(1).reduce((acc, item) => mergeDocuments(acc, item), docs[0]);
  await createRecoveryManager(passphrase).create(merged, { reason: 'before-trash-restore' });
  const restored = restoreNode(merged, nodeId, { actorId });
  const applied = await applyRemoteDocument(restored);
  await saveBaseline(applied, passphrase);
  const envelope = serializeEnvelope(await encryptSnapshot(applied, passphrase));
  for (const state of states) await state.provider.client.writeFile(envelope, { sha: state.file?.sha ?? null, message: `Restore deleted bookmark ${nodeId}` });
  return { restored: true, revision: applied.revision };
}

export async function markPending() {
  await getChrome().storage.local.set({ [PENDING_KEY]: true });
}

export async function clearPending() {
  await getChrome().storage.local.set({ [PENDING_KEY]: false });
}

export async function recordAutoSyncError(error){const config=await getConfig();if(!config?.uid||!await getPassphrase())return;const previous=await getStatus();const message='自动同步失败：'+(error?.message||'未知错误');if(previous.state==='error'&&(previous.message===message||previous.message===error?.message))return;await setStatus({...previous,state:'error',message,failedAt:new Date().toISOString()},true);await notifySync('failure');}
export async function remoteSyncNeeded(){const c=await getConfig();if(!c?.uid||!await getPassphrase())return false;const stamp=(await getChrome().storage.local.get(STAMP_KEY))[STAMP_KEY];if(!stamp||stamp.identity!==identity(c)||stamp.local!==await fingerprint())return true;const client=createClient(c);await client.verifyPrivateRepository();try{await syncCloudSettings(c,await getPassphrase());}catch(e){console.warn('Settings sync failed:',e.message);}const meta=await client.stat();const needed=stamp.sha!==(meta?.sha??null);if(!needed){const previous=await getStatus();await setStatus({...previous,state:'success',message:'自动检查完成，本地与云端无变化',lastCheckedAt:new Date().toISOString()},false);}return needed;}
