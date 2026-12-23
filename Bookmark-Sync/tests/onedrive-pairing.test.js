import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {OneDriveClient,OneDriveConflictError,OD_SCOPE,odAllowed} from '../edge/providers/onedrive-client.js';
const id='12345678-1234-1234-1234-123456789abc',pass='strong-test-password';
const response=(status,body)=>({status,ok:status>=200&&status<300,text:async()=>typeof body==='string'?body:JSON.stringify(body)});
test('OneDrive restricts app scope and file paths, checks etag and never forwards token to download',async()=>{
 let current=null,requests=[];
 const cfg={provider:'onedrive',clientId:id,accessToken:'token',refreshToken:'refresh',expiresAt:Date.now()+600000};
 const c=new OneDriveClient(cfg,async(url,opts={})=>{
   requests.push({url,opts});
   if(url.includes('/special/approot'))return response(200,{id:'root',folder:{}});
   if(url.startsWith('https://test.files.1drv.com'))return response(200,current.text);
   if(opts.method==='PUT'){if(current&&opts.headers['If-Match']!==current.eTag)return response(412,{});current={id:'file',eTag:'"v'+(requests.length)+'"',size:opts.body.length,file:{},text:opts.body,'@microsoft.graph.downloadUrl':'https://test.files.1drv.com/file'};return response(200,current);}
   if(url.includes('/items/root:/bookmarks.enc.json:'))return current?response(200,current):response(404,{});
   throw Error('unexpected request');
 });
 await c.verifyPrivateRepository();assert.equal(cfg.uid,'onedrive:root');
 assert.equal(await c.stat(),null);const first=await c.writeFile('ciphertext');
 assert.equal((await c.readFile()).text,'ciphertext');
 await assert.rejects(c.writeFile('changed',{sha:'bad'}),OneDriveConflictError);
 await c.writeFile('changed',{sha:first.sha});
 assert(requests.find(r=>r.url.startsWith('https://test.files.1drv.com')).opts.headers===undefined);
 assert(requests.every(r=>odAllowed(r.url)));
 assert(OD_SCOPE.includes('Files.ReadWrite.AppFolder')&&!OD_SCOPE.includes('Files.ReadWrite.All'));
 await assert.rejects(c.acceptToken({scope:'Files.ReadWrite Files.ReadWrite.AppFolder',access_token:'x',refresh_token:'y'}),/授权范围/);
});
test('Device authorization and refresh only ask for app-folder permission',async()=>{
 const cfg={provider:'onedrive',clientId:id};
 const requests=[];
 const c=new OneDriveClient(cfg,async(url,opt)=>{requests.push({url,opt});return url.endsWith('/devicecode')?response(200,{device_code:'opaque',user_code:'CODE',verification_uri:'https://microsoft.com/devicelogin',expires_in:900,interval:5}):response(200,{scope:'Files.ReadWrite.AppFolder',access_token:'token',refresh_token:'refresh',expires_in:3600});});
 const challenge=await c.beginDevice();assert.equal(challenge.userCode,'CODE');assert.equal(new URLSearchParams(requests[0].opt.body).get('scope'),OD_SCOPE);
 await c.acceptToken({scope:'Files.ReadWrite.AppFolder',access_token:'t',refresh_token:'r',expires_in:1});
 await c.token(true);assert.equal(new URLSearchParams(requests.at(-1).opt.body).get('scope'),OD_SCOPE);
});
test('Encrypted pairing excludes tokens/password, checks expiry and supports offline QR',async()=>{
 const source=fs.readFileSync(new URL('../Bookmark-Sync.user.js',import.meta.url),'utf8').replace('startLite().catch(e=>console.error("Bookmark Sync:",e.message));','globalThis._test={makePairing,readPairing,pairingQR,PAIR_BASE};');
 const ctx=vm.createContext({crypto:globalThis.crypto,URL,URLSearchParams,TextEncoder,TextDecoder,Uint8Array,ArrayBuffer,btoa,atob,structuredClone,setTimeout,clearTimeout,console});
 vm.runInContext(source,ctx);
 const {makePairing,readPairing,pairingQR,PAIR_BASE}=ctx._test;
 const now=Date.now(),cfg={provider:'onedrive',clientId:id,uid:'onedrive:root',accessToken:'super-secret-access',refreshToken:'super-secret-refresh'};
 const token=await makePairing(cfg,pass,{bookmarkView:'compact',openSameTab:true},now);
 const decoded=await readPairing(PAIR_BASE+token,pass,now+30000);
 assert.equal(decoded.config.clientId,id);assert.equal(decoded.config.uid,cfg.uid);assert.equal(decoded.prefs.bookmarkView,'compact');
 assert(!('accessToken' in decoded.config)&&!('refreshToken' in decoded.config)&&!('pass' in decoded));
 await assert.rejects(readPairing(token,'incorrect-password',now));
 await assert.rejects(readPairing(token,pass,now+600001),/过期/);
 const qr=pairingQR(PAIR_BASE+token);assert(qr.getModuleCount()>21);assert(qr.isDark(0,0));
 const bd=await makePairing({clientId:'baidu-id',clientSecret:'secret',dir:'/apps/BookmarkSync',uid:'123',accessToken:'access',refreshToken:'refresh'},pass,{bookmarkView:'grid'},now);
 const imported=await readPairing(bd,pass,now);assert.equal(imported.config.clientSecret,'secret');assert(!('refreshToken' in imported.config));
});
