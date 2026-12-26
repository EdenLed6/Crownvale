'use strict';
// Route and treasury simulation. Optional deterministic game ticks run actual combat without a browser.
const fs=require('node:fs'),assert=require('node:assert/strict');
const files=['rules','legends','progress','dungeon','hunt','wild','hero','realm','sagas','expanse','travel','bestiary','archive'];
const root=process.argv.includes('--before')?'backup-v2.7/web':'web';
// UI effects are captured at settlement. Every simulated automatic save validates the model.
let state,validate,signals=0,notices=0,checkpoints=0;
function save(){assert(validate(state));checkpoints++}
function fanfare(){signals++}
function toast(text){assert(text);notices++}
function audit(){
 validate=checkSave;
 const linked=process.argv.includes('--continue'),outdoors=process.argv.includes('--field');
 const routes=new Set(),lands=new Set(),tiers=new Set();
 function start(){
  if(linked){
   const s=JSON.parse(fs.readFileSync('qa/opening28-chapter10-save.json','utf8'));
   assert(checkSave(s)&&!s.journey&&s.chapter===10&&lvl(s,'keep')===3&&!starTotal(s));
   return s;
  }
  const s=fresh();
  Object.assign(s,{...cost(),chapter:10,boss:true,medals:[3,3,3,1],explorations:{wood:1,coast:1,dunes:1},
   blade:2,xp:1400,visits:13,hunts:3,alpha:true,seals:true,fire:true,potion:0});
  s.hero.marks=6;s.town[0].l=3;
  for(const t of ['mill','forge','quarry','tower','stable','granary'])place(s,t,true);
  return s;
 }
 function place(s,t,fixture=false){
  for(let z=-20;z<=25;z+=4)for(let x=-22;x<=23;x+=4){
   if(plot(s,x,z))continue;
   if(fixture)s.town.push({t,x,z,l:t==='forge'?2:1,at:Date.now()});
   else assert(construct(s,t,x,z),t);
   return;
  }
  assert.fail('Out of plots '+t);
 }
 const opening=start();opening.chapter=1;
 assert(!sagaLaunch(opening,0,'story',0));
 opening.chapter=2;
 assert(!sagaLaunch(opening,0,'story',1));
 assert(!sagaLaunch(opening,1,'contract',0));
 const briefs=new Set(),advertised=new Set();
 for(let r=0;r<12;r++)for(let i=0;i<40;i++){
  const m=sagaJob(opening,r,'contract',i);
  briefs.add(m.description);advertised.add(m.title);
 }
 console.log(JSON.stringify({contracts:480,briefs:briefs.size,titles:advertised.size,chapter2Available:sagaList(opening,0,'contract').length}));
 const fallible=process.argv.includes('--fallible');
 const combat=process.argv.includes('--combat')||fallible||linked;
 assert(!(outdoors&&combat),'Field outcome fixtures cannot be mixed with combat ticks');
 const profiles=outdoors?[{name:'pathfinder',extras:0,fail:0}]:combat?[{name:fallible?'apprentice':'duelist',extras:0,fail:0}]:[
  {name:'direct',extras:0,fail:0},
  {name:'builder',extras:2,fail:.12},
  {name:'collector',extras:8,fail:.3}
 ];
 const rates=[1,3,6,12];
 for(const cfg of profiles){
  let seed=621421;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  let s=start();
  const keys=[...goods,'steel'];
  const stock=()=>keys.map(k=>s[k]);
  const m={profile:cfg.name,fields:0,unique:0,losses:0,retriesWon:0,lostStages:0,tonics:0,marketOrders:0,upgrades:0,
   reloads:0,largestSave:0,plates:0,floors:0,puzzles:0,doors:0,foes:0,elite:0,armored:0,repeated:0,finishRepeats:0,contractRepeats:0,
   extra:0,maxSupplyReplays:0,missing:{},snapshots:[]};
  let prevTag,prevEnd,prevDescription;
  const combos=new Set(),stages=[];
  const record=q=>{assert(stock().every(n=>Number.isSafeInteger(n)&&n>=0),q);assert(checkSave(s),q)};
  function reload(){
   const text=JSON.stringify(s);
   const loaded=unpackVale(text);
   assert.equal(JSON.stringify(loaded),text,'Checkpoint changed on reload');
   s=loaded;m.reloads++;m.largestSave=Math.max(m.largestSave,text.length);
  }
  const runner=cfg.name==='direct';
  const ticks={missed:0,opportunities:0,battle:0,travel:0,walk:0,dodge:0,guard:0,charged:0,injuries:0,strikes:0};
  const dt=.05;
  const warnings=new WeakMap();
  const death=Symbol('died');
  function observeThreat(n,j,attempt){
   if(!enemy(n)||n.done||!n.wind||n.wind>.31||dist(j,n)>=n.range)return false;
   if(!fallible||!j.saga)return true;
   const key=[n.cycle,n.follow].join('/');
   if(warnings.get(n)?.key!==key){
    const miss=random()<.10/(1+attempt);
    warnings.set(n,{key,miss});ticks.opportunities++;
    if(miss)ticks.missed++;
   }
   return !warnings.get(n).miss;
  }
  function move(j,t,near){
   if(dist(j,t)<=near)return;
   moveTo(j,t.x-j.x,t.z-j.z,dt*4.5*(1+.04*lvl(s,'stable')));
  }
  function walk(j,t,near){
   if(!combat){j.x=t.x;j.z=t.z;return}
   for(let tick=0;dist(j,t)>near;tick++){
    assert(tick<100,'Unreachable target '+JSON.stringify(t));
    move(j,t,near);if(advance(s,dt))ticks.injuries++;ticks.walk++;
    if(fallible&&j.hp<=0)throw death;
    assert(j.hp>0,'Lost to trap in '+j.room);
   }
  }
  function fight(j,stage,attempt){
   const actors=j.nodes.filter(n=>enemy(n)&&!n.done);
   for(const foe of actors){
    stage.kills++;stage.hp+=foe.hp;
    stage.swings+=Math.ceil(foe.hp/power(s));
    if(foe.elite)m.elite++;if(foe.armored)m.armored++;
    if(!combat)assert(hitEnemy(s,foe,foe.hp));
   }
   if(!combat)return;
   for(let tick=0;threat(j)&&j.hp>0;tick++){
    assert(tick<6000,'Combat stalemate at '+[j.saga?.region,j.room,threat(j).heroName]);
    const foe=nextTarget(j,true);
    move(j,foe,1.55);
    if(fallible&&j.hp<health(s)*.4&&s.potion&&tonic(s))m.tonics++;
    if(j.nodes.some(n=>observeThreat(n,j,attempt))){
     if(evade(j))ticks.dodge++;
     else if(!j.immune&&heroCast(s,0))ticks.guard++;
    }
    if(!j.might&&!foe.armored&&heroCast(s,1))ticks.charged++;
    if(attack(s,foe))ticks.strikes++;
    if(advance(s,dt))ticks.injuries++;
    ticks.battle++;
   }
   if(fallible&&j.hp<=0)throw death;
   assert(j.hp>0,'Defeated at '+[j.saga?.region,j.saga?.kind,j.saga?.index,j.room,threat(j)?.heroName]);
  }
  function commission(r,i){
   const oldRand=Math.random;
   state=s;
   try{Math.random=random;assert(startCommission(s,r,i))}finally{Math.random=oldRand}
   const j=s.journey;
   assert(checkSave(s)&&!completeCommission(s,j));
   lands.add(j.expanse);tiers.add(j.tier);routes.add([j.expanse,j.tier].join('/'));
   for(const n of j.nodes)if(n.site!=null||n.role==='guard'||n.role==='lord'){
    n.done=true;if(n.angle)n.turn=n.angle;
    if(n.hp){
     n.hp=0;j.kills++;s.kills++;
     loot(s,cost(0,0,0,(n.role==='lord'?4:1)*n.beast.tier),n.deadXP);
    }
   }
   j.found=3;j.escort=false;resolveField(s);
   assert(j.cleared&&j.commission.awarded&&sagaDone(s,r,'contract',i));
   assert(!completeCommission(s,j));assert(checkSave(s));
   s.journey=null;
   assert(!startCommission(s,r,i));
   m.unique++;m.fields++;
   prevDescription=prevEnd=prevTag=undefined;
  }
  function run(job,replay=false){
   const {kind:k,index:i,region:r}=job;
   if(outdoors&&k==='contract'&&!replay)return commission(r,i);
   let losses=0;
   for(;;){
    assert(losses<18);
    if(!runner&&!s.potion&&lvl(s,'alchemist')&&canPay(s,craftCost(s,'potion')))assert(craft(s,'potion'));
    const chapterBefore=s.saga.books[r].story,steelBefore=s.steel,winBefore=s.hero.wins;
    assert(job.watch?startWatch(s,r,i%4):sagaLaunch(s,r,k,i,k==='story'&&i===7?r%2:-1),[r,k,i,sagaLock(s,r,k,i)]);
    const j=s.journey,details=j.saga;
    if(combat){
     const road=routeInfo('saga:'+r,s);
     ticks.travel+=road.fast||road.seconds;
    }
    assert.equal(details.replay,replay);
    // Model a failed attempt at the entry of a selected floor. Earlier floors still pay incidental loot.
    const failure=random()<cfg.fail?Math.floor(random()*details.floors):-1;
    try{
     for(let floor=0;floor<details.floors;floor++){
      if(floor===failure){
       if(s.potion){
        j.hp=1;assert(tonic(s));m.tonics++;
       }
       j.hp=0;throw death;
      }
      assert.equal(details.floor,floor);
      const stage={r,doors:0,kills:0,hp:0,swings:0};
      for(let step=0;!j.cleared&&!details.stageWon;step++){
       assert(step<400,[r,k,i,details.tag,j.room]);
       const hint=directionHint(j);
       if(hint.op==='seek'){
        fight(j,stage,losses);
       }else if(hint.d){
        walk(j,gateAt(hint.d),.08);assert(passage(j,hint.d));stage.doors++;
       }else if(hint.op.startsWith('sagaTarget:')){
        const n=j.nodes[Number(hint.op.split(':')[1])];
        walk(j,n,n.plate ? .35 : 1.57);
        if(n.plate)m.plates++;
        if(n.t==='camp')assert(pledge(s,'guard'));else assert(harvest(s,n,null));
       }else if(hint.op==='sagaPuzzle'){details.solved=true;m.puzzles++}
       else assert.fail(hint.op);
      }
      stages.push(stage);
      m.floors++;m.doors+=stage.doors;m.foes+=stage.kills;
      if(details.tag===prevTag)m.repeated++;
      if(details.end===prevEnd)m.finishRepeats++;
      prevTag=details.tag;prevEnd=details.end;
      combos.add([details.tag,details.end,details.encounter?.id].join('/'));
      if(!j.cleared)assert(sagaAdvance(s,'camp'));
     }
    }catch(err){
     if(err!==death)throw err;
     assert(!j.cleared&&!j.saga.awarded&&!awardSteel(s,j)&&!sagaClear(s,j)&&j.hp===0);
     assert.equal(s.saga.books[r].story,chapterBefore);assert.equal(s.hero.wins,winBefore);
     assert.equal(s.steel,steelBefore);assert.equal(sagaDone(s,r,k,i),replay);
     m.losses++;losses++;m.lostStages+=details.floor;
     s.journey=null;continue;
    }
    assert(details.awarded&&j.cleared&&sagaDone(s,r,k,i));
    assert(!sagaClear(s,j)&&!awardSteel(s,j));
    assert.equal(s.hero.wins,winBefore+1);
    if(losses)m.retriesWon++;
    if(replay&&!job.watch)m.extra++;else m.unique++;
    if(k==='contract'&&prevDescription===job.description)m.contractRepeats++;
    prevDescription=job.description;
    s.journey=null;record('return');
    for(const v of s.hero.bag){
     const item=heroCatalog[v.id],worn=heroCatalog[heroKit(s).wear[item.slot]];
     if(combat&&!item.slot&&item.weapon!==0)continue;
     if(!worn||item.tier>worn.tier)assert(heroChange(s,'equip',v.id));
    }
    return;
   }
  }
  if(linked){
   const from=stock();
   for(const id of [0,1,2,3,0,1,2,0,1,2]){
    const route=routeInfo('zone:'+id,s);
    ticks.travel+=route.fast||route.seconds;
    const old=starTotal(s);
    assert(trialStart(s,id));
    const j=s.journey;
    for(const room of ['camp','entry','cache','vault','cache','entry','hunt','trial','hunt','lair']){
     const dir=Object.keys(current(j).exits).find(k=>current(j).exits[k]===room);
     assert(dir);walk(j,gateAt(dir),.08);assert(passage(j,dir));convoy(s);awardTrial(s);
     if(threat(j))fight(j,{hp:0,swings:0,kills:0},0);
     if(room==='camp'){
      const n=j.nodes.find(x=>x.t==='camp');walk(j,n,1.57);assert(pledge(s,'guard'));
     }
     const item=j.nodes.find(x=>x.t==='rune'||x.t==='shrine');
     if(item){
      if(item.t==='shrine'){
       if(id===1)j.order=answer.slice();
       else for(const n of [0,2])j.lights=toggle(j.lights,n);
      }
      walk(j,item,1.57);assert(harvest(s,item));
     }
    }
    assert(j.cleared&&j.medal&&starTotal(s)===old+1);
    s.journey=null;record('trial');
   }
   assert.equal(starTotal(s),10);
   console.log('Trial bridge',JSON.stringify({from,after:stock(),stars:starTotal(s),ticks}));
  }
  const order=buildingOrder.slice(1).sort((a,b)=>(permits[a]||1)-(permits[b]||1));
  for(let r=0;r<12;r++){
   let b=s.saga.books[r];
   assert.equal(sagaRegion(s),r);
   if(r<11)assert(!sagaLaunch(s,r+1,'contract',0));
   const before=m.extra;
   function fund(c){
    for(let n=0;n<=75;n++){
     for(const k of ['wood','stone','food']){
      const qty=Math.min(Math.ceil(((c[k]||0)-s[k])/10),Math.floor((s.gold-(c.gold||0))/5));
      if(qty<=0)continue;
      assert(lvl(s,'market')&&pay(s,{gold:5*qty}));
      give(s,{[k]:10*qty});m.marketOrders+=qty;
     }
     if(canPay(s,c)){m.maxSupplyReplays=Math.max(m.maxSupplyReplays,n);return}
     const key=keys.find(k=>s[k]<(c[k]||0));
     m.missing[key]=(m.missing[key]||0)+1;
     assert(b.contract.length,'No replayable route');
     run(sagaJob(s,r,'contract',b.contract[n%b.contract.length]),true);
    }
    assert.fail('Treasury stalled '+JSON.stringify([r,c,stock()]));
   }
   function build(t){fund(price(t,0));place(s,t)}
   function promote(b){
    const bars=refineNeeded(b);
    if(bars){
     assert(s.domain.ore>=bars*3,'Ore exhausted');
     fund({wood:5*bars,stone:4*bars});assert(refine(s,bars));
    }
    fund(price(b.t,b.l));b.at=Date.now();
    assert(upgrade(s,s.town.indexOf(b)),[b.t,b.l,lockReason(s,b.t,b.l)]);m.upgrades++;
   }
   while(b.story<8){
    const job=sagaRecommend(s,r);
    if(job){
     run(job);
     if(job.kind==='story'){reload();b=s.saga.books[r]}
    }
    else{
     const t=sagaWorkers[r].find(t=>!lvl(s,t));
     assert(t,[r,b.story,sagaLock(s,r,'story',b.story)]);build(t);
    }
   }
   assert.equal(b.contract.length,32);
   for(let i=0;i<cfg.extras;i++)run(sagaJob(s,r,'contract',sagaList(s,r,'contract')[0]));
   const target=Math.max(3,Math.min(runner?11:12,r+1));
   for(const [k,d] of Object.entries(districts)){
    if(s.districts.includes(k)||d[1]>s.town[0].l)continue;
    fund(d[4]);assert(annex(s,k));
   }
   for(const t of order)if(!lvl(s,t)&&!lockReason(s,t,0)){build(t)}
   if(target>s.town[0].l)promote(s.town[0]);
   for(const b of s.town.slice(1)){
    const rank=runner?(studies.some(q=>q.site===b.t)?Math.min(3,Math.ceil(target/2)):1):target;
    while(b.l<rank)promote(b);
   }
   for(const q of studies)if(!studyBlock(s,q)&&(!runner||q.n<10))assert(research(s,q.id));
   for(const k of ['blade','coat'])while(s[k]<lvl(s,'forge')){
    fund(craftCost(s,k));assert(craft(s,k));
   }
   if(process.argv.includes('--bells')&&!runner){
    const plan=bellPlan(s,r);
    assert(!plan.lock,plan.lock);
    fund({gold:plan.gold});assert(raiseBell(s,r));assert(!raiseBell(s,r));
    m.bells=s.bells;
   }
   record('arc');reload();
   if(process.argv.includes('--bells')&&!runner){
    assert.equal(s.bells,r+1);
    if(linked&&[3,7,11].includes(r))fs.writeFileSync('qa/province28-'+(r+1)+'-save.json',JSON.stringify(s));
   }
   if(combat)console.log('Arc',r+1,'clears',m.unique,'power',power(s),'elapsed battle seconds',Math.round(ticks.battle*dt));
   const here=stages.filter(a=>a.r===r),math=here.map(v=>v.swings).sort((a,b)=>a-b);
   m.snapshots.push({arc:r+1,keep:lvl(s,'keep'),research:s.domain.known.length,
    gear:s.hero.bag.length,level:level(s),hp:health(s),power:power(s),replays:m.extra-before,stock:stock(),
    medianHits:math[math.length>>1],p95Hits:math[Math.ceil(math.length*.95)-1]});
  }
  assert.equal(sagaNext(s).chapter,96);
  assert.equal(m.reloads,108);
  assert(s.saga.ending>=0);
  assert.equal(s.town[0].l,runner?11:12);
  assert.equal(m.unique,672+cfg.extras*12);
  assert.equal(s.domain.known.length,runner?60:120);
  assert.equal(m.floors+m.fields,1054+cfg.extras*12+m.extra+m.lostStages);
  assert(!cfg.fail||m.losses>0&&m.tonics>0);
  if(outdoors){
   assert.equal(m.fields,384);assert.equal(lands.size,20);assert.equal(tiers.size,5);
   assert.equal(checkpoints,m.fields);assert.equal(signals,m.fields);assert(notices>=m.fields);
   m.maps=lands.size;m.mapRiskPairs=routes.size;
  }
  const all=m.floors+m.fields+.5*m.losses;
  m.shapeCount=combos.size;
  m.stageMinutesNeeded=+(320*60*.8/all).toFixed(2);
  m.projectedHours=rates.map(rate=>Math.round(rate*all/.8/60));
  if(combat){
   assert(ticks.dodge&&ticks.strikes&&ticks.battle&&ticks.walk&&ticks.travel);
   if(fallible)assert(ticks.missed>0&&m.losses>0&&m.tonics>0);
   m.sim={dt,ticks,battleHours:+(dt*ticks.battle/3600).toFixed(2),walkHours:+(dt*ticks.walk/3600).toFixed(2),roadHours:+(ticks.travel/3600).toFixed(2)};
  }
  console.log(JSON.stringify(m));
  if(process.argv.includes('--endurance')){
   assert(linked&&fallible&&!outdoors,'Use --continue --fallible for the endurance route');
   // Count only time advanced by the combat and movement loops. Nominal road time stays separate.
   const hours=()=>dt*(ticks.battle+ticks.walk)/3600,initial=hours(),events=[];
   const checkpoint=phase=>{
    reload();
    const row={phase,hours:+hours().toFixed(4),roadHours:+(ticks.travel/3600).toFixed(2),level:level(s),
     story:sagaNext(s).chapter,gear:s.hero.bag.length,points:heroSkillTotal(s.hero),wins:s.hero.wins,stock:stock(),
     unique:m.unique,replayed:m.extra,defeats:m.losses,puzzles:m.puzzles,foes:m.foes,unlocked:combos.size,reloads:m.reloads};
    events.push(row);console.log('ENDURANCE',JSON.stringify(row));
   };
   checkpoint('story');
   for(let r=0;r<12;r++)for(const i of sagaList(s,r,'contract'))run(sagaJob(s,r,'contract',i));
   assert.equal(m.unique,768);
   checkpoint('all orders');
   for(let r=0;r<12;r++){
    for(const f of [2,1,3,0]){
     const w=watchPlan(s,r,f);
     run({...sagaJob(s,r,'contract',w.index),watch:true,description:w.story},true);
     assert(watchPlan(s,r,f).done);assert(checkSave(s));
    }
    assert.equal(s.saga.books[r].watch,15);
   }
   assert.equal(m.unique,816);
   checkpoint('watchfires');
   const firsts=hours(),cards=Array.from({length:480},(_,i)=>[i%12,Math.floor(i/12)]);
   let sample=Math.ceil(hours()/10)*10,cursor=0;
   while(hours()<320){
    const [r,i]=cards[cursor++*137%cards.length];
    run(sagaJob(s,r,'contract',i),true);
    if(hours()>=sample){checkpoint(sample+'h');sample+=10}
    assert(cursor<100000);
   }
   assert.equal(sagaNext(s).chapter,96);
   assert.equal(s.hero.wins,m.unique+m.extra);
   assert.equal(s.hero.bag.length,150);
   assert.equal(s.domain.known.length,120);
   assert.equal(s.bells,12);
   const evidence={hours:hours(),initial,firsts,replayHours:hours()-firsts,orders:cursor,events,ticks,dt};
   fs.writeFileSync('qa/endurance28.json',JSON.stringify(evidence,null,2));
   fs.writeFileSync('qa/endurance28-save.json',JSON.stringify(s));
   console.log('PASS 320 simulated movement and combat hours on one save.',cursor,'contract replays after exhausting new orders. No human playtime claim.');
  }
 }
 console.log(combat?'PASS simulated game ticks. Gate puzzles and full map knowledge are assumptions.':'PASS projected outcomes only. Fights and gate puzzles resolved by fixture. Losses and timing are assumptions.');
}
eval(files.map(k=>fs.readFileSync(root+'/'+k+'.js','utf8')).join('\n')+'\n('+audit.toString()+')()');
