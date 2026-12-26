'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','hero','realm','sagas','archive'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
eval(src+'\n('+test.toString()+')()');
function test(){
 const s=fresh();
 assert(!sagaLaunch(s,0,'story',0));
 s.chapter=2;
 assert(sagaLaunch(s,0,'story',0));
 assert(validRooms(s.journey),'First saga opens a valid branching graph');
 assert(!sagaLaunch(s,0,'story',0));
 const bad=JSON.parse(JSON.stringify(s.journey));
 bad.rooms.entry.exits.S='lair';assert(!validRooms(bad));
 const copy=unpackVale(JSON.stringify(s));
 assert.equal(copy.journey.nodes,current(copy.journey).nodes);
 assert(!sagaAdvance(copy,'arm'));
 assert(!sagaClear(s,s.journey));
 assert(!sagaLaunch(s,1,'story',0));
 assert.equal(sagaLock(s,0,'city',0),'Build Sawmill');
 s.chapter=10;s.journey=null;
 s.town=[];s.districts=['east','north'];
 for(let z=-19;z<=13;z+=4.5)for(let x=-14;x<=22&&s.town.length<buildingOrder.length;x+=4.5){
  if(!plot(s,x,z))s.town.push({t:buildingOrder[s.town.length],l:12,x,z,at:200});
 }
 assert.equal(s.town.length,buildingOrder.length);
 assert.equal(new Set(sagaLetters.flat()).size,96);
 for(let f=0;f<4;f++){
  const preview=sagaJob(s,0,'contract',f),pay=sagaPay(s,preview);
  assert(sagaLaunch(s,0,'contract',f,-1,true));
  const j=s.journey;
  assert(j.saga.risk,'Optional challenge request must survive departure');
  assert(sagaPay(s,j.saga)[sagaBets[f].resource]>pay[sagaBets[f].resource]);
  if(!f)assert.equal(j.hp,Math.floor(health(s)*.55));
  if(f===1)assert.equal(j.rooms.lair.nodes.filter(enemy).length,2);
  if(f===2)assert(j.saga.needsPuzzle);
  if(f===3)assert(j.rooms.lair.nodes[0].damage>j.rooms.lair.nodes[0].normalHit);
  const saved=unpackVale(JSON.stringify(s));
  assert(saved.journey.saga.risk);
  saved.journey.saga.kind='story';assert(!sagaValid(saved));
  s.journey=null;
 }
 assert(!sagaLaunch(s,0,'story',0,-1,true));
 const shapes=new Set(),sizes=new Set(),goals=new Set();
 for(let i=0;i<10000;i++){
  const r=i%12,k=i%8===0?'trial':'contract',m=sagaJob(s,r,k,i%sagaCounts[k]);
  const j={id:sagaBooks[r].zone,saga:{...m,floor:i%m.floors,seed:11113*i}};
  sagaFloor(s,j);
  assert(validRooms(j),'Disconnected map '+i);
  assert(sagaTarget(j));
  shapes.add(Object.values(j.rooms).map(q=>q.gx+','+q.gy+Object.keys(q.exits).join('')).join('|'));
  sizes.add(Object.keys(j.rooms).length);goals.add(j.saga.tag);
  if(j.rooms.hollow)assert(Object.values(j.rooms).some(q=>q.nodes.some(n=>n.t==='track')));
 }
 assert.equal(sizes.size,17);assert.equal(goals.size,10);assert(shapes.size>9800);
 console.log('PASS 10000 reachable expeditions',shapes.size,'layouts, 8..24 rooms, 10 goals');
 let count=0,wings=0;
 function win(r,k,i,choice=-1){
  assert(sagaLaunch(s,r,k,i,choice),[r,k,i,sagaLock(s,r,k,i)].join('/'));
  let j=s.journey;
  assert.equal(sagaAdvance(s,'camp'),false);
  for(let step=0;!j.cleared;step++){
   assert(step<400,'Stuck '+[r,k,i,j.room,j.saga.tag]);
   const h=directionHint(j);
   if(h.op==='seek'){
    const foe=threat(j);
    foe.done=true;finishRoom(s);
   }else if(h.d){
    Object.assign(j,gateAt(h.d));assert.equal(barred(j,h.d),'',h.op);assert(passage(j,h.d));
   }else if(h.op.startsWith('sagaTarget:')){
    const n=j.nodes[Number(h.op.split(':')[1])];j.x=n.x;j.z=n.z;
    if(n.t==='camp')assert(pledge(s,'guard'));else assert(harvest(s,n));
   }else if(h.op==='sagaPuzzle')j.saga.solved=true;
   else if(h.op==='sagaCross'){
    assert(sagaAdvance(s,i%2?'arm':'camp'));wings++;
    if(k==='story'&&i===7){
     const reload=unpackVale(JSON.stringify(s));
     j=s.journey=reload.journey;
     assert.equal(j.nodes,current(j).nodes);assert.equal(j.saga.choice,choice);
    }
   }else assert.fail(h.op);
  }
  assert(sagaValid(s));assert(j.saga.awarded);
  const metal=s.steel;assert(!sagaClear(s,j));assert(!awardSteel(s,j));assert.equal(s.steel,metal);
  assert(sagaDone(s,r,k,i));s.journey=null;count++;wings++;
 }
 for(let r=0;r<12;r++){
  assert.equal(sagaRegion(s),r);assert.equal(sagaBooks[r].story.length,8);assert.equal(sagaBooks[r].titles.length,8);
  for(let i=0;i<8;i++){
   for(const [part,n] of Object.entries(sagaNeeds(i))){
    while(s.saga.books[r][part].length<n)win(r,part,sagaList(s,r,part)[0]);
   }
   if(i===7)assert(!sagaLaunch(s,r,'story',i));
   win(r,'story',i,i===7?r%2:-1);
  }
 }
 assert.equal(count,672);assert.equal(sagaNext(s).chapter,96);assert(s.saga.ending>=0);
 assert.equal(sagaValid({saga:{books:[]}}),false);
 assert.equal(sagaLock(s,0,'story',1),'Complete');
 for(let faction=0;faction<4;faction++){
  const alt=structuredClone(s);
  for(const [r,b] of alt.saga.books.entries()){
   b.choice=faction%2;
   b.contract=Array.from({length:40},(_,n)=>n).filter(n=>n%4===faction||n<29);
  }
  assert.equal(sagaEnding(alt),faction);
 }
 const old=s.saga.books[0].contract.length;win(0,'contract',1);assert.equal(s.saga.books[0].contract.length,old);
 console.log('PASS 672 first clears,',wings-1,'wings, 96 chapters, ending, migration, hero loot, 4 endings, optional wagers, stage restore, repeat safeguards. Navigation simulation substitutes combat wins and puzzle solutions.');
}
