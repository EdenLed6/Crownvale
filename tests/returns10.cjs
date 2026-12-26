'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const r=await ev(`(()=>{
  state=fresh();state.chapter=10;state.sound=false;startExpanse(state,0,1);refresh();
  audit10.enabled=true;const hp=state.journey.hp;homecoming();
  return [state.routes10?.recent.length,restore()?.routes10?.recent.length,hp,audit10.log.at(-1)?.[4]];
 })()`);
 assert.deepEqual(r,[1,1,r[2],r[2]]);
 await p.reload();
 assert(await ev('!audit10.enabled&&state.routes10.recent.length===1'));
 assert(await ev(`(()=>{
  const s=fresh();s.sound=false;s.chapter=2;s.trackedQuest='pale';depart(s,0,true);
  const j=s.journey;departure10(s,j);s.hunts=1;j.cleared=true;s.journey=null;
  return recordTrip10(s,j,false).includes('1/1');
 })()`),'Pale King credited after tracker changes');
 for(const [chapter,id] of [[3,1],[5,2]]){
  assert(await ev("state=fresh();state.chapter="+chapter+";refresh();worldAtlas();atlasPreview('zone:"+id+"');modal.querySelector('.atlasFacts span').textContent==='On clear'"),'one claim for zone '+id);
 }
 const test=await ev(`(()=>{
  const s=fresh();s.outlands=Array(20).fill(2);s.routes10={v:1,recent:[[0,0,0,0,1]]};
  let prev=0;
  for(let i=0;i<100;i++){
   const next=suggest10(s);
   if(next<0||regions23[prev].job===regions23[next].job)return false;
   prev=next;s.routes10.recent.unshift([next,0,0,0,2]);s.routes10.recent.length=Math.min(10,s.routes10.recent.length);
  }
  return true;
 })()`);
 assert(test,'repeated traversal with alternatives');
 assert.deepEqual(errors,[]);console.log('PASS saved trip before return, audit privacy, 100 changing route recommendations');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
