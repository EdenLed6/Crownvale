'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
function exercise7(){
 const check=(x,msg)=>{if(!x)throw Error(msg)};
 const sign=(s,op,k=0,i=0)=>realmAction5(s,op,i,k,s.realms5?.seq||0);
 const begin=(advanced=false)=>{
  const s=fresh();Object.assign(s,{chapter:5,food:5000,wood:5000,stone:5000,gold:5000});
  if(advanced){s.chapter=10;s.saga.books.forEach(b=>b.story=8)}
  check(validDominions7(s)&&!sign(s,'chart7'),'opt in');
  check(sign(s,'envoy'),'envoy');resolveLiving6(s);
  check(sign(s,'chart7')&&!sign(s,'chart7'),'charter once');
  check(validDominions7(s),'new ledger');return s;
 };
 const turn=s=>{s.victories++;resolveRealms5(s);resolveLiving6(s);check(validRealms5(s)&&validLiving6(s)&&validDominions7(s),'tick invalid '+s.realms5.turn)};
 const s=begin(),w=s.dominions7,c=s.realms5;
 const original=JSON.stringify(s);
 resolveLiving6(s);resolveRealms5(s);
 check(original===JSON.stringify(s)&&checkSave(s),'offline');
 for(const mutate of [a=>a.origin++,a=>a.hold[0]=2,a=>a.power[0]=2,a=>a.bins[2]=-1,a=>a.move=0,a=>a.cache.pop(),a=>a.history=[[99,2,1,1]],a=>a.legacy=[2],a=>a.chosen=1,a=>a.diplomacy.push(2),a=>a.stop=7,a=>a.wind=2]){
  const bad=JSON.parse(original);mutate(bad.dominions7);check(!checkSave(bad),'invalid save accepted '+mutate);
 }
 check(!sign(s,'route7',7)&&!sign(s,'annex7',9)&&!sign(s,'raid7',0),'seat lock');
 check(w.contract===6&&transit7(s,w).income>0,'open market');
 const base=transit7(s,w).income;w.ruin[6]=2;check(transit7(s,w).income===0,'road closure');
 check(sign(s,'guard7',6)&&transit7(s,w).income===base,'restore route');
 const before=s.gold;turn(s);check(s.gold===before+w.income,'payment');
 check(sign(s,'peace7',1,0),'broker');turn(s);check(w.diplomacy[2]===3&&w.armistice[2]===3&&!sign(s,'incite7',1,0),'truce respected');
 const fleet=begin();
 fleet.realms5.peers[0].trust=-3;
 check(sign(fleet,'guard7',6),'escort purchase');
 for(let n=1;n<=3;n++){
  fleet.dominions7.hold[6]=0;
  turn(fleet);
  check(fleet.dominions7.income>0,'escort ended early '+n);
 }
 check(fleet.dominions7.escort[6]===0,'escort ends');
 const journey=s.journey={expanse:7,hp:90,cleared:true};
 check(!dominionReturn7(s,journey,true)&&!sign(s,'route7',8),'no loss or mission orders');
 check(!!dominionReturn7(s,journey,false)&&w.escort[8]===4&&w.cache[8]===1&&w.sigils===1,'field aid');
 check(!dominionReturn7(s,journey,false)&&w.sigils===1,'duplicate route reward');
 s.journey=null;
 s.outlands=Array(20).fill(0);s.outlands[7]=1;resolveRealms5(s);resolveLiving6(s);
 check(validDominions7(s)&&checkSave(s),'first seal before any sea law must survive a save');
 const forgedSeal=structuredClone(s);forgedSeal.dominions7.sigils=7;check(!validDominions7(forgedSeal),'overfilled seal purse');
 check(sign(s,'annex7',8)&&w.hold[8]===3,'field treaty');
 for(let i=0;i<20;i++)check(!!dominionPreview7(s,i),'preview '+i);
 for(const op of ['ward','offense']){
  const a=begin(),x=a.dominions7;
  const seat=op==='ward'?0:2;
  const old=tradeShift7(a,seat);x.bins[seat*4]=0;check(tradeShift7(a,seat)>old,'scarcity');
  if(op==='offense'){
   check(sign(a,'raid7',6)&&x.hold[6]===3&&a.realms5.peers[0].trust===-3,'seize');
   turn(a);check(!sign(a,'raid7',7),'home safety');
  }
 }
 // Exhaust every legal prefix of each route, including the repeatable late campaigns.
 let paths=0;
 function traverse(x){
  if(x.path.length===taleAt7(x).count){paths++;return}
  const list=candidates7(x);
  check(list.length&&!list.some(k=>x.path.includes(k)),'dead end '+JSON.stringify([x.legacy.length,x.round,x.path]));
  for(const k of list)traverse({...x,path:x.path.concat(k)});
 }
 for(let arc=0;arc<6;arc++)traverse({legacy:Array(arc).fill(1),round:0,path:[]});
 for(let round=0;round<60;round++)traverse({legacy:Array(6).fill(1),round,path:[]});
 const final=[],policies=[];
 const early=JSON.parse(original);early.chapter=2;early.dominions7.move=0;early.dominions7.path=[1];check(!validDominions7(early),'unauthorized early play');
 for(let strategy=0;strategy<3;strategy++){
  let r=begin(true);
  const states=new Set(),diplomacy=new Set(),events=new Set(),trades=new Set(),attacks=new Set();
  for(let n=0;n<1200;n++){
   const v=r.dominions7,q=r.realms5;
   const waiting=v.path.length===taleAt7(v).count;
   const choices=candidates7(v),k=waiting?v.path.at(-1):choices[(n+strategy)%choices.length],mercy=strategy===0||strategy===2&&v.legacy.length%2===0;
   if(v.round<20){
    const choice=waiting?mercy?'mercy7':'iron7':mercy?'sail7':'march7';
    check(sign(r,choice,k),'rejected '+[n,choice,k]);
    check(!sign(r,choice,k),'double move');
    check(validDominions7(r),'bad checkpoint '+[n,choice,k]);
   }else if(strategy===0){
    const i=n%3;sign(r,'peace7',(i+1)%3,i)||sign(r,'envoy',0,i)||sign(r,'trade',0,i);
   }else if(strategy===1){
    const land=n%15;
    sign(r,'raid7',land)||sign(r,'guard7',land)||sign(r,'scout',0,n%3);
   }else sign(r,'route7',n%15)||sign(r,'guard7',n%15);
   turn(r);
   if(n%13===0)r=JSON.parse(JSON.stringify(r));
   states.add(v.hold.join(''));diplomacy.add(v.diplomacy.join(''));trades.add(v.income);
   v.history.forEach(h=>{events.add(h[0]);if(h[0]===0&&h[1]<3&&h[2]<3)attacks.add(h[1]+'-'+h[2])});
   check(q.turn===v.turn&&v.turn===n+1,'turn counter');
  }
  const d=r.dominions7;
  const polling=structuredClone(d),election=portBallot7(polling,polling.turn+1);
  check(election&&!seats7.includes(election.k)&&election.due>0&&election.due<=9,'public notice');
  const port=election.k;
  polling.hold[port]=0;polling.renewed=1<<port;polling.escort[port]=0;polling.contract=port===1?2:1;
  check(!portBallot7(polling,polling.turn+1).safe,'term limit');
  polling.contract=port;check(portBallot7(polling,polling.turn+1).safe,'trade retains charter');
  const fakeVote=structuredClone(r);fakeVote.dominions7.renewed=1<<7;check(!validDominions7(fakeVote),'protected seat');
  check(d.round===20&&d.chosen===strategy+1,'ending');
  const forged=JSON.parse(JSON.stringify(r));forged.dominions7.chosen=1+d.chosen%3;check(!validDominions7(forged),'forged ending');
  final.push(dominionEnding7(r));policies.push({strategy,states:states.size,wars:attacks.size,diplomacy:diplomacy.size,trades:trades.size});
  check(states.size>=4&&diplomacy.size>=4&&trades.size>=2,'stagnation '+JSON.stringify(policies));
 }
 check(new Set(final).size===3,'endings differ');
 return {paths,policies};
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.setDefaultTimeout(4200);
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do^="r5:'+k+':"]:visible').first().tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/dominions7-'+name+'.png'})};
  console.log(await ev(exercise7));
  const open=async()=>{await ev('management(0);action("station:service")');await p.locator('.dais5 summary').tap()};
  await ev('state=fresh();Object.assign(state,{sound:false,chapter:5,gold:300,food:300,stone:300,wood:300});refresh()');
  await open();await tap('envoy');await tap('coast7');await tap('chart7');await shot('map');await tap('find7:0:5');await tap('sail7');
  assert(await ev('state.dominions7.path[0]===5&&checkSave(state)'));
  await ev('state.victories++;save()');await p.reload();assert(await ev('checkSave(state)&&state.dominions7.path[0]===5'));
  await open();await tap('coast7');await shot('route');await tap('policy7');await shot('pacts');
  for(const [width,height] of [[320,568],[360,780],[430,840],[740,360]]){
   await p.setViewportSize({width,height});
   for(const tab of ['coast7','policy7','scroll7']){
    await tap(tab);
    assert.deepEqual(await ev(`(()=>{
     const c=document.querySelector('.dais5'),issues=[];
     if(c.scrollWidth>c.clientWidth+1||modal.firstElementChild.scrollWidth>modal.firstElementChild.clientWidth+1)issues.push('overflow');
     for(const b of c.querySelectorAll('button')){
      b.scrollIntoView({block:'center'});
      const r=b.getBoundingClientRect();
      if(r.width<40||r.height<42||r.left<0||r.right>innerWidth+1||!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))issues.push([b.dataset.do,r.width,r.height]);
     }
     return issues;
    })()`),[],width+' '+tab);
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS sea controls, reload, 12 phone layouts, 3600 turns, late strategies and endings');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
