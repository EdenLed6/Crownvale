'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const ev=s=>p.evaluate(s);
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
 await ev('state=fresh();state.chapter=10;state.sound=false;state.echo43={...blankEcho43(),log:[0]};state.outlands=Array(20).fill(0);state.outlands[0]=1;refresh();worldAtlas("lands")');
 assert.equal(await p.locator('.freshRoute43').count(),3);
 const proof=await ev(`(()=>{
  const attempts=[];
  for(let policy=0;policy<4;policy++){
   const s=fresh();s.chapter=10;s.outlands=Array(20).fill(0);s.outlands[0]=1;s.echo43={...blankEcho43(),log:[0]};
   const samples=[],lands=new Set(),tasks=new Set();let prev=0;
   for(let t=0;t<480;t++){
    const list=freshRoutes43(s);
    if(list.length!==3||new Set(list.map(q=>q.kind)).size!==3||new Set(list.map(q=>regions23[q.land].job)).size!==3)throw Error('duplicate options');
    const g=list[policy===3?(t*t+1)%3:policy];
    if(s.echo43.log.slice(-4).includes(g.land)||regions23[prev].job===regions23[g.land].job)throw Error('repeated last job');
    const j={expanse:g.land,tier:3,cleared:true,land42:{boon:g.kind},hp:10000,front43:{done:true},grid:[1],fog:[1],nodes:[]};
    const steel=s.steel,old=s.xp;
    s.journey=j;s.outlands[g.land]++;
    const booked=detour43(s,j.expanse);
    if(booked?.kind!==g.kind)throw Error('offer changed at victory');
    if(recordEcho43(s,j,false)||s.steel!==steel+1||s.xp!==old+20||!validEcho43(s))throw Error('payout');
    s.journey=null;lands.add(g.land);tasks.add(g.kind);prev=g.land;samples.push(g.land);
   }
   attempts.push([lands.size,tasks.size]);
  }
  return attempts;
 })()`);
 assert(proof.every(([n,k])=>n===20&&k===8),JSON.stringify(proof));
 await ev('atlasPreview("land:"+freshRoutes43(state)[0].land)');
 assert.equal(await p.locator('.worldSheet .echoTrip43').count(),1);
 if(process.argv.includes('--shots'))await p.screenshot({path:'qa/routes43.png'});
 await ev(`closePanel();state=fresh();state.chapter=10;state.sound=false;startExpanse(state,11,2);refresh();
 window.testN=state.journey.nodes.find(n=>n.role==='lord');state.journey.found=3;
 testN.heroName="The Candle Widow";Object.assign(testN,{x:state.journey.x,z:state.journey.z});makePins();`);
 assert(await ev(`(()=>{const item=pinList.find(q=>q.n===testN),before=screenAt;try{
 for(const x of [3,innerWidth-2]){
  screenAt=()=>[x,222];positionPins();
  const r=item.el.getBoundingClientRect();
  if(!r.width||r.left<0||r.right>innerWidth)return false;
 }return true;
 }finally{screenAt=before}})()`));
 assert.deepEqual(errors,[]);console.log('PASS 1,920 simulated frontier choices, all regions and objective types represented',proof);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
