'use strict';
// Optional elapsed-time touch trace. Uses world controls and a deterministic site layout.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(12000);
const ev=x=>p.evaluate(x),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap({timeout:4000});
const snap=name=>p.screenshot({path:'qa/tales14-play-'+name+'.png'});
await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
await ev('state=fresh();state.sound=false;state.chapter=2;refresh();worldAtlas("lands");window.realRng=Math.random;Math.random=()=>.987');
await tap('country:0');
await tap('venture');await tap('walkRoad');
await p.waitForFunction('state.journey?.post14&&!state.journey?.road&&actors[0]?.n===state.journey');
await ev('Math.random=window.realRng');
await snap('spawn');
const info=await ev('(()=>{const j=state.journey;return {start:[j.x,j.z],inn:fieldPoint(j.post14.cells[0]),entry:fieldCell(j.x,j.z),aid:j.post14.aid}})()');
console.log(info);
const c=await p.context().newCDPSession(p);
const touch=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:x==null?[]:[{x,y,id:1}]});
const box=await p.locator('.stick').boundingBox(),x=box.x+box.width/2,y=box.y+box.height/2;
const walk=async k=>{
 for(let step=0;step<80;step++){
  const dest=await p.evaluate(k=>{
   const j=state.journey,target=j.post14.cells[k],here=fieldCell(j.x,j.z),r=fieldFlood(j.grid,target).dist;
   if(storyAction10(j)?.k===k&&document.querySelector('.strike').dataset.mode===['Enter','Read','Read','Solve'][k])return null;
   const n=here===target?target:adj23(here).find(q=>r[q]===r[here]-1),p=fieldPoint(n),d=dist(j,p);
   return {p,here,n,v:[(p.x-j.x)/d,(p.z-j.z)/d],mode:document.querySelector('.strike').dataset.mode};
  },k);
  if(!dest)return step;
  if(step===0||step%10===9)console.log('progress',k,step,dest.mode,dest.n,dest.here,await ev('({hp:state.journey?.hp,mode:modal.hidden,goal:goal?.end,hero:state.journey?.x})'));
  if(dest.mode==='Strike'){
    // One input per attack cooldown instead of repeated taps.
    await p.waitForFunction(()=>!state.journey||!(state.journey.cool>0)||!modal.hidden);
    await p.locator('.strike').first().tap();
    continue;
  }
  if(dest.mode==='Gather'&&dest.n===dest.here){
    await p.locator('.strike').first().tap();continue;
  }
  await touch('Start',x,y);await touch('Move',x+dest.v[0]*40,y+dest.v[1]*40);
  try{await p.waitForFunction(p=>dist(state.journey,p)<.43||document.querySelector('.strike').dataset.mode==='Strike',dest.p,{timeout:2500})}
  finally{await touch('End')}
 }
 await snap('at-limit');throw Error('movement budget exhausted '+k);
};
console.log('Doorway',await walk(0));
await snap('arrival');
await p.locator('.strike').tap();
await p.locator('[data-road14="begin"]').tap();
await snap('search');
assert(await ev('state.folks14[0]===1&&checkSave(state)'));
for(const k of [1,2,3]){
 const n=await walk(k);
 console.log('Physical approach',k,n);
 await p.locator('.strike').tap();
 if(k<3)await p.locator('[data-road14="begin"]').tap();
 else{
  await p.locator('[data-road14="1"]').tap();
  await p.locator('[data-road14="choice1"]').tap();
 }
 await snap('clue'+k);
}
assert(await ev('state.folks14[0]===6&&checkSave(state)'));
assert.deepEqual(errors,[]);
console.log('PASS real travel, Red Inn, both witnesses, verdict and valid save');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
