'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),faults=[];
  const c=await p.context().newCDPSession(p),ev=s=>p.evaluate(s);
  const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  p.on('pageerror',e=>faults.push(e.message));p.setDefaultTimeout(5000);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await ev('state.sound=false;state.town[1].at=Date.now()-610000;refresh()');
  const pin=p.locator('#pins [data-do="get:1"]');
  const rect=await pin.boundingBox(),x=rect.x+rect.width/2,y=rect.y+rect.height/2;
  const a={x,y,id:3},b={x:x+94,y,id:4},before=await ev('state.food');
  await send('Start',a);await send('Start',a,b);
  await send('Move',{...a,x:x+47,y:y-47},{...b,x:x+47,y:y+47});
  await send('End');await p.waitForFunction('!pointers.size');
  if(!await ev('modal.hidden&&Math.abs(cityYaw-Math.PI/2)<.05&&state.food==='+before))faults.push('Starting a twist on a collect pin failed');
  await ev('closePanel();recenter()');
  await pin.tap();await p.waitForFunction('state.food>'+before);
  for(const [width,height] of [[360,800],[800,360],[320,876],[876,320]]){
   await p.setViewportSize({width,height});
   const results=await ev(`(()=>{
    const floor=root3.getObjectByName('valleyFloor');
    floor.geometry.computeBoundingBox();
    const bounds=floor.geometry.boundingBox;
    let sky=0,clipped=0,samples=0;
    for(const [x,z] of [[34,33],[-34,-32],[-34,33],[34,-32]]){
     focus={x,z};
     for(let k=0;k<16;k++){
      cityYaw=k*Math.PI/8;changeZoom(.5);
      for(const sx of [0,innerWidth])for(const sy of [0,innerHeight]){
       const pos=ground(sx,sy);samples++;
       if(!pos||Math.abs(pos.x)>bounds.max.x||Math.abs(pos.z)>bounds.max.z)sky++;
       if(!pos||Math.abs(pos.project(cam).z)>1)clipped++;
      }
     }
    }
    recenter();
    return {sky,clipped,samples};
   })()`);
   console.log(width,results);
   if(results.sky||results.clipped)faults.push('Uncovered map corners at '+width);
  }
  await ev('action("build");action("streets")');
  for(const [width,height] of [[320,568],[360,640],[480,320],[540,320],[568,320],[690,388],[844,390]]){
   await p.setViewportSize({width,height});
   const controls=await ev(`(()=>{
    const head=document.querySelector('.benchTop');
    head.querySelector('small').textContent='1200/1200';
    const buttons=[...head.querySelectorAll('button')];
    return head.scrollWidth<=head.clientWidth&&buttons.length===5&&buttons.every(b=>{
     const r=b.getBoundingClientRect();
     return r.width>=44&&r.height>=44&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    });
   })()`);
   if(!controls)faults.push('Toolbar hit targets at '+width);
  }
  assert.deepEqual(faults,[]);console.log('PASS touch from production pin, single collection, 1024 rotated projections and 35 toolbar targets');
 }finally{await browser.close()}
})();
