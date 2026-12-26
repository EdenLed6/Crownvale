'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.1/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/v42-'+tag+'.png'})};
 const start='state=fresh();state.chapter=10;state.sound=false;depart(state,0);refresh()';
 assert.equal(await ev('(()=>{const s=fresh();s.chapter=10;return questGuide(s,"main").progress})()'),'0/8');
 await ev(start);
 // A held direction should carry through the threshold, without a second press.
 await p.keyboard.down('w');
 await p.waitForFunction(()=>state.journey.room==='hunt');
 const held=await ev("keys.has('w')");
 await p.keyboard.up('w');
 assert(held,'lost movement at doorway');
 await p.waitForFunction(()=>!crossing42);
 assert(await ev('renderer.getScissorTest()===false&&root3.visible&&pins.style.opacity!==\'0\''));
 await ev(start);
 const c=await p.context().newCDPSession(p);
 const r=await p.locator('.stick').boundingBox();
 const finger={x:r.x+r.width/2,y:r.y+7,id:1};
 await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]});
 await p.waitForFunction(()=>state.journey.room==='hunt'&&state.journey.z<3);
 assert(await ev('stickId!=null&&!!stick'));
 await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert(await ev('!stick&&stickId==null'));
 for(const d of ['E','N','W','S']){
  const snap=await ev(`(()=>{
   ${start};const j=state.journey;
   if('${d}'==='S'){j.room='hunt';j.nodes=current(j).nodes;current(j).seen=true;rebuild();screen()}
   Object.assign(j,gateAt('${d}'));updateCam();enterRoom('${d}');
   const mid=crossingFrame42(crossing42.t0+270);
   const url=canvas.toDataURL();finishCross42();
   return [mid,url,renderer.getContext().getError()];
  })()`);
  assert(snap[0]);assert.equal(snap[2],0);
  if(process.argv.includes('--shots'))require('fs').writeFileSync('qa/v42-passage-'+d+'.png',Buffer.from(snap[1].split(',')[1],'base64'));
 }
 await ev(start);
 await tap('status');
 const options=p.locator('.trailSettings42 summary');await options.tap();
 await tap('policy42:wood');await tap('policy42:locks');await tap('policy42:caution');await photo('preferences');
 assert(await ev("state.path42.first==='wood'&&state.path42.locks&&state.path42.caution"));
 await p.reload();assert(await ev("state.path42.first==='wood'&&state.path42.locks&&state.path42.caution"));
 await ev('closePanel();toggleRun41();tick(.01)');
 assert.equal(await ev('autoGather.target.t'),'wood');
 const stopped=await ev(`(()=>{
  const j=state.journey;
  for(let i=0;i<3000&&autoGather;i++)tick(.05);
  return [j.room,j.kills,visited(j),j.rooms.cache.nodes.some(n=>n.t==='chest'&&n.done),checkSave(state)];
 })()`);
 assert.deepEqual(stopped,['lair',2,7,false,true]);
 assert(await ev("!checkSave({...state,path42:{first:'hp',locks:false,caution:true}})"));
 await ev('closePanel();'+start+';state.path42={first:"near",caution:true,locks:false};state.journey.hp=10;toggleRun41();tick(.05)');
 assert(await ev('!modal.hidden&&!autoGather&&state.journey.hp===10&&modal.innerText.includes("Low health")'));
 const escape=await ev(`(()=>{
 ${start};const j=state.journey;
 j.room='trial';j.nodes=current(j).nodes;current(j).seen=true;rebuild();screen();
 const n=j.nodes.find(n=>n.t==='trap');j.x=n.x;j.z=n.z;
 toggleRun41();for(let i=0;i<25&&autoGather;i++)tick(.05);
 return [j.rune||dist(j,n)>1.6,j.hp>0]
 })()`);
 assert.deepEqual(escape,[true,true]);
 console.log('PASS held input, traversal, route priorities, untouched locks, persistence'); assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
