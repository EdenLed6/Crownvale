'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
  const ev=s=>p.evaluate(s),tap=s=>p.locator(s).first().tap(),errors=[];
  const shot=async s=>{if(process.env.CV_SHOTS)await p.screenshot({path:path.join(process.env.CV_SHOTS,'city25-'+s+'.png')})};
  p.setDefaultTimeout(4200);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('closePanel();state=initJobs16(fresh());state.sound=false;refresh()');
  await tap('.startWork229');await tap('.post229 .add229');await ev('gameBack();clearCrew229();animateWorld(5)');
  assert(await ev('!!crews240.children[0].userData.route250'),'staffed bakery needs a reachable supply route');
  const check=await ev(`(()=>{
   const g=crews240.children[0],r=g.userData.route250,seen=new Set(),s=JSON.stringify(state);
   if(!r.path.every((a,i)=>!i||(Math.abs(a.x-r.path[i-1].x)+Math.abs(a.z-r.path[i-1].z)===1&&roadLinked(a,r.path[i-1]))))return false;
   for(let i=1;i<260;i++){townShift240(i*.25,false);seen.add(r.actor.visible?Math.round(r.actor.position.x)+','+Math.round(r.actor.position.z):'work')}
   const ok=s===JSON.stringify(state)&&seen.has('work')&&seen.size>=3;
   state.motion6=true;townShift240(81,false);
   return ok&&!r.actor.visible&&g.children[0].visible;
  })()`);
  assert(check,'walk, return, reduced motion and unchanged inventory');
  await ev("state.motion6=false;state.town[1].at-=380000;screen();action('realm')");
  assert(await ev("modal.querySelector('.people209 button').innerText.includes('Iva')"));
  assert(await ev("modal.querySelector('.workerSite250')?.innerText.includes('Wren')"));
  await shot('town');
  await tap('.site[data-do="inspect:1"]');
  assert(await ev("modal.querySelector('.station .blocker').getBoundingClientRect().bottom<innerHeight"),'first lock is visible before scrolling');
  await shot('locked');
  await ev("closePanel();openPane('bag')");
  await tap('.technique250 summary');
  assert(await ev("modal.querySelector('.technique250').open"));
  await shot('hero');
  await ev("gameBack();state.town[0].l=12;state.chapter=7;state.town[1].l=9;state.town[2].l=7;state.town[3].l=12;rebuild();screen();animateWorld(10)");
  assert(await ev("root3.children.filter(o=>o.userData.build!=null).every(b=>!b.children.at(-1).matrixAutoUpdate&&b.matrixAutoUpdate)"));
  await shot('roofs');
  assert(await ev("Object.keys(structures).every(t=>{const stages=new Set();for(let l=2;l<=12;l++){const p=makeBuilding(t,l).getObjectByName('Town extension');if(!p)return false;stages.add(p.children.map(o=>o.position.toArray().join()+' '+o.scale.toArray().join()).join())}return stages.size===11})"));
  await ev("for(const [i,t] of ['forge','mill','tower','academy','quarry','guild','garden','abbey'].entries())state.town.push({t,x:10,z:4*i-16,l:2,at:Date.now()});refresh();openPane('realm')");
  for(const [width,height] of [[320,568],[412,915],[640,360]]){
   await p.setViewportSize({width,height});
   await p.locator('.find250 input').fill('saw');
   assert.equal(await p.locator('.sites .site:visible').count(),1);
   await shot('search'+width);
   await tap('.find250 button');
   assert.equal(await p.locator('.sites .site:visible').count(),13);
   assert(await ev('modal.querySelector(".shelf14").scrollWidth<=modal.querySelector(".shelf14").clientWidth+1'));
  }
  await p.locator('.find250 input').fill('impossible');
  assert(await p.locator('.miss250').isVisible());
  await tap('.find250 button');
  await p.locator('.find250 input').fill('saw');await tap('.sites .site:visible');await ev('gameBack()');
  assert.equal(await p.locator('.find250 input').inputValue(),'saw');
  assert.deepEqual(errors,[]);
  console.log('PASS staffed routes, stock safety, reduced motion, stable transforms, 396 extensions, ledger, search and Back');
 }finally{await b.close()}
})()
