'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
eval(src+'\n('+check.toString()+')()');
function check(){
 for(let id=0;id<4;id++){
  const s=fresh();assert(!swear(s,id));s.chapter=10;s.food=17;assert(!swear(s,id));assert(!s.journey);
  s.food=18;assert(swear(s,id));assert.equal(s.food,0);assert(!swear(s,id));assert(!oathAward(s));
  const j=s.journey;
  function room(k){j.room=k;j.nodes=current(j).nodes;current(j).seen=true;return j.nodes[0]}
  if(id===1){
   room('hunt');j.rune=true;assert.match(barred(j,'N'),/vault/);
   room('vault');j.nodes.find(enemy).done=true;room('hunt').done=true;
   assert.equal(barred(j,'N'),'');
  }
  if(id===2){
   const copy=JSON.parse(JSON.stringify(s));const t=copy.journey;
   t.room='trial';t.nodes=current(t).nodes;const trap=t.nodes[1];t.x=trap.x;t.z=trap.z;
   advance(copy,.02);assert(advance(copy,.8)>0);assert(t.broken);
   t.cleared=true;assert(!oathAward(copy));
  }
  if(id===3){
   j.hp-=5;assert(!tonic(s));const camp=room('camp');j.x=camp.x;j.z=camp.z;assert(!pledge(s,'guard'));
  }
  const final=room('lair');j.x=final.x;j.z=final.z;
  if(enemy(final)){
   assert.equal(attack(s,final),1);
   final.wind=.27;assert(evade(j));assert(attack(s,final)>1);
   for(let a=0;a<1800&&!final.done&&j.hp;a++){
    if(final.wind&&final.wind<=.31&&!j.roll)evade(j);
    attack(s,final);advance(s,.05);
   }
   assert(j.hp>0&&final.done);
  }else{j.order=[...answer];j.lights.fill(true);assert(harvest(s,final))}
  assert(j.cleared&&j.oathReward);assert.equal(s.writs[id],1);assert(!oathAward(s));
  assert.equal(s.steel,steelYield(j)+oathPay(id).steel);
  assert(checkSave(JSON.parse(JSON.stringify(s))));
 }
 console.log('PASS four elite oaths, food cost, vault gate, damage failure, no healing, counter armor, single payouts');
}
