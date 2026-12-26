'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const old=process.argv.includes('--before'),faults=[];
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  page.on('pageerror',e=>faults.push(e.message));page.setDefaultTimeout(5000);
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(old?'backup-v2.9/web/index.html':'web/index.html')).href);
  const c=await page.context().newCDPSession(page),ev=s=>page.evaluate(s);
  const touch=(action,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type:'touch'+action,touchPoints});
  const check=(v,msg)=>{if(!v)faults.push(msg)};
  const click=s=>page.locator('[data-do="'+s+'"]:visible').last().tap();
  const snapshot=()=>ev('JSON.stringify([state.trim,state.town.map(b=>[b.x,b.z,b.paint,b.turn]),placement,lineStart,townEditor?.selected,townEditor?.undo.length])');
  const point=(x,y)=>ev('(()=>{const p=ground('+x+','+y+');return [p.x,p.z]})()');
  const camera=()=>ev('[zoom,Math.atan2(cam.position.x-focus.x,cam.position.z-focus.z),focus.x,focus.z]');
  const angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
  const label=old?'old':'new';
  await ev('document.fonts.ready');
  await ev('state.sound=false;state.town.forEach(b=>b.at=Date.now());refresh()');
  check(await ev('!root3.getObjectByName("riverCrossing")&&!townRoutes().alleys.flat().some(p=>p.crossing||Math.abs(p.x-river(p.z))<1.75)'),'Invisible or permanent crossing');
  check(await ev('(()=>{const s=fresh();s.town.length=1;return !plot(s,-1,6)&&markPlot(s,-3,6,"road")&&markPlot(s,-5,6,"bridge")})()'),'Old bridge still reserves the banks');
  const poses=[];
  for(const [width,height] of [[390,844],[844,390]]){
   await page.setViewportSize({width,height});
   const y=height>width?332:210,x=180;
   async function tryView(mode,turn=1,cancel=false){
    const before=await snapshot(),initial=await camera(),anchor=await point(x,y);
    const span=(phase,rad,dx=0,dy=0)=>[-1,1].map(d=>({x:x+dx+Math.round(d*rad*Math.cos(phase)),y:y+dy+Math.round(d*rad*Math.sin(phase)),id:d+3}));
    const start=span(0,44);
    await touch('Start',start[0]);await touch('Start',...start);
    for(let i=1;i<=6;i++)await touch('Move',...span(turn*i*Math.PI/12,44+3*i,i*3,i));
    await touch(cancel?'Cancel':'End');
    await page.waitForFunction('!pointers.size');
    const now=await camera(),after=await point(x+18,y+6);
    const delta=angle(now[1],initial[1]);
    poses.push([width,mode,delta.toFixed(3),now[0].toFixed(2)]);
    check(Math.abs(delta-Math.sign(turn)*Math.PI/2)<.05,mode+' turn '+width+' '+delta);
    check(Math.abs(now[0]-initial[0]*62/44)<.03,mode+' zoom '+width);
    check(Math.hypot(after[0]-anchor[0],after[1]-anchor[1])<.06,mode+' pivot '+width);
    check(await snapshot()===before&&await ev('modal.hidden'),mode+' accidental edit '+width);
    await touch('Start',start[0]);await touch('Start',...start);
    await touch('Move',...span(0,25));await touch('End');
    await page.waitForFunction('!pointers.size');
    check((await camera())[0]<now[0]-.1,mode+' shrink '+width);
    const p=await point(x,y);
    await touch('Start',{x,y});await page.waitForFunction('pointers.size===1');
    await touch('Move',{x:x+42,y:y-26});await touch('End');await page.waitForFunction('!pointers.size');
    const q=await point(x+42,y-26);
    check(Math.hypot(q[0]-p[0],q[1]-p[1])<.06,mode+' pan '+width);
    check(await snapshot()===before,mode+' pan edit '+width);
   }
   await ev('recenter()');
   const defaultView=await camera();
   await tryView('city',1,true);
   if(old)break;
   await click('home');await page.waitForFunction('cityYaw===0');
   check((await camera()).every((n,i)=>Math.abs(n-defaultView[i])<.0001),'Reset city');
   await click('build');
   for(const [mode,op] of [['plans','build'],['paint','design:1'],['move','move:1'],['streets','streets'],['expand','districts'],['placement','plan:mill']]){
    await ev('action("'+op+'")');
    if(mode==='streets')await ev('action("draw:line");setStreet({x:-2,z:-5})');
    await tryView(mode,mode==='move'||mode==='streets'?-1:1);
    if(mode==='placement'){
     const xy=await ev('focus={x:1,z:-6};updateCam();screenAt(2,0,-6)');
     await page.touchscreen.tap(...xy);
     check(await ev('placement&&placement.x===2&&placement.z===-6&&!plot(state,2,-6)'),'Incorrect rotated placement '+width);
    }
    await click('cameraHome');await page.waitForFunction('cityYaw===0');
    check(await ev('Math.abs(cityYaw)<.001&&modal.hidden'),mode+' reset');
    if(mode==='streets'){
     check(await ev('!!lineStart'),'Lost line start');
     await click('undoMark');
    }
    if(mode==='move'||mode==='placement')await click('cancel');
   }
   await click('cancelStreets');
   check((await camera()).every((n,i)=>Math.abs(n-defaultView[i])<.0001),'Cancel did not restore camera');
  }
  console.log(label,JSON.stringify(poses),faults);
  assert.deepEqual(faults,[]);
  console.log('PASS two-touch pan, rotation, zoom and cancel in city, plans, style, move, streets, expansion and placement');
 }finally{await browser.close()}
})();
