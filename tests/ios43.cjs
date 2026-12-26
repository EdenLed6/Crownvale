'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const read=f=>fs.readFileSync(path.join(__dirname,'..','ios',f),'utf8');
const {dest,out}=require('../ios/prepare.cjs')();
const native=read('Crownvale.swift'),project=read('Crownvale.xcodeproj/project.pbxproj'),bridge=read('Checkpoint.js');
assert(!/didFinish navigation:[^{]+\{\s*recovering = false/.test(native),'Rapid process failures after navigation could restart indefinitely');
assert(native.includes("document.getElementById('boot')"),'Need to check actual game startup after a completed file navigation');
for(const file of ['Crownvale.swift','GameWeb','Assets.xcassets','Checkpoint.js','Info.plist','PrivacyInfo.xcprivacy']){
 assert(project.includes('path = '+file+';'),file);
}
for(const token of ['.default()', 'loadFileURL(', 'message.frameInfo.isMainFrame','message.frameInfo.request.url?.isFileURL','window.crownPause','window.crownResume','webViewWebContentProcessDidTerminate','options: .atomic'])assert(native.includes(token),token);
const icon=fs.readFileSync(path.join(__dirname,'../ios/Assets.xcassets/AppIcon.appiconset/Crownvale.png'));
assert.deepEqual([icon.readUInt32BE(16),icon.readUInt32BE(20),icon[25]],[1024,1024,2]);
const root=pathToFileURL(path.join(dest,'index.html')).href;
const index=out.get('index.html');assert(index.includes("connect-src 'none'"));
assert(!index.includes('game.webmanifest')&&!index.includes('http:')&&!index.includes('https:'));
const clips=JSON.parse(out.get('audio.js').match(/const localClips=(\{.*\});/)[1]);
for(const [name,data] of Object.entries(clips)){
 assert.deepEqual(fs.readFileSync(path.join(__dirname,'../web',name+'.mp3')),Buffer.from(data,'base64'));
}
for(const [name,data] of out)assert.deepEqual(fs.readFileSync(path.join(dest,name)),Buffer.from(data));
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const errors=[],requests=[];
  const launch=async cache=>{
   const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
   await page.context().setOffline(true);
   page.on('request',r=>{if(!/^(file:|data:|blob:)/.test(r.url()))requests.push(r.url())});
   page.on('pageerror',err=>errors.push(err.message));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))});
   await page.addInitScript({content:"window.sent=[];window.webkit={messageHandlers:{checkpoint:{postMessage:data=>window.sent.push(data)}}};"+bridge.replace('__CROWN_CHECKPOINT__',Buffer.from(cache).toString('base64'))});
   await page.goto(root);await page.evaluate('document.fonts.ready');
   assert.deepEqual(errors,[]);assert.equal(await page.locator('#boot').count(),0);
   return page;
  };
  const p=await launch('');
  const initial=await p.evaluate(`state.chapter=2;state.victories=2;state.sound=false;state.food=88;save();window.crownPause();window.crownResume();[sent.at(-1),CrownStorage.read(),localStorage.getItem(key)]`);
  assert(initial[0]&&initial.every(v=>v===initial[0]));
  await p.locator('[data-do="settings"]:visible').last().tap();await p.setViewportSize({width:844,height:390});
  assert(await p.evaluate('!modal.hidden&&checkSave(state)'));
  await p.close();
  // A new context has no browser data. The checkpoint is supplied via the simulated native bridge.
  const other=await launch(initial[0]);
  assert.deepEqual(await other.evaluate('[state.food,state.victories,checkSave(state)]'),[88,2,true]);
  assert.deepEqual(await other.evaluate(`state.food=97;save();const primary=localStorage.getItem(key);localStorage.setItem(key,'broken');
   const recovery=readKingdom(localStorage,key);localStorage.setItem(key,primary);[recovery.food,CrownStorage.write('bad'),sent.length]`),[97,false,1]);
  await other.reload();
  assert.equal(await other.evaluate('state.food'),97,'Stale native mirror overwrote newer web save');
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
  console.log('PASS iOS source assets, local audio, offline Chromium phone smoke, simulated checkpoint eviction, stale mirror and pause/resume. No native run.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
