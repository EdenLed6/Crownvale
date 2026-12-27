'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true,userAgent:'Android'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4200);
  const ev=x=>p.evaluate(x),tap=q=>p.locator(q+':visible').last().tap();
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev("state.sound=false;state.chapter=10;state.saga.books[0].story=1;worldAtlas('royal','completed');mapBook175()");
  assert.equal(await p.locator('[data-id175=book0]').count(),0,'1/8 appears as completed');
  await ev("state.saga.books[0].story=8;worldAtlas('royal','completed');mapBook175()");
  assert.equal(await p.locator('[data-id175=book0]').count(),1);
  for(const [width,height] of [[320,480],[360,760],[393,852],[568,320]]){
   await p.setViewportSize({width,height});
   await ev("closePanel();state=fresh();state.sound=false;state.chapter=2;refresh();worldAtlas('lands');atlasPreview('land:0')");
   const footer=()=>ev('Array.from(modal.querySelectorAll(".worldSheet>.split button")).filter(x=>x.getBoundingClientRect().width).map(x=>x.dataset.do)');
   assert.deepEqual(await footer(),['venture']);
   await tap('details.road179 summary');assert.deepEqual(await footer(),['charter179:0']);
   assert(await ev("(()=>{const b=modal.querySelector('.departure189 button:last-child'),r=b.getBoundingClientRect();return b.dataset.do==='charter179:0'&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})()"));
   await tap('[data-do="risk:2"]');assert.deepEqual(await footer(),['charter179:0']);
   await tap('details.road179 summary');assert.deepEqual(await footer(),['venture']);
   await ev("closePanel();questPanel()");await tap('[data-tab161=available]');
   await tap('[data-kind189=investigation]');
   assert.equal(await p.locator('[data-entry161="pale"]:visible').count(),0);
   assert.equal(await p.locator('[data-entry161="case0"]:visible').count(),1);
   await tap('[data-kind189=all]');await tap('[data-track="case0"]');
   assert.equal(await ev('state.trackedQuest'),'case0');
   assert.equal(await p.locator('.folio .scene189').first().evaluate(el=>getComputedStyle(el).overflow),'hidden','Journal artwork must be clipped');
   await ev("closePanel();worldAtlas('royal','available');mapBook175()");
   await tap('.book175 [data-kind189=contract]');
   assert.equal(await p.locator('[data-id175=pale]:visible').count(),1);
   assert.equal(await p.locator('[data-id175=case1]:visible').count(),0);
   assert(await ev('modal.querySelector(".book175").scrollWidth<=innerWidth+1'));
  }
  const metrics=await ev(`(()=>{
   closePanel();state=fresh();state.chapter=10;state.sound=false;refresh();
   const old=JSON.stringify(state);
   const base=pickTrips11(state,'best');
   if(JSON.stringify(state)!==old)throw Error('Preview mutated save');
   const k=base.find(x=>x.j.expanse!=null);
   const recent=Array.from({length:24},()=>trailStamp189(state,k.j,1));
   state.recent189=recent;const order=variedTrips189(state,mapChoices11(state));
   if(order[0].key===k.key||!validRecent189(state)||validRecent189({recent189:[...recent,{}]})||validRecent189({recent189:[-1]}))throw Error('Memory');
   const s=unpackVale(JSON.stringify(state));
   if(s.recent189.length!==24)throw Error('Lost memory');
   return [k.key,order[0].key,s.recent189.length];
  })()`);
  assert.deepEqual(errors,[]);console.log('PASS saga status, charter toggle, map and journal filters in four layouts, preference history',metrics);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
