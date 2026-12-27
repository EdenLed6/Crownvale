'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true});
  p.setDefaultTimeout(5000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=x=>p.evaluate(x);
  assert.equal(await ev("typeof validVoyages209"),'function');
  const runs=await p.evaluate(()=>{
   const check=(n,m)=>{if(!n)throw Error(m)};
   const s=fresh();s.sound=false;
   check(validVoyages209(s),'legacy save');
   for(const k of [null,{},[],{wins:1,bonus:2,runs:{}},{wins:-1,bonus:0,runs:{}},{wins:0,bonus:0,runs:{0:'!'}},{wins:0,bonus:0,runs:{20:'0'}}])check(!validVoyages209({voyages209:k}),'invalid');
   return paths209.map((d,i)=>{
    check(d.map.length===42&&d.map.includes('S')&&d.map.includes('E'),d.title);
    const entry=start209(i),before=JSON.stringify(s);
    check(step209(entry,99)===null,'out of bounds');
    let timeout=entry;
    while(!timeout.lost)timeout=step209(timeout,timeout.pos);
    check(timeout.turn<=d.time&&!timeout.won&&!moves209(timeout).length,'loss');
    const failed=fresh(),xp=failed.xp,steel=failed.steel;
    settle209(failed,timeout);
    check(failed.xp===xp&&failed.steel===steel&&JSON.stringify(s)===before,'no payout on loss');
    const q=[entry],seen=new Set();let goal;
    for(let k=0;k<q.length&&!goal;k++){
     const v=q[k];
     const key=[v.pos,v.follower,v.mask,v.health,v.turn%4,v.fuel,v.broken].join(':');
     if(seen.has(key))continue;seen.add(key);
     for(const to of moves209(v)){
      const n=step209(v,to);
      if(n.won&&n.mask&1){goal=n;break}
      if(!n.won&&!n.lost)q.push(n);
     }
     check(q.length<100000,d.title+' solver budget');
    }
    check(goal,'No perfect path through '+d.title);
    for(let a=1;a<goal.log.length;a++)check(validVoyages209({voyages209:{wins:0,bonus:0,runs:{[i]:goal.log.slice(0,a)}}}),d.title+' resume '+a);
    check(!validVoyages209({voyages209:{wins:0,bonus:0,runs:{[i]:goal.log}}}),'finished in save');
    const result=settle209(s,goal);check(result.xp>0&&result.extra,d.title);
    const same=JSON.stringify(s);settle209(s,goal);check(same===JSON.stringify(s),'duplicate payout');
    check(validVoyages209(s),'save '+i);
    return goal.log;
   });
  });
  assert.equal(runs.length,20);
  console.log('PASS 20 optional treasures, routes, intermediate saves, payouts, replay protection',runs.map(r=>r.length));
  const tap=q=>p.locator('.cvChart '+q).last().tap();
  const shot=async name=>{if(process.env.SHOTS209)await p.screenshot({path:path.join(process.env.SHOTS209,'voyage-'+name+'.png')})};
  for(const [width,height,i] of [[320,480,1],[568,320,18],[390,844,4],[360,760,0]]){
   await p.setViewportSize({width,height});
   await ev('state=fresh();state.sound=false;state.chapter=10;refresh();worldAtlas("lands");atlasPreview("land:'+i+'")');
   await tap('.offer209');
   await shot('map-'+i);
   assert(await ev("Array.from(modal.querySelectorAll('.chart209 button:not(:disabled)')).every(b=>{const r=b.getBoundingClientRect();return r.width>=38&&r.height>=38&&r.bottom<=innerHeight&&r.top>=0&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('button')===b})"),'buttons at '+width);
  }
  await tap('.wait209');
  await tap('[data-do=restart209]');await tap('[data-do=retry209]');
  for(let k=0;k<runs[0].length;k++){
   const n=runs[0].charCodeAt(k)-65;
   await tap('button[data-do="stride209:'+n+'"]:enabled');
   if(k===3){
    await p.reload();
    await ev('worldAtlas("lands");atlasPreview("land:0")');
    assert.equal(await ev("state.voyages209.runs[0]"),runs[0].slice(0,4));
    await tap('.offer209');
   }
  }
  await shot('safe');
  assert.equal(await ev("state.voyages209.bonus"),1);
  assert.equal(await ev("state.steel"),1);
  await tap('.hands209 [data-do=retreat209]');
  assert.equal(await ev("atlas23.selection"),'land:0');
  assert.equal(await ev("modal.querySelector('.worldSheet').dataset.destination"),'land:0');
  await tap('.offer209');
  assert(await ev("dismissWorldSheet();!!modal.querySelector('.offer209')"));
  console.log('PASS mobile touch, reset, four layouts, reload, recovery and map return');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
