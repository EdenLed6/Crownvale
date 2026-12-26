'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const {openKingdoms}=require('./kingdoms.cjs');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const errors=[];
 let service;
 try{
  const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.resolve(process.argv[2]||'web/index.html')).href);
  const guest=await page.evaluate(()=>{
   state=fresh();state.sound=false;state.chapter=2;
   if(!startExpanse(state,0,1))throw Error('Field unavailable');
   state.journey.tale11.follow=true;
   startItinerary11(state,state.journey);
   save();
   return localStorage.getItem(key);
  });
  const session={};
  service=openKingdoms({
   identity:key=>key===session?{subject:'qa',recent:true}:null,
   acceptsSave:raw=>page.evaluate(raw=>{
    try{return checkSave(unpackVale(raw))}
    catch(err){return false}
   },raw)
  });
  const slot=service.enroll(session,true);
  const push=(request,base,data)=>service.push(session,{slot,request,base,data});
  assert.equal((await push('guest',0,guest)).head,1);
  const second=fs.readFileSync(path.resolve('qa/opening28-save.json'),'utf8');
  assert.equal((await push('old-phone',0,second)).status,'conflict');
  const bad=JSON.parse(guest);
  bad.town=[];
  await assert.rejects(push('bad',1,JSON.stringify(bad)),/Unsupported kingdom/);
  const current=service.read(session,slot);
  assert.deepEqual(current.pending,[2]);
  assert.equal(current.version.data,guest);
  await service.choose(session,{slot,request:'select',head:1,target:2,choice:'keep-candidate'});
  assert.equal(service.read(session,slot).version.data,second);
  await service.choose(session,{slot,request:'revert',head:3,target:1,choice:'restore'});
  const restored=service.read(session,slot).version.data;
  assert.equal(restored,guest);
  // Write only to this fresh Playwright context, never a developer's browser.
  await page.evaluate(({second,restored})=>{
   storeKingdom(localStorage,key,unpackVale(second));
   storeKingdom(localStorage,key,unpackVale(restored));
  },{second,restored});
  await page.reload();
  const result=await page.evaluate(()=>({
   valid:checkSave(state),region:state.journey?.expanse,follow:state.journey?.tale11?.follow,
   items:state.hero.bag,chapter:state.chapter,
   backup:checkSave(unpackVale(localStorage.getItem(key+'-backup')))
  }));
  assert.deepEqual(result,{valid:true,region:0,follow:true,items:JSON.parse(guest).hero.bag,chapter:2,backup:true});
  assert.deepEqual(errors,[]);
  console.log('PASS guest in Alderfall, saved pennant, older kingdom fork, invalid layout rejected, restored original, backup and cold reload');
 }finally{
  service?.close();
  await browser.close();
 }
})().catch(err=>{console.error(err);process.exitCode=1});
