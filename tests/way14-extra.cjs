'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const ev=x=>p.evaluate(x),tap=x=>p.locator('[data-do="'+x+'"]:visible').last().tap();
  const shot=async n=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/way14-'+n+'.png'})};
  await ev("state=fresh();state.chapter=2;state.sound=false;state.trackedQuest='job0-0-0';state.jobs41={pins:['pale','job0-2-0'],done:[]};refresh();worldAtlas();finder11()");
  assert.equal(await p.locator('.pickList11 [data-do=wolf11]').count(),1,'Secondary tracked hunt must have its own finder row');
  const briar=p.locator('[data-do="see11:zone:0"]');
  assert.match(await briar.innerText(),/Defeat 2 foes/);assert.match(await briar.innerText(),/Read paw prints/);await shot('parallel');
  await briar.tap();const preview=()=>p.locator('.worldSheet').innerText();
  assert.match(await preview(),/2 seals/);assert.match(await preview(),/36 XP/);await shot('orders');
  await ev("state=fresh();state.chapter=2;state.sound=false;state.trace9=newTrace9();state.trace9.focus=0;state.trace9.relay=7;state.trace9.ruling[6]=1;state.trace9.mask[6]=3;refresh();worldAtlas();finder11()");
  assert.match(await p.locator('[data-do="see11:land:7"]').innerText(),/Courier/);
  await tap('see11:land:7');assert.match(await preview(),/25 XP/);await tap('under43');assert.match(await preview(),/Surface only/);
  await ev("worldAtlas();finder11('tale')");await shot('stories');
  const order=await ev(`(()=>{state.tales11=Array(20).fill(0);state.tales11[2]=2;
   const list=pickTrips11(state,'tale').map(g=>g.j.expanse);
   return [list.length,new Set(list).size,list.indexOf(2),new Set(list.slice(0,5).map(i=>tales11[i][1])).size];})()`);
  assert.deepEqual(order,[20,20,19,5]);
  const ledger=await ev(`(()=>{let n=0;
   for(let i=0;i<20;i++)for(let t=1;t<=5;t++)for(let v of [0,1])for(let under of halls43[i]?[false,true]:[false]){
    const s=state=fresh();s.sound=false;s.chapter=10;s.outlands=Array(20).fill(v);s.outlands[i]=v;
    const before=[s.wood,s.stone,s.food,s.gold],forecast=clearGoods14(s,i,t,under);
    if(!startExpanse(s,i,t,under))throw Error('No expedition');
    const j=s.journey;for(const a of j.nodes)if(a.role==='guard'||a.role==='lord'||a.site!=null)a.done=true;
    j.found=3;resolveField(s);
    if(!j.cleared||goods.some((k,q)=>s[k]-before[q]!==forecast[k]+(k==='gold'?j.seed%7:0)))throw Error('Claim mismatch '+JSON.stringify({i,t,v,under,forecast,actual:j.loot,seed:j.seed%7}));
    n++;
   }return n;})()`);
  assert.equal(ledger,250);assert.deepEqual(errors,[]);
  console.log('PASS secondary hunt, two order projections, courier surface vs underground, five front-loaded tale mechanics and 250 actual clear goods checks');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
