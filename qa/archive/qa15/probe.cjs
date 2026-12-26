'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
 p.setDefaultTimeout(5000);
 const ev=t=>p.evaluate(t),tap=t=>p.locator('[data-do="'+t+'"]:visible').last().tap(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const shot=async t=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/siege14-'+t+'.png'})};
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const paths=await ev(()=>{
  const test=(cond,msg)=>{if(!cond)throw Error(msg)};
  const s=fresh();s.chapter=2;s.council13=newMarch13();
  test(!dispatch14(s,6,'start'),'locked battle');
  const list=[];
  for(let id=0;id<12;id++){
   test(dispatch14(s,id,'start'),'start');
   const r=s.siege14.run;
   let failed=0,won=0,best;
   const search=m=>{
    const a=siegeState14({...r,moves:m});
    if(a.over){if(a.won){won++;if(!best)best=m}else failed++;return}
    for(const n of [0,1,2])search(m+n);
   };
   search('');
   test(won&&failed,'unsolvable or automatic '+id);list.push(best);
   const xp=s.xp;
   for(const [step,m] of [...best].entries()){
    test(dispatch14(s,id,+m,step),'move');
    test(!dispatch14(s,id,+m,step),'stale turn');
    test(validSiege14(s)&&checkSave(s)&&unpackVale(JSON.stringify(s)).siege14.run.moves===best.slice(0,step+1),'reload '+id+' '+step);
   }
   test(s.xp===xp+(id<6?35:70),'reward');
   dispatch14(s,id,'start');[...best].forEach((m,n)=>dispatch14(s,id,+m,n));
   test(s.xp===xp+(id<6?35:70),'duplicate');
  }
  test(s.siege14.flags===4095&&s.siege14.wins===4095,'all awards');
  for(const change of [{id:12},{hp:99},{moves:'0a'},{moves:'1111111111'},{cover:[0,1,3]}]){
   test(!validSiege14({...s,siege14:{...s.siege14,run:{...s.siege14.run,...change}}}),'invalid run');
  }
  const c=s.council13;c.turn=2;c.owner.fill(3);c.guard.fill(1);
  const target=attackMarch13(s,c).i;
  const report=councilReturn13(s,{expanse:0,wild:'expanse',tier:1,hp:1},true);
  test(report.includes('Raid blocked')&&c.guard[target]===1&&s.siege14.flags===(4095^(1<<target)),'raid');
  const k=s.town[0];
  s.trim=[-1,0,1].map(dx=>({x:k.x+dx,z:k.z-4,t:dx?'wall':'gate'}));
  test(guard14(s,0).line[1]===1&&guard14(s,2).line[1]===0,'layout');
  s.trim.pop();test(guard14(s,0).line[1]===0,'open gate');
  state=fresh();state.sound=false;state.chapter=2;refresh();return list;
 });
 await tap('realm');await tap('council13:open');await tap('council13:join');
 await tap('siege14:open-0');await tap('siege14:start-0-0');await shot('start');
 for(const [width,height] of [[262,534],[320,568],[568,320],[360,780]]){
  await p.setViewportSize({width,height});
  console.log(width,await ev(`(()=>{const c=modal.firstChild,x=c.getBoundingClientRect().right;return [c.scrollWidth,c.clientWidth,Array.from(c.querySelectorAll("*")).filter(v=>v.getBoundingClientRect().right>x+1).map(v=>v.className).slice(0,10)]})()`));
 }
 for(const [step,m] of [...paths[0]].entries()){
  await tap('siege14:'+m+'-0-'+step);assert.equal(await ev('state.siege14.run.moves.length'),step);await tap('siege14:commit-0-'+step);
  if(!step){
   await p.reload();await ev('state.sound=false;refresh()');await tap('realm');await tap('council13:open');await tap('siege14:open-0');
  }
 }
 await shot('held');assert.match(await p.locator('.siege14').innerText(),/Line held/i);
 await tap('siege14:open-6');await tap('siege14:open-0');
 assert.match(await p.locator('.siege14').innerText(),/Antler Ford/i);
 await ev('gameBack()');assert(await p.locator('.c13board').isVisible());
 await ev('gameBack()');assert(await p.locator('.hall14').isVisible());
 assert.deepEqual(errors,[]);
 console.log('PASS 12 solvable and losable battles, guarded lanes, raid, resume, stale turn, rewards, layouts and Back',paths);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

