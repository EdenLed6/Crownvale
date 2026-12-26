'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:740}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const result=await p.evaluate(()=>{
  const tests={};
  const enter=i=>{
   state=fresh();state.sound=false;startExpanse(state,i,1);
   const j=state.journey;
   j.grid.fill(1);j.x=j.z=0;j.hazards=[];
   return j;
  };
  // The wall fixture below must not flood a randomly placed bystander.
  Math.random=roll23(200);
  let j=enter(6),lord=j.nodes.find(n=>n.role==='lord'),stash=j.nodes.find(n=>n.stash);
  lord.x=lord.z=0;
  tests.dormant=!hitEnemy(state,lord,50)&&lord.hp===lord.max;
  j.escort=true;tests.rejectEarlyEscort=!validExpanseSave(state);j.escort=false;
  j.found=3;tests.rejectFalseProgress=!validExpanseSave(state);j.found=0;
  delete stash.homeCell;tests.rejectNaNLoot=!validExpanseSave(state);stash.homeCell=0;
  j=enter(6);refresh();
  stash=j.nodes.find(n=>n.stash);
  stash.x=5;stash.z=0;useField(j,stash);tests.reach=!stash.done;
  stash.x=stash.z=0;useField(j,stash);
  const xp=j.xp;useField(j,stash);tests.oneCache=xp===3&&j.xp===xp;
  const cache=j.nodes.find(n=>n.stash&&!n.done);
  j.grid[fieldId(0,1)]=j.grid[fieldId(1,0)]=0;
  j.x=j.z=1;cache.x=cache.z=1.5;
  tests.noPeek=!inSight(j,cache);
  useField(j,cache);tests.noLootThroughWalls=!cache.done;
  const pilot=j.nodes.find(n=>n.pilot);
  pilot.x=pilot.z=1.5;j.escort=true;j.found=2;j.nodes[0].done=j.nodes[1].done=true;
  const dock=j.nodes[2];dock.x=dock.z=1;
  tests.fixtureGrounded=j.nodes.every(n=>j.grid[fieldCell(n.x,n.z)])&&j.hazards.every(k=>j.grid[k]);
  tests.validEscort=!!unpackVale(JSON.stringify(state))?.journey.escort;
  useField(j,dock);tests.noRescueThroughWalls=!dock.done;
  for(let i=0;i<120;i++)updateField(j,.05);
  tests.detour=bestiarySight(j,pilot)&&dist(j,pilot)<=1.6;
  useField(j,dock);tests.landing=dock.done&&j.found===3&&!j.escort;
  lord=j.nodes.find(n=>n.role==='lord');lord.x=lord.z=1;
  hitEnemy(state,lord,lord.max*10);j.hp=1;j.hazards.push(fieldCell(j.x,j.z));
  updateField(j,.05);tests.safeVictory=j.cleared&&j.hp===1;
  j=enter(1);j.seed=999;j.grid[fieldId(0,0)]=0;
  const renderLandmark=fieldLandmark,g=new T.Group();
  fieldLandmark=(group,r,x,z,s,rand)=>renderLandmark(fieldCell(x,z)===fieldId(0,0)?g:group,r,x,z,s,rand);
  rebuild();fieldLandmark=renderLandmark;
  const bounds=new T.Box3().setFromObject(g);
  tests.treeFootprint=g.children.length>0&&Math.max(Math.abs(bounds.min.x),bounds.max.x,bounds.max.z)<=fieldScale/2-.08&&bounds.max.y<2.1;
  j.x=0;j.z=-fieldScale;
  expanseMove(j,0,1.18,1.18);tests.footClearance=j.z<=-fieldScale/2-.3;
  j.z=-1.24;expanseMove(j,0,-1,1);tests.legacyEscape=j.z<-2;
  goal={x:0,z:-1.24};
  for(let i=0;i<40&&goal;i++)followField(j,goal,.19);
  tests.edgeTap=goal===null&&j.z<=-fieldScale/2-.3;
  let routes=0;
  for(let r=0;r<20;r++)for(let seed=1;seed<=12;seed++){
   const {grid,start,list}=shapeField(r,seed*23761);
   Object.assign(j,fieldPoint(start),{grid});
   const end=fieldPoint(list.at(-1));goal={...end};
   for(let i=0;i<1500&&goal&&dist(j,end)>.08;i++)followField(j,end,.23+seed*.01);
   if(dist(j,end)<=.08)routes++;
  }
  tests.routes=routes===240;goal=null;
  let rescues=0;
  for(const r of [6,9])for(let seed=1;seed<=40;seed++){
   const {grid,start,list}=shapeField(r,seed*31789);
   const p={pilot:true,...fieldPoint(start)};
   Object.assign(j,fieldPoint(list.at(-1)),{expanse:r,grid,nodes:[p],escort:true,cleared:true});
   for(let m=0;m<1500&&(!bestiarySight(j,p)||dist(j,p)>1.6);m++)updateField(j,.1);
   if(dist(j,p)<=1.6&&bestiarySight(j,p))rescues++;
  }
  tests.escorts=rescues===80;
  state=fresh();state.sound=false;startExpanse(state,1,1);refresh();
  return tests;
 });
 assert.deepEqual(errors,[]);assert.deepEqual(Object.keys(result).filter(k=>!result[k]),[]);
 console.log('PASS frontier combat and traversal',result);
 }finally{await b.close()}
})();
