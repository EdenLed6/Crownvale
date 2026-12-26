'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const url=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const errors=[],p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);
  const edit=await p.evaluate(()=>{
   closePanel();state=fresh();state.sound=false;
   state.trim=[{t:'road',x:6,z:4}];
   slowDevice=true;resize();rebuild();
   const frame=()=>{updateCam();for(let k=0;k<5;k++)animateWorld(.5+k/30)};
   const inspect=()=>{
    frame();
    const visible=o=>o.visible&&(!o.parent||visible(o.parent));
    return {
     trees:visible(root3.getObjectByName('townTrees')),flowers:visible(root3.getObjectByName('meadows')),
     water:visible(waves),citizens:folk.some(visible),smoke:root3.children.some(o=>o.isPoints&&visible(o)),
     trim:!!streetLayer&&visible(streetLayer),cached:surfaceCache.ready,
     town:root3.children.filter(o=>o.userData.build!=null&&visible(o)).length
    };
   };
   const normal=inspect();brush='road';streetScene();const roads=inspect();
   brush='';placement={t:'farm'};streetScene();const build=inspect();
   placement=null;styling=0;streetScene();const design=inspect();
   styling=-1;const restored=inspect();
   return {normal,roads,build,design,restored};
  });
  for(const mode of [edit.roads,edit.build,edit.design]){
   assert(!mode.trees&&!mode.flowers&&!mode.water&&!mode.citizens&&!mode.smoke&&!mode.cached,JSON.stringify(mode));
   assert(mode.trim&&mode.town===5);
  }
  assert(edit.normal.trees&&edit.normal.flowers&&edit.normal.citizens&&edit.normal.cached);
  assert.deepEqual(edit.normal,edit.restored);
  console.log('PASS city scenery, people, trim and cache through all three edit modes');
  const life=await p.evaluate(()=>{
   state=fresh();state.sound=false;state.quality=true;
   state.trim=[[5,5],[6,5],[7,5],[8,5],[8,6],[8,7],[8,8]].map(([x,z])=>({x,z,t:'road'}));
   const count=()=>root3.getObjectByName('walkingBoots').count/2;
   const verts=()=>root3.getObjectByName('valleyFloor').geometry.attributes.position.count;
   const vents=()=>root3.children.find(o=>o.isPoints).geometry.attributes.position.count/6;
   const pt=(x,z)=>x+128*z,road=new Set(state.trim.map(p=>pt(p.x,p.z)));
   rebuild();
   const floor=verts(),start=count(),smoke=vents(),bridge=!!root3.getObjectByName('riverCrossing');
   const routes=townRoutes(),cart=folk.find(o=>o.isMesh),walker=folk.find(o=>!o.isMesh);
   const onRoad=o=>road.has(pt(Math.round(o.position.x),Math.round(o.position.z)));
   let horizontal=false,vertical=false,walking=true;
   const boots=root3.getObjectByName('walkingBoots'),sleeves=root3.getObjectByName('walkingSleeves');
   const angle=(mesh,i)=>mesh.instanceMatrix.array[i*16+9];
   const faces=new Set(),signals=new Set();
   for(let k=0;k<120;k++){
    walkCity(k*.137);
    horizontal||=cart.position.x<7;
    vertical||=cart.position.z>6;
    walking&&=onRoad(walker)&&onRoad(cart);
    faces.add(Math.round(cart.rotation.y*10));
    signals.add((angle(boots,0)-angle(boots,1)+angle(sleeves,1)-angle(sleeves,0)).toFixed(3));
   }
   state.trim[3].t='wall';rebuild();
   const split=townRoutes().paths.map(route=>route.length);
   const blocked=townRoutes().alleys.some(route=>route.some(({x,z})=>x===8&&z===5));
   state.trim=[];for(const b of state.town)b.l=12;
   rebuild();const upgraded=count();
   for(const [t,x,z] of [['quarry',8,2],['mill',8,-2],['forge',4,-4],['tavern',0,-6]])state.town.push({t,l:12,x,z,turn:1});
   rebuild();
   const busy=count(),columns=vents(),animated={};
   const matrix=o=>o.matrix.elements.map(v=>v.toFixed(5)).join(',');
   animateWorld(.121);
   const first=spinners.map(({part})=>matrix(part));
   animateWorld(.623);
   spinners.forEach(({part,motion},i)=>{animated[motion]=first[i]!==matrix(part)});
   let disposed=0;
   for(const mesh of root3.children)if(mesh.isInstancedMesh)mesh.addEventListener('dispose',()=>disposed++);
   state.quality=false;rebuild();const saver=count();
   return {start,upgraded,busy,saver,floor,bridge,smoke,columns,animated,disposed,horizontal,vertical,
    walking,turns:faces.size,strides:signals.size,path:routes.paths[0].length,split,blocked};
  });
  assert.equal(life.floor,(54*54+300)*6+(208+56)*4*6,'valley floor should contain only ground and river');
  assert(!life.bridge&&life.horizontal&&life.vertical&&life.walking&&life.turns>=4);
  assert.equal(life.path,7);assert.deepEqual(life.split,[3,3]);assert(!life.blocked);
  assert(life.strides>75&&life.busy>life.upgraded&&life.upgraded>life.start);
  assert(life.columns>life.smoke&&life.smoke>=2);
  for(const motion of ['windmill','grain','hammer','flywheel','hoist'])assert(life.animated[motion],motion);
  assert(life.disposed===6&&life.saver<=14);
  console.log('PASS continuous street turns, rerouting, city growth and workshop motion',life);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

