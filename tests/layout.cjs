const followRoad=require('./follow-road.cjs');
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
 await p.goto(require('url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
 await p.evaluate(()=>document.fonts.ready);
 const bad=[];
 for(const [width,height] of [[568,320],[640,360],[844,390],[320,568],[375,667],[412,915],[768,1024],[1024,768],[1280,800]]){
  await p.setViewportSize({width,height});
  const issues=await p.evaluate(()=>{
   const list=[...hud.querySelectorAll('button')],issues=[];
   for(const el of list){
    let r=el.getBoundingClientRect();
    if(r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight)issues.push(el.className+' cropped');
    for(const b of list.slice(list.indexOf(el)+1)){
     const v=b.getBoundingClientRect();
     if(Math.min(r.right,v.right)-Math.max(r.left,v.left)>1&&Math.min(r.bottom,v.bottom)-Math.max(r.top,v.top)>1)issues.push(el.className+' overlaps '+b.className);
    }
   }
   for(const op of ['settings','quest','travel','bag','market','build','realm','inspect:0','help']){
    action(op);const card=op==='build'?hud.querySelector('.workshop'):modal.firstChild;
    if(card.scrollWidth>card.clientWidth+1||card.getBoundingClientRect().bottom>innerHeight)issues.push(op+' overflows');
    if(op==='build')action('doneBuild');else closePanel();
   }
   return issues;
  });
  if(issues.length)bad.push({width,height,issues});
 }
 assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
 console.log('PASS standalone HTML, 9 screen profiles, HUD and dialog bounds');
 const perf=await p.evaluate(async()=>{
  const n=15,t0=performance.now();for(let i=0;i<n;i++)await new Promise(requestAnimationFrame);
  return [Math.round(1000*n/(performance.now()-t0)),renderer.info.render.calls,renderer.info.render.triangles];
 });
 console.log('Software-rendered sample at 1280x800 [fps, calls, triangles]',perf);
 await p.setViewportSize({width:390,height:844});
 const tap=async a=>{await p.locator('[data-do="'+a+'"]:visible').last().tap();await followRoad(p,a)};
 await tap('travel');await tap('quests175');await tap('tales');await tap('nine');
 for(const i of [1,6,5,7,4,2])await tap('digit:'+i);
 await tap('checkNine');assert(await p.evaluate('state.moon'));await tap('close');
 await p.reload();assert(await p.evaluate('state.moon'));console.log('PASS side quest in standalone HTML');
 await p.locator('.hero').tap();await tap('brief:0');await tap('zone:0');
 const cdp=await p.context().newCDPSession(p);
 const stick=await p.locator('.stick').boundingBox();
 const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
 const x=stick.x+stick.width/2,y=stick.y+stick.height/2;
 await touch('touchStart',x,y);await touch('touchMove',x+32,y);
 await p.waitForFunction('state.journey.x>1');
 await touch('touchEnd');assert(await p.evaluate('!stick'));
 await p.locator('.dodge').tap();assert(await p.evaluate('state.journey.roll>0'));
 assert(await p.evaluate('window.gameBack()&&!modal.hidden'));
 assert(await p.evaluate('window.gameBack()&&modal.hidden'));
 assert.deepEqual(errors,[]);
 console.log('PASS touch stick, dodge, hardware back callback');
 await p.evaluate(()=>{
  const j=state.journey;j.x=0;j.z=-4.9;enterRoom('N');const n=nextTarget(j,true);j.nodes.push({t:'food',x:n.x-.8,z:n.z});
  j.x=n.x-.9;j.z=n.z;n.hp=1;j.cool=0;fieldHUD();
 });
 await tap('act');assert.deepEqual(errors,[],'damage pop must render without an exception');assert(await p.evaluate('state.journey.kills===1&&goal===null&&!state.journey.nodes.some(n=>n.done&&!enemy(n))'),'Lethal tap must not start another action');
 console.log('PASS lethal strike has no second action');
 }finally{await browser.close()}
})()
