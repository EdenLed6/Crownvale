'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:844}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const result=await p.evaluate(()=>{
  const ok=(test,msg)=>{if(!test)throw Error(msg)};
  const shapes=new Set(),min=[],lords=new Set(),relics=new Set();
  const baseline=JSON.stringify(state);
  for(let i=0;i<20;i++){
   const shapesHere=new Set(),r=regions23[i];
   shapes.add(r.shape);relics.add(r.gift);let smallest=841;
   for(let seed=1;seed<=50;seed++){
    const {grid,start,list,spot}=shapeField(i,seed*39079);
    smallest=Math.min(smallest,list.length);
    const {dist}=fieldFlood(grid,start);
    ok(list.length>100&&grid.every((n,k)=>!n||dist[k]>=0),'disconnected '+i+'/'+seed);
    for(let m=0;m<36;m++)ok(dist[spot(.1,1,m<20?3:2)]>0,'bad spawn '+i+'/'+seed);
    shapesHere.add(grid.join(''));
   }
   min.push(smallest);ok(shapesHere.size>=10,'repeated terrain '+i+' '+shapesHere.size);
   state=unpackVale(baseline);
   for(let run=0;run<2;run++){
    ok(startExpanse(state,i,run?5:1),'entry');
    const j=state.journey,s=state,who=r.name+' '+run;
    ok(!startExpanse(s,i,1),'double entry');
    ok(routeInfo('land:'+i).known===!!run,'chart identity '+who);
    const saved=JSON.stringify(s);
    ok(unpackVale(saved).journey.expanse===i,'load '+who);
    for(const broken of [{grid:[]},{fog:[]},{tier:0},{nodes:null},{nodes:j.nodes.filter(n=>n.role!=='lord')},{nodes:j.nodes.filter(n=>!n.pilot&&n.site!==1&&n.role!=='guard')}]){
     const bad=JSON.parse(saved);Object.assign(bad.journey,broken);
     ok(checkSave(bad)===false,'accepted corrupt '+who+' '+Object.keys(broken));
    }
    const boss=j.nodes.find(n=>n.role==='lord');lords.add(boss.heroName);ok(!activeField(j,boss),'boss open');
    if(!run){
     rebuild();screen();animateWorld(1);useField(j);ok(j.echo,'scout '+who);
     const start={x:j.x,z:j.z};
     goal={x:boss.x,z:boss.z};
     for(let k=0;k<1400&&goal&&dist(j,boss)>.08;k++){
      followField(j,boss,.28);ok(j.grid[fieldCell(j.x,j.z)],'crossed water '+who);
     }
     ok(dist(j,boss)<=.08,'unreachable tap '+who);goal=null;Object.assign(j,start);
    }
    const reach=n=>{j.x=n.x;j.z=n.z;surveyField(j)};
    const defeat=n=>{for(let k=0;k<9&&!n.done;k++)hitEnemy(s,n,n.max*5);ok(n.done,'damage '+who);updateField(j,.01)};
    for(let m=0;m<3;m++){
     const n=j.nodes.find(n=>!n.done&&(n.site===m||n.role==='guard'));
     ok(n&&activeField(j,n),'inactive '+who+' '+m);reach(n);
     if(j.escort){for(let k=0;k<2000&&dist(j,j.nodes.find(n=>n.pilot))>3;k++)updateField(j,.05)}
     if(n.role)defeat(n);else for(let k=0;k<3&&!n.done;k++)useField(j,n);
     ok(j.found===m+1&&checkSave(s),'task '+who+' '+m);
    }
    ok(activeField(j,boss),'sleeping boss');reach(boss);defeat(boss);
    const steel=s.steel;updateField(j,.05);
    ok(s.outlands[i]===run+1&&steel>0&&steel===s.steel&&checkSave(s),'payout '+who);
    s.journey=null;
   }
  }
  ok(shapes.size===20&&lords.size===40&&relics.size===20,'identities');
  state=unpackVale(baseline);const hp=health(state),atk=power(state);
  state.outlands=Array(20).fill(1);ok(health(state)>hp&&power(state)>atk,'missing relic effects');
  return {regions:shapes.size,layouts:1000,minCells:Math.min(...min),bosses:lords.size,relics:relics.size};
 });
 assert.deepEqual(errors,[]);console.log('PASS field connectivity, saves, objectives, escort and payouts',result);
 }finally{await b.close()}
})()
