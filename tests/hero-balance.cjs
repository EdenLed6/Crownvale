'use strict';
// Rehearse real attacks, aggro, telegraphs, dodges and damage through every compulsory saga.
// Navigation, puzzle answers, village levels and the prologue are fixtures. XP and rewards roll forward.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','realm','hero','sagas'].map(f=>fs.readFileSync('web/'+f+'.js','utf8')).join('\n');
eval(src+'\n('+exercise.toString()+')()');
function exercise(){
 const ids=n=>Array.from({length:n},(_,i)=>i);
 const s=fresh(),samples=[];
 let battles=0,clears=0,rolls=0,seconds=0,holdWins=0,harms=0;
 Object.assign(s,{chapter:2,xp:163,alpha:true});
 s.town.push({t:'mill',l:1},{t:'lodge',l:1});
 function town(r){
  if(!r)return;
  const rank=Math.max(3,r);
  // Proxy for a mixed town with a single copy per plan, including all prerequisite workers.
  s.town=buildingOrder.filter(t=>(permits[t]||1)<=rank).map(t=>({t,l:t==='keep'?rank:Math.max(1,rank-1)}));
  s.chapter=10;s.blade=rank-1;s.coat=rank-1;s.training={valor:2,grace:2,supply:2};
  s.domain.known=[...ids(r).map(i=>60+i),...ids(r).map(i=>100+i)];
  const tier=heroLocks.filter(k=>k<=r).length-1;
  for(const id of [0,3,4,5,6,7,8,9].map(k=>k+tier*30)){
   if(!s.hero.bag.some(v=>v.id===id))assert(heroChange(s,'make',id));
   if(!heroKit(s).wear.includes(id))assert(heroChange(s,'equip',id));
  }
  for(const id of [0,1,2,3,4,5,6,7,8,15,16,17,18,19,20,21,22,23,30,31,32])if(heroSkillFree(s.hero)>0&&!s.hero.skills.includes(id))assert(heroChange(s,'learn',id));
 }
 function fight(st,skilled,dt){
  const j=st.journey;
  let t=0;
  while(threat(j)&&j.hp>0&&t<180){
   const foe=nextTarget(j,true);
   if(dist(j,foe)>1.65)moveTo(j,foe.x-j.x,foe.z-j.z,4*dt);
   if(skilled){
    const impact=j.nodes.some(n=>enemy(n)&&!n.done&&n.wind>0&&n.wind<=.31&&dist(j,n)<n.range);
    if(impact){if(evade(j))rolls++;else if(!j.immune)heroCast(st,0)}
    if(!(j.might>0)&&!foe.armored)heroCast(st,1);
   }
   attack(st,foe);
   if(advance(st,dt)>0&&skilled)harms++;
   t+=dt;
  }
  assert(t<180,'stalemate '+JSON.stringify({room:j.room,at:[j.x,j.z],n:threat(j)}));
  return t;
 }
 function win(r,k,i){
  const dt=[.05,.08,1/30][i%3];
  assert(sagaLaunch(s,r,k,i,k==='story'&&i===7?r%2:-1),[r,k,i,sagaLock(s,r,k,i)].join('/'));
  const j=s.journey;
  for(let step=0;!j.cleared;step++){
   assert(step<500);
   const hint=directionHint(j);
   if(hint.op==='seek'){
    const boss=k==='story'&&i===7&&j.room==='lair'&&j.saga.floor===j.saga.floors-1;
    if(boss){
     const hold=structuredClone(s);hold.journey.hp=health(hold);
     fight(hold,false,dt);
     if(hold.journey.hp>0)holdWins++;
    }
    const elapsed=fight(s,true,dt);
    if(boss)samples.push([r+1,level(s),health(s),power(s),Math.round(elapsed)]);
    assert(j.hp>0,'lost '+JSON.stringify({r,k,i,room:j.room,floor:j.saga.floor,hp:health(s),foe:threat(j)}));
    battles++;seconds+=elapsed;
   }else if(hint.d){
    Object.assign(j,gateAt(hint.d));assert(passage(j,hint.d));
   }else if(hint.op.startsWith('sagaTarget:')){
    const node=j.nodes[Number(hint.op.split(':')[1])];j.x=node.x;j.z=node.z;
    if(node.t==='camp')assert(pledge(s,'guard'));else assert(harvest(s,node));
   }else if(hint.op==='sagaPuzzle')j.saga.solved=true;
   else if(hint.op==='sagaCross')assert(sagaAdvance(s,'camp'));
   else assert.fail(hint.op);
  }
  assert(j.saga.awarded);assert(heroValid(s));s.journey=null;clears++;
 }
 for(let r=0;r<12;r++){
  town(r);
  for(let i=0;i<8;i++){
   for(const [kind,n] of Object.entries(sagaNeeds(i)))while(s.saga.books[r][kind].length<n)win(r,kind,sagaList(s,r,kind)[0]);
   win(r,'story',i);
  }
 }
 console.log('[region, hero level, max hp, power, final encounter seconds]',JSON.stringify(samples));
 console.log('Combat sample',{battles,clears,rolls,seconds:Math.round(seconds),holdWins,harms});
 assert.equal(clears,672);assert.equal(s.hero.wins,672);assert.equal(s.saga.books[11].story,8);
 assert(holdWins<=2,'Unassisted Strike should lose most finales');
 assert(samples.every(v=>v[4]>=20),'A regional finale should live long enough to use its special moves');
 assert(rolls>clears,'Timed defenses matter');
 console.log('PASS 12 saga arcs using live combat rules. Routes and puzzle solutions idealized, city snapshot per region. No combat skips.');
}
