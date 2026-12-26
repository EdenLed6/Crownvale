'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const root=process.argv.includes('--before')?'backup-v2.7/web/':'web/';
const code=['rules','legends','progress','dungeon','hunt','wild','hero','realm','sagas'].map(k=>fs.readFileSync(root+k+'.js','utf8')).join('\n');
eval(code+'\n('+check.toString()+')()');
function check(){
 const briefs=new Set(),faults=[];
 for(let r=0;r<12;r++){
  const s=fresh(),h=s.hero,tier=heroLocks.filter(n=>r+1>=n).length-1;
  for(let i=0;i<40;i++){
   const m=sagaJob(s,r,'contract',i);
   briefs.add(m.description);
   if(!m.description.includes(sagaTasks[m.objective][1]))faults.push('Wrong objective '+r+'/'+i);
  }
  const reward=()=>{
   const j=s.journey={cleared:true,saga:{region:r,kind:'contract'}};
   assert(heroVictory(s,j));assert(!heroVictory(s,j));s.journey=null;
  };
  for(let n=0;n<88;n++){
   reward();
   assert(h.bag.every(it=>heroCatalog[it.id].tier===tier));assert(heroValid(s));
  }
  if(h.bag.length!==30)faults.push('region '+r+' awarded '+h.bag.length+'/30');
  const before=h.dust;
  reward();reward();reward();
  assert.equal(h.dust-before,3*(1+Math.floor(r/3))+1);
  if(h.bag.length===30){
   const gear=h.bag.splice(13,1)[0];
   reward();reward();reward();
   assert.equal(h.bag.at(-1).id,gear.id);
  }
 }
 console.log({briefs:briefs.size,missingGoal:faults.filter(k=>k.startsWith('Wrong')).length,loot:faults.filter(k=>k.startsWith('region'))});
 assert(!faults.length);assert.equal(briefs.size,480);
 const city=fresh();
 for(let r=0;r<12;r++)for(let n=0;n<56;n++){
  const j=city.journey={cleared:true,saga:{region:r,kind:'contract'}};
  assert(heroVictory(city,j));city.journey=null;
 }
 assert.equal(city.hero.bag.length,150);assert(heroValid(city));
 console.log('PASS all 150 gear patterns in 672 first clears, duplicate dust, missing item, tier and claim guards');
}
