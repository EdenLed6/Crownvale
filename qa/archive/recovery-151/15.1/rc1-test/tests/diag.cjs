'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const root=process.argv.includes('--before')?'backup-v2.4/web':'web';
const url=require('node:url').pathToFileURL(require('node:path').resolve(root,'index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const errors=[],check=(ok,msg)=>{if(!ok)errors.push(msg)};
  p.on('pageerror',e=>errors.push(e.message));
  const ev=q=>p.evaluate(q),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap();
  await p.goto(url);
  await ev('state.sound=false;state.town[0].l=3;give(state,cost(1000,1000,1000,1000));state.steel=60;document.fonts.ready');
  await tap('build');await tap('design');
  await tap('design:1');await tap('design:2');
  await ev('recenter(7,4);changeZoom(1.37)');
  for(const undo of ['cancel','undoMark','back']){
   const before=await ev('[focus.x,focus.z,zoom]');
   await tap('move:2');await tap('rotatePlan');
   if(undo==='back')await ev('gameBack()');else await tap(undo);
   check(await p.evaluate(v=>!placement&&styling===2&&focus.x===v[0]&&focus.z===v[1]&&zoom===v[2],before),undo+' changed move camera');
   await ev('recenter(7,4);changeZoom(1.37)');
  }
  const missing=await ev(()=>{
   const lost=[];
   for(const t of buildingOrder)for(const l of [1,3,4,12]){
    const colors=k=>{
     const mesh=bake(makeBuilding(t,l,k),true,true);
     const data=mesh.geometry.attributes.color.array;
     mesh.geometry.dispose();return data;
    };
    const base=colors(0);
    if(colors(1).every((v,i)=>v===base[i]))lost.push(t+' '+l);
   }
   return lost;
  });
  check(!missing.length,'Invisible paint changes on '+missing.join(', '));
  const hit=await ev(()=>{
   state.quality=false;rebuild();
   const b=state.town[2];ground(...screenAt(b.x,.7,b.z));
   return ray.intersectObjects(root3.children.filter(o=>o.userData.build!=null),true)[0]?.object.parent.userData.build;
  });
  check(hit===2,'Battery saver missed a roof immediately after rebuild');
  await tap('streets');await tap('draw:line');
  const road=await ev(()=>{
   state.trim=[{x:8,z:-5,t:'gate'}];
   const test=(x,z)=>tryStroke(streetPath({x:6,z:-5},{x,z},'x'));
   return {straight:!!test(10,-5),bent:test(8,-3),original:state.trim.length};
  });
  check(road.straight&&road.original===1,'Valid straight route rejected or mutated state');
  check(road.bent===null,'Road was allowed to turn through a gate pillar');
  await tap('cancelStreets');
  const population=()=>ev('({citizens:root3.getObjectByName("walkingBoots").count/2,smoke:root3.children.some(o=>o.isPoints),high:state.quality})');
  await ev('state.quality=true;for(const b of state.town)b.l=12;resize();refresh();action("settings")');
  const original=await population();
  await tap('graphics');
  const saver=await population();
  check(original.high&&original.smoke&&original.citizens>14,'Graphics fixture requires a large city');
  check(!saver.high&&!saver.smoke&&saver.citizens===14,'Battery saver retained high quality smoke or population');
  await tap('graphics');
  const high=await population();
  check(high.high&&high.smoke&&high.citizens===original.citizens,'High quality did not restore smoke and population');
  await ev('closePanel();for(const b of state.town)b.l=1;state.town[0].l=3');
  await p.emulateMedia({reducedMotion:'reduce'});
  const gate=await ev(()=>{
   state.trim=Array.from({length:7},(_,i)=>({x:5+i,z:-5,t:i===3?'gate':'road'}));
   rebuild();
   const {lift}=cityGates[0];
   return {lift,still:!walkCity,near:folk.some(o=>Math.abs(o.position.x-8)<1.5&&Math.abs(o.position.z+5)<.51)};
  });
  check(gate.still&&gate.near&&gate.lift>0,'Stationary traffic trapped in shut gate under reduced motion');
  await ev('state.trim=[];for(const k of [...goods,"steel"])state[k]=9999;refresh()');
  for(const [width,height] of [[320,568],[568,320],[512,256],[844,390],[768,600],[390,844]]){
   await p.setViewportSize({width,height});
   const layout=await ev(()=>{
    const bad=[];
    resize();
    for(const op of ['build','design','streets','districts','plan:mill']){
     action(op);
     const stock=hud.querySelector('.benchStock'),drawer=hud.querySelector('.benchDrawer');
     if(stock.scrollWidth>stock.clientWidth+1)bad.push(op+' stock overflow');
     if(drawer.scrollHeight>drawer.clientHeight+1)bad.push(op+' clipped vertically '+[drawer.scrollHeight,drawer.clientHeight,...Array.from(drawer.children,c=>c.className+' '+c.offsetHeight)]);
     for(const b of drawer.querySelectorAll('button'))if(b.scrollWidth>b.clientWidth+1)bad.push(b.dataset.do+' clipped');
     for(const z of [.69,.84,1.68]){
      changeZoom(z);
      const pt=screenAt(focus.x,0,focus.z),world=ground(...pt);
      if(document.elementFromPoint(...pt)!==canvas||Math.hypot(focus.x-world.x,focus.z-world.z)>1e-6)bad.push(op+' focus hidden at '+z);
     }
    }
    action('cancelStreets');return bad;
   });
   check(!layout.length,width+'x'+height+' '+layout.join(', '));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS move cancellation by 3 controls, paint, immediate picks, graphics switching, gate traffic, road turns, 6 viewports at 3 zooms across 5 tools');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

