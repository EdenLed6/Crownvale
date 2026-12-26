'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const root=process.argv.includes('--before')?'backup-v2.7/web':'web';
const code=['rules','legends','progress','dungeon','hunt','wild','hero','realm','sagas'].map(k=>fs.readFileSync(root+'/'+k+'.js','utf8')).join('\n');
eval(code+'\n('+test.toString()+')()');
function test(){
 const s=fresh();s.chapter=10;
 let total=0,backtrack=0,visitedRooms=0,worst=0,large=0;
 for(let n=0;n<1000;n++){
  s.journey=null;
  assert(sagaLaunch(s,0,'contract',2));
  const j=s.journey,m=j.saga;
  assert.equal(m.tag,'survey');
  const goals=m.targets.slice(),seen=new Set(['entry']);
  let doors=0;
  while(j.room!=='lair'){
   assert(doors<100);
   for(const foe of j.nodes)if(enemy(foe))foe.done=true;
   const h=sagaHint(j);assert(h.d,'Missing direction');
   Object.assign(j,gateAt(h.d));assert(passage(j,h.d));
   doors++;if(seen.has(j.room))backtrack++;
   seen.add(j.room);
  }
  assert(goals.every(k=>seen.has(k)));
  assert.equal(new Set(goals).size,goals.length);
  visitedRooms+=seen.size;total+=doors;worst=Math.max(worst,doors);if(doors>40)large++;
 }
 console.log(JSON.stringify({routes:1000,total,backtrack,visitedRooms,worst,large,ratio:backtrack/total}));
 assert(backtrack/total<.46,'Survey guidance sends the player back through too many cleared rooms');
 assert.equal(large,0,'Over 40 directed crossings on a single survey');
}
