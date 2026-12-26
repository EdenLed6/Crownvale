'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const input=process.argv.slice(2).find(arg=>!arg.startsWith('--'))||'web/index.html';
  await page.goto(require('url').pathToFileURL(require('path').resolve(input)).href);
  const audit=await page.evaluate(stress=>{
   const failures=new Set(),expect=(test,name)=>{if(!test)failures.add(name)};
   const original=Math.random;Math.random=roll23(829485);
   const freshRun=i=>{
    state=fresh();state.sound=false;state.chapter=2;
    if(typeof i==='string')startWild(state,i);else startExpanse(state,i,1);
    return state.journey;
   };
   const at=(j,n)=>{j.x=n.x;j.z=n.z};
   let zones=0,steps=0,saves=0,escorts=0,paths=0;
   function roundTrip(){
    const encoded=JSON.stringify(state);
    state=unpackVale(encoded);saves++;return state.journey;
   }
   for(const zone of [...allWildKeys,...regions23.keys()]){
    let j=freshRun(zone);refresh();
    const base=document.querySelector('.stick').getBoundingClientRect();
    const steer=(x,z)=>steering({clientX:base.left+base.width/2+30*x,clientY:base.top+base.height/2+30*z});
    steer(0,0);expect(!stick,'stick dead zone');
    for(const x of [-1,0,1])for(const z of [-1,0,1]){
     if(!x&&!z)continue;
     const from={x:j.x,z:j.z};
     steer(x,z);tick(.04);steps++;
     expect(Math.abs(dist(j,from)-.18)<1e-6&&Math.sign(j.x-from.x)===x&&Math.sign(j.z-from.z)===z,'stick '+zone);
     at(j,from);
    }
    expect(evade(j,stick)&&!evade(j,stick),'dodge cooldown');
    if(j.expanse!=null)expect(j.grid[fieldCell(j.x,j.z)],'dodge crossed water');
    steer(0,0);j=roundTrip();zones++;
    if(j.expanse==null)continue;
    const cache=j.nodes.find(n=>n.stash);at(j,cache);useField(j,cache);
    j=roundTrip();expect(j.nodes.find(n=>n.stash).done,'cache lost on reload');
    for(let stage=0;stage<3;stage++){
     const n=j.nodes.find(o=>o.site===stage||o.role==='guard'&&!o.done);
     at(j,n);
     if(j.escort){
      const p=j.nodes.find(q=>q.pilot);
      for(let k=0;k<1400&&(dist(j,p)>1.6||!bestiarySight(j,p));k++)updateField(j,.08);
      expect(dist(j,p)<=1.6&&bestiarySight(j,p),'escort '+zone);escorts++;
     }
     if(n.role)hitEnemy(state,n,n.max*9);
     else for(let k=0;k<3&&!n.done;k++)useField(j,n);
     expect(j.found===stage+1,'guard save boundary');
     updateField(j,.02);j=roundTrip();
    }
    const lord=j.nodes.find(n=>n.role==='lord');at(j,lord);
    const gold=state.gold,steel=state.steel;
    hitEnemy(state,lord,lord.max*9);
    expect(j.cleared&&state.steel>steel,'instant lord payout');
    updateField(j,.05);j=roundTrip();
    const bonus=3+zone%3;
    const payout=4+bonus+2*relicBonus(state,'gold')+j.seed%7+(zone%4===3?bonus*2:0);
    expect(state.gold-gold===payout,'payout '+zone);
    updateField(j,.05);expect(state.outlands[zone]===1&&state.steel===steel+2,'duplicate payout');
    state.journey=null;startExpanse(state,zone,2);
    expect(state.journey.nodes.every(n=>!n.stash||!n.done),'failed restock after victory');
   }
   let j=freshRun(0);refresh();
   let stash=j.nodes.find(n=>n.stash);at(j,stash);useField(j,stash);
   state.journey=null;startExpanse(state,0,1);j=roundTrip();
   expect(j.nodes.find(n=>n.stash&&n.homeCell===stash.homeCell).done,'cache reset by retreat');
   state.journey=null;startExpanse(state,1,1);
   expect(state.journey.nodes.every(n=>!n.stash||!n.done),'other region lost stock');
   j=freshRun(0);Object.assign(j,{x:0,z:0});j.grid.fill(1);j.grid[fieldId(1,1)]=0;
   expanseMove(j,1,1,Math.SQRT2);
   expect(j.x+.38<fieldScale/2||j.z+.38<fieldScale/2,'diagonal wall clipping');
   j.x=j.z=1.2;j.grid[fieldId(0,1)]=j.grid[fieldId(1,0)]=0;
   expanseMove(j,-1,-1,1);
   expect(j.x<.8&&j.z<.8,'legacy diagonal escape');
   j.grid[fieldId(0,1)]=1;
   j.x=j.z=0;j.fog.fill(0);j.grid[fieldId(1,0)]=0;
   surveyField(j);expect(!j.fog[fieldId(2,0)],'map through walls');
   const foe=j.nodes.find(n=>n.beast&&!n.role);foe.x=fieldScale*2;foe.z=0;
   bestiaryWind(j,foe,'V');foe.wind=.1;
   expect(evade(j,{x:0,z:-1})&&!j.counter,'unseen dodge bonus');
   const hp=j.hp;bestiaryTick(state,foe,.1,0,0);expect(!foe.wind&&hp===j.hp,'hidden attack');
   j=freshRun('frost');const fire=wildObjective(j).n;at(j,fire);j.hp-=50;wildUse(state,fire);
   expect(wildCanTap(j,fire),'unreachable campfire rest');
   const before=j.hp;wildUse(state,fire);wildUse(state,fire);
   expect(j.hp===before+25&&!wildCanTap(j,fire),'rest limit');
   j=freshRun('wood');const wolf=j.nodes.find(enemy);at(j,wolf);
   hitEnemy(state,wolf,wolf.max);const kills=state.kills;
   hitEnemy(state,wolf,wolf.max);expect(state.kills===kills,'duplicate kill');
   const wood=j.nodes.find(n=>n.t==='wood');at(j,wood);
   expect(!harvest(state,{...wood}),'detached supply');
   j=freshRun('dunes');const pillars=allNodes(j,'obelisk');pillars[2].index=pillars[0].index;
   expect(!checkSave(state),'invalid pillar save');
   j=freshRun('wood');j.rescued=true;expect(!checkSave(state),'invalid escort save');
   j=freshRun(8);j.nodes[0].turn='1';expect(!checkSave(state),'invalid mirror save');
   j=freshRun(10);j.found=3;expect(!checkSave(state),'invalid guards save');
   j=freshRun(6);j.cleared=true;expect(!checkSave(state),'invalid victory save');
   const samples=stress?Array.from({length:50},(_,i)=>[i+1,2]):[[12,0],[19,1],[22,0],[40,0],[49,0]];
   for(let r=0;r<(stress?20:1);r++)for(const [seed,turn] of samples){
    const {grid,list,rng}=shapeField(r,seed);
    const pick=()=>fieldPoint(list[Math.floor(rng()*list.length)]);
    for(let k=0;k<=turn;k++){
     Object.assign(j,pick(),{grid});
     const target=pick();goal={...target};
     for(let t=0;t<2400&&goal&&dist(j,target)>.08;t++)followField(j,target,[.073,.2,.31][k]);
     paths++;expect(dist(j,target)<=.08,'corner detour '+r+'/'+seed+'/'+k);
    }
   }
   goal=null;
   state=fresh();Math.random=original;refresh();
   return {zones,steps,saves,escorts,paths,failures:[...failures]};
  },process.argv.includes('--stress'));
  console.log(audit);assert.deepEqual(audit.failures,[]);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
