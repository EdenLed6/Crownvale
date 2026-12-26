'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s);
  await ev(`startExpanse(state,1,1);{
   const j=state.journey,n=j.nodes.find(n=>n.site===0);
   j.x=n.x;j.z=n.z;refresh();animateWorld(0)
  }`);
  const visible='root3.children.filter(o=>o.name==="kindled"&&o.visible).length';
  assert.equal(await ev(visible),0);
  await p.locator('[data-do="target:0"]').tap({timeout:3500});
  assert(await ev('state.journey.found===1'));
  await ev('animateWorld(1)');
  assert.equal(await ev(visible),1,'Lighting a lantern should leave a lit beacon in the world');
  await p.reload();
  assert.equal(await ev(visible),1,'Beacon missing after cold start');
  assert(await ev('state.journey.found===1&&checkSave(state)'));
  assert(await ev('!inSight(state.journey,state.journey.nodes[0])'));
  await ev('closePanel();state.journey.z+=12;animateWorld(2)');
  assert.equal(await ev(visible),0,'Completed beacon visible outside fog');
  assert.deepEqual(errors,[]);console.log('PASS lit beacon remains visible after reload, spent, hidden outside fog');
 }finally{await b.close()}
})();
