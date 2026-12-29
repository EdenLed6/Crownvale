'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const issues=[],shots=process.argv.includes('--shots');
  p.on('pageerror',e=>issues.push(e.message));
  const ev=s=>p.evaluate(s),tap=op=>p.locator('#modal [data-do="'+op+'"]:visible').first().tap({timeout:4000});
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v3.2/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  await ev('state=fresh();state.sound=false;state.chapter=10;state.trackedQuest="pale";worldAtlas()');
  const photo=async name=>{if(shots)await p.screenshot({path:'qa/atlas4-'+name+'.png'})};
  await photo('quest');
  assert(await ev('!!atlas23.view.ground?.material.map?.image'),'Missing continuous painted terrain');
  assert(await ev('modal.querySelector(".cvPin[data-rank175=primary]")?.dataset.do==="brief:0"'));
  assert.match(await p.locator('.atlasTask').innerText(),/Pale King/i);
  await tap('quests175');await tap('sagas');assert.match(await p.locator('[data-do=sagaCrew]').innerText(),/companions/i);await tap('close');
  await tap('brief:0');
  assert.match(await p.locator('.worldSheet').innerText(),/Tracked · Special hunt\s+Hunt the Pale King/i);
  assert.match(await p.locator('.worldSheet .pay11').textContent(),/Starsteel/i);
  await photo('other');
  await tap('dismissWorld');
  for(const key of ['sagas','tales']){
   await tap('quests175');
   await tap(key);
   assert(await ev('!!modal.querySelector(".headrow")'));
   await tap('close');
   assert(await ev('!!modal.querySelector(".cvChart")'));
  }
  await ev('state=fresh();state.sound=false;state.chapter=1;worldAtlas()');
  await photo('royal');
  await tap('brief:0');assert.match(await p.locator('.worldSheet').innerText(),/Tracked/);await photo('preview');await tap('dismissWorld');
  await ev('state=fresh();worldAtlas()');
  const changed=await p.evaluate(()=>{
   const old=atlas23.view;
   heroInit(state);heroKit(state).wear[4]=heroCatalog.findIndex(v=>v.slot===4);
   drawAtlas(1);
   return old!==atlas23.view&&atlas23.view.legs.every(g=>g.children[1].material.color.getHex()===gearPaint(state,4,-1));
  });
  assert(changed,'Boot change left stale travel model');
  const pin=await p.locator('.cvPin[data-do="brief:0"]').boundingBox();
  await p.mouse.move(pin.x+pin.width*.5,pin.y+pin.height*.5);
  await p.mouse.wheel(0,-176);
  await p.waitForFunction('atlas23.scale>1.2');
  const magnified=await p.locator('.cvPin[data-do="brief:0"]').boundingBox();
  assert(Math.abs(pin.x-magnified.x)<1&&Math.abs(pin.y-magnified.y)<1,'Zoom moved the selected point');
  let hit=0;
  for(const [width,height] of [[360,780],[320,568],[568,320],[844,390],[480,270],[390,844]]){
   await p.setViewportSize({width,height});
   for(const mode of ['royal','wild','lands']){
    await ev('state.chapter=10;worldAtlas("'+mode+'")');
    if(width===360||width===568)await photo(width+'-'+mode);
    const report=await p.evaluate(()=>{
     const errors=[],buttons=modal.querySelectorAll('header button,footer button');
     for(const el of buttons){
      const r=el.getBoundingClientRect(),name=el.dataset.do;
      if(r.width<40||r.height<40||r.left<-.1||r.right>innerWidth+.1||!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))errors.push(name);
     }
     const {ground,points,width,height,routes}=atlas23.view;
     for(const pt of points)if(pt.key.includes(':')){
      const route=routes[pt.key];
      for(let i=0;i<=20;i++){
       const v=ground.worldToLocal(route.getPoint(i/20));
       if(Math.abs(v.x)>ground.geometry.parameters.width/2||Math.abs(v.y)>ground.geometry.parameters.height/2)errors.push(pt.key);
      }
     }
     return {errors,n:buttons.length};
    });
    await ev('state.trackedQuest="pale";atlasPreview("'+({royal:'zone:0',wild:'wild:wood',lands:'land:2'})[mode]+'")');
    assert(await ev('(()=>{const d=modal.querySelector(".worldSheet");return d.scrollWidth<=d.clientWidth+1&&d.getBoundingClientRect().bottom<=innerHeight+.5})()'));
    hit+=report.n;
    if(report.errors.length)issues.push([width,mode,...report.errors]);
   }
  }
  assert.deepEqual(issues,[]);
  console.log('PASS continuous terrain, tracked tale, rewards, party, road bounds and '+hit+' controls');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

