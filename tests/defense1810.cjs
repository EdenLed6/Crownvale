'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(6000);
  await p.goto(pathToFileURL(require('path').resolve('web/index.html')).href);
  await p.evaluate(()=>document.fonts.ready);
  const ev=x=>p.evaluate(x),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  assert(await ev('typeof assault16.threat==="function"'),'No expert wave rules');
  const shot=async tag=>{if(process.env.DEFENSE_SHOTS)await p.screenshot({path:require('path').join(process.env.DEFENSE_SHOTS,'defense-'+tag+'.png')})};
  const summary=await ev(()=>{
   const check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const unlock=fresh();unlock.badges16=4095;
   for(const id of [6,7,8]){
    const r=createAssault16(unlock,id,true);
    orderAssault16(r,'start');
    for(let i=0;i<3;i++)tickAssault16(r,1);
    const n=r.enemies[0],q=r.elite1810;
    if(id===6){
     check(!orderAssault16(r,'volley',r.keep.x,r.keep.z)&&!q.broken,'volley miss');
     const pair=r.enemies.find(e=>e!==n&&Math.hypot(n.x-e.x,n.z-e.z)<6);
     check(pair&&orderAssault16(r,'volley',(n.x+pair.x)/2,(n.z+pair.z)/2)&&q.broken,'shield counter');
     const hp=n.hp;
     check(!orderAssault16(r,'volley',n.x,n.z)&&hp===n.hp,'double volley');
    }else if(id===7){
     check(orderAssault16(r,'rally',r.keep.x,r.keep.z)&&!q.broken,'distant rally');
     check(orderAssault16(r,'rally',n.x,n.z)&&q.broken,'rush counter');
    }else{
     check(!orderAssault16(r,'repair',r.keep.x,r.keep.z)&&!q.broken,'untouched keep');
     for(let i=0;i<4;i++)tickAssault16(r,1);
     check(r.keep.hp<r.keep.max&&orderAssault16(r,'repair',r.keep.x,r.keep.z)&&q.broken,'fire counter');
    }
    check(validAssault16(r),'counter restore '+id);
   }
   function match(id,mode,strong=false){
    const s=fresh();s.town[0].l=strong?7:4;s.badges16=4095;
    s.town.push({t:'barracks',x:6,z:-6,l:strong?6:3},{t:'tower',x:0,z:-5,l:strong?5:2},{t:'forge',x:8,z:2,l:strong?5:2});
    province189(s,1,true).links[1]=3;
    let r=createAssault16(s,id,mode!=='veteran');
    check(validAssault16(r),'invalid start');
    if(mode!=='veteran'){
     for(const mod of [{broken:'yes'},{clock:-1},{clock:30}]){
      check(!validAssault16({...r,elite1810:{...r.elite1810,...mod}}),'corrupt elite');
     }
    }
    orderAssault16(r,'start');
    const seen=new Set();let orders=0;
    for(let step=0;step<900&&r.phase==='fight';step++){
     const kind=assault16.threat(r);
     if(kind)seen.add(kind);
     if(step%8===0&&r.enemies.length&&mode!=='idle'){
      const n=r.enemies[0],counter=mode==='counter';
      if(counter&&kind==='rush'&&!r.elite1810.broken)orderAssault16(r,'rally',n.x,n.z);
      const cluster=t=>r.enemies.filter(e=>Math.hypot(t.x-e.x,t.z-e.z)<3.2).length;
      const aim=counter?[...r.enemies].sort((a,b)=>cluster(b)-cluster(a))[0]:n;
      if(!r.volley)orderAssault16(r,'volley',aim.x,aim.z);
      if(r.keep.hp<r.keep.max-(counter&&kind==='fire'&&!r.elite1810.broken?0:80))orderAssault16(r,'repair',r.keep.x,r.keep.z);
      if(r.elite1810?.broken)orders++;
     }
     tickAssault16(r,.25);
     if(step%37===0){
      r=JSON.parse(JSON.stringify(r));check(validAssault16(r),'invalid restore '+id+' '+mode+' '+step);
     }
    }
    check(validAssault16(r)&&['won','lost'].includes(r.phase),'unfinished');
    return {id,mode,won:r.phase==='won',hp:Math.round(r.keep.hp),seen:[...seen],orders};
   }
   return [false,true].flatMap(strong=>['veteran','idle','basic','counter'].map(mode=>{
    const matches=[6,7,8,9,10,11].map(id=>match(id,mode,strong));
    return {strong,mode,wins:matches.filter(m=>m.won).length,hp:matches.map(m=>m.hp),seen:[...new Set(matches.flatMap(m=>m.seen))]};
   }));
  });
  console.table(summary);
  assert.equal(summary[0].wins,6);
  assert(summary[2].wins<summary[0].wins,'Expert needs new tactics');
  assert(summary[3].wins>summary[2].wins,'Counters must matter');
  assert(summary[7].wins>=4,'Upgraded teams must be viable');
  assert.equal(summary[3].seen.length,3);
  await ev('state.sound=false;state.chapter=2;refresh()');
  await tap('realm');await tap('council13:open');await tap('council13:join');
  assert(await ev('frontAction16("elite-6");!state.front16'));
  await ev('state.badges16=65;council13()');
  assert(await p.locator('.elite1810 svg path').count()>0,'Missing banner');await shot('entry');await tap('front16:elite-6');
  assert(await ev('state.front16.elite1810&&checkSave(state)'));
  for(const [width,height] of [[320,480],[360,780],[640,320],[512,256]]){
   await p.setViewportSize({width,height});
   assert(await ev('Array.from(hud.querySelectorAll(".orders16 button,.watch16 button")).every(b=>{const r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})'));
  }
  await shot('prepare');
  await p.setViewportSize({width:360,height:780});
  await tap('front16:start');
  await ev('for(let i=0;i<3;i++)tickAssault16(state.front16,1);updateFront16(state.front16,true)');
  assert(await ev('!!hud.querySelector("[data-do=\\"front16:volley\\"].counter1810")'));
  await shot('counter');await tap('front16:pause');
  await p.reload();
  assert(await ev('!!state.front16?.elite1810&&checkSave(state)'));
  assert(await ev('(()=>{const t=structuredClone(state),r=t.front16;delete t.front16;const a=t.xp,b=t.steel;if(frontReward16(t,r))return false;r.phase="won";return !!frontReward16(t,r)&&t.xp===a+90&&t.steel===b+4&&!frontReward16(t,r)&&checkSave(t)&&!checkSave({...t,banners1810:64})&&!checkSave({...t,badges16:1})})()'));
  assert.deepEqual(errors,[]);
  console.log('PASS 48 siege replays, reloads, eligibility, badges, touch and payout');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
