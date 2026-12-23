// ==UserScript==
// @name         Bookmark Sync
// @icon         https://raw.githubusercontent.com/LuQiRay/UserScripts/main/Bookmark-Sync/icon.svg
// @namespace    luqi.bookmark.sync
// @version      0.10.0
// @description  Shared bookmark manager for Edge and Safari; encrypted OneDrive and Baidu Netdisk sync
// @match        https://*/*
// @match        http://*/*
// @noframes
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @connect      login.microsoftonline.com
// @connect      graph.microsoft.com
// @connect      1drv.com
// @connect      onedrive.com
// @connect      sharepoint.com
// @connect      storage.live.com
// @connect      microsoftpersonalcontent.com
// @connect      pan.baidu.com
// @connect      openapi.baidu.com
// @connect      pcs.baidu.com
// @connect      baidupcs.com
// @connect      open.feishu.cn
// @connect      open.larksuite.com
// @homepageURL  https://github.com/LuQiRay/UserScripts
// @updateURL    https://raw.githubusercontent.com/LuQiRay/UserScripts/main/Bookmark-Sync/Bookmark-Sync.user.js
// @downloadURL  https://raw.githubusercontent.com/LuQiRay/UserScripts/main/Bookmark-Sync/Bookmark-Sync.user.js
// ==/UserScript==

(()=>{
"use strict";

/** UTF-8-safe Base64 helpers for GitHub's Contents API. */

function encodeUtf8Base64(text) {
  if (typeof text !== 'string') throw new TypeError('Expected a string');
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length)));
  }
  return btoa(binary);
}

function decodeUtf8Base64(base64) {
  if (typeof base64 !== 'string') throw new TypeError('Expected a Base64 string');
  const normalized = base64.replace(/\s/g, '');
  let binary;
  try {
    binary = atob(normalized);
  } catch {
    throw new TypeError('Invalid Base64 content returned by GitHub');
  }
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

/** Browser Web Crypto implementation shared by Edge and Safari. */

const ENVELOPE_FORMAT = 'luqi-bookmark-sync';
const ENVELOPE_VERSION = 1;
const KDF_NAME = 'PBKDF2-SHA-256';
const CIPHER_NAME = 'AES-256-GCM';
const DEFAULT_ITERATIONS = 600_000;
const MIN_PASSPHRASE_LENGTH = 8;
const AAD = 'luqi-bookmark-sync:v1';

function getCrypto(cryptoImpl) {
  const implementation = cryptoImpl ?? globalThis.crypto;
  if (!implementation?.subtle || !implementation?.getRandomValues) {
    throw new Error('Web Crypto API is unavailable in this environment');
  }
  return implementation;
}

function utf8Encode(value) {
  return new TextEncoder().encode(value);
}

function utf8Decode(value) {
  return new TextDecoder('utf-8', { fatal: true }).decode(value);
}

function toBase64(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const chunk = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function fromBase64(value) {
  if (typeof value !== 'string' || value.length === 0) {
    throw new TypeError('Invalid Base64 value');
  }
  let binary;
  try {
    binary = atob(value);
  } catch {
    throw new TypeError('Invalid Base64 value');
  }
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function validatePassphrase(passphrase) {
  if (typeof passphrase !== 'string' || passphrase.length < MIN_PASSPHRASE_LENGTH) {
    throw new TypeError(`Passphrase must contain at least ${MIN_PASSPHRASE_LENGTH} characters`);
  }
}

async function deriveAesKey(passphrase, salt, iterations, cryptoImpl) {
  const crypto = getCrypto(cryptoImpl);
  const material = await crypto.subtle.importKey(
    'raw', utf8Encode(passphrase), 'PBKDF2', false, ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

/** Encrypt a snapshot into a versioned JSON envelope suitable for GitHub. */
async function encryptSnapshot(snapshot, passphrase, {
  iterations = DEFAULT_ITERATIONS,
  cryptoImpl,
} = {}) {
  validatePassphrase(passphrase);
  if (!Number.isInteger(iterations) || iterations < 100_000 || iterations > 2_000_000) {
    throw new RangeError('PBKDF2 iterations must be between 100000 and 2000000');
  }

  const crypto = getCrypto(cryptoImpl);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt, iterations, crypto);
  const plaintext = utf8Encode(JSON.stringify(snapshot));
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, additionalData: utf8Encode(AAD), tagLength: 128 },
    key,
    plaintext,
  );

  return {
    format: ENVELOPE_FORMAT,
    envelopeVersion: ENVELOPE_VERSION,
    kdf: KDF_NAME,
    iterations,
    cipher: CIPHER_NAME,
    salt: toBase64(salt),
    iv: toBase64(iv),
    aad: AAD,
    ciphertext: toBase64(new Uint8Array(ciphertext)),
  };
}

/** Decrypt and parse a vault envelope. Authentication failures are not hidden. */
async function decryptSnapshot(envelope, passphrase, { cryptoImpl } = {}) {
  validatePassphrase(passphrase);
  if (!envelope || typeof envelope !== 'object' || Array.isArray(envelope)) {
    throw new TypeError('Encrypted envelope must be an object');
  }
  if (envelope.format !== ENVELOPE_FORMAT || envelope.envelopeVersion !== ENVELOPE_VERSION) {
    throw new TypeError('Unsupported encrypted envelope format or version');
  }
  if (envelope.kdf !== KDF_NAME || envelope.cipher !== CIPHER_NAME || envelope.aad !== AAD) {
    throw new TypeError('Encrypted envelope algorithms do not match this client');
  }
  if (!Number.isInteger(envelope.iterations) || envelope.iterations < 100_000 || envelope.iterations > 2_000_000) {
    throw new TypeError('Encrypted envelope has an unsafe PBKDF2 iteration count');
  }

  const crypto = getCrypto(cryptoImpl);
  const salt = fromBase64(envelope.salt);
  const iv = fromBase64(envelope.iv);
  const ciphertext = fromBase64(envelope.ciphertext);
  if (salt.length !== 16 || iv.length !== 12 || ciphertext.length < 16) {
    throw new TypeError('Encrypted envelope has invalid cryptographic parameters');
  }

  const key = await deriveAesKey(passphrase, salt, envelope.iterations, crypto);
  let plaintext;
  try {
    plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv, additionalData: utf8Encode(AAD), tagLength: 128 },
      key,
      ciphertext,
    );
  } catch {
    throw new Error('Unable to decrypt vault: wrong passphrase or corrupted data');
  }

  try {
    return JSON.parse(utf8Decode(new Uint8Array(plaintext)));
  } catch {
    throw new Error('Decrypted vault is not valid UTF-8 JSON');
  }
}

function serializeEnvelope(envelope) {
  return `${JSON.stringify(envelope, null, 2)}\n`;
}

function parseEnvelope(text) {
  if (typeof text !== 'string') throw new TypeError('Envelope content must be text');
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new TypeError('GitHub vault file is not valid JSON');
  }
  if (parsed?.format !== ENVELOPE_FORMAT) throw new TypeError('GitHub file is not a Bookmark Sync vault');
  return parsed;
}

/**
 * Canonical bookmark snapshot model shared by the Edge and Safari extensions.
 * The Edge tree is authoritative; node order and Edge IDs are preserved.
 */

const SNAPSHOT_SCHEMA_VERSION = 1;
const SNAPSHOT_SOURCE = 'microsoft-edge';

function asString(value, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function normalizeNode(node, path = 'root') {
  if (!node || typeof node !== 'object' || Array.isArray(node)) {
    throw new TypeError(`Invalid bookmark node at ${path}`);
  }

  const id = node.id == null ? '' : String(node.id);
  if (!id) throw new TypeError(`Bookmark node is missing id at ${path}`);

  const title = asString(node.title);
  const hasChildren = Array.isArray(node.children);
  const isFolder = hasChildren || node.type === 'folder';

  if (isFolder) {
    const children = Array.isArray(node.children) ? node.children : [];
    const result = {
      id,
      title,
      type: 'folder',
      children: children.map((child, index) => normalizeNode(child, `${path}.children[${index}]`)),
    };
    if (Number.isFinite(node.dateGroupModified)) result.dateGroupModified = node.dateGroupModified;
    return result;
  }

  if (typeof node.url !== 'string' || node.url.length === 0) {
    throw new TypeError(`Bookmark URL is missing at ${path}`);
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(node.url);
  } catch {
    throw new TypeError(`Bookmark URL is invalid at ${path}`);
  }
  // Preserve all syntactically valid Edge URL schemes. The Safari UI separately
  // decides which schemes are safe to activate.
  const result = { id, title, type: 'bookmark', url: node.url };
  if (Number.isFinite(node.dateAdded)) result.dateAdded = node.dateAdded;
  return result;
}

/** Convert chrome.bookmarks.getTree() output into the canonical snapshot. */
function createSnapshot(edgeTree, { now = new Date() } = {}) {
  if (!Array.isArray(edgeTree) || edgeTree.length === 0) {
    throw new TypeError('Edge bookmark tree must be a non-empty array');
  }
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new TypeError('now must be a valid Date');
  }

  // Chromium returns a one-element array containing the root node.
  const rootNode = edgeTree.length === 1 ? edgeTree[0] : {
    id: '0', title: '', children: edgeTree,
  };
  const root = normalizeNode(rootNode);
  if (root.type !== 'folder') throw new TypeError('Bookmark tree root must be a folder');

  return {
    schemaVersion: SNAPSHOT_SCHEMA_VERSION,
    source: SNAPSHOT_SOURCE,
    createdAt: now.toISOString(),
    root,
  };
}

/** Validate a decrypted snapshot and return it unchanged. */
function validateSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) {
    throw new TypeError('Snapshot must be an object');
  }
  if (snapshot.schemaVersion !== SNAPSHOT_SCHEMA_VERSION) {
    throw new TypeError(`Unsupported snapshot schema version: ${snapshot.schemaVersion}`);
  }
  if (snapshot.source !== SNAPSHOT_SOURCE) {
    throw new TypeError(`Unsupported snapshot source: ${snapshot.source}`);
  }
  if (typeof snapshot.createdAt !== 'string' || Number.isNaN(Date.parse(snapshot.createdAt))) {
    throw new TypeError('Snapshot createdAt must be a valid ISO date string');
  }
  const normalizedRoot = normalizeNode(snapshot.root);
  if (normalizedRoot.type !== 'folder') throw new TypeError('Snapshot root must be a folder');
  return snapshot;
}

/** Return bookmark-only records with their folder path, useful for search UI. */
function flattenBookmarks(snapshot) {
  validateSnapshot(snapshot);
  const records = [];

  function visit(node, folderPath) {
    if (node.type === 'bookmark') {
      records.push({
        id: node.id,
        title: node.title,
        url: node.url,
        dateAdded: node.dateAdded,
        folderPath,
      });
      return;
    }
    const nextPath = node.id === snapshot.root.id
      ? folderPath
      : [...folderPath, node.title].filter(Boolean);
    for (const child of node.children) visit(child, nextPath);
  }

  visit(snapshot.root, []);
  return records;
}

/** Count folders and bookmarks without flattening the source tree. */
function isSafeToOpenBookmarkUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function countNodes(snapshot) {
  validateSnapshot(snapshot);
  let folders = 0;
  let bookmarks = 0;
  function visit(node) {
    if (node.type === 'folder') {
      folders += 1;
      node.children.forEach(visit);
    } else {
      bookmarks += 1;
    }
  }
  visit(snapshot.root);
  return { folders, bookmarks, total: folders + bookmarks };
}

/**
 * Multi-device bookmark document with stable IDs, field-level clocks and tombstones.
 * The document is provider-agnostic and safe to encrypt with crypto.js.
 */

const COLLABORATIVE_SCHEMA_VERSION = 2;
const ROOT_NODE_ID = 'luqi-root';
const MERGE_CONFLICT_LIMIT = 500;
const FIELDS = ['title', 'url', 'parentId', 'order'];

function clone(value) { return structuredClone(value); }
function validDate(value) { return typeof value === 'string' && !Number.isNaN(Date.parse(value)); }
function maxVector(...vectors) {
  const result = {};
  for (const vector of vectors) {
    for (const [actor, count] of Object.entries(vector ?? {})) {
      result[actor] = Math.max(result[actor] ?? 0, Number(count) || 0);
    }
  }
  return result;
}
function nextClock(document, actorId) {
  if (typeof actorId !== 'string' || !actorId.trim()) throw new TypeError('actorId is required');
  const vector = maxVector(document.vector);
  vector[actorId] = (vector[actorId] ?? 0) + 1;
  return { actorId, counter: vector[actorId], vector };
}
function compareClock(a, b) {
  if (!a && !b) return 0;
  if (!a) return -1;
  if (!b) return 1;
  const av = a.vector ?? { [a.actorId]: a.counter };
  const bv = b.vector ?? { [b.actorId]: b.counter };
  const actors = new Set([...Object.keys(av), ...Object.keys(bv)]);
  let aGreater = false;
  let bGreater = false;
  for (const actor of actors) {
    const ac = av[actor] ?? 0;
    const bc = bv[actor] ?? 0;
    if (ac > bc) aGreater = true;
    if (bc > ac) bGreater = true;
  }
  if (aGreater && !bGreater) return 1;
  if (bGreater && !aGreater) return -1;
  if (!aGreater && !bGreater) return 0;
  return 'concurrent';
}
function deterministicWinner(a, b) {
  const comparison = compareClock(a, b);
  if (comparison === 1 || comparison === 0) return 'a';
  if (comparison === -1) return 'b';
  // Stable tie-break: same concurrent history always yields the same winner.
  if (a.actorId !== b.actorId) return a.actorId > b.actorId ? 'a' : 'b';
  return (a.counter ?? 0) >= (b.counter ?? 0) ? 'a' : 'b';
}
function addConflict(document, { nodeId, field, winner, loser, winnerClock, loserClock, detectedAt }) {
  const key = `${nodeId}:${field}:${winnerClock?.actorId ?? 'unknown'}:${winnerClock?.counter ?? 0}:${loserClock?.actorId ?? 'unknown'}:${loserClock?.counter ?? 0}`;
  if (document.conflicts.some((item) => item.key === key)) return;
  document.conflicts.push({
    key, nodeId, field, winner: clone(winner), loser: clone(loser),
    winnerClock: clone(winnerClock), loserClock: clone(loserClock),
    detectedAt, resolved: false,
  });
  if (document.conflicts.length > MERGE_CONFLICT_LIMIT) {
    document.conflicts.splice(0, document.conflicts.length - MERGE_CONFLICT_LIMIT);
  }
}
function createNode({ id, type, title, url, parentId, order, actorId, clock, sourceIds = {} }) {
  const node = {
    id, type, title: title ?? '', parentId, order,
    createdAt: new Date().toISOString(),
    sourceIds: clone(sourceIds),
    fieldClocks: {},
    deleted: false,
    deletedClock: clone(clock),
  };
  for (const field of FIELDS) {
    if (field === 'url' && type !== 'bookmark') continue;
    node.fieldClocks[field] = clone(clock);
  }
  if (type === 'bookmark') node.url = url;
  return node;
}

function createEmptyDocument({ vaultId = crypto.randomUUID(), actorId, now = new Date() } = {}) {
  if (!actorId) throw new TypeError('actorId is required');
  const document = {
    schemaVersion: COLLABORATIVE_SCHEMA_VERSION,
    vaultId,
    revision: 0,
    updatedAt: now.toISOString(),
    actorId,
    vector: {},
    nodes: {},
    conflicts: [],
  };
  const clock = nextClock(document, actorId);
  document.vector = clone(clock.vector);
  document.nodes[ROOT_NODE_ID] = createNode({
    id: ROOT_NODE_ID, type: 'folder', title: '', parentId: null, order: 0, actorId, clock,
  });
  document.nodes[ROOT_NODE_ID].createdAt = now.toISOString();
  return document;
}

function flattenTree(snapshot) {
  const rows = [];
  function visit(node, parentId, order) {
    rows.push({ node, parentId, order });
    if (node.type === 'folder') node.children.forEach((child, index) => visit(child, node.id, index));
  }
  visit(snapshot.root, null, 0);
  return rows;
}

/**
 * Convert a Chromium snapshot into collaborative operations. Existing Safari-only
 * nodes are retained. Missing Edge-origin nodes become tombstones, not hard deletes.
 */
function documentFromSnapshot(snapshot, { actorId, previousDocument = null, now = new Date(), vaultId } = {}) {
  validateSnapshot(snapshot);
  if (!actorId) throw new TypeError('actorId is required');
  const document = previousDocument ? validateDocument(clone(previousDocument)) : createEmptyDocument({ actorId, now, ...(vaultId ? { vaultId } : {}) });
  const edgeIdsSeen = new Set();
  const rows = flattenTree(snapshot);

  for (const row of rows) {
    const edgeId = String(row.node.id);
    edgeIdsSeen.add(edgeId);
    const id = row.parentId === null ? ROOT_NODE_ID : findByEdgeId(document, edgeId)?.id ?? `edge:${edgeId}`;
    if (row.parentId === null) continue;
    const parentId = row.parentId === snapshot.root.id ? ROOT_NODE_ID : (findByEdgeId(document, String(row.parentId))?.id ?? `edge:${row.parentId}`);
    const existing = document.nodes[id];
    if (!existing) {
      const clock = nextClock(document, actorId);
      document.vector = clone(clock.vector);
      document.nodes[id] = createNode({
        id, type: row.node.type, title: row.node.title, url: row.node.url,
        parentId, order: row.order, actorId, clock, sourceIds: { edge: edgeId },
      });
      document.nodes[id].createdAt = now.toISOString();
      continue;
    }
    existing.sourceIds = { ...(existing.sourceIds ?? {}), edge: edgeId };
    // An unchanged stale Edge copy must never resurrect a tombstoned node.
    if (existing.deleted) continue;
    const values = { title: row.node.title, parentId, order: row.order };
    if (row.node.type === 'bookmark') values.url = row.node.url;
    for (const [field, value] of Object.entries(values)) {
      if (existing[field] !== value) {
        const clock = nextClock(document, actorId);
        document.vector = clone(clock.vector);
        existing[field] = value;
        existing.fieldClocks[field] = clock;
      }
    }
  }

  for (const node of Object.values(document.nodes)) {
    const edgeId = node.sourceIds?.edge;
    if (!edgeId || node.id === ROOT_NODE_ID || node.deleted || edgeIdsSeen.has(String(edgeId))) continue;
    const clock = nextClock(document, actorId);
    document.vector = clone(clock.vector);
    node.deleted = true;
    node.deletedAt = now.toISOString();
    node.deletedClock = clock;
  }
  document.revision += 1;
  document.updatedAt = now.toISOString();
  document.actorId = actorId;
  return validateDocument(document);
}

/**
 * First v0.4 reconciliation when no local baseline exists. Build an independent
 * Edge replica on the same vault ID so differences become concurrent operations
 * instead of being incorrectly treated as causally newer than the cloud copy.
 */
function bootstrapEdgeReplica(snapshot, remoteInput, { actorId, now = new Date() } = {}) {
  const remote = validateDocument(clone(remoteInput));
  const bootstrapActorId = `bootstrap-${actorId}-${crypto.randomUUID()}`;
  const local = documentFromSnapshot(snapshot, { actorId: bootstrapActorId, now, vaultId: remote.vaultId });
  const localEdgeIds = new Set(Object.values(local.nodes).map((node) => String(node.sourceIds?.edge ?? '')).filter(Boolean));
  for (const remoteNode of Object.values(remote.nodes)) {
    const edgeId = remoteNode.sourceIds?.edge;
    if (!edgeId || remoteNode.id === ROOT_NODE_ID || localEdgeIds.has(String(edgeId)) || local.nodes[remoteNode.id]) continue;
    const tombstone = clone(remoteNode);
    const clock = nextClock(local, bootstrapActorId);
    local.vector = clone(clock.vector);
    tombstone.deleted = true;
    tombstone.deletedAt = now.toISOString();
    tombstone.deletedClock = clock;
    local.nodes[tombstone.id] = tombstone;
  }
  local.revision = Math.max(local.revision, remote.revision) + 1;
  local.updatedAt = now.toISOString();
  return validateDocument(local);
}

function findByEdgeId(document, edgeId) {
  return Object.values(document.nodes).find((node) => String(node.sourceIds?.edge ?? '') === String(edgeId));
}

function validateDocument(document) {
  if (!document || typeof document !== 'object' || Array.isArray(document)) throw new TypeError('Document must be an object');
  if (document.schemaVersion !== COLLABORATIVE_SCHEMA_VERSION) throw new TypeError(`Unsupported collaborative schema: ${document.schemaVersion}`);
  if (typeof document.vaultId !== 'string' || !document.vaultId) throw new TypeError('vaultId is required');
  if (!Number.isInteger(document.revision) || document.revision < 0) throw new TypeError('revision must be a non-negative integer');
  if (!validDate(document.updatedAt)) throw new TypeError('updatedAt must be a valid date');
  if (!document.nodes || typeof document.nodes !== 'object' || Array.isArray(document.nodes)) throw new TypeError('nodes must be an object map');
  if (!document.nodes[ROOT_NODE_ID] || document.nodes[ROOT_NODE_ID].type !== 'folder') throw new TypeError('root folder is missing');
  for (const [id, node] of Object.entries(document.nodes)) {
    if (node.id !== id || !['folder', 'bookmark'].includes(node.type)) throw new TypeError(`Invalid node ${id}`);
    if (typeof node.title !== 'string') throw new TypeError(`Invalid title on ${id}`);
    if (node.type === 'bookmark') {
      if (typeof node.url !== 'string') throw new TypeError(`Invalid URL on ${id}`);
      try { new URL(node.url); } catch { throw new TypeError(`Invalid URL on ${id}`); }
    }
    if (id !== ROOT_NODE_ID && (typeof node.parentId !== 'string' || !document.nodes[node.parentId])) {
      // A parent can be deleted, but it must remain as a tombstone until compaction.
      throw new TypeError(`Missing parent for ${id}`);
    }
    if (!node.fieldClocks || typeof node.fieldClocks !== 'object') throw new TypeError(`Missing field clocks on ${id}`);
    if (typeof node.deleted !== 'boolean' || !node.deletedClock) throw new TypeError(`Missing deletion state on ${id}`);
  }
  if (!Array.isArray(document.conflicts)) document.conflicts = [];
  if (!document.vector || typeof document.vector !== 'object') document.vector = {};
  return document;
}

function mergeDocuments(leftInput, rightInput, { now = new Date() } = {}) {
  const left = validateDocument(clone(leftInput));
  const right = validateDocument(clone(rightInput));
  if (left.vaultId !== right.vaultId) throw new Error('Cannot merge documents from different vaults');
  const merged = {
    schemaVersion: COLLABORATIVE_SCHEMA_VERSION,
    vaultId: left.vaultId,
    revision: Math.max(left.revision, right.revision) + 1,
    updatedAt: now.toISOString(),
    actorId: 'merge',
    vector: maxVector(left.vector, right.vector),
    nodes: {},
    conflicts: [...left.conflicts, ...right.conflicts],
  };
  const ids = new Set([...Object.keys(left.nodes), ...Object.keys(right.nodes)]);
  for (const id of ids) {
    const a = left.nodes[id];
    const b = right.nodes[id];
    if (!a) { merged.nodes[id] = clone(b); continue; }
    if (!b) { merged.nodes[id] = clone(a); continue; }
    const node = { ...clone(a), sourceIds: { ...(a.sourceIds ?? {}), ...(b.sourceIds ?? {}) }, fieldClocks: {} };
    for (const field of FIELDS) {
      const ac = a.fieldClocks?.[field];
      const bc = b.fieldClocks?.[field];
      if (a[field] === undefined && b[field] === undefined) continue;
      if (a[field] === undefined) { node[field] = clone(b[field]); node.fieldClocks[field] = clone(bc); continue; }
      if (b[field] === undefined) { node[field] = clone(a[field]); node.fieldClocks[field] = clone(ac); continue; }
      const winner = deterministicWinner(ac, bc);
      const selected = winner === 'a' ? a : b;
      const rejected = winner === 'a' ? b : a;
      node[field] = clone(selected[field]);
      node.fieldClocks[field] = clone(selected.fieldClocks[field]);
      if (compareClock(ac, bc) === 'concurrent' && a[field] !== b[field]) {
        addConflict(merged, {
          nodeId: id, field, winner: selected[field], loser: rejected[field],
          winnerClock: selected.fieldClocks[field], loserClock: rejected.fieldClocks[field], detectedAt: now.toISOString(),
        });
      }
    }
    const deletionWinner = deterministicWinner(a.deletedClock, b.deletedClock);
    const deletedSource = deletionWinner === 'a' ? a : b;
    node.deleted = deletedSource.deleted;
    node.deletedClock = clone(deletedSource.deletedClock);
    const otherNode = deletedSource === a ? b : a;
    const deletionIsConcurrentWithEdit = deletedSource.deleted && !otherNode.deleted
      && FIELDS.some((field) => compareClock(deletedSource.deletedClock, otherNode.fieldClocks?.[field]) === 'concurrent');
    if ((a.deleted !== b.deleted && compareClock(a.deletedClock, b.deletedClock) === 'concurrent') || deletionIsConcurrentWithEdit) {
      // Concurrent delete/edit resolves to delete for safety, while preserving an explicit conflict.
      node.deleted = true;
      addConflict(merged, {
        nodeId: id, field: '$deleted', winner: true, loser: false,
        winnerClock: clone(deletedSource.deletedClock),
        loserClock: clone(otherNode.deletedClock),
        detectedAt: now.toISOString(),
      });
    }
    node.createdAt = [a.createdAt, b.createdAt].filter(validDate).sort()[0] ?? now.toISOString();
    if (node.deleted) node.deletedAt = a.deletedAt ?? b.deletedAt ?? now.toISOString();
    else delete node.deletedAt;
    merged.nodes[id] = node;
  }
  merged.conflicts = [...new Map(merged.conflicts.map((item) => [item.key ?? `${item.nodeId}:${item.field}:${item.detectedAt}`, item])).values()]
    .slice(-MERGE_CONFLICT_LIMIT);
  return validateDocument(merged);
}

function updateNodeField(input, nodeId, field, value, { actorId, now = new Date() } = {}) {
  if (!FIELDS.includes(field)) throw new TypeError(`Unsupported field: ${field}`);
  const document = validateDocument(clone(input));
  const node = document.nodes[nodeId];
  if (!node || node.deleted) throw new Error('Bookmark does not exist or has been deleted');
  if (field === 'url') {
    if (node.type !== 'bookmark') throw new TypeError('Only bookmarks have URLs');
    try { new URL(value); } catch { throw new TypeError('Invalid bookmark URL'); }
  }
  if (field === 'parentId' && (!document.nodes[value] || document.nodes[value].type !== 'folder' || document.nodes[value].deleted)) {
    throw new TypeError('Target parent folder does not exist');
  }
  if (field === 'title' && typeof value !== 'string') throw new TypeError('title must be a string');
  if (field === 'order' && (!Number.isFinite(value) || value < 0)) throw new TypeError('order must be a non-negative number');
  const clock = nextClock(document, actorId);
  document.vector = clone(clock.vector);
  node[field] = value;
  node.fieldClocks[field] = clock;
  document.revision += 1;
  document.updatedAt = now.toISOString();
  document.actorId = actorId;
  return document;
}

function addBookmark(input, { id = crypto.randomUUID(), title, url, parentId = ROOT_NODE_ID, order = 0, actorId, now = new Date() } = {}) {
  const document = validateDocument(clone(input));
  if (document.nodes[id]) throw new Error(`Node already exists: ${id}`);
  if (typeof title !== 'string') throw new TypeError('title is required');
  try { new URL(url); } catch { throw new TypeError('A valid bookmark URL is required'); }
  if (!document.nodes[parentId] || document.nodes[parentId].type !== 'folder' || document.nodes[parentId].deleted) throw new TypeError('Parent folder does not exist');
  const clock = nextClock(document, actorId);
  document.vector = clone(clock.vector);
  document.nodes[id] = createNode({ id, type: 'bookmark', title, url, parentId, order, actorId, clock });
  document.nodes[id].createdAt = now.toISOString();
  document.revision += 1;
  document.updatedAt = now.toISOString();
  document.actorId = actorId;
  return document;
}

function addFolder(input, { id = crypto.randomUUID(), title, parentId = ROOT_NODE_ID, order = 0, actorId, now = new Date() } = {}) {
  const document = validateDocument(clone(input));
  if (document.nodes[id]) throw new Error(`Node already exists: ${id}`);
  if (typeof title !== 'string') throw new TypeError('title is required');
  if (!document.nodes[parentId] || document.nodes[parentId].type !== 'folder' || document.nodes[parentId].deleted) throw new TypeError('Parent folder does not exist');
  const clock = nextClock(document, actorId);
  document.vector = clone(clock.vector);
  document.nodes[id] = createNode({ id, type: 'folder', title, parentId, order, actorId, clock });
  document.nodes[id].createdAt = now.toISOString();
  document.revision += 1;
  document.updatedAt = now.toISOString();
  document.actorId = actorId;
  return document;
}

function deleteNode(input, nodeId, { actorId, recursive = true, now = new Date() } = {}) {
  const document = validateDocument(clone(input));
  if (nodeId === ROOT_NODE_ID) throw new Error('Root folder cannot be deleted');
  const target = document.nodes[nodeId];
  if (!target || target.deleted) return document;
  const ids = [nodeId];
  if (recursive && target.type === 'folder') {
    for (let index = 0; index < ids.length; index += 1) {
      for (const node of Object.values(document.nodes)) if (node.parentId === ids[index] && !node.deleted) ids.push(node.id);
    }
  }
  for (const id of ids) {
    const clock = nextClock(document, actorId);
    document.vector = clone(clock.vector);
    document.nodes[id].deleted = true;
    document.nodes[id].deletedAt = now.toISOString();
    document.nodes[id].deletedClock = clock;
  }
  document.revision += 1;
  document.updatedAt = now.toISOString();
  document.actorId = actorId;
  return document;
}

function restoreNode(input, nodeId, { actorId, recursive = true, now = new Date() } = {}) {
  const document = validateDocument(clone(input));
  const target = document.nodes[nodeId];
  if (!target) throw new Error('Deleted bookmark is no longer available');
  const ids = [nodeId];
  if (recursive && target.type === 'folder') {
    for (let index = 0; index < ids.length; index += 1) {
      for (const node of Object.values(document.nodes)) if (node.parentId === ids[index] && node.deleted) ids.push(node.id);
    }
  }
  for (const id of ids) {
    const node = document.nodes[id];
    if (!node.deleted) continue;
    const clock = nextClock(document, actorId);
    document.vector = clone(clock.vector);
    node.deleted = false;
    delete node.deletedAt;
    node.deletedClock = clock;
  }
  document.revision += 1;
  document.updatedAt = now.toISOString();
  document.actorId = actorId;
  return document;
}

function resolveConflict(input, conflictKey, choice, { actorId, now = new Date() } = {}) {
  if (!['winner', 'loser'].includes(choice)) throw new TypeError('choice must be winner or loser');
  const document = validateDocument(clone(input));
  const conflict = document.conflicts.find((item) => item.key === conflictKey && !item.resolved);
  if (!conflict) throw new Error('Unresolved conflict not found');
  const node = document.nodes[conflict.nodeId];
  if (!node) throw new Error('Conflict node no longer exists');
  const clock = nextClock(document, actorId);
  document.vector = clone(clock.vector);
  if (conflict.field === '$deleted') {
    node.deleted = choice === 'winner' ? Boolean(conflict.winner) : Boolean(conflict.loser);
    node.deletedClock = clock;
    if (node.deleted) node.deletedAt = now.toISOString(); else delete node.deletedAt;
  } else {
    node[conflict.field] = clone(choice === 'winner' ? conflict.winner : conflict.loser);
    node.fieldClocks[conflict.field] = clock;
  }
  conflict.resolved = true;
  conflict.resolvedAt = now.toISOString();
  conflict.resolvedBy = actorId;
  document.revision += 1;
  document.updatedAt = now.toISOString();
  document.actorId = actorId;
  return document;
}


/** Restore a historical full document as a new logical revision, not a stale overwrite. */
function restoreDocumentVersion(currentInput, historicalInput, { actorId, now = new Date() } = {}) {
  const current = validateDocument(clone(currentInput));
  const historical = validateDocument(clone(historicalInput));
  if (current.vaultId !== historical.vaultId) throw new Error('Cannot restore a version from another vault');
  const restored = {
    schemaVersion: COLLABORATIVE_SCHEMA_VERSION,
    vaultId: current.vaultId,
    revision: Math.max(current.revision, historical.revision) + 1,
    updatedAt: now.toISOString(),
    actorId,
    vector: maxVector(current.vector, historical.vector),
    nodes: {},
    conflicts: [...current.conflicts, ...historical.conflicts].slice(-MERGE_CONFLICT_LIMIT),
  };
  const ids = new Set([...Object.keys(current.nodes), ...Object.keys(historical.nodes)]);
  for (const id of ids) {
    const currentNode = current.nodes[id];
    const historicalNode = historical.nodes[id];
    if (historicalNode) {
      const node = clone(historicalNode);
      node.sourceIds = { ...(currentNode?.sourceIds ?? {}), ...(historicalNode.sourceIds ?? {}) };
      node.fieldClocks = {};
      for (const field of FIELDS) {
        if (node[field] === undefined) continue;
        const clock = nextClock(restored, actorId);
        restored.vector = clone(clock.vector);
        node.fieldClocks[field] = clock;
      }
      const deleteClock = nextClock(restored, actorId);
      restored.vector = clone(deleteClock.vector);
      node.deletedClock = deleteClock;
      if (node.deleted) node.deletedAt = now.toISOString();
      else delete node.deletedAt;
      restored.nodes[id] = node;
    } else if (currentNode && id !== ROOT_NODE_ID) {
      const node = clone(currentNode);
      const clock = nextClock(restored, actorId);
      restored.vector = clone(clock.vector);
      node.deleted = true;
      node.deletedAt = now.toISOString();
      node.deletedClock = clock;
      restored.nodes[id] = node;
    }
  }
  return validateDocument(restored);
}

function listDeletedNodes(input) {
  const document = validateDocument(clone(input));
  return Object.values(document.nodes).filter((node) => node.id !== ROOT_NODE_ID && node.deleted)
    .sort((a, b) => String(b.deletedAt ?? '').localeCompare(String(a.deletedAt ?? '')));
}

/** Build a nested snapshot-like tree for rendering; tombstones are omitted by default. */
function documentToTree(input, { includeDeleted = false } = {}) {
  const document = validateDocument(clone(input));
  const children = new Map();
  for (const node of Object.values(document.nodes)) {
    if (node.id === ROOT_NODE_ID || (!includeDeleted && node.deleted)) continue;
    const key = node.parentId ?? ROOT_NODE_ID;
    if (!children.has(key)) children.set(key, []);
    children.get(key).push(node);
  }
  for (const items of children.values()) items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.id.localeCompare(b.id));
  function build(node) {
    const result = { id: node.id, title: node.title, type: node.type, deleted: node.deleted };
    if (node.type === 'bookmark') result.url = node.url;
    else result.children = (children.get(node.id) ?? []).map(build);
    return result;
  }
  return build(document.nodes[ROOT_NODE_ID]);
}

function migrateLegacySnapshot(snapshot, { actorId, now = new Date() } = {}) {
  return documentFromSnapshot(snapshot, { actorId, now, previousDocument: null, vaultId: 'luqi-legacy-edge-v1' });
}



function bdMd5(bytes){
 const n=bytes.length,pad=new Uint8Array(((n+8>>>6)+1)*64);pad.set(bytes);pad[n]=128;const dv=new DataView(pad.buffer);dv.setUint32(pad.length-8,n*8>>>0,true);dv.setUint32(pad.length-4,Math.floor(n/536870912),true);
 let a=0x67452301,b=0xefcdab89,c=0x98badcfe,d=0x10325476;const shifts=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],K=Array.from({length:64},(_,i)=>Math.floor(Math.abs(Math.sin(i+1))*4294967296)>>>0);
 for(let off=0;off<pad.length;off+=64){let A=a,B=b,C=c,D=d;for(let i=0;i<64;i++){let F,g;if(i<16){F=(B&C)|(~B&D);g=i;}else if(i<32){F=(D&B)|(~D&C);g=(5*i+1)%16;}else if(i<48){F=B^C^D;g=(3*i+5)%16;}else{F=C^(B|~D);g=7*i%16;}const x=(A+F+K[i]+dv.getUint32(off+4*g,true))|0,r=shifts[(i>>>4)*4+i%4];A=D;D=C;C=B;B=(B+((x<<r)|(x>>>(32-r))))|0;}a=(a+A)|0;b=(b+B)|0;c=(c+C)|0;d=(d+D)|0;}
 const out=new DataView(new ArrayBuffer(16));[a,b,c,d].forEach((v,i)=>out.setUint32(i*4,v,true));return Array.from(new Uint8Array(out.buffer),x=>x.toString(16).padStart(2,'0')).join('');
}
function bdAllowed(raw){const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&(u.hostname==='pan.baidu.com'||u.hostname==='openapi.baidu.com'||u.hostname==='pcs.baidu.com'||u.hostname.endsWith('.pcs.baidu.com')||u.hostname==='baidupcs.com'||u.hostname.endsWith('.baidupcs.com'));}
function bdUrl(base,params){const u=new URL(base);for(const [k,v] of Object.entries(params))u.searchParams.set(k,String(v));return u.href;}
function bdForm(params){return new URLSearchParams(Object.entries(params).map(([k,v])=>[k,String(v)])).toString();}
class BaiduConflictError extends Error{}
class BaiduClient{
 constructor(config,fetchImpl,onToken=async()=>{},filename='bookmarks.enc.json'){this.config=config;this.fetchImpl=fetchImpl;this.onToken=onToken;const dir=String(config.dir||'/apps/BookmarkSync').trim().replace(/\/+$/,'');if(!/^\/apps\/[^/]+(?:\/[^/]+)*$/.test(dir)||dir.split('/').some(x=>x==='..'||x==='.')||/[\x00-\x1f\\]/.test(dir))throw new Error('请填写应用获准访问的 /apps/ 目录');this.dir=dir;if(!['bookmarks.enc.json','settings.enc.json'].includes(filename))throw Error('无效同步文件名');this.path=dir+'/'+filename;this.filename=filename;}
 async request(url,options={}){if(!bdAllowed(url))throw new Error('拒绝非百度网盘地址');let r;try{r=await this.fetchImpl(url,options);}catch{throw new Error('百度网盘网络请求失败或超时');}if(!r.ok){let code='';try{const j=JSON.parse(await r.text());const v=j.error??j.errno;if(typeof v==='number'||(typeof v==='string'&&/^[a-zA-Z0-9_-]{1,60}$/.test(v)))code=' · '+v;}catch{}throw new Error('百度网盘 HTTP '+r.status+code);}return r;}
 async json(url,options={}){const r=await this.request(url,options);let j;try{j=JSON.parse(await r.text());}catch{throw new Error('百度网盘响应格式异常');}if(j.error||Number(j.errno||0)!==0){const e=new Error('百度网盘 API 错误 '+String(j.errno??j.error).slice(0,80));e.errno=Number(j.errno);throw e;}return j;}
 async token(force=false){const c=this.config;if(!force&&c.accessToken&&(!c.expiresAt||Date.now()+60000<c.expiresAt))return c.accessToken;if(!c.refreshToken||!c.clientId||!c.clientSecret)throw new Error('请重新授权百度网盘');return this.exchange({grant_type:'refresh_token',refresh_token:c.refreshToken});}
 async exchange(params){const c=this.config;const j=await this.json('https://openapi.baidu.com/oauth/2.0/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:bdForm({...params,client_id:c.clientId,client_secret:c.clientSecret})});if(!j.access_token)throw new Error('百度授权未返回访问令牌');Object.assign(c,{accessToken:j.access_token,refreshToken:j.refresh_token||c.refreshToken||'',expiresAt:Date.now()+Number(j.expires_in||3600)*1000});await this.onToken(c);return c.accessToken;}
 async api(base,params,body){const token=await this.token();const options=body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:bdForm(body)};return this.json(bdUrl(base,{...params,access_token:token}),options);}
 async verifyPrivateRepository(){const j=await this.api('https://pan.baidu.com/rest/2.0/xpan/nas',{method:'uinfo'});if(j.uk==null)throw new Error('无法确认百度网盘账号');const uid=String(j.uk);if(this.config.uid&&this.config.uid!==uid)throw new Error('百度网盘账号已变化，请重新授权');if(!this.config.uid){this.config.uid=uid;await this.onToken(this.config);}return {private:true,uid};}
 async ensureDirectory(){const base='https://pan.baidu.com/rest/2.0/xpan/file';const parts=this.dir.split('/').filter(Boolean);for(let i=2;i<=parts.length;i++){const path='/'+parts.slice(0,i).join('/');try{await this.api(base,{method:'list',dir:path,start:0,limit:1});}catch(e){if(e.errno!==-9)throw e;try{await this.api(base,{method:'create'},{path,size:0,isdir:1,block_list:'[""]',uploadid:'',rtype:0});}catch(createError){try{await this.api(base,{method:'list',dir:path,start:0,limit:1});continue;}catch{}throw new Error('无法创建目录 '+path+'：'+createError.message+'。请确认 /apps/ 下一级是开放平台申请接入的产品名称。');}}} }
 async stat(){for(let start=0;start<100000;start+=1000){let j;try{j=await this.api('https://pan.baidu.com/rest/2.0/xpan/file',{method:'list',dir:this.dir,start,limit:1000});}catch(e){if(e.errno===-9)throw new Error('同步目录不存在：'+this.dir+'。请在插件设置确认应用产品名称及授权目录。');throw e;}if(!Array.isArray(j.list))throw new Error('网盘目录列表异常');const f=j.list.find(x=>x.path===this.path&&Number(x.isdir)===0);if(f){if(f.fs_id==null||!f.md5)throw new Error('网盘文件元数据不完整');return {...f,sha:[f.fs_id,f.md5,f.server_mtime,f.size].join(':')};}if(j.list.length<1000)return null;}throw new Error('目录文件过多');}
 async readFile(meta){const f=meta===undefined?await this.stat():meta;if(!f)return null;if(Number(f.size)>1000000)throw new Error('同步文件超过 1 MB');const j=await this.api('https://pan.baidu.com/rest/2.0/xpan/multimedia',{method:'filemetas',fsids:JSON.stringify([f.fs_id]),dlink:1});const d=j.list?.[0]?.dlink;if(!d||!bdAllowed(d))throw new Error('下载地址异常');const r=await this.request(bdUrl(d,{access_token:await this.token()}),{headers:{'User-Agent':'pan.baidu.com'}});const text=await r.text();if(text.length>1000000)throw new Error('同步文件超过 1 MB');return {text,sha:f.sha};}
 async writeFile(text,{sha=null}={}){const bytes=new TextEncoder().encode(text);if(!bytes.length||bytes.length>1000000)throw new Error('同步文件大小异常');const current=await this.stat();if((current?.sha??null)!==sha)throw new BaiduConflictError('云端版本已改变，请重新同步');const hash=bdMd5(bytes),blocks=JSON.stringify([hash]);const args={path:this.path,size:bytes.length,isdir:0,rtype:3,block_list:blocks};const base='https://pan.baidu.com/rest/2.0/xpan/file';const pre=await this.api(base,{method:'precreate'},{...args,autoinit:1});if(Number(pre.return_type)!==2){if(!pre.uploadid)throw new Error('百度预上传未返回 uploadid');const boundary='BookmarkSync'+crypto.randomUUID().replace(/-/g,'');const body='--'+boundary+'\r\nContent-Disposition: form-data; name="file"; filename="'+this.filename+'"\r\nContent-Type: application/octet-stream\r\n\r\n'+text+'\r\n--'+boundary+'--\r\n';const up=await this.json(bdUrl('https://d.pcs.baidu.com/rest/2.0/pcs/superfile2',{method:'upload',type:'tmpfile',access_token:await this.token(),path:this.path,uploadid:pre.uploadid,partseq:0}),{method:'POST',headers:{'Content-Type':'multipart/form-data; boundary='+boundary},body});if(up.md5!==hash)throw new Error('上传校验失败');const check=await this.stat();if((check?.sha??null)!==sha)throw new BaiduConflictError('上传期间云端版本已改变');await this.api(base,{method:'create'},{...args,uploadid:pre.uploadid});}const after=await this.stat();if(!after)throw new Error('上传后无法确认云端版本');return {sha:after.sha};}
}

// Shared schema v2, compatible with Edge 0.4.x. No external runtime dependencies.
// Microsoft Graph public-client device authorization. Only the application's own folder is requested.
const OD_SCOPE='https://graph.microsoft.com/Files.ReadWrite.AppFolder offline_access';
const OD_AUTH='https://login.microsoftonline.com/consumers/oauth2/v2.0/';
const OD_GRAPH='https://graph.microsoft.com/v1.0/me/drive/special/approot';
const OD_CLIENT_ID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const odForm=o=>new URLSearchParams(o).toString();
function odAllowed(raw){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&(u.hostname==='login.microsoftonline.com'||u.hostname==='graph.microsoft.com'||u.hostname==='1drv.com'||u.hostname.endsWith('.1drv.com')||u.hostname==='onedrive.com'||u.hostname.endsWith('.onedrive.com')||u.hostname.endsWith('.sharepoint.com')||u.hostname.endsWith('.storage.live.com')||u.hostname.endsWith('.microsoftpersonalcontent.com'));}catch{return false;}}
function odDownloadAllowed(raw){try{const u=new URL(raw);return odAllowed(raw)&&!['login.microsoftonline.com','graph.microsoft.com'].includes(u.hostname);}catch{return false;}}
class OneDriveConflictError extends Error{}
class OneDriveClient{
 constructor(config,fetchImpl,onToken=async()=>{},filename='bookmarks.enc.json'){if(!OD_CLIENT_ID.test(config.clientId||''))throw Error('请输入有效的 OneDrive Application (client) ID');if(!['bookmarks.enc.json','settings.enc.json'].includes(filename))throw Error('无效同步文件名');this.config=config;this.fetchImpl=fetchImpl;this.onToken=onToken;this.dir='/approot';this.filename=filename;this.tokenJob=null;this.rootId=null;}
 async request(url,options={}){if(!odAllowed(url))throw Error('拒绝非 OneDrive 地址');try{return await this.fetchImpl(url,options);}catch{throw Error('OneDrive 网络请求失败或超时');}}
 async json(url,options={}){const r=await this.request(url,options);let j;try{j=JSON.parse(await r.text());}catch{throw Error('OneDrive 响应格式异常');}return {r,j};}
 async beginDevice(){const {r,j}=await this.json(OD_AUTH+'devicecode',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:odForm({client_id:this.config.clientId,scope:OD_SCOPE})});if(!r.ok||!j.device_code||!j.user_code||!Number.isFinite(Number(j.expires_in)))throw Error('OneDrive 设备授权初始化失败（请确认应用支持个人账号及公共客户端）');const u=new URL(j.verification_uri);if(u.protocol!=='https:'||!['microsoft.com','www.microsoft.com','login.microsoftonline.com'].includes(u.hostname)||u.username||u.password)throw Error('微软授权地址异常');return {deviceCode:j.device_code,userCode:j.user_code,verificationUri:u.href,expires:Date.now()+Math.min(Number(j.expires_in),1800)*1000,interval:Math.max(5,Number(j.interval)||5)};}
 async finishDevice(challenge,{cancelled=()=>false,onWait=async()=>{}}={}){let interval=challenge.interval;while(!cancelled()&&Date.now()<challenge.expires){await new Promise(r=>setTimeout(r,interval*1000));if(cancelled()||Date.now()>=challenge.expires)break;const {r,j}=await this.json(OD_AUTH+'token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:odForm({grant_type:'urn:ietf:params:oauth:grant-type:device_code',client_id:this.config.clientId,device_code:challenge.deviceCode})});if(r.ok){await this.acceptToken(j);return this.config;}if(j.error==='authorization_pending'){await onWait();continue;}if(j.error==='slow_down'){interval+=5;continue;}throw Error('OneDrive 授权未完成或被拒绝');}throw Error('OneDrive 授权已取消或过期');}
 async acceptToken(j){const scopes=String(j.scope||'').toLowerCase().split(/\s+/).map(x=>x.replace(/^https:\/\/graph\.microsoft\.com\//,''));if(!scopes.includes('files.readwrite.appfolder')||scopes.some(x=>/^files\./.test(x)&&x!=='files.readwrite.appfolder'))throw Error('授权范围不是应用专属文件夹，已拒绝');if(typeof j.access_token!=='string'||!j.access_token||!(j.refresh_token||this.config.refreshToken))throw Error('OneDrive 未返回可续期令牌');Object.assign(this.config,{accessToken:j.access_token,refreshToken:j.refresh_token||this.config.refreshToken,expiresAt:Date.now()+Number(j.expires_in||3600)*1000});await this.onToken(this.config);}
 async token(force=false){const c=this.config;if(!force&&c.accessToken&&Date.now()+60000<c.expiresAt)return c.accessToken;if(this.tokenJob)return this.tokenJob;if(!c.refreshToken)throw Error('请重新登录 OneDrive');this.tokenJob=(async()=>{const {r,j}=await this.json(OD_AUTH+'token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:odForm({grant_type:'refresh_token',client_id:c.clientId,refresh_token:c.refreshToken,scope:OD_SCOPE})});if(!r.ok)throw Error('OneDrive 登录已失效，请重新授权');await this.acceptToken(j);return c.accessToken;})().finally(()=>this.tokenJob=null);return this.tokenJob;}
 async graph(suffix='',options={},retry=true,path=OD_GRAPH){const token=await this.token();const r=await this.request(path+suffix,{...options,headers:{...options.headers,Authorization:'Bearer '+token}});if(r.status===401&&retry){await this.token(true);return this.graph(suffix,options,false,path);}return r;}
 async verifyPrivateRepository(){const r=await this.graph('?$select=id,folder,parentReference');if(!r.ok)throw Error('无法访问 OneDrive 应用专属文件夹（HTTP '+r.status+'）');const j=JSON.parse(await r.text());if(!j.id||!j.folder)throw Error('OneDrive 应用目录响应异常');const uid='onedrive:'+j.id;if(this.config.uid&&this.config.uid!==uid)throw Error('OneDrive 账号或应用目录不匹配，请重新确认账号');this.rootId=j.id;this.config.uid=uid;this.config.dir=this.dir;await this.onToken(this.config);return {private:true,uid};}
 async ensureDirectory(){return this.verifyPrivateRepository();}
 itemPath(){return ':/'+this.filename+':';}
 async stat(){if(!this.rootId)await this.verifyPrivateRepository();const path='https://graph.microsoft.com/v1.0/me/drive/items/'+encodeURIComponent(this.rootId);const r=await this.graph(this.itemPath()+'?$select=id,eTag,size,file,@microsoft.graph.downloadUrl',{},true,path);if(r.status===404)return null;if(!r.ok)throw Error('OneDrive 文件查询失败（HTTP '+r.status+'）');const j=JSON.parse(await r.text());if(!j.id||!j.eTag||!j.file)throw Error('OneDrive 文件元数据异常');return {...j,sha:j.eTag};}
 async readFile(meta){const f=meta===undefined?await this.stat():meta;if(!f)return null;if(Number(f.size)>1000000)throw Error('同步文件超过 1 MB');const url=f['@microsoft.graph.downloadUrl'];if(!odDownloadAllowed(url))throw Error('OneDrive 下载地址异常');const r=await this.request(url,{});if(!r.ok)throw Error('OneDrive 下载失败（HTTP '+r.status+'）');const text=await r.text();if(new TextEncoder().encode(text).length>1000000)throw Error('同步文件超过 1 MB');const check=await this.stat();if(check?.sha!==f.sha)throw new OneDriveConflictError('下载期间云端版本已变化，请重新同步');return {text,sha:f.sha};}
 async writeFile(text,{sha=null}={}){const size=new TextEncoder().encode(text).length;if(!size||size>1000000)throw Error('同步文件大小异常');const before=await this.stat();if((before?.sha??null)!==sha)throw new OneDriveConflictError('云端版本已变化，请重新同步');const conditional=sha?{'If-Match':sha}:{'If-None-Match':'*'};const path='https://graph.microsoft.com/v1.0/me/drive/items/'+encodeURIComponent(sha?before.id:this.rootId);const suffix=sha?'/content':this.itemPath()+'/content?%40microsoft.graph.conflictBehavior=fail';const r=await this.graph(suffix,{method:'PUT',headers:{'Content-Type':'application/octet-stream',...conditional},body:text},true,path);if([409,412].includes(r.status))throw new OneDriveConflictError('OneDrive 版本冲突，请重新同步');if(!r.ok)throw Error('OneDrive 上传失败（HTTP '+r.status+'）');const j=JSON.parse(await r.text());if(!j.eTag)throw Error('OneDrive 未确认上传版本');const after=await this.stat();if(after?.sha!==j.eTag)throw new OneDriveConflictError('上传后云端版本已变化，请重新同步');return {sha:j.eTag};}
}

function cloudLabel(config){return config?.provider==='onedrive'?'OneDrive':'百度网盘';}
function makeCloudClient(config,fetchImpl,onToken,filename='bookmarks.enc.json'){return config?.provider==='onedrive'?new OneDriveClient(config,fetchImpl,onToken,filename):new BaiduClient(config,fetchImpl,onToken,filename);}
function cloudFetch(url,options={}){if(!odAllowed(url))return gmFetch(url,options);if(isExtensionPage())return fetch(url,{...options,credentials:'omit',redirect:'error',signal:AbortSignal.timeout(30000)});return new Promise((resolve,reject)=>{GM_xmlhttpRequest({url,method:options.method||'GET',headers:options.headers,data:options.body,timeout:30000,anonymous:true,redirect:'error',onload:r=>{if(r.finalUrl&&new URL(r.finalUrl).origin!==new URL(url).origin){reject(Error('OneDrive 重定向异常'));return;}resolve({ok:r.status>=200&&r.status<300,status:r.status,text:async()=>r.responseText});},onerror:()=>reject(Error('网络失败')),ontimeout:()=>reject(Error('请求超时')),onabort:()=>reject(Error('请求取消'))});});}
function gmFetch(url,options={}){if(!bdAllowed(url))throw new Error('拒绝非百度网盘地址');if(isExtensionPage())return fetch(url,{...options,credentials:'omit'});return new Promise((resolve,reject)=>{GM_xmlhttpRequest({url,method:options.method||'GET',headers:options.headers,data:options.body,timeout:30000,anonymous:true,onload:r=>{if(r.finalUrl&&!bdAllowed(r.finalUrl)){reject(new Error('下载重定向异常'));return;}resolve({ok:r.status>=200&&r.status<300,status:r.status,text:async()=>r.responseText});},onerror:()=>reject(new Error('网络失败')),ontimeout:()=>reject(new Error('请求超时')),onabort:()=>reject(new Error('请求取消'))});});}
const isExtensionPage=()=>typeof location!=='undefined'&&location.protocol==='chrome-extension:'&&typeof chrome!=='undefined'&&!!chrome.runtime?.id;
const readGM=async(key,fallback=null)=>{if(!isExtensionPage())return GM_getValue(key,fallback);const k='unified:'+key;return (await chrome.storage.local.get(k))[k]??fallback;};
const writeGM=async(key,value)=>isExtensionPage()?chrome.storage.local.set({['unified:'+key]:value}):GM_setValue(key,value);
const liteStorage={get:async key=>({[key]:await readGM(key)}),set:async values=>{for(const [k,v] of Object.entries(values))await writeGM(k,v);}};
class LiteVault{
 constructor(config,pass,actor,storage=liteStorage,fetchImpl=cloudFetch){this.pass=pass;this.actor=actor;this.storage=storage;this.client=makeCloudClient(config,fetchImpl,async c=>{const saved=(await storage.get('bdconfig')).bdconfig;if(saved?.uid===c.uid&&saved?.clientId===c.clientId)await storage.set({bdconfig:c});});this.key='bdvault:'+JSON.stringify([config.uid,config.clientId,this.client.dir]);this.localQueue=Promise.resolve();this.cachedEnvelope=null;this.cachedDoc=null;this.syncJob=null;}
 async get(){return (await this.storage.get(this.key))[this.key]||{history:[],pending:false};}
 async decode(text){return validateDocument(await decryptSnapshot(parseEnvelope(text),this.pass));}
 async encode(doc){return serializeEnvelope(await encryptSnapshot(doc,this.pass));}
 async local(state=null){state=state||await this.get();if(!state.envelope)return null;if(this.cachedEnvelope===state.envelope&&this.cachedDoc)return this.cachedDoc;const doc=await this.decode(state.envelope);this.cachedEnvelope=state.envelope;this.cachedDoc=doc;return doc;}
 withLocal(fn){const job=this.localQueue.then(fn);this.localQueue=job.catch(()=>{});return job;}
 async save(doc,pending,backup=null,sha=null){const state=await this.get(),history=[...(state.history||[])];if(backup)history.push({id:crypto.randomUUID(),time:new Date().toISOString(),revision:backup.revision,envelope:this.cachedEnvelope&&this.cachedDoc===backup?this.cachedEnvelope:await this.encode(backup)});const envelope=await this.encode(doc);await this.storage.set({[this.key]:{history:history.slice(-30),pending,sha:sha??state.sha??null,envelope}});this.cachedEnvelope=envelope;this.cachedDoc=doc;return doc;}
 async commitSync(snapshot,synced,sha,backup=null){return this.withLocal(async()=>{const latest=await this.get();if(latest.envelope!==snapshot.envelope){const current=await this.local(latest);if(!current||current.vaultId!==synced.vaultId)throw Error('同步期间本机书签库已变化，已停止写入');const merged=mergeDocuments(current,synced);return this.save(merged,true,null,sha);}return this.save(synced,false,backup,sha);});}
 sync(){if(this.syncJob)return this.syncJob;this.syncJob=this.syncOnce().finally(()=>{this.syncJob=null;});return this.syncJob;}
 async syncOnce(){const {local,state}=await this.withLocal(async()=>{const state=await this.get();return {state,local:await this.local(state)};});await this.client.verifyPrivateRepository();for(let i=0;i<3;i++){const meta=await this.client.stat();if(local&&!state.pending&&meta&&meta.sha===state.sha)return local;const file=await this.client.readFile(meta);if(!file){if(local&&!state.pending)throw new Error('云端文件消失，已保留本机书签');if(!local)throw new Error('云端尚无书签，请先在 Edge 同步或导入旧备份');try{const out=await this.client.writeFile(await this.encode(local),{sha:null});return this.commitSync(state,local,out.sha);}catch(e){if((e instanceof BaiduConflictError||e instanceof OneDriveConflictError)&&i<2)continue;throw e;}}const remote=await this.decode(file.text);if(local&&local.vaultId!==remote.vaultId)throw new Error('书签库 ID 不一致，已停止同步');if(!local||!state.pending)return this.commitSync(state,remote,file.sha,local);const merged=mergeDocuments(local,remote);try{const out=await this.client.writeFile(await this.encode(merged),{sha:file.sha});return this.commitSync(state,merged,out.sha);}catch(e){if((e instanceof BaiduConflictError||e instanceof OneDriveConflictError)&&i<2)continue;throw e;}}}
 async edit(fn){return this.withLocal(async()=>{const before=await this.local();if(!before)throw new Error('请先同步书签');return this.save(fn(before,this.actor),true,before);});}
 async importEncrypted(text,oldPass=this.pass){const incoming=validateDocument(await decryptSnapshot(parseEnvelope(text),oldPass));return this.withLocal(async()=>{const local=await this.local();if(local&&local.vaultId!==incoming.vaultId)throw new Error('不同书签库，拒绝合并');return this.save(local?mergeDocuments(local,incoming):incoming,true,local);});}
 async exportEncrypted(){const state=await this.get();if(!state.envelope)throw new Error('没有可导出的书签');return state.envelope;}
 async restore(id){const item=(await this.get()).history.find(x=>x.id===id);if(!item)throw new Error('恢复点不存在');const old=await this.decode(item.envelope);return this.edit((doc,actorId)=>restoreDocumentVersion(doc,old,{actorId}));}
}

function validFeishuHook(value){try{const u=new URL(value);return u.protocol==='https:'&&['open.feishu.cn','open.larksuite.com'].includes(u.hostname)&&!u.port&&!u.username&&!u.password&&!u.search&&!u.hash&&/^\/open-apis\/bot\/v2\/hook\/[a-zA-Z0-9_-]+$/.test(u.pathname);}catch{return false;}}
function buildFeishuCard(kind,device,now=new Date()){const themes={success:{title:'书签同步成功',template:'green',status:'同步完成',message:'本次书签变更已完成同步。'},failure:{title:'书签同步失败',template:'red',status:'需要处理',message:'请打开收藏夹查看错误详情，检查网盘连接后重试。'},test:{title:'机器人连接测试',template:'blue',status:'连接正常',message:'飞书机器人已收到测试消息。'}};const t=themes[kind]||themes.test;const safeDevice=['Edge','Edge 后台','Safari / Stay'].includes(device)?device:'书签客户端';return {msg_type:'interactive',card:{config:{wide_screen_mode:true},header:{template:t.template,title:{tag:'plain_text',content:'Bookmark Sync · '+t.title}},elements:[{tag:'div',fields:[{is_short:true,text:{tag:'lark_md',content:'**设备**\n'+safeDevice}},{is_short:true,text:{tag:'lark_md',content:'**状态**\n'+t.status}}]},{tag:'div',text:{tag:'lark_md',content:'**同步时间**\n'+now.toLocaleString('zh-CN',{hour12:false})}},{tag:'hr'},{tag:'div',text:{tag:'lark_md',content:t.message}},{tag:'note',elements:[{tag:'plain_text',content:'Bookmark Sync  ·  云端加密同步'}]}]}};}
async function sendFeishu(config,kind,device,transport,detail=''){if(!config?.enabled||!config.webhook||(!config.success&&kind==='success')||(!config.failure&&kind==='failure'))return false;if(!validFeishuHook(config.webhook))throw Error('飞书 Webhook 格式无效');const payload=buildFeishuCard(kind,device);if(config.secret){const stamp=String(Math.floor(Date.now()/1000));const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(stamp+'\n'+config.secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);const bytes=new Uint8Array(await crypto.subtle.sign('HMAC',key,new Uint8Array()));payload.timestamp=stamp;payload.sign=btoa(String.fromCharCode(...bytes));}const response=await transport(config.webhook,JSON.stringify(payload));if(!response.ok)throw Error('飞书 HTTP '+response.status);let data;try{data=JSON.parse(await response.text());}catch{throw Error('飞书响应格式异常');}if(Number(data.code??data.StatusCode??-1)!==0)throw Error('飞书机器人拒绝通知，请检查关键词或签名设置');return true;}
async function nativeFeishuTransport(url,body){if(!validFeishuHook(url))throw Error('无效飞书地址');return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body,credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)});}

function liteFeishuTransport(url,body){if(!validFeishuHook(url))throw Error('无效飞书地址');if(isExtensionPage())return nativeFeishuTransport(url,body);return new Promise((resolve,reject)=>{GM_xmlhttpRequest({url,method:'POST',headers:{'Content-Type':'application/json'},data:body,anonymous:true,timeout:15000,redirect:'error',onload:r=>{if(r.finalUrl&&r.finalUrl!==url){reject(Error('飞书重定向异常'));return;}resolve({ok:r.status>=200&&r.status<300,status:r.status,text:async()=>r.responseText});},onerror:()=>reject(Error('飞书网络异常')),ontimeout:()=>reject(Error('飞书通知超时')),onabort:()=>reject(Error('飞书通知取消'))});});}

const SETTINGS_FIELDS=['feishu.enabled','feishu.success','feishu.failure','feishu.webhook','feishu.secret','openSameTab','bookmarkView'];
function settingsValue(key,value){if(key==='bookmarkView'){if(!['list','compact','grid'].includes(value))throw Error('书签视图格式异常');return value;}if(key==='feishu.webhook'){if(value!==''&&!validFeishuHook(value))throw Error('云端飞书地址无效');return value;}if(key==='feishu.secret'){if(typeof value!=='string'||value.length>4096)throw Error('云端签名密钥格式异常');return value;}if(typeof value!=='boolean')throw Error('云端设置格式异常');return value;}
function validateSettings(doc){if(doc?.schema!==1||!doc.fields||typeof doc.fields!=='object'||Array.isArray(doc.fields))throw Error('云端设置格式异常');const fields={};for(const k of SETTINGS_FIELDS){if(!Object.hasOwn(doc.fields,k))continue;const r=doc.fields[k];if(!r||!Number.isSafeInteger(r.clock)||r.clock<0||typeof r.actor!=='string'||r.actor.length>128)throw Error('云端设置版本异常');fields[k]={value:settingsValue(k,r.value),clock:r.clock,actor:r.actor};}return {schema:1,fields};}
function mergeSettings(a,b){const out={schema:1,fields:{}};for(const k of SETTINGS_FIELDS){const x=a.fields[k],y=b.fields[k];if(x&&y)out.fields[k]=x.clock>y.clock||(x.clock===y.clock&&(x.actor>y.actor||(x.actor===y.actor&&JSON.stringify(x.value)>=JSON.stringify(y.value))))?x:y;else if(x||y)out.fields[k]=x||y;}return out;}
const sameSettings=(a,b)=>JSON.stringify(validateSettings(a))===JSON.stringify(validateSettings(b));
function settingsStorageKey(config){return 'settingsState:'+JSON.stringify([config.uid,config.clientId,config.dir.replace(/\/+$/,'')]);}
async function collectSettings(read){const bot=await read('feishu',null),open=await read('openSameTab',null);const out={};if(bot&&typeof bot==='object')for(const k of ['enabled','success','failure','webhook','secret'])if(Object.hasOwn(bot,k))out['feishu.'+k]=bot[k];if(typeof open==='boolean')out.openSameTab=open;const mode=await read('bookmarkView',null);if(['list','compact','grid'].includes(mode))out.bookmarkView=mode;return out;}
async function syncSettings({client,pass,actor,read,write,patch=null}){
 if(await read('settingsSyncEnabled',true)===false)return {changed:false,disabled:true};
 const key=settingsStorageKey(client.config);let saved=await read(key,null);
 const empty={schema:1,fields:{}};let local=saved?.envelope?validateSettings(await decryptSnapshot(parseEnvelope(saved.envelope),pass)):empty;
 const meta=await client.stat();
 let remote=empty;
 if(meta){if(saved?.sha===meta.sha&&saved?.remoteEnvelope)remote=validateSettings(await decryptSnapshot(parseEnvelope(saved.remoteEnvelope),pass));else{const file=await client.readFile(meta);remote=validateSettings(await decryptSnapshot(parseEnvelope(file.text),pass));}}
 else if(saved?.sha)throw Error('云端设置文件消失，停止覆盖以保护本机设置');
 let merged=mergeSettings(local,remote);
 let clock=Math.max(Date.now(),...Object.values(merged.fields).map(x=>x.clock+1));
 const initial=(!saved&&!meta)?await collectSettings(read):{};
 for(const [k,v] of Object.entries({...initial,...(patch||{})})){if(!SETTINGS_FIELDS.includes(k))continue;const value=settingsValue(k,v);if(merged.fields[k]?.value!==value)merged.fields[k]={value,clock:clock++,actor};}
 merged=validateSettings(merged);
 const envelope=serializeEnvelope(await encryptSnapshot(merged,pass));
 // Store encrypted pending changes before uploading. Never store cloud credentials or the vault password here.
 await write(key,{envelope,sha:saved?.sha??null,remoteEnvelope:saved?.remoteEnvelope??null});
 let sha=meta?.sha??null,remoteEnvelope=null;
 const changed=!sameSettings(merged,remote);
 if(changed){const result=await client.writeFile(envelope,{sha});sha=result.sha;remoteEnvelope=envelope;}
 else if(meta){remoteEnvelope=serializeEnvelope(await encryptSnapshot(remote,pass));}
 await write(key,{envelope,sha,remoteEnvelope});
 const f=merged.fields,bot={...(await read('feishu',null)||{})};let hasBot=false;
 for(const k of ['enabled','success','failure','webhook','secret'])if(f['feishu.'+k]){bot[k]=f['feishu.'+k].value;hasBot=true;}
 if(hasBot)await write('feishu',bot);
 if(f.openSameTab)await write('openSameTab',f.openSameTab.value);if(f.bookmarkView)await write('bookmarkView',f.bookmarkView.value);
 return {changed,downloaded:!sameSettings(local,merged),sha};
}



/* Offline QR encoder: Kazuhiko Arase (MIT), Node adaptation from qrcode-terminal; license retained in source. */
/*

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

==============================================================
This product also include the following software:
==============================================================

 QRCode for JavaScript

 Copyright (c) 2009 Kazuhiko Arase

 URL: http://www.d-project.com/

 Licensed under the MIT license:
   http://www.opensource.org/licenses/mit-license.php

 The word "QR Code" is registered trademark of 
 DENSO WAVE INCORPORATED
   http://www.denso-wave.com/qrcode/faqpatent-e.html

Located in ./vendor/QRCode
- project has been modified to work in Node and some refactoring was done for code cleanup

MIT license (QRCode): Copyright (c) 2009 Kazuhiko Arase. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
function pairingQR(text){const modules={"QR8bitByte":function(module,exports,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},
"QRBitBuffer":function(module,exports,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},
"QRErrorCorrectLevel":function(module,exports,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
"QRMaskPattern":function(module,exports,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
"QRMath":function(module,exports,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},
"QRMode":function(module,exports,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
"QRPolynomial":function(module,exports,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},
"QRRSBlock":function(module,exports,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},
"QRUtil":function(module,exports,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},
"index":function(module,exports,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

}};const cache={};function req(id){id=id.replace(/^\.\//,'');if(cache[id])return cache[id].exports;const m={exports:{}};cache[id]=m;modules[id](m,m.exports,req);return m.exports;}const QR=req('index'),qr=new QR(-1,req('QRErrorCorrectLevel').L);qr.addData(text);qr.make();return qr;}

const PAIR_BASE='https://luqiray.github.io/UserScripts/Bookmark-Sync/#pair=';
function b64url(text){return encodeUtf8Base64(text).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function fromB64url(text){if(!/^[A-Za-z0-9_-]{1,7000}$/.test(text))throw Error('无效配对码');return decodeUtf8Base64(text.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-text.length%4)%4));}
function pairingProfile(config){if(typeof config?.uid!=='string'||!config.uid||config.uid.length>512||typeof config.clientId!=='string'||!config.clientId||config.clientId.length>256||!['onedrive','baidu',undefined].includes(config.provider))throw Error('请先完成云端授权');if(config.provider==='onedrive'){if(!OD_CLIENT_ID.test(config.clientId))throw Error('OneDrive 应用 ID 无效');return {provider:'onedrive',clientId:config.clientId,uid:config.uid,dir:'/approot'};}if(typeof config.clientSecret!=='string'||!config.clientSecret||config.clientSecret.length>512||typeof config.dir!=='string'||!/^\/apps\/[^/]+(?:\/[^/]+)*$/.test(config.dir)||config.dir.length>512||config.dir.split('/').some(x=>x==='.'||x==='..'))throw Error('百度网盘配置不完整');return {provider:'baidu',clientId:config.clientId,clientSecret:config.clientSecret,uid:config.uid,dir:config.dir};}
async function makePairing(config,pass,prefs,now=Date.now()){const safe=pairingProfile(config);const payload={kind:'bookmark-sync-pair',version:1,issued:now,expires:now+10*60*1000,config:safe,prefs:{bookmarkView:['list','compact','grid'].includes(prefs.bookmarkView)?prefs.bookmarkView:'grid',openSameTab:!!prefs.openSameTab}};return b64url(serializeEnvelope(await encryptSnapshot(payload,pass)));}
function extractPairing(value){const text=String(value||'').trim();if(text.startsWith(PAIR_BASE))return text.slice(PAIR_BASE.length);if(text.startsWith('#pair='))return text.slice(6);return text;}
async function readPairing(value,pass,now=Date.now()){const data=await decryptSnapshot(parseEnvelope(fromB64url(extractPairing(value))),pass);if(data?.kind!=='bookmark-sync-pair'||data.version!==1||!Number.isFinite(data.issued)||!Number.isFinite(data.expires)||data.expires-data.issued!==600000||now>data.expires||data.issued>now+60000)throw Error('配对码已过期或格式不正确');const c=pairingProfile(data.config);if(c.provider==='onedrive'&&!c.uid.startsWith('onedrive:'))throw Error('OneDrive 账号标识无效');return {config:c,prefs:{bookmarkView:['list','compact','grid'].includes(data.prefs?.bookmarkView)?data.prefs.bookmarkView:'grid',openSameTab:data.prefs?.openSameTab===true}};}

async function mountMobileLauncher(){
 if(window.top!==window.self||!/^https?:$/.test(location.protocol))return;
 const mobile=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&matchMedia('(pointer:coarse)').matches);
 if(!mobile||location.protocol!=='https:'||await readGM('mobileLauncher',true)===false)return;
 const host=document.createElement('div');host.style.cssText='all:initial!important;position:fixed!important;right:0!important;top:58%!important;z-index:2147483646!important;width:44px!important;height:48px!important;';const root=host.attachShadow({mode:'closed'});
 const style=document.createElement('style');style.textContent='button{border:0;padding:0;cursor:pointer;box-sizing:border-box;display:grid;place-items:center;width:44px;height:48px;border-radius:15px 0 0 15px;background:#3467ec;color:white;box-shadow:0 3px 14px #0003;text-decoration:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}button:active{opacity:.75}button:focus-visible{outline:3px solid #fff;outline-offset:-4px}';root.append(style);
 const a=document.createElement('button');a.type='button';a.setAttribute('aria-label','打开收藏夹');a.title='打开收藏夹';
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','24');svg.setAttribute('height','24');svg.setAttribute('aria-hidden','true');const p=document.createElementNS(ns,'path');p.setAttribute('d','M6 3h12v18l-6-4-6 4z');p.setAttribute('fill','currentColor');svg.append(p);a.append(svg);root.append(a);
 let opening=false;a.addEventListener('click',async e=>{if(!e.isTrusted||opening)return;opening=true;try{await startLite({overlay:true});}catch(err){console.error('Bookmark Sync:',err.message);alert('收藏夹打开失败：'+err.message);}finally{opening=false;}});document.documentElement.append(host);
}

async function startLite({overlay=false}={}){
 const nativePage = location.protocol==='chrome-extension:' && location.pathname==='/manager/index.html' && typeof chrome!=='undefined' && !!chrome.runtime?.id;
 const dedicatedPage = location.origin==='https://luqiray.github.io' && ['/UserScripts/Bookmark-Sync/','/UserScripts/Bookmark-Sync/index.html'].includes(location.pathname);
 const legacyPage = location.origin==='https://example.com' && location.pathname==='/' && ['#bookmarks','#luqi-bookmarks'].includes(location.hash);
 const incomingPair=dedicatedPage&&location.hash.startsWith('#pair=')?location.hash.slice(6):'';if(incomingPair){try{history.replaceState(null,'',location.pathname+'#settings');}catch{}}
 if(window.top!==window.self)return;
 if(!overlay&&!nativePage&&!dedicatedPage&&!legacyPage){await mountMobileLauncher();return;}
 if(overlay&&(!isSecureContext||location.protocol!=='https:'))throw Error('请在 HTTPS 网页打开收藏夹');
 const host=document.createElement('div');host.style.cssText='all:initial!important;position:fixed!important;inset:0!important;z-index:2147483647!important';document.documentElement.append(host);const root=host.attachShadow({mode:'closed'});
 const el=(tag,text,parent)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n;};
 const style=el('style',`*{box-sizing:border-box} [hidden]{display:none!important} :host{color-scheme:light dark} main{--bg:#f4f6fa;--card:#fff;--ink:#172033;--muted:#66758a;--line:#e4e9f1;--accent:#3467ec;--soft:#edf2ff;height:100%;overflow:auto;overscroll-behavior:contain;background:var(--bg);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;padding:max(20px,env(safe-area-inset-top)) 16px max(32px,env(safe-area-inset-bottom));} section{max-width:640px;margin:auto} h1{font-size:32px;font-weight:750;letter-spacing:-1.4px;margin:8px 0 4px} h2{font-size:17px;margin:0 0 12px} p{margin:8px 0;line-height:1.5} .eyebrow{font-size:11px;font-weight:750;letter-spacing:2px;color:var(--accent)} .status{color:var(--muted);font-size:13px;margin:0 0 22px} .panel{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px;margin:12px 0;box-shadow:0 5px 24px #18274b08} label{display:block;color:var(--muted);font-size:12px;font-weight:650;margin-top:12px} input,button,select{font:inherit;border:1px solid var(--line);border-radius:12px;padding:11px 13px;margin:4px 0;color:var(--ink);background:var(--card);min-height:44px} input,select{width:100%;font-size:16px} input:focus{outline:2px solid var(--accent);outline-offset:1px} button{cursor:pointer;font-weight:600;touch-action:manipulation} button:active{opacity:.65} .bar{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0} .tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:var(--card);border:1px solid var(--line);border-radius:16px;padding:4px;gap:3px;margin:14px 0} .tabs button{font-size:13px;padding:8px 2px;border:0;margin:0;background:transparent;color:var(--muted)} .tabs button[aria-pressed=true]{background:var(--soft);color:var(--accent)} .item{background:var(--card);border:1px solid var(--line);padding:14px 16px;border-radius:16px;margin:8px 0;overflow-wrap:anywhere} .item strong{font-size:16px;font-weight:650} .item button{font-size:13px;min-height:40px;padding:7px 12px;margin-right:6px} small{display:block;color:var(--muted);font-size:12px;margin:6px 0;overflow:hidden;text-overflow:ellipsis} a{color:var(--accent);text-decoration:none;font-weight:600;margin-right:12px} .primary{background:var(--accent);color:#fff;border-color:transparent} .panel>.primary{width:100%;margin-top:14px} .provider{padding:12px 0;border-top:1px solid var(--line)} .provider strong{font-size:15px} .provider p{font-size:13px;color:var(--muted)} .search{background:var(--card);border-radius:16px;padding:12px 16px} .empty{color:var(--muted);text-align:center;padding:30px 10px}.compact{display:flex;align-items:center;padding:4px 8px;gap:4px;position:relative}.entry{display:flex;align-items:center;gap:12px;flex:1;min-width:0;text-align:left;padding:10px 8px;margin:0!important;border:0;background:transparent;color:var(--ink);text-decoration:none;font:inherit}.entry:active{background:var(--soft);border-radius:12px}.entry-icon{display:grid;place-items:center;width:36px;height:36px;flex:none;border-radius:10px;background:var(--soft);color:var(--accent);font-weight:700}.entry-text{min-width:0;flex:1;overflow:hidden}.entry-text strong,.entry-text small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:2px 0}.chevron{color:var(--muted)}.entry-menu{flex:none}.entry-menu summary{list-style:none;cursor:pointer;min-width:44px;min-height:44px;display:grid;place-items:center;font-size:22px}.entry-menu summary::-webkit-details-marker{display:none}.entry-actions{position:absolute;right:8px;top:48px;z-index:4;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 5px 20px #0002;min-width:110px}.entry-actions button{display:block;width:100%;margin:2px 0} .display-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0;color:var(--muted);font-size:13px}.view-switch{display:flex;gap:3px;background:var(--card);padding:3px;border:1px solid var(--line);border-radius:12px}.view-switch button{display:flex;align-items:center;gap:4px;min-height:34px;margin:0;padding:5px 8px;border:0;background:transparent;font-size:12px;color:var(--muted)}.view-switch button[aria-pressed=true]{background:var(--soft);color:var(--accent)}.view-switch button span:first-child{font-size:17px;line-height:1}.bookmark-collection{min-width:0}.mode-list .compact{padding:8px 12px;margin:8px 0}.mode-list .entry{padding:12px 6px}.mode-list .entry-icon{width:44px;height:44px}.mode-compact .compact{padding:0 5px;margin:3px 0;border-radius:10px}.mode-compact .entry{padding:5px 6px;gap:8px;min-height:40px}.mode-compact .entry-icon{width:28px;height:28px;border-radius:8px;font-size:14px}.mode-compact .entry-text strong{font-size:14px}.mode-compact .entry-text small{display:none}.mode-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:8px}.mode-grid .compact{min-width:0;display:block;position:relative;padding:0;margin:0;border-radius:15px;box-shadow:0 2px 8px #18274b06}.mode-grid .entry{box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:8px;width:100%;min-height:106px;padding:13px 4px 8px;text-align:center;border-radius:15px}.mode-grid .entry-icon{width:40px;height:40px;border-radius:11px;font-size:21px}.entry-icon.folder-icon{background:#fff0d2;color:#bc8418}.mode-grid .entry-text{width:100%;flex:none}.mode-grid .entry-text strong{font-size:12px;line-height:1.35;font-weight:600;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;height:2.7em}.mode-grid .entry-text small,.mode-grid .chevron{display:none}.mode-grid .entry-menu{position:absolute;right:0;top:0}.mode-grid .entry-menu summary{min-width:26px;min-height:28px;font-size:18px;line-height:1}.mode-grid .entry-actions{top:28px;right:0}.mode-grid .entry:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}@media(min-width:680px){.mode-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:10px}.mode-grid .entry{min-height:116px}.mode-grid .entry-icon{width:46px;height:46px}}@media(max-width:340px){.mode-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(prefers-color-scheme:dark){main{--bg:#10141d;--card:#1b2230;--ink:#edf1f8;--muted:#a1aec2;--line:#303b4d;--accent:#83a5ff;--soft:#263552}.primary{background:#416de2;color:#fff}}`,root);
 style.textContent+="/* Adaptive workspace */\nmain{padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));font-size:14px}section{max-width:1680px;width:100%;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:start}.workspace-head{display:flex;align-items:center;gap:10px;padding:8px 4px;min-width:0}.workspace-head h1{font-size:22px;letter-spacing:-.6px;margin:0;line-height:1.15}.workspace-head .brand{width:36px;height:36px;border-radius:10px;background:#3467ec;display:grid;place-items:center;flex:none}.workspace-head .brand svg{width:36px;height:36px}.workspace-head .head-title{flex:1;min-width:0}.workspace-head .head-title small{margin:2px 0 0;font-size:11px}.close-overlay{margin:0;min-height:36px;padding:4px 10px}.status-strip{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:7px 11px;margin:0;background:var(--card);border:1px solid var(--line);border-radius:10px;font-size:12px;min-height:34px;overflow-wrap:anywhere}.status-strip .status{position:static;margin:0;flex:1;min-width:0;font-size:12px}.sync-state{font-size:12px;color:var(--muted);white-space:normal;overflow-wrap:anywhere}.sidebar{min-width:0}.toolbar{min-width:0;display:flex;flex-direction:column;gap:8px}.bar{margin:0;gap:6px}.bar button{min-height:36px;padding:6px 12px;margin:0;font-size:13px}.tabs{margin:0;border-radius:10px;padding:3px;gap:2px}.tabs button{min-height:38px;font-size:13px}.search{margin:0;padding:8px 12px;min-height:40px;border-radius:10px}.display-bar{margin:0;gap:5px}.view-switch{border-radius:9px}.view-switch button{min-height:30px}.view-switch button span:first-child{font-size:16px}.breadcrumb{display:flex;align-items:center;flex-wrap:wrap;gap:3px;margin:0 0 10px;color:var(--muted);font-size:13px;overflow-wrap:anywhere}.breadcrumb button{min-height:32px;padding:4px 8px;margin:0;font-size:13px;background:transparent;border:0;color:var(--accent)}.breadcrumb strong{color:var(--ink);max-width:100%;overflow-wrap:anywhere;padding:4px}.breadcrumb .count{margin-left:auto;color:var(--muted);font-size:12px}.workspace-content{min-width:0;min-height:150px}.panel{margin:0;border-radius:15px;padding:16px}.settings-panel{max-width:800px;width:100%;justify-self:center}.mode-grid{grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:8px;margin:0}.mode-grid .compact{border-radius:12px}.mode-grid .entry{min-height:94px;padding:10px 7px 7px;gap:5px}.mode-grid .entry-icon{width:36px;height:36px;border-radius:10px;font-size:18px}.mode-grid .entry-text strong{font-size:12px}.mode-grid .entry-menu summary{min-width:28px;min-height:28px}.mode-list .compact{margin:5px 0;padding:3px 8px}.mode-list .entry{padding:5px 6px;min-height:48px}.mode-list .entry-icon{width:36px;height:36px}.mode-compact .compact{margin:3px 0}.item{border-radius:10px}.entry-actions{z-index:12}.entry-menu[open]{z-index:6}.empty{padding:30px 10px}.search-count{font-size:13px;color:var(--muted)}\n@media(min-width:860px){main{padding:18px 24px}section{grid-template-columns:190px minmax(0,1fr);column-gap:22px;row-gap:12px}.workspace-head,.status-strip,.settings-panel{grid-column:1/-1}.sidebar{grid-column:1;grid-row:3 / span 2;position:sticky;top:12px}.tabs{display:flex;flex-direction:column;gap:4px;padding:7px}.tabs button{text-align:left;padding:10px 13px;min-height:42px}.toolbar{grid-column:2;grid-row:3;display:grid;grid-template-columns:minmax(200px,1fr) auto;align-items:center;gap:9px}.bar{grid-column:1/-1}.toolbar .search{grid-column:1}.display-bar{grid-column:2;justify-content:flex-end}.workspace-content{grid-column:2;grid-row:4}.mode-grid{grid-template-columns:repeat(auto-fill,minmax(114px,1fr));gap:10px}.mode-grid .entry{min-height:102px}.mode-grid .entry-icon{width:40px;height:40px}.settings-panel{grid-row:3}.workspace-head h1{font-size:25px}.status-strip{margin:0}}\n@media(max-width:500px){main{padding:max(8px,env(safe-area-inset-top)) 10px max(14px,env(safe-area-inset-bottom))}section{gap:7px}.workspace-head{padding:3px 1px}.workspace-head h1{font-size:20px}.workspace-head .brand,.workspace-head .brand svg{width:32px;height:32px}.status-strip{padding:5px 8px;gap:3px}.status-strip .status{font-size:11px}.sync-state{font-size:11px}.bar button{flex:1;min-height:36px;padding:7px 4px;font-size:12px}.tabs button{min-height:36px;font-size:12px}.display-bar{font-size:12px}.view-switch button{padding:4px 7px}.mode-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.mode-grid .entry{min-height:87px;padding:9px 4px 5px}.mode-grid .entry-icon{width:33px;height:33px}.mode-grid .entry-text strong{font-size:11px}.breadcrumb{margin-bottom:6px}.panel{padding:13px}.close-overlay{font-size:12px}}\n@media(max-width:340px){.mode-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}";
 const main=el('main',undefined,root),section=el('section',undefined,main),head=el('header',undefined,section);head.className='workspace-head';let closed=false;if(overlay){const close=el('button','✕ 关闭',head);close.type='button';close.className='close-overlay';close.addEventListener('click',e=>{if(!e.isTrusted)return;closed=true;document.removeEventListener('visibilitychange',onVisible);host.remove();});}const brand=el('div',undefined,head);brand.className='brand';head.prepend(brand);const ns='http://www.w3.org/2000/svg';const mark=document.createElementNS(ns,'svg');mark.setAttribute('viewBox','0 0 128 128');mark.setAttribute('width','48');mark.setAttribute('height','48');for(const [d,fill,stroke] of [['M38 26h52v72L64 82 38 98z','white','none'],['M49 51h29l-7-7m8 25H50l7 7','none','#3467ec']]){const path=document.createElementNS(ns,'path');path.setAttribute('d',d);path.setAttribute('fill',fill);path.setAttribute('stroke',stroke);path.setAttribute('stroke-width','6');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');mark.append(path);}brand.append(mark);const titleBox=el('div',undefined,head);titleBox.className='head-title';head.insertBefore(titleBox,head.querySelector('.close-overlay'));el('h1','我的书签',titleBox);el('small','Bookmark Sync',titleBox);const strip=el('div',undefined,section);strip.className='status-strip';const status=el('p','正在加载本机收藏夹…',strip);status.className='status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');const cloudStatus=el('span','',strip);cloudStatus.className='sync-state';cloudStatus.setAttribute('role','status');cloudStatus.setAttribute('aria-live','polite');
 const configBox=el('div',undefined,section), fields={};configBox.className='panel settings-panel';el('h2','同步中心',configBox);const existing=(await readGM('bdconfig',{}))||{};const profiles=(await readGM('syncProfiles',{}))||{};if(existing.uid)profiles[existing.provider==='onedrive'?'onedrive':'baidu']={...existing};const sourceSelect=el('select',undefined,configBox);sourceSelect.setAttribute('aria-label','同步服务');for(const [v,t] of [['onedrive','OneDrive · 应用专属目录'],['baidu','百度网盘 · 应用目录']]){const opt=el('option',t,sourceSelect);opt.value=v;}sourceSelect.value=existing.provider==='onedrive'?'onedrive':existing.uid?'baidu':'onedrive';const odFields=el('div',undefined,configBox);el('label','OneDrive 应用 Client ID',odFields);const odId=el('input',undefined,odFields);odId.autocomplete='off';odId.placeholder='Microsoft Entra Application (client) ID';odId.value=profiles.onedrive?.clientId||'';el('small','仅支持微软个人账号。首次注册公共客户端一次；配对的新设备自动带入应用 ID。授权仅访问应用专属文件夹，不访问其他网盘文件。',odFields);const baiduFields=el('div',undefined,configBox);let pairExpected=null,pairPrefs=null;
 for(const [k,label,def] of [['clientId','API Key / Client ID',''],['clientSecret','Secret Key',''],['dir','应用授权目录','/apps/BookmarkSync'],['code','百度授权码',''],['pass','同步密码（至少 8 字符）','']]){const fieldParent=k==='pass'?configBox:baiduFields;el('label',label,fieldParent);const inp=el('input',undefined,fieldParent);inp.type=['clientSecret','code','pass'].includes(k)?'password':'text';inp.autocomplete='off';inp.autocapitalize='off';inp.spellcheck=false;inp.value=['pass','code','clientSecret'].includes(k)?'':profiles.baidu?.[k]||def;if(k==='clientSecret'&&profiles.baidu?.clientSecret)inp.placeholder='已保存，留空沿用';fields[k]=inp;} const rememberLabel=el('label',undefined,configBox);const remember=el('input',undefined,rememberLabel);remember.type='checkbox';remember.style.cssText='width:auto;min-height:0';remember.checked=true;rememberLabel.append(' 记住同步密码（本机存储）');el('small','目录格式：/apps/开放平台产品名称，授权码在百度页面获取后粘贴。',baiduFields);function providerUI(){odFields.hidden=sourceSelect.value!=='onedrive';baiduFields.hidden=sourceSelect.value!=='baidu';}providerUI();sourceSelect.addEventListener('change',()=>{pairExpected=null;pairPrefs=null;providerUI();});
 let vault=null,doc=null,folder=ROOT_NODE_ID,view='bookmarks',busy=false,settingsOpen=true,openSameTab=Boolean(await readGM('openSameTab',false)),bookmarkView=await readGM('bookmarkView','grid');if(!['list','compact','grid'].includes(bookmarkView))bookmarkView='grid';
 const sidebar=el('aside',undefined,section);sidebar.className='sidebar';const tabs=el('nav',undefined,sidebar);tabs.className='tabs';tabs.setAttribute('aria-label','书签分类');const toolbar=el('div',undefined,section);toolbar.className='toolbar';const bar=el('div',undefined,toolbar);bar.className='bar';const search=el('input',undefined,toolbar);search.className='search';search.placeholder='搜索书签或网址';const displayBar=el('div',undefined,toolbar);displayBar.className='display-bar';const resultCount=el('span','',displayBar);const modes=el('div',undefined,displayBar);modes.className='view-switch';const modeButtons={};for(const [mode,label,icon] of [['list','列表','☰'],['compact','紧凑','≡'],['grid','宫格','▦']]){const b=el('button',undefined,modes);b.type='button';el('span',icon,b).setAttribute('aria-hidden','true');el('span',label,b);b.setAttribute('aria-label',label+'视图');modeButtons[mode]=b;b.addEventListener('click',async()=>{if(bookmarkView===mode)return;bookmarkView=mode;render();void saveDisplayPref({bookmarkView:mode});});}const list=el('div',undefined,section);list.className='workspace-content';const cloud=el('div',undefined,section);cloud.className='panel workspace-content';cloud.hidden=true;el('h2','云端与备份',cloud);const bd=el('div',undefined,cloud);bd.className='provider';const cloudProviderTitle=el('strong',cloudLabel(existing)+' · 加密双向同步',bd);el('p','选择 OneDrive 或百度网盘，云端仅保存加密文件。切换服务前会保留旧账户配置。',bd);const ic=el('div',undefined,cloud);ic.className='provider';el('strong','iCloud Drive · 加密文件手动同步',ic);el('p','通过系统文件选择器导入，或将导出的文件保存到 iCloud Drive。',ic);const cloudActions=el('div',undefined,cloud);cloudActions.className='bar';const feedback=el('p','填写配置后点击保存并同步。',configBox);feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');feedback.style.cssText='padding:12px;border:1px solid var(--line);border-radius:12px;overflow-wrap:anywhere';const tell=(message,kind='info')=>{const color=kind==='error'?'#d64545':kind==='success'?'#16865d':'var(--ink)';for(const target of [status,feedback]){target.textContent=message;target.style.color=color;}};const controls=()=>{configBox.hidden=!settingsOpen;toolbar.hidden=settingsOpen;sidebar.hidden=settingsOpen||!vault;bar.hidden=settingsOpen;tabs.hidden=settingsOpen||!vault;search.hidden=settingsOpen||!vault||view!=='bookmarks';displayBar.hidden=settingsOpen||!vault||view!=='bookmarks';for(const [k,b] of Object.entries(modeButtons))b.setAttribute('aria-pressed',String(k===bookmarkView));cloud.hidden=settingsOpen||!vault||view!=='cloud';list.hidden=settingsOpen||view==='cloud';};
 function navButton(parent,label,fn){const b=el('button',label,parent);b.type='button';b.addEventListener('click',e=>{if(e.isTrusted)fn();});return b;}
 function button(parent,label,fn,primary=false){const b=el('button',label,parent);b.type='button';if(primary)b.className='primary';b.addEventListener('click',e=>{if(!e.isTrusted)return;if(busy){tell('正在保存上一项操作，请稍后重试。');return;}busy=true;b.disabled=true;const original=b.textContent;b.textContent='处理中…';Promise.resolve().then(fn).catch(err=>{tell('操作失败：'+(err?.message||'未知错误'),'error');}).finally(()=>{busy=false;b.disabled=false;b.textContent=original;});});return b;}
 let showSequence=0;const show=async(msg)=>{const seq=++showSequence,active=vault;if(!active)return;const {state,next}=await active.withLocal(async()=>{const state=await active.get();return {state,next:await active.local(state)};});if(vault!==active||closed||seq!==showSequence)return;const changed=next!==doc;doc=next;tell((msg?msg+' · ':'')+`版本 ${doc?.revision??'—'} · ${state.pending?'待上传':'本机已保存'}`,msg?.startsWith('已保存')?'success':'info');if(changed||view==='history')render();};
 let cloudJob=null,cloudAgain=false,lastCloudCheck=0;
 function setCloud(message,kind='info'){cloudStatus.textContent=message;cloudStatus.style.color=kind==='error'?'#d64545':kind==='success'?'#16865d':'var(--muted)';}
 function sync({settings=true,again=false}={}){
   if(!vault)return Promise.reject(Error('请先解锁'));
   if(cloudJob){if(again)cloudAgain=true;return cloudJob;}
   const active=vault;setCloud('云端同步中…');if(settings)void syncPrefs(active).catch(e=>{if(!closed)feedback.textContent='设置同步失败：'+e.message;});
   cloudJob=(async()=>{try{do{cloudAgain=false;const before=await active.get();await active.sync();const after=await active.get();lastCloudCheck=Date.now();if(vault!==active)return;await show();setCloud(after.pending?'修改待上传':'已同步 '+new Date().toLocaleTimeString(),'success');if(before.pending||before.sha!==after.sha)void notifyLite('success');if(after.pending)cloudAgain=true;}while(cloudAgain&&!closed&&vault===active);}catch(e){setCloud('同步失败 · '+e.message,'error');cloudStatus.title=e.message;void notifyLite('failure');try{await show();}catch{}throw e;}})().finally(()=>{cloudJob=null;});return cloudJob;
 }
 async function mutate(fn){const active=vault;await active.edit(fn);if(vault!==active)return;await show('已保存到本机');void sync({settings:false,again:true}).catch(()=>{});}

 const authLink=el('a','获取百度授权码',baiduFields);authLink.href='https://openapi.baidu.com/';authLink.target='_blank';authLink.rel='noopener noreferrer';authLink.addEventListener('click',e=>{if(!fields.clientId.value.trim()){e.preventDefault();status.textContent='先填写 API Key';return;}authLink.href=bdUrl('https://openapi.baidu.com/oauth/2.0/authorize',{response_type:'code',client_id:fields.clientId.value.trim(),redirect_uri:'oob',scope:'basic,netdisk'});});

 async function activateCloud(cfg,pass,client,keep=true){
   if(pass.length<8)throw Error('密码至少 8 字符');
   if(cloudJob)await cloudJob.catch(()=>{});await prefsQueue.catch(()=>{});
   tell('正在验证 '+cloudLabel(cfg)+' 账号…');await client.verifyPrivateRepository();
   if(pairExpected&&(cfg.uid!==pairExpected.uid||cfg.clientId!==pairExpected.clientId))throw Error('当前授权的账号或应用与配对设备不一致');
   const old={...((await readGM('bdconfig'))||existing)},different=!!old.uid&&(old.uid!==cfg.uid||old.clientId!==cfg.clientId||old.dir!==cfg.dir);
   let actor=await readGM('actor');if(!actor){actor='userscript-'+crypto.randomUUID();await writeGM('actor',actor);}
   const next=new LiteVault(cfg,pass,actor);const cached=await next.local();
   tell('正在检查加密文件…');await client.ensureDirectory();const meta=await client.stat();if(pairExpected&&!meta)throw Error('配对目标的云端书签库不存在，请先在旧设备完成同步');let remote=null;if(meta)remote=await next.decode((await client.readFile(meta)).text);
   if(cached&&remote&&cached.vaultId!==remote.vaultId)throw Error('本机与云端书签库 ID 不一致，已停止切换');
   if(different){
     if(!confirm('切换同步服务？旧云端文件及本机备份将保留。若目标目录为空，将迁移旧书签库。'))throw Error('已取消切换');
     const oldPass=vault?.pass||await readGM('bdpass','')||pass;const previous=vault&&vault.client.config.uid===old.uid?vault:new LiteVault(old,oldPass,actor);
     let previousDoc=await previous.local();if(!previousDoc){const oldMeta=await previous.client.stat();if(oldMeta)previousDoc=await previous.decode((await previous.client.readFile(oldMeta)).text);}
     if(!previousDoc)throw Error('无法确认原书签库，请先同步旧服务或导出备份');
     if(remote&&remote.vaultId!==previousDoc.vaultId)throw Error('目标服务已有不同书签库，已停止切换；请先单独备份');
     if(!remote&&!cached){await next.save(previousDoc,true);await next.sync();}
     else if(cached&&cached.vaultId!==previousDoc.vaultId)throw Error('目标服务的本机缓存属于其他书签库，已停止切换');
     else if(remote){const combined=mergeDocuments(cached||previousDoc,mergeDocuments(previousDoc,remote));await next.save(combined,true);await next.sync();}else if(cached){await next.save(mergeDocuments(cached,previousDoc),true);await next.sync();}
     profiles[old.provider==='onedrive'?'onedrive':'baidu']=old;
   }
   if(!meta&&!await next.local()&&!nativePage){await next.save(createEmptyDocument({actorId:actor}),true);await next.sync();}
   Object.assign(cfg,next.client.config);profiles[cfg.provider==='onedrive'?'onedrive':'baidu']={...cfg};await writeGM('syncProfiles',profiles);
   await writeGM('bdconfig',cfg);await writeGM('bdpass',keep?pass:null);for(const k of Object.keys(existing))delete existing[k];Object.assign(existing,cfg);
   if(pairPrefs){await writeGM('bookmarkView',pairPrefs.bookmarkView);await writeGM('openSameTab',pairPrefs.openSameTab);bookmarkView=pairPrefs.bookmarkView;openSameTab=pairPrefs.openSameTab;}
   pairExpected=null;pairPrefs=null;vault=next;doc=null;folder=ROOT_NODE_ID;view='bookmarks';cloudProviderTitle.textContent=cloudLabel(cfg)+' · 加密双向同步';baiduLink.href=cfg.provider==='onedrive'?'https://onedrive.live.com/':'https://pan.baidu.com/';
   fields.pass.value='';fields.code.value='';fields.clientSecret.value='';settingsOpen=false;controls();
   if(nativePage&&keep){const r=await chrome.runtime.sendMessage({type:'SYNC_NOW'});if(!r?.ok)throw Error(r?.error||'原生书签同步失败');}
   await show();await sync(); 
 }
 async function connect(cfg,pass,code='',keep=true){if(pass.length<8)throw Error('密码至少 8 字符');if(!cfg.clientId||!cfg.clientSecret)throw Error('请填写应用 API Key 和 Secret Key');const client=new BaiduClient(cfg,gmFetch);if(code){tell('正在交换百度授权码…');await client.exchange({grant_type:'authorization_code',code,redirect_uri:'oob'});}else if(!cfg.accessToken&&!cfg.refreshToken)throw Error('请先获取百度授权码');await activateCloud(cfg,pass,client,keep);}
 const authBox=el('div',undefined,configBox);authBox.className='panel';authBox.hidden=true;const authCode=el('strong','',authBox);const authUrl=el('a','打开微软授权页面',authBox);authUrl.target='_blank';authUrl.rel='noopener noreferrer';el('small','请只在微软官方网页输入该授权码，授权后返回收藏夹等待连接。',authBox);let cancelOD=false;const cancelButton=el('button','取消授权',authBox);cancelButton.type='button';cancelButton.onclick=()=>{cancelOD=true;authBox.hidden=true;};
 async function connectOneDrive(cfg,pass,keep=true,force=false){if(pass.length<8)throw Error('密码至少 8 字符');const client=new OneDriveClient(cfg,cloudFetch);if(force||!cfg.refreshToken){cancelOD=false;const challenge=await client.beginDevice();authCode.textContent='微软设备授权码：'+challenge.userCode;authUrl.href=challenge.verificationUri;authBox.hidden=false;tell('请完成微软账号授权');try{await client.finishDevice(challenge,{cancelled:()=>cancelOD||closed});}finally{authBox.hidden=true;authCode.textContent='';authUrl.removeAttribute('href');}}await activateCloud(cfg,pass,client,keep);}
 function passForConnect(){return fields.pass.value||readGM('bdpass','');}
 button(configBox,'连接并同步',async()=>{const pass=await passForConnect();if(sourceSelect.value==='onedrive'){const clientId=odId.value.trim();const old=existing.provider==='onedrive'&&existing.clientId===clientId?existing:profiles.onedrive?.clientId===clientId?profiles.onedrive:{};const cfg={...old,provider:'onedrive',clientId,dir:'/approot'};if(pairExpected){delete cfg.refreshToken;delete cfg.accessToken;cfg.uid=pairExpected.uid;}await connectOneDrive(cfg,pass||'',remember.checked);return;}const clientId=fields.clientId.value.trim(),dir=fields.dir.value.trim(),old=existing.provider!=='onedrive'&&existing.clientId===clientId?existing:profiles.baidu?.clientId===clientId?profiles.baidu:{};const cfg={...old,provider:'baidu',clientId,clientSecret:fields.clientSecret.value.trim()||old.clientSecret||'',dir};if(pairExpected){delete cfg.refreshToken;delete cfg.accessToken;cfg.uid=pairExpected.uid;}await connect(cfg,pass||'',fields.code.value.trim(),remember.checked);},true);
 button(odFields,'重新授权 OneDrive',async()=>{const pass=await passForConnect();await connectOneDrive({provider:'onedrive',clientId:odId.value.trim(),dir:'/approot',...(pairExpected?{uid:pairExpected.uid}:{})},pass||'',remember.checked,true);});

 button(configBox,'退出账号 / 忘记密码',async()=>{if(!confirm('清除本机授权和记住的密码？云端文件及本地加密备份不会删除。'))return;if(cloudJob)await cloudJob.catch(()=>{});await prefsQueue.catch(()=>{});await writeGM('bdconfig',null);await writeGM('bdpass',null);await writeGM('syncProfiles',null);location.reload();});
 const back=el('button','‹ 返回书签',configBox);back.type='button';configBox.prepend(back);back.addEventListener('click',async()=>{settingsOpen=false;fields.pass.value='';fields.code.value='';fields.clientSecret.value='';if(!vault){const pass=await readGM('bdpass');const cfg=await readGM('bdconfig');if(pass&&cfg?.uid){const actor=await readGM('actor');if(actor){try{const cached=new LiteVault(cfg,pass,actor);doc=await cached.local();vault=cached;}catch(e){tell('本机书签加载失败：'+e.message,'error');}}}}render();main.scrollTop=0;});
 const prefLabel=el('label','打开书签方式',configBox),pref=el('select',undefined,configBox);for(const [v,t] of [['new','新标签页（保留书签后台）'],['same','当前标签页']]){const opt=el('option',t,pref);opt.value=v;}pref.value=openSameTab?'same':'new';if(nativePage){pref.value='new';pref.disabled=true;el('small','Edge 扩展管理页始终在新标签页打开网站。',configBox);}else pref.addEventListener('change',async()=>{openSameTab=pref.value==='same';void saveDisplayPref({openSameTab});});
 navButton(bar,'插件设置',()=>{settingsOpen=true;fields.pass.value='';controls();main.scrollTop=0;});
if(nativePage){el('h2','电脑自动同步',configBox);const policy=await readGM('edgeAutoSync',{});const row=el('label',undefined,configBox),enabled=el('input',undefined,row);enabled.type='checkbox';enabled.style.cssText='width:auto;min-height:0';enabled.checked=policy?.enabled!==false;row.append(' 启用后台自动同步');el('label','检查云端更新的时间间隔',configBox);const interval=el('select',undefined,configBox);for(const n of [1,2,5,10,15,30,60]){const option=el('option',n+' 分钟'+(n===5?'（默认）':''),interval);option.value=String(n);}interval.value=[1,2,5,10,15,30,60].includes(Number(policy?.minutes))?String(policy.minutes):'5';interval.disabled=!enabled.checked;el('small','Edge 运行时自动检查手机端更新。电脑书签修改后约 30 秒同步；无变化不上传。关闭自动同步后仍可手动同步。此设置仅适用于本机。',configBox);const saveAuto=async()=>{interval.disabled=!enabled.checked;const r=await chrome.runtime.sendMessage({type:'SET_AUTO_SYNC',policy:{enabled:enabled.checked,minutes:Number(interval.value)}});if(!r?.ok)throw Error(r?.error||'保存自动同步设置失败');tell(enabled.checked?'自动同步已启用 · 每 '+interval.value+' 分钟检查':'自动同步已关闭','success');};enabled.addEventListener('change',()=>saveAuto().catch(e=>tell(e.message,'error')));interval.addEventListener('change',()=>saveAuto().catch(e=>tell(e.message,'error')));button(configBox,'保存自动同步设置',saveAuto);}
 if(!nativePage){el('h2','手机快捷入口',configBox);const row=el('label',undefined,configBox),toggle=el('input',undefined,row);toggle.type='checkbox';toggle.style.cssText='width:auto;min-height:0';toggle.checked=await readGM('mobileLauncher',true)!==false;row.append(' 在网页右侧显示收藏夹悬浮按钮');el('small','点击后直接在当前 HTTPS 网页打开本地收藏夹，关闭即可返回。设置在重新加载网页后生效。',configBox);toggle.addEventListener('change',async()=>{try{await writeGM('mobileLauncher',toggle.checked);tell('悬浮入口设置已保存','success');}catch(e){tell('保存失败：'+e.message,'error');}});}
 const savedBot=(await readGM('feishu',{}))||{};const settingsRow=el('label',undefined,configBox),settingsCheck=el('input',undefined,settingsRow);settingsCheck.type='checkbox';settingsCheck.style.cssText='width:auto;min-height:0';settingsCheck.checked=await readGM('settingsSyncEnabled',true)!==false;settingsRow.append(' 同步软件设置');el('small','使用相同加密密码同步飞书配置、通知开关及书签打开方式。百度授权和密码仅保留本机。',configBox);el('h2','飞书同步通知',configBox);const botFields={};for(const [k,label,checked] of [['enabled','启用飞书机器人',false],['success','同步成功时通知',true],['failure','同步失败时通知',true]]){const row=el('label',undefined,configBox),i=el('input',undefined,row);i.type='checkbox';i.style.cssText='width:auto;min-height:0';i.checked=savedBot[k]??checked;row.append(' '+label);botFields[k]=i;}for(const [k,label] of [['webhook','机器人 Webhook'],['secret','签名密钥（选填）']]){el('label',label,configBox);const i=el('input',undefined,configBox);i.type='password';i.autocomplete='off';i.placeholder=savedBot[k]?'已保存，留空沿用':label;botFields[k]=i;}el('small','仅发送同步状态、设备类型和时间，不发送书签网址、密码或网盘凭据。未变化不通知。',configBox);
 let prefsQueue=Promise.resolve(),prefsGeneration=0,localPrefsQueue=Promise.resolve();
 function saveDisplayPref(patch){const job=localPrefsQueue.then(async()=>{for(const [key,value] of Object.entries(patch))await writeGM(key,value);});localPrefsQueue=job.catch(()=>{});const generation=++prefsGeneration;void job.then(()=>{if(vault)return syncPrefs(vault,patch,generation);}).catch(async e=>{if(generation===prefsGeneration){try{await job;for(const [key,value] of Object.entries(patch))await writeGM(key,value);}catch{}if(!closed)feedback.textContent='偏好已切换，设置保存或同步失败：'+e.message;}});return job;}
 function syncPrefs(active=vault,patch=null,generation=patch?++prefsGeneration:prefsGeneration){if(!active)return Promise.resolve();const job=prefsQueue.then(()=>syncPrefsNow(active,patch,generation));prefsQueue=job.catch(()=>{});return job;}
 async function syncPrefsNow(active,patch,generation){const client=makeCloudClient(active.client.config,cloudFetch,async c=>{const saved=await readGM('bdconfig');if(saved?.uid===c.uid&&saved?.clientId===c.clientId)await writeGM('bdconfig',c);},'settings.enc.json');const result=await syncSettings({client,pass:active.pass,actor:active.actor,read:readGM,write:writeGM,patch});if(generation!==prefsGeneration||closed)return result;const b=(await readGM('feishu',{}))||{};if(generation!==prefsGeneration||closed)return result;for(const k of Object.keys(savedBot))delete savedBot[k];Object.assign(savedBot,b);if(!settingsOpen||patch){for(const k of ['enabled','success','failure'])botFields[k].checked=b[k]??(k!=='enabled');for(const k of ['webhook','secret']){botFields[k].value='';botFields[k].placeholder=b[k]?'已保存，留空沿用':k==='webhook'?'机器人 Webhook':'签名密钥（选填）';}}const nextOpen=Boolean(await readGM('openSameTab',false));const mode=await readGM('bookmarkView','grid');if(generation!==prefsGeneration||closed)return result;const nextMode=['list','compact','grid'].includes(mode)?mode:'grid',changed=nextOpen!==openSameTab||nextMode!==bookmarkView;openSameTab=nextOpen;if(!nativePage)pref.value=openSameTab?'same':'new';bookmarkView=nextMode;if(changed)render();return result;}
 settingsCheck.addEventListener('change',async()=>{try{await writeGM('settingsSyncEnabled',settingsCheck.checked);if(settingsCheck.checked&&vault)await syncPrefs();tell(settingsCheck.checked?'已启用设置同步':'已关闭本机设置同步','success');}catch(e){tell('设置同步失败：'+e.message,'error');}});
 button(configBox,'立即同步软件设置',async()=>{if(!vault)throw Error('请先连接同步服务');await syncPrefs();tell('软件设置同步完成','success');});
 const botConfig=()=>({enabled:botFields.enabled.checked,success:botFields.success.checked,failure:botFields.failure.checked,webhook:botFields.webhook.value.trim()||savedBot.webhook||'',secret:botFields.secret.value.trim()||savedBot.secret||''});
 button(configBox,'保存通知设置',async()=>{const c=botConfig();if(c.enabled&&!validFeishuHook(c.webhook))throw Error('请填写有效的飞书机器人 Webhook');await writeGM('feishu',c);const changed={};for(const k of Object.keys(c))if(c[k]!==savedBot[k])changed['feishu.'+k]=c[k];Object.assign(savedBot,c);if(vault)await syncPrefs(vault,changed);botFields.webhook.value='';botFields.secret.value='';tell('飞书通知设置已保存','success');});
 button(configBox,'发送测试通知',async()=>{const c=botConfig();await sendFeishu({...c,enabled:true},'test',nativePage?'Edge':'Safari / Stay',liteFeishuTransport);tell('飞书测试通知发送成功','success');});
 button(configBox,'清除机器人配置',async()=>{if(!confirm('清除本机飞书机器人配置？'))return;await writeGM('feishu',null);if(vault)await syncPrefs(vault,{'feishu.enabled':false,'feishu.success':true,'feishu.failure':true,'feishu.webhook':'','feishu.secret':''});for(const k of Object.keys(savedBot))delete savedBot[k];botFields.enabled.checked=false;botFields.webhook.value=botFields.secret.value='';botFields.webhook.placeholder='机器人 Webhook';botFields.secret.placeholder='签名密钥（选填）';tell('已清除飞书配置','success');});
 async function notifyLite(kind,detail=''){try{await sendFeishu(await readGM('feishu'),kind,nativePage?'Edge 管理器':'Safari / Stay',liteFeishuTransport,detail);}catch(e){feedback.textContent='飞书通知失败（不影响书签同步）：'+e.message;}}
 button(cloudActions,'导入加密文件',async()=>{if(!vault)throw new Error('请先解锁');file.click();});
 const file=el('input',undefined,section);file.type='file';file.accept='.json,application/json';file.hidden=true;file.addEventListener('change',async()=>{if(!vault||busy||!file.files[0])return;busy=true;try{if(file.files[0].size>1000000)throw new Error('文件超过 1 MB');const text=await file.files[0].text();try{await vault.importEncrypted(text);}catch(e){const old=prompt('如为旧版备份，请输入原加密密码（取消则停止）');if(old===null)throw e;await vault.importEncrypted(text,old);}await show('已合并导入文件');void sync({settings:false,again:true}).catch(()=>{});}catch(e){status.textContent=e.message;}finally{file.value='';busy=false;}});
 button(cloudActions,'导出加密文件',async()=>{if(!vault)throw new Error('请先解锁');const blob=new Blob([await vault.exportEncrypted()],{type:'application/json'});const url=URL.createObjectURL(blob);const a=el('a','下载加密书签',cloudActions);a.href=url;a.download='shared-v2.enc.json';a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},30000);});
 const syncButton=navButton(bar,'↻ 同步',()=>{if(!vault){tell('请先解锁','error');return;}void sync().catch(()=>{});});syncButton.className='primary';
 for(const [v,t] of [['bookmarks','书签'],['trash','回收站'],['conflicts','冲突'],['history','历史'],['cloud','云端']]){const tab=navButton(tabs,t,()=>{if(!vault)return;if(view===v)return;view=v;render();main.scrollTop=0;});tab.dataset.view=v;} const baiduLink=el('a','打开当前网盘',bd);baiduLink.href=existing.provider==='onedrive'?'https://onedrive.live.com/':'https://pan.baidu.com/';baiduLink.target='_blank';baiduLink.rel='noopener noreferrer';
 button(bar,'＋ 添加书签',async()=>{if(!doc)throw new Error('请先同步');const parentId=folder;const url=prompt('网址（https://）');if(url===null)return;if(!isSafeToOpenBookmarkUrl(url))throw new Error('仅允许 HTTP(S) 网址');const title=prompt('标题',url);if(title===null)return;await mutate((d,actorId)=>addBookmark(d,{title,url,parentId,order:nextOrder(d,parentId),actorId}));});
 button(bar,'＋ 文件夹',async()=>{if(!doc)throw new Error('请先同步');const parentId=folder;const title=prompt('文件夹名称');if(!title)return;await mutate((d,actorId)=>addFolder(d,{title,parentId,order:nextOrder(d,parentId),actorId}));});
 function nextOrder(d,id){return Math.max(-1,...Object.values(d.nodes).filter(n=>n.parentId===id).map(n=>n.order||0))+1;}
 function visible(n){const seen=new Set();while(n){if(n.deleted||seen.has(n.id))return false;if(n.id===ROOT_NODE_ID)return true;seen.add(n.id);n=doc.nodes[n.parentId];}return false;}
 let indexedDoc=null,childrenIndex=new Map(),visibleIndex=[];function indexFolders(){if(indexedDoc===doc)return;indexedDoc=doc;childrenIndex=new Map();visibleIndex=[];for(const n of Object.values(doc.nodes)){if(n.id===ROOT_NODE_ID||!visible(n))continue;visibleIndex.push(n);if(!childrenIndex.has(n.parentId))childrenIndex.set(n.parentId,[]);childrenIndex.get(n.parentId).push(n);}for(const children of childrenIndex.values())children.sort((a,b)=>(a.order||0)-(b.order||0));}
 let renderSequence=0;function render(){const sequence=++renderSequence;list.className='workspace-content';controls();for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab.dataset.view===view));list.replaceChildren();if(settingsOpen||view==='cloud')return;if(!doc||!vault){el('p','尚未加载书签，请进入插件设置连接同步服务。',list);return;}indexFolders();if(!doc.nodes[folder]||!visible(doc.nodes[folder]))folder=ROOT_NODE_ID;
 if(view==='history'){const active=vault;active.get().then(s=>{if(view!=='history'||vault!==active||sequence!==renderSequence||settingsOpen)return;for(const h of [...s.history].reverse()){const r=el('div',undefined,list);r.className='item';el('p',`${h.time} · r${h.revision}`,r);button(r,'恢复此版本',async()=>{if(!confirm('恢复将生成新版本，并可能删除之后新增的书签。继续？'))return;await sync({settings:false});await vault.restore(h.id);await show('已建立恢复版本');void sync({settings:false,again:true}).catch(()=>{});});}if(!s.history.length)el('p','暂无恢复点',list);});return;}
 if(view==='conflicts'){for(const c of doc.conflicts.filter(c=>!c.resolved)){const r=el('div',undefined,list);r.className='item';el('strong',`${doc.nodes[c.nodeId]?.title||c.nodeId} · ${c.field}`,r);el('p',`当前：${JSON.stringify(c.winner)}\n另一版本：${JSON.stringify(c.loser)}`,r);for(const [choice,label] of [['winner','保留当前'],['loser','采用另一版本']])button(r,label,()=>mutate((d,actorId)=>resolveConflict(d,c.key,choice,{actorId})));}if(!list.children.length)el('p','暂无冲突',list);return;}
 if(view==='bookmarks'){const nav=el('nav',undefined,list);nav.className='breadcrumb';nav.setAttribute('aria-label','文件夹路径');const path=[],seen=new Set();let current=doc.nodes[folder];while(current&&!seen.has(current.id)){path.unshift(current);seen.add(current.id);current=doc.nodes[current.parentId];}for(const [i,n] of path.entries()){if(i)el('span','›',nav);const name=n.id===ROOT_NODE_ID?'全部书签':n.title;if(n.id===folder)el('strong',name,nav);else navButton(nav,name,()=>{folder=n.id;search.value='';render();main.scrollTop=0;});}}

 const q=view==='bookmarks'?search.value.trim().toLowerCase():'';const rows=view==='trash'?listDeletedNodes(doc).sort((a,b)=>(a.order||0)-(b.order||0)):q?visibleIndex.filter(n=>`${n.title} ${n.url||''}`.toLowerCase().includes(q)).sort((a,b)=>(a.order||0)-(b.order||0)):childrenIndex.get(folder)||[];
 resultCount.textContent=rows.length+' 项'+(q?' · 搜索结果':'');const collection=el('div',undefined,list);collection.className=view==='bookmarks'?'bookmark-collection mode-'+bookmarkView:'bookmark-collection';const batchSize=80;let offset=0;const more=el('button','加载更多',list);more.type='button';function appendBatch(){const end=Math.min(offset+batchSize,rows.length);for(const n of rows.slice(offset,end)){const r=el('div',undefined,collection);r.className='item';if(view==='trash'){el('strong',(n.type==='folder'?'📁 ':'')+(n.title||n.url),r);if(n.url)el('small',n.url,r);button(r,'恢复',()=>mutate((d,actorId)=>restoreNode(d,n.id,{actorId})));continue;}
 r.classList.add('compact');const valid=n.type==='bookmark'&&isSafeToOpenBookmarkUrl(n.url);const entry=el(n.type==='folder'?'button':valid?'a':'div',undefined,r);entry.className='entry';if(valid){entry.href=n.url;entry.target=nativePage||!openSameTab?'_blank':'_self';entry.rel='noopener noreferrer';}if(n.type==='folder'){entry.type='button';entry.addEventListener('click',()=>{folder=n.id;search.value='';render();main.scrollTop=0;});}
 const symbol=el('span',undefined,entry);symbol.className='entry-icon';symbol.setAttribute('aria-hidden','true');if(n.type==='folder'){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','26');svg.setAttribute('height','26');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z');path.setAttribute('fill','currentColor');svg.append(path);symbol.append(svg);symbol.classList.add('folder-icon');}else{let domain='';try{domain=new URL(n.url).hostname.replace(/^www\./,'');}catch{}const source=domain||n.title||'↗';symbol.textContent=Array.from(source)[0]?.toUpperCase()||'↗';const hue=Array.from(source).reduce((a,c)=>(a*31+c.codePointAt(0))%360,0);symbol.style.background='hsl('+hue+' 56% 48%)';symbol.style.color='#fff';}const content=el('span',undefined,entry);content.className='entry-text';el('strong',n.title||n.url||'未命名',content);if(n.url){const detail=el('small',n.url,content);detail.title=n.url;}if(n.type==='folder')el('small','文件夹',content);el('span',n.type==='folder'?'›':'',entry).className='chevron';
 const menu=el('details',undefined,r);menu.className='entry-menu';const summary=el('summary','⋯',menu);summary.setAttribute('aria-label','书签操作');const actions=el('div',undefined,menu);actions.className='entry-actions';
 button(actions,'编辑',async()=>{const title=prompt('标题',n.title);if(title===null)return;const url=n.type==='bookmark'?prompt('网址',n.url):null;if(n.type==='bookmark'&&(url===null||!isSafeToOpenBookmarkUrl(url)))return;await mutate((d,actorId)=>{let next=updateNodeField(d,n.id,'title',title,{actorId});if(url!==null&&url!==n.url)next=updateNodeField(next,n.id,'url',url,{actorId});return next;});});
 button(actions,'删除',async()=>{if(confirm('移入回收站？文件夹会包含子项。'))await mutate((d,actorId)=>deleteNode(d,n.id,{actorId}));});}
 offset=end;more.hidden=offset>=rows.length;more.textContent='加载更多（'+offset+'/'+rows.length+'）';}more.addEventListener('click',e=>{if(e.isTrusted)appendBatch();});appendBatch();if(!rows.length)el('p',q?'未找到匹配的书签':view==='trash'?'回收站为空':'此文件夹尚无书签',list).className='empty';
 }

 const pairingPanel=el('div',undefined,configBox);pairingPanel.className='provider';el('h2','设备配对',pairingPanel);el('small','在旧设备生成加密二维码，新设备用系统相机扫描并打开收藏夹页面；也可以粘贴链接。有效期 10 分钟，使用原同步密码解锁，不传输网盘令牌。',pairingPanel);
 const pairingOutput=el('div',undefined,pairingPanel);pairingOutput.hidden=true;const qrCanvas=el('canvas',undefined,pairingOutput);qrCanvas.style.cssText='display:block;max-width:100%;width:min(320px,100%);height:auto;margin:12px auto;background:white;image-rendering:pixelated';const pairLink=el('textarea',undefined,pairingOutput);pairLink.readOnly=true;pairLink.style.cssText='width:100%;height:64px;resize:vertical;font:12px monospace;overflow-wrap:anywhere';const copyPair=el('button','复制配对链接',pairingOutput);copyPair.type='button';copyPair.onclick=async()=>{try{await navigator.clipboard.writeText(pairLink.value);tell('已复制加密配对链接','success');}catch{pairLink.focus();pairLink.select();tell('请手动复制配对链接');}};
 let pairTimer=null;button(pairingPanel,'生成配对二维码',async()=>{const cfg=vault?.client.config||await readGM('bdconfig');const pass=vault?.pass||await readGM('bdpass','')||fields.pass.value;if(!pass||pass.length<8)throw Error('请先解锁原同步密码');const token=await makePairing(cfg,pass,{bookmarkView,openSameTab});const url=PAIR_BASE+token;if(url.length>2800)throw Error('配对配置过长，无法生成二维码');const qr=pairingQR(url),n=qr.getModuleCount(),scale=5;qrCanvas.width=qrCanvas.height=(n+8)*scale;const ctx=qrCanvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,qrCanvas.width,qrCanvas.height);ctx.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);pairLink.value=url;pairingOutput.hidden=false;clearTimeout(pairTimer);pairTimer=setTimeout(()=>{pairingOutput.hidden=true;pairLink.value='';qrCanvas.width=qrCanvas.height=0;},600000);tell('配对二维码已生成，10 分钟内有效','success');});
 el('label','新设备：粘贴配对链接或配对码',pairingPanel);const pairInput=el('textarea',undefined,pairingPanel);pairInput.placeholder='扫描链接或粘贴配对码';pairInput.autocomplete='off';pairInput.spellcheck=false;pairInput.style.cssText='width:100%;height:70px;resize:vertical;overflow-wrap:anywhere';if(incomingPair)pairInput.value=incomingPair;
 el('label','原书签库同步密码',pairingPanel);const pairPassword=el('input',undefined,pairingPanel);pairPassword.type='password';pairPassword.autocomplete='off';pairPassword.placeholder='用于解密设备配对配置';
 async function applyPair(){const pass=pairPassword.value;if(pass.length<8)throw Error('请输入原书签库同步密码');const p=await readPairing(pairInput.value,pass);if(!confirm('确认接入旧设备的 '+cloudLabel(p.config)+' 书签库？将使用相同的同步密码并独立授权当前设备。'))return;pairExpected=p.config;pairPrefs=p.prefs;sourceSelect.value=p.config.provider;providerUI();fields.pass.value=pass;pairPassword.value='';pairInput.value='';
   if(p.config.provider==='onedrive'){odId.value=p.config.clientId;await connectOneDrive({...p.config},pass,remember.checked,true);}
   else{fields.clientId.value=p.config.clientId;fields.clientSecret.value=p.config.clientSecret;fields.dir.value=p.config.dir;fields.code.value='';tell('配对配置已解密，请点击获取百度授权码，完成授权后连接并同步。','success');}
 }
 button(pairingPanel,'确认配对并授权',applyPair,true);
 if(typeof BarcodeDetector==='function'){const imageInput=el('input',undefined,pairingPanel);imageInput.type='file';imageInput.accept='image/*';imageInput.setAttribute('aria-label','扫描配对二维码图片');imageInput.addEventListener('change',async()=>{const f=imageInput.files?.[0];if(!f)return;let bitmap;try{if(f.size>10000000)throw Error('二维码图片超过 10 MB');bitmap=await createImageBitmap(f);const codes=await new BarcodeDetector({formats:['qr_code']}).detect(bitmap);if(!codes.length)throw Error('未识别二维码，请粘贴配对链接');const code=codes.find(c=>String(c.rawValue).startsWith(PAIR_BASE));if(!code)throw Error('不是 Bookmark Sync 配对二维码');pairInput.value=code.rawValue;tell('二维码已识别，请输入同步密码确认配对。','success');}catch(e){tell(e.message,'error');}finally{bitmap?.close();imageInput.value='';}});}
 if(incomingPair){tell('已收到加密配对链接，请输入原同步密码并确认授权。');setTimeout(()=>pairingPanel.scrollIntoView({block:'start'}),0);}

 controls();let searchTimer;search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{if(view==='bookmarks'&&!settingsOpen)render();},90);});const remembered=await readGM('bdpass');if(remembered&&existing.clientId&&location.hash!=='#settings'&&!incomingPair){busy=true;tell('正在读取本机收藏夹…');(async()=>{if(existing.uid){const actor=await readGM('actor');if(actor){const cached=new LiteVault({...existing},remembered,actor);const local=await cached.local();if(local){vault=cached;doc=local;settingsOpen=false;controls();render();tell('已加载本机书签');busy=false;void sync().catch(()=>{});return;}}}if(existing.provider==='onedrive')await connectOneDrive({...existing},remembered);else await connect({...existing},remembered);})().catch(e=>{tell('自动同步失败：'+e.message,'error');}).finally(()=>busy=false);}
 if(!incomingPair&&(!remembered||!existing.clientId||location.hash==='#settings'))tell('请连接同步服务或返回本机书签');
 function onVisible(){if(!closed&&!document.hidden&&vault&&!busy&&!settingsOpen&&Date.now()-lastCloudCheck>30000){void sync().catch(()=>{});}}
 document.addEventListener('visibilitychange',onVisible);
}

startLite().catch(e=>console.error("Bookmark Sync:",e.message));
})();
