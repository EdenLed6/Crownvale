'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  p.setDefaultTimeout(6000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const ev=q=>p.evaluate(q),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=async n=>{if(process.argv.includes('--captures')){await p.waitForFunction('!hud.querySelector("[data-model]")');await p.screenshot({path:'qa/build23-'+n+'.png'})}};
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await require('./classic16.cjs')(p);
  await ev('state.sound=false;state.town[0].l=2;give(state,cost(650,650,650,650));state.steel=60;save();document.fonts.ready');
  await tap('build');
  assert(await ev('modal.hidden&&!!hud.querySelector(".workshop")'),'build needs a persistent in-world drawer');
  await shot('overview');
  const initial=await ev('JSON.stringify([state.town,state.trim,state.districts,state.wood,state.steel,state.xp])');
  await tap('plan:mill');await tap('rotatePlan');await tap('put');
  assert(await ev('townEditor&&state.town[5]?.turn===1'));
  assert(await ev('cityScenery.every(o=>!o.visible)'),'No workers, carts or smoke after rebuilding in edit mode');
  await tap('dye:5');await tap('turn:5');await shot('style');
  assert(await ev('state.town[5].turn===2&&state.town[5].paint===1'));
  await tap('move:5');await tap('rotatePlan');await tap('put');
  assert(await ev('state.town[5].turn===3'));
  await tap('undoMark');assert(await ev('state.town[5].turn===2'));
  await tap('redoMark');assert(await ev('state.town[5].turn===3'));
  await tap('districts');await shot('expand');await tap('annex:east');assert(await ev('state.districts.includes("east")'));
  await tap('streets');await ev('recenter(6,-6)');await tap('brush:wall');await tap('draw:line');
  await ev('setStreet({x:3,z:-6});setStreet({x:8,z:-6})');
  await tap('draw:tile');await tap('brush:flag');await ev('setStreet({x:4,z:-6})');
  await tap('brush:gate');await ev('setStreet({x:6,z:-6})');
  await tap('brush:road');await ev('setStreet({x:6,z:-7});setStreet({x:6,z:-8});setStreet({x:6,z:-9})');
  await shot('street');
  assert(await ev('state.trim.find(p=>p.x===4&&p.z===-6).banner&&state.trim.find(p=>p.x===4&&p.z===-6).t==="wall"'));
  await tap('cancelStreets');
  assert.equal(await ev('JSON.stringify([state.town,state.trim,state.districts,state.wood,state.steel,state.xp])'),initial);
  await ev('recenter()');await tap('build');
  await p.touchscreen.tap(...await ev('screenAt(3.95,.7,1.65)'));
  assert(await ev('townEditor.selected===2'));
  await tap('removeAsk:2');await tap('removeNo');assert.equal(await ev('state.town.length'),5);
  await tap('removeAsk:2');await tap('removeYes:2');
  assert.equal(await ev('state.town.length'),4);
  await tap('design:1');await tap('design:2');assert(await p.locator('[data-do="removeAsk:2"]').isDisabled(),'Protect the last site of each type');
  await tap('undoMark');assert.equal(await ev('state.town.length'),5);
  await tap('swatch:3');assert(await p.locator('[data-do="redoMark"]').isDisabled(),'A new action invalidates future history');assert.equal(await ev('state.town[2].paint'),3);
  await tap('undoMark');await tap('dye:2');await tap('doneBuild');await p.reload();
  assert(await ev('state.town[2].paint===1&&!townEditor'));
  const traffic=await ev(`(()=>{
   const empty=townRoutes();
   if(empty.paths.length||empty.alleys.flat().some(p=>p.t==='bridge')||root3.getObjectByName('riverCrossing'))throw Error('Permanent crossing survived');
   state.trim=Array.from({length:10},(_,i)=>({x:i-10,z:6,t:Math.abs(i-10-river(6))<1.75?'bridge':'road'}));
   rebuild();
   const route=townRoutes().paths[0];
   const alive=folk.some(o=>o.isMesh&&o.userData.route.some(p=>p.t==='bridge'));
   const ends=[route[0].x,route.at(-1).x].sort((a,b)=>a-b);
   const flags=[];
   for(const vertical of [false,true]){
    state.trim=[];
    for(let i=-3;i<=3;i++){
     const g=vertical?{x:8+i,z:-5}:{x:8,z:-5+i};
     state.trim.push({...g,t:i?'road':'gate'});
    }
    const wall=vertical?{x:8,z:-4}:{x:9,z:-5};
    state.trim.push({...wall,t:'wall'});
    rebuild();
    const heights=new Set();for(let i=0;i<=60;i++){walkCity(i*.17);heights.add(Math.round(cityGates[0].mesh.position.y*10))}
    flags.push([townRoutes().paths[0].length,heights.size,cityGates[0].vertical]);
   }
   return {alive,ends,flags,span:route.length}
  })()`);
  assert(traffic.alive&&traffic.span===10&&traffic.ends[0]<=-9&&traffic.ends[1]>=-2,JSON.stringify(traffic));
  assert(traffic.flags.every(([length,samples,vertical],i)=>length===7&&samples>3&&vertical===!!i),JSON.stringify(traffic.flags));
  await ev('state.trim=[];refresh();recenter(-6,6);action("build");action("streets");action("draw:line")');
  await ev('setStreet({x:-13,z:6});setStreet({x:0,z:6})');
  assert(await ev('state.trim.length===14&&state.trim.every(p=>p.t===(Math.abs(p.x-river(6))<1.75?"bridge":"road"))'),'Road stroke must create its own crossing');
  assert(await ev('!tryStroke(streetPath({x:-6,z:4},{x:-6,z:9},"z"))'),'No roads across bridge rails');
  await ev('action("brush:wall");setStreet({x:-10,z:3});setStreet({x:-10,z:10});action("draw:tile");action("brush:gate");setStreet({x:-10,z:6});action("brush:flag");setStreet({x:-10,z:5});setStreet({x:-10,z:7});action("doneBuild");recenter(-6,6)');
  const passing=await ev('townRoutes().paths.find(route=>route.some(p=>p.t==="bridge")&&route.some(p=>p.t==="gate"))?.length');
  assert.equal(passing,14,'Road must connect across the bridge and through the gate');
  await shot('crossing');
  await ev('action("build");action("streets");action("brush:erase");setStreet({x:-10,z:5})');
  assert(await ev('state.trim.some(p=>p.t==="wall"&&p.x===-10&&p.z===5&&!p.banner)'),'A banner comes off without removing the wall');
  await tap('cancelStreets');
  assert(await ev('state.trim.some(p=>p.t==="wall"&&p.x===-10&&p.z===5&&p.banner)'));
  assert.deepEqual(errors,[]);
  console.log('PASS one build drawer, color, move, rotate, purchases, undo/redo, cancellation, roof selection, wall flags, working gates both axes and river crossing',traffic);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

