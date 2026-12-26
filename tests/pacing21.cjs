'use strict';
// Compare field routes without charging time for menus or guessing human puzzle speed.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','hero','realm','sagas','archive'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
eval(src+'\n('+audit.toString()+')()');
function audit(){
 for(const policy of ['skip','first','second','mix']){
  const s=fresh();s.chapter=10;
  assert(!checkSave({...s,saga:{...s.saga,finishes:['bad']}}));
  assert(!checkSave({...s,saga:{...s.saga,finishes:['fight','fight','fight','fight']}}));
  s.town=[];s.districts=['east','north'];
 for(let z=-19;z<=13;z+=4.5)for(let x=-14;x<=22&&s.town.length<buildingOrder.length;x+=4.5){
  if(!plot(s,x,z))s.town.push({t:buildingOrder[s.town.length],l:12,x,z,at:200});
 }
 assert.equal(s.town.length,buildingOrder.length);
  const metrics={policy,wins:0,stages:0,doors:0,units:0,puzzles:0,foes:0,interactions:0,events:0,sameEnd:0,sameEvent:0,sameRoomGoal:0};
  const streak={},last={},mix=new Set(),recent=[];
  let least=20;
  function series(k,v){
   streak[k]=last[k]===v?streak[k]+1:1;last[k]=v;
   metrics[k]=Math.max(metrics[k],streak[k]);
  }
  while(s.saga.books[11].story<8){
   const r=sagaRegion(s),m=sagaRecommend(s,r);
   assert(m&&metrics.wins++<672&&!m.replay);
   assert(sagaLaunch(s,r,m.kind,m.index,m.kind==='story'&&m.index===7?1:-1));
   const j=s.journey,q=j.saga;
   while(!j.cleared){
    metrics.stages++;
    if(j.rooms.lair.circuit)assert.equal(unpackVale(JSON.stringify(s)).journey.rooms.lair.nodes.length,6);
    series('sameEvent',q.encounter.id);
    if(policy!=='skip'){
     assert(sagaDecide(s,policy==='mix'?metrics.stages%2:Number(policy==='second')));
     metrics.events++;
    }
    series('sameEnd',q.end);series('sameRoomGoal',q.tag);
    const key=q.tag+'/'+q.end;mix.add(key);recent.push(key);
    if(recent.length===20){least=Math.min(least,new Set(recent).size);recent.shift()}
    for(let i=0;!j.cleared&&!q.stageWon;i++){
     assert(i<500,JSON.stringify({policy,r,key,room:j.room}));
     const h=directionHint(j);
     if(h.op==='seek'){metrics.foes++;threat(j).done=true;finishRoom(s)}
     else if(h.d){
      metrics.doors++;metrics.units+=dist(j,gateAt(h.d));
      Object.assign(j,gateAt(h.d));assert(passage(j,h.d));
     }else if(h.op.startsWith('sagaTarget:')){
      const n=j.nodes[+h.op.split(':')[1]];
      metrics.interactions++;metrics.units+=dist(j,n);
      j.x=n.x;j.z=n.z;
      if(n.t==='camp')assert(pledge(s,'guard'));else assert(harvest(s,n));
     }else if(h.op==='sagaPuzzle'){metrics.puzzles++;q.solved=true}
     else assert.fail(h.op);
    }
    if(!j.cleared)assert(sagaAdvance(s,'camp'));
   }
   assert(q.awarded);s.journey=null;
  }
  metrics.units=Math.round(metrics.units);
  console.log(JSON.stringify({...metrics,goalFinishPairs:mix.size,minPairsIn20:least}));
  assert.equal(metrics.stages,1054);assert.equal(metrics.wins,672);
  assert(mix.size>=18&&least>=4);
  assert(metrics.sameEnd<=4,'Long finish streak '+metrics.sameEnd);
  assert(metrics.sameRoomGoal<=3);
 }
 console.log('PASS four complete ideal routes. Uses instant wins and puzzle answers. Units are straight-line distances between target and door nodes, excluding combat.');
}
