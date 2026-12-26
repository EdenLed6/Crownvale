'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
function history8(){
 const need=(x,msg)=>{if(!x)throw Error(msg)};
 const sign=(s,op,k=0,i=0)=>realmAction5(s,op,i,k,s.realms5?.seq||0);
 const advance=s=>{s.victories++;resolveRealms5(s);resolveLiving6(s);need(checkSave(s),'bad save after turn '+s.victories)};
 const begin=()=>{
  const s=fresh();
  Object.assign(s,{chapter:10,wood:10000,food:10000,gold:10000,stone:10000,sound:false});
  s.saga.books.slice(0,11).forEach(b=>Object.assign(b,{story:8,choice:0}));
  need(sign(s,'envoy'),'initial');
  resolveLiving6(s);
  need(sign(s,'chart7'),'chart');
  return s;
 };
 function move(s,peace=true,pick=0){
  const w=s.dominions7,ready=w.path.length===taleAt7(w).count,opts=candidates7(w);
  const k=ready?w.path.at(-1):opts[pick%opts.length];
  const op=ready?peace?'mercy7':'iron7':peace?'sail7':'march7';
  need(sign(s,op,k),'cannot '+op+' '+[w.round,w.path,k]);
  need(checkSave(s),'after '+op);advance(s);
 }
 const s=begin(),w=s.dominions7;
 while(w.legacy.length<6)move(s);
 need(w.tide8,'sixth law must open a new sea');
 const old=structuredClone(s);delete old.dominions7.tide8;
 move(old);move(old);
 need(checkSave(old)&&!old.dominions7.tide8,'legacy mid route');
 move(old);move(old);move(old);
 need(old.dominions7.tide8.start===1&&old.dominions7.round===1,'legacy storm handoff');
 const nonce=s.realms5.seq;
 need(!sign(s,'guild7',7)&&!sign(s,'warden7',9,2),'wrong seat');
 need(sign(s,'guild7',0),'sponsor');
 need(!realmAction5(s,'warden7',1,9,nonce)&&!sign(s,'warden7',9,1),'cannot sponsor twice');
 need(s.realms5.peers[0].pact&&s.living6.court[0].focus===1,'guild alliance');
 const betrayal=structuredClone(s);
 advance(betrayal);
 need(sign(betrayal,'break'),'break alliance');
 need(!patron8(betrayal.dominions7),'breaking alliance should cancel benefits immediately');
 advance(betrayal);
 need(!patron8(betrayal.dominions7)&&!sign(betrayal,'guild7',0),'broken oath lock');
 const ballot=structuredClone(s);
 let b=ballot.dominions7;
 while(portBallot7(b,b.turn+1).due!==1)advance(ballot);
 const key=portBallot7(b,b.turn+1).k;
 b.contract=key===6?8:6;
 b.escort[key]=0;
 b.hold[key]=0;
 b.renewed|=1<<key;
 const vote=portBallot7(b,b.turn+1);
 advance(ballot);
 need(b.hold[key]===vote.candidate&&b.escort[key]===1,'election needs protection from immediate recapture');
 const empire=structuredClone(s),sea=empire.dominions7;
 advance(empire);
 const town=portBallot7(sea,sea.turn+1).k;
 sea.hold=sea.hold.map((owner,k)=>seats7.includes(k)?owner:3);
 sea.escort.fill(0);sea.contract=town===1?2:1;
 sea.renewed=1<<town;sea.power[town]=5;sea.ruin[town]=0;sea.bins.fill(0);sea.bins.fill(9,9);
 need(!portBallot7(sea,sea.turn+1).safe,'empire cannot ignore charter terms');
 sea.contract=town;
 need(portBallot7(sea,sea.turn+1).safe,'contract protects a stretched empire');
 const native=homeRule7[town];
 need(!sign(empire,'free7',7)&&sign(empire,'free7',town)&&sea.hold[town]===native,'restore self rule');
 need(sea.escort[town]===4&&empire.realms5.peers[native].pact&&checkSave(empire),'protected alliance');
 advance(empire);
 need(!sign(empire,'free7',town)&&!sign(empire,'raid7',town),'no double release or treaty raid');
 advance(s);
 const conflict=structuredClone(s);
 const target=candidates7(w).find(k=>!seats7.includes(k));
 need(Number.isInteger(target),'non seat on opening route');
 const hand=structuredClone(s);
 hand.dominions7.hold[target]=0;hand.dominions7.cache[target]=1;
 hand.dominions7.renewed=1<<target;
 need(sign(hand,'annex7',target)&&!hand.dominions7.renewed,'new holder inherited an old term limit');
 move(conflict,false,candidates7(w).indexOf(target));
 const u=conflict.dominions7;
 need(wreck8(u,target)&&hazard7(u,target),'forced port should be wrecked');
 conflict.wood=2;
 need(!sign(conflict,'guard7',target)&&conflict.wood===2,'no discounted rebuild');
 conflict.wood=6;
 need(sign(conflict,'guard7',target)&&!wreck8(u,target)&&conflict.wood===0,'reconstruction');
 const f=structuredClone(s);
 for(let i=0;i<5;i++){move(s);move(f,false)}
 const paid=straits8(w),armed=straits8(f.dominions7);
 need(paid.length===1&&armed.length===1&&String(paid)!==String(armed),'map divergence');
 const [a,end]=paid[0];
 need(!coast7[a].includes(end)&&neighbors8(w,a).includes(end)&&neighbors8(w,end).includes(a),'actual canal');
 const survey=structuredClone(s),expanse=shore7[a][2];
 const journey=survey.journey={expanse,hp:10,cleared:true};
 need(dominionPreview7(survey,expanse).includes('Survey'),'field preview should explain discovery');
 const xp=survey.xp;
 need(!dominionReturn7(survey,journey,true)&&!survey.dominions7.tide8.survey,'defeat pays nothing');
 need(dominionReturn7(survey,journey,false).includes('+45 XP')&&survey.xp===xp+45,'first survey');
 need(!dominionReturn7(survey,journey,false)&&survey.xp===xp+45,'duplicate seal');
 survey.journey=null;survey.outlands=Array(20).fill(0);survey.outlands[expanse]=1;
 resolveRealms5(survey);resolveLiving6(survey);
 need(checkSave(survey)&&!dominionPreview7(survey,expanse).includes('Survey'),'survey persists');
 const forged=structuredClone(survey);
 forged.dominions7.tide8.survey=255;
 need(!checkSave(forged),'cannot discover undeveloped basins');
 for(const mutate of [d=>d.lanes.pop(),d=>d.ashes|=1<<7,d=>d.lanes.fill(1),d=>d.sponsor=[9,9],d=>d.start=-1,d=>d.chart=160,d=>d.sponsor=[0,0,4,1,0,0]]){
  const copy=structuredClone(s);mutate(copy.dominions7.tide8);
  need(!checkSave(copy),'forged sea '+mutate);
 }
 let routes=0;
 function all(q){
  if(q.path.length===4){routes++;return}
  const list=candidates7(q);
  need(list.length&&!list.some(x=>q.path.includes(x)),'blocked '+[q.round,q.path]);
  for(const k of list)all({...q,path:q.path.concat(k)});
 }
 const policies=[],forecasts=[];
 for(let mode=0;mode<3;mode++){
  let run=structuredClone(s);
  const deck=new Set(),maps=new Set(),last=new Set(),forecast=[];
  for(let i=0;i<64;i++){
   const q=run.dominions7;
   if(i<24)all(q);
   if(i>=19&&i<39)forecast.push(deck8(q));
   deck.add(taleAt7(q).name);maps.add(String(q.tide8.lanes));
   for(let j=0;j<5;j++){
    move(run,mode===0||mode===2&&(i+j)%3!==0,i+j);
    if(i>=44)last.add(q.hold.join(''));
   }
   if(i===7){
    const voyage=structuredClone(run),d=voyage.dominions7;
    voyage.outlands=Array(20).fill(0);
    for(const [k] of straits8(d)){
     const expanse=shore7[k][2],j=voyage.journey={expanse,cleared:true,hp:10};
     need(dominionReturn7(voyage,j,false),'field trip');
     voyage.journey=null;voyage.outlands[expanse]++;
     resolveRealms5(voyage);resolveLiving6(voyage);
     need(checkSave(voyage),'survey save');
    }
    need(d.tide8.survey===255&&escortCost8(d,7)===1,'harbor pilot perk');
   }
   run=JSON.parse(JSON.stringify(run));
  }
  need(deck.size>=20&&maps.size>8&&last.size>1,'stagnant '+[mode,deck.size,maps.size,last.size]);
  need(new Set(forecast).size===20,'forecast must draw all storms');
  forecasts.push(String(forecast));
  policies.push({mode,stories:deck.size,coasts:maps.size,last100:last.size});
 }
 need(new Set(forecasts).size===3,'decisions should change storm order');
 state=s;save();refresh();
 return {routes,policies};
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  page.on('pageerror',e=>errors.push(e.stack));page.setDefaultTimeout(5500);
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  console.log(await page.evaluate(history8));
  await page.reload();
  await page.evaluate('management(0);action("station:service")');
  await page.locator('.dais5 summary').tap();
  const tap=op=>page.locator('[data-do^="r5:'+op+':"]:visible').first().tap();
  await tap('coast7');await tap('find7:0:0');
  assert.equal(await page.locator('.seaChart7 .cut8').count(),1);
  for(const [width,height] of [[320,568],[360,780],[430,840],[740,360]]){
   await page.setViewportSize({width,height});
   for(const op of ['find7:0:0','policy7','scroll7']){
    await tap(op);
    assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('.sea7 button')].filter(b=>{
     b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();
     return r.width<40||r.height<42||b.scrollWidth>b.clientWidth+1||!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }).map(b=>b.dataset.do)`),[],width+' '+op);
    if(process.argv.includes('--shots')&&width===360){
     await page.locator('.sea7').evaluate(e=>{
      const scroller=modal.firstElementChild;
      scroller.scrollTop+=e.getBoundingClientRect().top-scroller.querySelector('header').getBoundingClientRect().bottom-5;
     });
     await page.screenshot({path:'qa/politics8-'+op.split(':')[0]+'.png'});
    }
    await tap('coast7');
   }
  }
  await page.setViewportSize({width:360,height:780});
  await page.evaluate(()=>{
   for(let i=0;i<4;i++){
    const w=state.dominions7;
    if(!realmAction5(state,'sail7',0,candidates7(w)[0],state.realms5.seq))throw Error('setup voyage');
    state.victories++;resolveRealms5(state);resolveLiving6(state);
   }
   save();
  });
  await tap('coast7');
  assert.equal(await page.locator('.plan8').count(),2);
  const shot=async name=>{
   if(!process.argv.includes('--shots'))return;
   await page.locator('.seaChart7').evaluate(e=>{
    const scroller=modal.firstElementChild;
    scroller.scrollTop+=e.getBoundingClientRect().top-scroller.querySelector('header').getBoundingClientRect().bottom-5;
   });
   await page.screenshot({path:'qa/politics8-'+name+'.png'});
  };
  await shot('vote');
  await tap('mercy7');
  assert.equal(await page.locator('.seaChart7 .cut8').count(),2);
  await page.evaluate('state.victories++;save()');
  await tap('find7:0:9');await shot('heir');await tap('warden7');
  await page.reload();
  assert(await page.evaluate('checkSave(state)&&patron8(state.dominions7)?.[1]===1&&state.living6.court[1].focus===0'));
  assert.deepEqual(errors,[]);
  console.log('PASS 8.0 political branches, old saves, routes, reload and phone controls');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});


