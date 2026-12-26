'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  p.setDefaultTimeout(5000);
  const errors=[],ev=s=>p.evaluate(s),tap=k=>p.locator(k).tap(),shot=async n=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/ward7-'+n+'.png'})};
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  await ev('state.sound=false');await tap('.nav [data-do=realm]');await tap('.wards7 summary');await tap('[data-ward7="start:0"]');
  assert(await ev('checkSave(state)&&state.wards7.lots[0].job===0'));await shot('found');
  await p.reload();assert(await ev('state.wards7.lots[0].folk===1'));
  const results=await p.evaluate(()=>{
   const ok=(v,n)=>{if(!v)throw Error(n)},add=(s,t,x=10,z=-8)=>s.town.push({t,x,z,l:3,at:Date.now()});
   const win=(s,die=false)=>{
    const j=s.journey={hp:100,cleared:true},msg=wardReturn7(s,j,die);
    if(!die)ok(msg&&!wardReturn7(s,j,false),'repeat');s.journey=null;
   };
   const s=structuredClone(state),w=s.wards7;
   ok(!wardOrder7(s,8,'start',0)&&!wardOrder7(s,-1,'start',2)&&!wardOrder7(s,0,'start',99),'bad job');
   win(s,true);ok(!w.day,'dead');
   win(s);ok(w.lots[0].folk===2&&w.stock[0]===1,'arrival');
   for(let a=0;a<2;a++)win(s);
   ok(w.lots[0].short===2,'shortage');
   s.town[1].x=18;win(s);ok(!wardView7(s,0,0).active&&w.lots[0].short===2,'moved');s.town[1].x=-3.1;
   s.gold=10000;s.food=10000;s.steel=500;s.wood=s.stone=500;
   add(s,'forge');s.districts=wards7.slice(1);
   for(let i=1;i<9;i++){
    const [,l,x,z]=districts[wards7[i]];add(s,i%5===2?'manor':'house',x,z);add(s,trades7[i%5][2][0],x,z);
    ok(wardOrder7(s,i,'start',i%5),'open '+i);
   }
   const before=structuredClone(s);
   const importTest=structuredClone(s),q=importTest.wards7;
   const demand=grantKinds7[wardView7(importTest,0,0).need];
   q.stock[demand]=1;ok(wardOrder7(importTest,0,'route'),'enable');
   q.lots.fill(null,1); const previous=importTest.food;win(importTest);ok(importTest.food>previous,'import must produce the harvest');ok(q.lots[0].short===0&&q.lots[0].streak===1&&validWards7(importTest),'import');
   ok(wardOrder7(importTest,0,'route')&&!q.lots[0].route,'disable');
   for(let n=0;n<60;n++){
    for(let i=0;i<9;i++){
     const a=w.lots[i],v=wardView7(s,i,a.job);
     if(!v.supply){
      ok(wardOrder7(s,i,'grant')||wardOrder7(s,i,'relief'),'aid');
      ok(!wardOrder7(s,i,'relief'),'double');
     }
    }
    win(s);ok(validWards7(s),'legal state');
   }
   ok(w.lots.every(a=>a.star===3)&&wardTrade7(s),'rank');
   s.hero.bag.push({id:0,gem:1,enchant:2});
   for(let i=0;i<10;i++){
    w.stock[i>>1]=10;
    ok(masterSmith7(s,i)&&!masterSmith7(s,i),'forge');
    const id=masterId7(i>>1,i%2);
    heroKit(s).wear[heroCatalog[id].slot]=id;
    ok(masterEffect7(s,heroCatalog[id])&&validWards7(s)&&heroValid(s),'equipped');
    const stat=heroStats(s),e=structuredClone(s);delete e.master7;
    const m=masterworks7[i>>1],slot=m[2];
    ok(Math.abs(stat.traits[slot]-heroStats(e).traits[slot]-m[3]*(i%2?1.5:1))<1e-5,'pair');
   }
   ok(s.hero.bag.length===10&&s.hero.bag[0].gem===1&&s.hero.bag[0].enchant===2,'preserve sockets');
   for(const bad of [null,{},[1,1],[55],['4'],[-1]])ok(!validWards7({...s,master7:bad}),'bad item');
   for(const bad of [null,{},before.wards7.lots.slice(2)])ok(!validWards7({...s,wards7:bad}),'bad state');
   Object.assign(state,{gold:1000,food:1000,steel:100});add(state,'forge');
   for(let n=0;n<12;n++){wardOrder7(state,0,'relief');win(state)}
   refresh();ok(checkSave(state),'town');
   return {districts:w.lots.length,families:w.lots.reduce((n,a)=>n+a.folk,0),pieces:s.hero.bag.length};
  });
  await shot('market');await tap('[data-do=catalog]');await shot('catalog');await tap('.relics7 summary');await shot('smith');await tap('[data-smith7="0"]');
  assert(await ev('checkSave(state)&&state.master7[0]===0'));await p.reload();assert(await ev('state.hero.bag.some(a=>a.id===0)&&state.wards7.day===12'));
  await tap('.nav [data-do=bag]');await tap('[data-gear="0"]');assert(await ev("!!$('gearTry')&&modal.innerText.includes('Greenwake')"),'Reforged gear detail');
  await shot('equipment');await ev('closePanel()');
  for(const [width,height] of [[320,568],[740,360],[393,852]]){
   await p.setViewportSize({width,height});await ev('upgrades()');await tap('.wards7 summary');
   await tap('[data-ward7="plan:2"]');await shot('fit'+width);
   assert(await ev("Array.from(document.querySelectorAll('.wards7 button')).every(b=>b.offsetWidth>=40&&b.offsetHeight>=44&&b.getBoundingClientRect().right<=innerWidth)"));
  }
  assert.deepEqual(errors,[]);console.log('PASS wards '+JSON.stringify(results)+' lifecycle, setbacks, 10 reforges, matched pairs, four touch sizes, save reload');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
