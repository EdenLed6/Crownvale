const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
eval(src+'\n('+test.toString()+')()');
function test(){
 const s=fresh(),b=s.town[1];
 assert(ready(b,b.at+600000)<=2,'10 minutes may produce at most two units per level');
 assert.equal(ready(b,b.at+86400000),3);
 assert.equal(ready(b,b.at+299999),0);
 assert.equal(ready(b,b.at+300000),1);
 assert.equal(ready(b,b.at-600000),0);
 assert.equal(Object.keys(structures).length,14);
 const huntTest=fresh();assert(depart(huntTest,0));
 const h=huntTest.journey;h.room='hunt';h.nodes=current(h).nodes;
 const m=h.nodes.find(enemy),stock=huntTest.food;h.x=m.x;h.z=m.z;m.hp=1;
 assert(attack(huntTest,m));assert.equal(huntTest.food,stock,'Enemy kills cannot create food');
 for(const k of buildingOrder.slice(1))for(let l=1;l<=4;l++)assert(price(k,l).food>=6*l);
 const original=JSON.parse(JSON.stringify(s));delete original.steel;delete original.districts;delete original.trim;
 assert(checkSave(original));assert(!checkSave({...s,steel:-1}));assert(!checkSave({...s,districts:['bogus']}));
 Object.assign(s,cost(99999,99999,99999,99999));
 const before=JSON.stringify(s);assert(!upgrade(s,0));assert.equal(JSON.stringify(s),before);
 assert(!construct(s,'guild',5.9,-2.7));assert(!construct(s,'mill',19,1));
 assert(construct(s,'mill',5.9,-2.7));assert(claim(s));assert(depart(s,0));
 const j=s.journey;assert(!awardSteel(s,j));const tree=j.nodes[0];Object.assign(j,{x:tree.x,z:tree.z});
 assert(harvest(s,tree).wood<=5);assert.equal(s.steel,0);
 const replay=JSON.parse(JSON.stringify(s));replay.journey=null;assert(depart(replay,0));assert(replay.journey.nodes[0].done,'Entering repeatedly must not regenerate timber');
 j.cleared=true;assert(awardSteel(s,j));assert.equal(s.steel,1);assert(!awardSteel(s,j));assert.equal(s.steel,1);
 s.journey=null;assert(depart(s,0));assert(!s.journey.nodes[0].done);s.journey=null;s.steel=500;s.chapter=4;
 assert(!upgrade(s,0));s.explorations={wood:1,coast:1};assert(upgrade(s,0));
 assert(!upgrade(s,0));assert(annex(s,'east'));assert(!annex(s,'east'));assert(!annex(s,'bogus'));
 assert(construct(s,'stable',19,1));assert(!construct(s,'mill',19,1));assert(plot(s,19,1,6)==='');
 assert(!markPlot(s,19,1,'flag'));assert(!markPlot(s,16,4,'bogus'));assert(markPlot(s,16,4,'lamp'));assert(!markPlot(s,16,4,'lamp'));assert(markPlot(s,16,4,'erase'));
 s.chapter=9;s.explorations.dunes=1;s.boss=true;assert(upgrade(s,0));assert(!upgrade(s,0));
 s.chapter=10;s.medals=[2,1,0,0];assert(!upgrade(s,0));
 assert(!enact(s,0));assert(sealCharter(s,0));assert(!sealCharter(s,0));assert(!enact(s,0));s.town.push({t:'council',l:1});assert(enact(s,0));assert(!enact(s,1));assert(!sealCharter(s,-1));s.town.pop();
 for(const d of ['north','south','west'])assert(annex(s,d));
 assert(checkSave(s));assert(!checkSave({...s,town:[{...b,t:'keep',l:6}]}));
 for(const t of Object.keys(structures).slice(1)){
  let idx=s.town.findIndex(q=>q.t===t);
  if(idx<0){
   outer:for(let z=-18;z<=19;z+=4)for(let x=-21;x<=21;x+=4)if(construct(s,t,x,z)){idx=s.town.length-1;break outer}
  }
  assert(idx>0,t);
 }
 assert.equal(distinctPlans(s),14);assert(upgrade(s,0));assert(!upgrade(s,0));
 s.medals=[3,3,3,1];assert(upgrade(s,0));assert(!upgrade(s,0));
 for(const t of buildingOrder.slice(1)){
  const idx=s.town.findIndex(q=>q.t===t);s.steel=999;
  while(s.town[idx].l<5)assert(upgrade(s,idx),t);
  assert(!upgrade(s,idx));assert(checkSave(s));
 }
 s.hunts=2;s.convoys=2;s.moon=true;s.coat=3;s.blade=4;s.medals=[3,3,3,3];
 s.trim=Array.from({length:28},(_,i)=>({x:i-12,z:12,t:i<8?'lamp':'road'}));
 assert.equal(charterCount(s),20);
 for(let k=1;k<20;k++){assert(sealCharter(s,k));assert(!sealCharter(s,k))}
 s.town.push({t:'council',l:1});assert(enact(s,1));const hp=health(s);assert(enact(s,3));assert.equal(health(s),hp-25);s.town.pop();
 assert(checkSave(s));assert(!checkSave({...s,charters:[0,0]}));assert(!checkSave({...s,policy:4}));
 assert(depart(s,0));const trip=s.journey;assert(!enact(s,1));assert(!convoy(s));
 trip.cleared=true;awardSteel(s,trip);Object.values(trip.rooms).forEach(r=>r.seen=true);
 assert(!convoy(s));for(const k of ['hunt','vault'])trip.rooms[k].nodes.find(enemy).done=true;
 const metal=s.steel;assert(convoy(s));assert.equal(s.steel,metal+2);assert(!convoy(s));
 console.log('PASS 20 charter seals, council policies and once-only convoy bonus');
 console.log('PASS 14 buildings, five tiers, four annexes, ornament validation, legacy migration, steel gates and 600s passive cap');
}
