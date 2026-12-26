const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','hunt','dungeon','guide'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n');
eval(src+'\n('+suite.toString()+')()');
function suite(){
 const s=fresh(),layouts=new Set();
 assert.equal(nextStep(s).op,'plan:mill');assert(!depart(s,99));assert(!depart(s,3));assert(!depart(s,0,true));
 for(let id=0;id<4;id++)for(let i=0;i<8;i++){
  const v=fresh();v.chapter=10;v.visits=i;
  assert(depart(v,id));assert(!depart(v,id));const j=v.journey;
  layouts.add(sceneKinds.map(k=>j.rooms[k].gx+','+j.rooms[k].gy).join('|'));
  assert.equal(visited(j),1);assert(validRooms(j));assert(checkSave(JSON.parse(JSON.stringify(v))));
  assert(!passage(j,'N'));assert(Object.values(j.rooms).filter(r=>!r.seen).length===6);
  function travel(k){
   const d=pathTo(j,k);assert(d);Object.assign(j,gateAt(d));assert(passage(j,d));assert.equal(j.room,k);
  }
  travel('camp');const camp=j.nodes[0];assert(!pledge(v,'steel'));j.x=camp.x;j.z=camp.z;
  assert(pledge(v,['guard','forage','steel'][i%3]));assert(!pledge(v,'steel'));travel('entry');
  travel('hunt');assert(barred(j,pathTo(j,'lair')));assert(barred(j,pathTo(j,'trial')));
  const foe=threat(j);j.x=foe.x;j.z=foe.z;
  while(!foe.done){assert(attack(v,foe)>0);j.cool=0}
  travel('trial');const key=j.nodes[0],trap=j.nodes[1];
  j.x=trap.x;j.z=trap.z;j.immune=0;const life=j.hp;
  assert.equal(advance(v,.05),0);assert(trap.wind);
  assert.equal(advance(v,.73),14);assert.equal(j.hp,life-14);
  assert.equal(advance(v,.1),0);assert(!harvest(v,key));j.x=key.x;j.z=key.z;
  assert(harvest(v,key));assert(!harvest(v,key));assert(j.rune);
  travel('hunt');assert(!threat(j));travel('lair');assert(checkSave(v));
  assert.equal(visited(j),5);
  const n=j.nodes[0];j.x=n.x;j.z=n.z;
  if(n.hp){while(!n.done){attack(v,n);j.cool=0}}
  else {j.order=[...answer];j.lights.fill(true);assert(harvest(v,n))}
  assert(j.cleared);assert.equal(v.victories,1);finishRoom(v);assert.equal(v.victories,1);
  assert.equal(directionHint(j).op,'leave');
  const copy=JSON.parse(JSON.stringify(v));copy.journey.rooms.hunt.exits.N='missing';assert(!checkSave(copy));
  j.x=-15;j.z=6;boundRoom(j);assert.equal(j.x,-5);assert.equal(j.z,5);
 }
 assert(layouts.size>=8,'insufficient map layouts: '+layouts.size);
 console.log('PASS 32 dungeon routes, key and fight locks, fog, traps, camp, persistence, clear rewards and malformed maps');
 const t=fresh();assert(!train(t,'valor'));assert(!trialStart(t,0));
 t.chapter=10;t.xp=2000;give(t,cost(100,100,500,500));
 assert(!train(t,'valor'));t.town.push({t:'barracks',l:1,x:7,z:6,at:1});const dmg=power(t);assert.equal(unspent(t),6);
 for(const k of Object.keys(paths)){
  assert(train(t,k));assert(train(t,k));assert(!train(t,k));
 }
 assert.equal(unspent(t),0);assert.equal(power(t),dmg+6);
 for(let tier=1;tier<=3;tier++){
  assert(trialStart(t,0));const j=t.journey;
  assert.equal(j.trial,tier);assert(!awardTrial(t));j.cleared=true;
  assert(trialHint(j).d);assert(!awardTrial(t));
  Object.values(j.rooms).forEach(r=>r.seen=true);
  assert(awardTrial(t));assert(!awardTrial(t));assert.equal(medals(t)[0],tier);
  assert(checkSave(JSON.parse(JSON.stringify(t))));t.journey=null;
 }
 assert(!trialStart(t,0));console.log('PASS training costs, rank caps and trial prerequisites, all rooms and single star payout');
}
