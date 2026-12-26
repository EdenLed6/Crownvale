'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const old=process.argv.includes('--before'),tag='qa/hunt29'+(old?'-before':'');
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}});
  const errors=[],ev=s=>p.evaluate(s),wait=s=>p.waitForFunction(s),snap=s=>p.screenshot({path:tag+'-'+s+'.png'});
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(old?'backup-v2.8/web/index.html':'web/index.html')).href);
  const tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  const report=()=>ev(`(()=>{
   const j=state.journey,a=actors.find(a=>a.n===j);
   return {x:j.x,mesh:a.obj.position.x,ring:heroRing.position.x,shadow:a.shadow.position.x,visible:a.obj.visible,scale:a.obj.scale.x,tracked:j.tracked}
  })()`);
  const c=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:x==null?[]:[{x,y,id:1}]});
  for(const high of [true,false]){
   await ev('closePanel();state=fresh();state.chapter=2;state.quality='+high+';resize();refresh();action("legend")');
   const hint=await ev("modal.querySelector('.note').innerText");
   await tap('startHunt');await tap('walkRoad');await wait('!state.journey.road&&actors[0]?.n===state.journey');
   await snap(high+'-start');
   const a=await report(),box=await p.locator('.stick').boundingBox();
   const x=box.x+box.width/2,y=box.y+box.height/2;
   await touch('Start',x,y);await touch('Move',x+37,y);await wait('state.journey.x>1.25');await touch('End');
   await wait('!stick&&!state.journey.walk');await snap(high+'-move');
   const v=await report();console.log({high,a,v});
   assert.doesNotMatch(hint,/head (north|south|east|west)/i);
   assert.match(hint,/brass key/i);
   if(!a.visible||!v.visible||v.tracked||v.x<=1.25||v.mesh!==v.x||v.shadow!==v.x||v.ring!==v.x||v.scale!==1.34)errors.push('Invisible or misaligned hero, high='+high);
   await ev('save()');await p.reload();await wait('window.gameBack&&!modal.hidden');await tap('close');
   await wait('modal.hidden&&!state.journey.walk');await snap(high+'-reload');
   if(!(await report()).visible)errors.push('Hidden after restart');
   const wolf=await ev(`(()=>{
    const j=state.journey,n=j.rooms.lair.nodes.find(n=>n.legend);
    const before=actorVisible(j,n);j.tracked=true;const after=actorVisible(j,n);n.done=true;
    return [before,after,actorVisible(j,n)]
   })()`);
   assert.deepEqual(wolf,[false,true,false]);
  }
  assert.deepEqual(errors,[]);console.log('PASS actual joystick, dark hunt before tracks, restart, boss reveal, both graphics modes');
 }finally{await b.close()}
})();
