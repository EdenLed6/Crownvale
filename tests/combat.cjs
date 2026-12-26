'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','hunt','dungeon','wild'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
eval(src+'\n('+combatTests.toString()+')()');
function combatTests(){
 function scenario(id,kind='lair',gear=false){
  const s=fresh();s.chapter=story.length;
  if(gear){s.xp=500;s.blade=2;s.coat=1}
  if(kind==='field')assert(startWild(s,wildKeys[id]));
  else if(kind==='trial'){s.medals=[2,2,2,2];assert(trialStart(s,id))}
  else assert(depart(s,id,kind==='legend'));
  const j=s.journey;
  if(j.rooms){j.room=kind==='guard'?'hunt':'lair';current(j).seen=true;j.nodes=current(j).nodes}
  if(kind==='legend')j.tracked=true;
  const n=threat(j);assert(n);
  j.x=n.x;j.z=n.z+1;
  return {s,j,n};
 }
 function fight(setup,dodge,dt=.05){
  const {s,j,n}=setup;
  let rolls=0,strikes=0,seconds=0,follow=false;
  while(j.hp>0&&!n.done&&seconds<65){
   if(dist(n,j)>1.6)moveTo(j,n.x-j.x,n.z-j.z,4*dt);
   if(n.follow)follow=true;
   if(dodge&&n.wind>0&&n.wind<=.30&&!j.roll&&dist(j,n)<n.range){
    assert.match(combatCue(j),/Dodge/);
    assert(evade(j));rolls++;
   }
   if(attack(s,n))strikes++;
   advance(s,dt);seconds+=dt;
  }
  assert(seconds<65,'stalemate');
  return {hp:j.hp,win:!!n.done,rolls,strikes,seconds:+seconds.toFixed(2),follow,enraged:!!n.enraged};
 }
 const auto=fight(scenario(0),false);
 assert.equal(auto.hp,0,'The opening pack leader must punish holding Strike');
 const skilled=fight(scenario(0),true);
 assert(skilled.win&&skilled.rolls>=3&&skilled.follow&&skilled.enraged);
 console.log('Opening pack leader',JSON.stringify({auto,skilled}));
 for(const dt of [1/60,.05,.08]){
  for(const id of [0,1,2,3])assert(fight(scenario(id,'guard'),true,dt).win);
  for(const id of [0,1,2])assert(fight(scenario(id,'field'),true,dt).win);
  for(const [id,kind] of [[0,'legend'],[3,'lair'],[3,'trial']]){
   const run=fight(scenario(id,kind,true),true,dt);
   assert(run.win&&run.hp>0&&run.follow&&run.enraged,JSON.stringify({id,kind,dt,run}));
  }
 }
 console.log('PASS timed dodges in 30 fights across three frame intervals');
 const {s,j,n}=scenario(0);
 advance(s,.3);assert(n.windTotal&&n.chain);
 const range=n.range,wind=n.wind,force=n.force;
 n.hp=Math.ceil(n.max*.5)+1;
 assert(attack(s,n));assert(n.enraged);
 assert.deepEqual([n.range,n.wind,n.force],[range,wind,force],'mid-swing phase changes must keep their promise');
 n.wind=.42;
 assert(evade(j));assert.equal(j.cool,0);assert(!evade(j));
 assert.equal(advance(s,.5),0,'a late frame cannot erase immunity at impact');
 assert(n.follow&&n.wind>.85&&n.range>range&&n.force>force);
 assert.match(combatCue(j),/2\/2/);
 const copy=JSON.parse(JSON.stringify(s));
 assert(checkSave(copy));assert.equal(combatCue(copy.journey),combatCue(j));
 const loss=advance(copy,copy.journey.nodes[0].wind+.01);
 assert.equal(loss,n.force);
 j.x=4.9;j.z=4.9;
 assert.match(combatCue(j),/Clear/);assert.equal(advance(s,n.wind+.01),0);
 j.hp=1;s.potion=2;
 assert(tonic(s));assert.equal(j.hp,46);
 s.town.push({t:'abbey',l:3});assert(tonic(s));assert.equal(j.hp,106);
 assert.equal(s.potion,0);assert(!tonic(s));
 j.hp=0;s.potion=1;assert(!tonic(s));assert(!evade(j));assert.equal(attack(s,n),0);
 console.log('PASS phase timing, follow-up persistence, delayed frames, leaving range, Abbey healing, defeat lockout');
}
