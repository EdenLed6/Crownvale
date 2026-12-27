'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const ctx=vm.createContext({fixedTablets:[]});
for(const name of ['rules','siege14','assault16'])vm.runInContext(fs.readFileSync('web/'+name+'.js','utf8'),ctx,{filename:name});
const {fresh,createAssault16:create,validAssault16:valid,orderAssault16:order,tickAssault16:tick}=ctx;
const copy=x=>JSON.parse(JSON.stringify(x));
const town=fresh(),initial=copy(town);
const basic=create(town,0);
assert(valid(basic));assert.equal(basic.phase,'prepare');assert(!valid({...basic,allies:[]}));
assert(!order(basic,'volley',0,0));assert(!order(basic,'rally',Infinity,0));
assert(order(basic,'rally',1,-4));assert(order(basic,'start'));assert(!order(basic,'start'));
tick(basic,1);assert.equal(basic.enemies.length,0);assert(basic.eta>0);
for(let i=0;i<50;i++)tick(basic,.1);
assert(basic.enemies.length>0);const n=basic.enemies[0];
assert(order(basic,'volley',n.x,n.z));assert(!order(basic,'volley',n.x,n.z));
assert(valid(basic));
const resumed=copy(basic);
for(let i=0;i<90;i++){tick(basic,.1);tick(resumed,.1)}
assert.deepEqual(copy(basic),copy(resumed),'restore during combat');
assert.deepEqual(copy(town),initial,'fight must not modify kingdom');
for(const patch of [{id:-1},{wave:8},{allies:[null]},{enemies:[null]},{shots:[{}]},{phase:'corrupt'},{forts:Array(9999)},{volley:NaN},{keep:{...basic.keep,hp:0}},{next:[{t:'bad',x:0,z:0}]}])assert.equal(valid({...basic,...patch}),false);
console.log('PASS assault creation, targeting, restore and validation');

function realm(){
 const s=fresh();
 s.town[0].l=4;
 s.town.push({t:'barracks',x:6,z:-6,l:4},{t:'stable',x:0,z:10,l:2},{t:'forge',x:8,z:2,l:3},
  {t:'tower',x:0,z:-5,l:3},{t:'tower',x:-4,z:-6,l:3},{t:'tower',x:6,z:6,l:3});
 for(let k=5;k<s.town.length;k++)assert(!ctx.plot({...s,town:s.town.slice(0,k)},s.town[k].x,s.town[k].z),'illegal fixture placement');
 return s;
}
function fight(s,id,play){
 const before=copy(s),a=create(s,id),roles=new Set();
 assert(valid(a));assert(order(a,'start'));
 let towers=0,arrows=0,repairs=0,bridge=false;
 for(let turn=0;a.phase==='fight'&&turn<800;turn++){
  if(play&&a.enemies.length&&turn%8===0){
   if(!a.volley){
    const count=p=>a.enemies.filter(b=>(p.x-b.x)**2+(p.z-b.z)**2<=3.2**2).length;
    const target=a.enemies.slice().sort((x,y)=>count(y)-count(x))[0];
    if(order(a,'volley',target.x,target.z))arrows++;
   }
   if(a.keep.hp<a.keep.max-80&&order(a,'repair',a.keep.x,a.keep.z))repairs++;
  }
  tick(a,.25);
  if(turn%8===0)assert(valid(a),'valid during '+id+' '+turn);
  if(a.shots.some(q=>q.team==='ally'&&q.y0>2&&q.t==='arrow'))towers++;
  for(const e of [...a.allies,...a.enemies]){
   const x=Math.round(e.x),z=Math.round(e.z);
   if(a.enemies.includes(e))roles.add(e.t);
   if(Math.abs(x-ctx.river(z))<1.5){
    assert(s.trim.some(b=>b.t==='bridge'&&b.x===x&&b.z===z),'walked on water');
    if(a.enemies.includes(e))bridge=true;
   }
   assert(!a.forts.some(b=>!b.dead&&b.x===x&&b.z===z&&(b.t==='wall'||b.t==='gate'&&a.enemies.includes(e))),'walked through barrier');
  }
 }
 assert(valid(a));assert.notEqual(a.phase,'fight','stalled raid '+id);
 assert(!order(a,'start'));assert(!order(a,'repair',a.keep.x,a.keep.z));
 assert.deepEqual(copy(s),before,'kingdom data changed');
 return {a,towers,arrows,repairs,roles,bridge};
}
const passive=fight(fresh(),0,false);
assert.equal(passive.a.phase,'lost');
const drill=fight(fresh(),0,true);
assert.equal(drill.a.phase,'won');assert(drill.arrows>0);
const times=[],types=new Set();
let fired=0;
for(let i=0;i<12;i++){
 const b=fight(realm(),i,true);
 assert.equal(b.a.phase,'won','prepared town '+i);
 assert.equal(b.a.wave,i<6?3:4);
 assert.equal(b.a.allies.some(u=>u.t==='worker'||u.site!==undefined)&&b.a.repairs===b.a.maxRepairs,false);
 assert(b.a.kills>=14);times.push(Math.round(b.a.time));fired+=b.towers;
 for(const t of b.roles)types.add(t);
}
assert(fired>0);assert.equal(types.size,4);
console.log('PASS 12 prepared victories, 4 enemy roles, tower projectiles. Combat seconds',times.join(', '),'and fresh drill',Math.round(drill.a.time));
const unguarded=realm();
const westTower=unguarded.town.find(b=>b.t==='tower'&&b.x===-4),stable=unguarded.town.find(b=>b.t==='stable');
[westTower.x,stable.x]=[stable.x,westTower.x];
[westTower.z,stable.z]=[stable.z,westTower.z];
assert.equal(fight(unguarded,10,true).a.phase,'lost','moving the watchtower to the wrong bank must matter');
const rampart=fresh();
for(let x=-9;x<=12;x++)rampart.trim.push({x,z:-8,t:x===0?'gate':'wall'});
const breach=create(rampart,0),gate=breach.forts.find(b=>b.t==='gate');
order(breach,'start');assert(order(breach,'rally',0,-10));
let opened=false;
for(let turn=0;turn<600&&!gate.dead;turn++){
 tick(breach,.25);
 if(gate.open&&!gate.dead)opened=true;
 if(!gate.dead)assert(!breach.enemies.some(e=>Math.round(e.x)===0&&Math.round(e.z)===-8));
}
assert(opened,'gate should lift for guards');assert(gate.dead&&gate.open,'sappers breach the gate');
assert(!order(breach,'repair',gate.x,gate.z),'cannot repair rubble');
const bridgeTown=realm();
for(let x=-10;x<=-7;x++)bridgeTown.trim.push({t:'bridge',x,z:0});
const west=fight(bridgeTown,1,true);assert(west.bridge,'disconnected western flank');
const fixing=create(fresh(),0);order(fixing,'start');
assert(!order(fixing,'repair',0,-1));fixing.keep.hp-=100;
assert(order(fixing,'repair',0,-1));
assert(!order(fixing,'repair',0,-1));assert(valid(fixing));
assert(fixing.allies.some(a=>a.t==='worker'));assert.equal(fixing.repairs,fixing.maxRepairs-1);
for(let i=0;i<18;i++)tick(fixing,.25);
assert.equal(fixing.keep.hp,fixing.keep.max);assert(!fixing.allies.some(a=>a.t==='worker'));
assert(!order(fixing,'volley',12,10));assert.equal(fixing.volley,0);
console.log('PASS gate crossing, wall collision, river bridge, worker cost and restoration, empty volley');

if(process.argv.includes('--stress')){
 let rng=129;
 function rand(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296}
 const count={won:0,lost:0,stalled:0},samples=[];
 for(let i=0;i<56;i++){
  const town=fresh();
  town.town=town.town.slice(0,1);town.town[0].x=(i%2?1:-1)*Math.floor(4+rand()*7);town.town[0].z=Math.floor(rand()*17)-9;
  const k=town.town[0];while(Math.abs(k.x-ctx.river(k.z))<5)k.x+=5;
  for(let n=0;n<20;n++){
   const p={x:Math.floor(rand()*26)-13,z:Math.floor(rand()*23)-11,l:3,t:n%4===1?'tower':n%5===2?'house':'market'};
   if(!ctx.plot(town,p.x,p.z))town.town.push(p)
  }
  for(let n=0;n<i%3*150;n++){
   const x=Math.floor(rand()*27)-13,z=Math.floor(rand()*23)-11;
   ctx.markPlot(town,x,z,n%7===0?'gate':n%3===1?'road':'wall');
  }
  const r=create(town,i%12);if(!valid(r))throw Error('invalid preparation '+i);
  order(r,'start');let t=0,start=performance.now();
  while(r.phase==='fight'&&r.time<250){
   if(t++%30===0&&r.enemies.length){
    const p=r.enemies[Math.floor(rand()*r.enemies.length)];
    order(r,'rally',p.x,p.z);order(r,'volley',p.x,p.z);
   }
   tick(r,.25);
   if((t%16===0||r.phase!=='fight')&&!valid(r))throw Error('invalid '+i+' '+r.time);
  }
  if(r.phase==='fight')count.stalled++;else count[r.phase]++;
  samples.push((performance.now()-start)/t);
 }
 assert.equal(count.stalled,0);console.log(count,'per .25s sim step',samples.reduce((a,b)=>a+b)/samples.length,Math.max(...samples));
}
