'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const result=await p.evaluate(()=>{
  function need(a,m){if(!a)throw Error(m)}
  let count=0;
  for(const id of [0,2])for(const mask of [0,1,2,3])for(const visit of [0,1,2,3,4,5,6,7]){
   const s=fresh();s.sound=false;s.chapter=10;s.visits=visit;
   const base=id===0?80:20;s.domain.known=[base];
   for(const bit of [1,2])if(bit&mask)s.domain.known.push(base+bit);
   need(depart(s,id),'depart');const j=s.journey;
   if(id===2){j.room='cache';current(j).seen=true;j.nodes=current(j).nodes}
   need(typeof branchOptions10==='function','no usable research fork');
   const options=branchOptions10(s,j);
   need(options.length===s.domain.known.length-1+(id?2:0),'fork count');
   for(const key of options){
    const copy=JSON.parse(JSON.stringify(s)),trip=copy.journey;
    const point=branchSpot10(trip);
    Object.assign(trip,point);
    need(takeBranch10(copy,key),'choice '+key);
    need(!takeBranch10(copy,key),'double decision');
    if(key===22)need(!trip.rooms.trial.nodes.some(n=>n.t==='trap'&&!n.done),'live spike under span');
    need(checkSave(copy),'invalid branch '+key);
    if(key===0){
     need(!settleSeam10(copy,trip,true)&&!settleSeam10(copy,trip,false),'premature ore');
     trip.nodes.find(enemy).done=true;trip.cleared=true;
     need(!settleSeam10(copy,trip,true)&&settleSeam10(copy,trip,false)&&!settleSeam10(copy,trip,false)&&copy.domain.ore===1,'seam payout');
    }
    count++;
   }
  }
  const s=fresh();s.outlands=Array(20).fill(1);
  s.routes10={v:1,recent:[[1,0,0,0,2],[0,0,0,0,2]]};
  need(suggest10(s)>=0&&regions23[suggest10(s)].job!==regions23[1].job,'recommendation');
  s.routes10.recent[0][0]=20;need(!checkSave(s),'invalid history');
  return count;
 });
 assert.equal(result,128);assert.deepEqual(errors,[]);console.log('PASS',result,'route choices, four fork states, persistence, conditional ore, varied lead');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
