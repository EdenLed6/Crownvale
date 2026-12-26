'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const src=['rules','legends','progress','dungeon','wild','hunt','hero'].map(f=>fs.readFileSync('web/'+f+'.js','utf8')).join('\n');
eval(src+'\n('+run.toString()+')()');
function run(){
 const kingdom=()=>{const s=fresh();heroInit(s);return s};
 function fixture(){
  const s=kingdom();s.chapter=10;assert(depart(s,0));const j=s.journey;j.room='hunt';j.nodes=current(j).nodes;
  const n=j.nodes.find(enemy);j.x=n.x;j.z=n.z+1;
  return {s,j,n};
 }
 const saga=fixture();saga.n.t='boss';saga.n.hp=1;saga.j.saga={region:0,kind:'story'};
 assert(attack(saga.s,saga.n));assert(!saga.s.boss,'Saga victories cannot give Orrek credit');
 assert.equal(saga.s.wolves,0);
 const s=kingdom(),h=s.hero;
 assert(heroValid(s));assert.equal(heroCatalog.length,150);assert.equal(new Set(heroCatalog.map(i=>i.name)).size,150);
 assert.deepEqual(new Set(heroCatalog.map(i=>i.slot)),new Set([0,1,2,3,4,5,6,7]));
 assert.equal(heroNodes.length,90);
 assert(!heroChange(s,'make',0));assert(!heroChange(s,'learn',0));
 s.town.push({t:'forge',l:2},{t:'barracks',l:1});
 s.journey={cleared:true};const first=s.journey;
 assert(heroVictory(s,first));assert(!heroVictory(s,first));assert.equal(h.dust,1);assert.equal(h.bag[0].id,0);
 for(let i=0;i<18;i++)heroVictory(s,s.journey={cleared:true});
 assert.equal(h.marks,6);assert.equal(h.dust,6);assert.equal(h.bag.length,1);
 s.journey=null;assert(heroChange(s,'equip',0));assert(!heroChange(s,'break',0));
 assert(heroChange(s,'kit',1));assert(!heroChange(s,'break',0));assert(heroChange(s,'kit',0));
 assert(heroChange(s,'equip',0));assert(heroChange(s,'break',0));assert(!heroChange(s,'break',0));
 assert(!heroChange(s,'make',0),'requires expedition');
 Object.assign(s,cost(1e5,1e5,1e5,1e5));s.steel=1e5;
 for(let i=0;i<180;i++)heroVictory(s,s.journey={cleared:true,saga:{region:i%12,kind:'trial'}});
 s.journey=null;assert(heroValid(s));assert.equal(heroSkillTotal(h),54);
 for(const item of [...h.bag])assert(heroChange(s,'break',item.id));h.dust=1e5;
 for(const item of heroCatalog){
  assert(heroChange(s,'make',item.id));assert(!heroChange(s,'make',item.id));
  assert(heroChange(s,'equip',item.id));
  assert(heroChange(s,'gem',item.id,1));assert(!heroChange(s,'gem',item.id,1));
  assert(heroChange(s,'enchant',item.id,2));assert.equal(heroKit(s).wear[item.slot],item.id);
  assert(heroValid(s));assert(Number.isFinite(power(s)+health(s)+heroReach(s)));
 }
 assert(heroPower(s)>0&&heroHealth(s)>0);
 assert(!heroChange(s,'learn',1));assert(!heroChange(s,'bind',0,2));
 for(let i=0;i<6;i++){
  assert(heroChange(s,'reset',0)||!i);
  for(const node of heroTrees[i]){assert(heroChange(s,'learn',node.id));assert(!heroChange(s,'learn',node.id))}
  assert(heroValid(s));assert(heroChange(s,'bind',1,i*2+2));assert(heroChange(s,'bind',2,i*2+3));
  for(const index of [0,1,2,3]){
   s.journey={nodes:[],hp:20};assert(heroCast(s,index));assert(!heroCast(s,index));assert(heroValid(s));
   heroAdvance(s,25);assert(heroValid(s));
  }
  s.journey=null;
 }
 for(const change of [
  a=>a.active=3,a=>a.bag[0].gem=3,a=>a.kits[0].bar[1]=99,a=>a.kits[0].wear[0]=4,a=>a.skills.push(89),a=>a.skills=[8],a=>a.wins=-1,a=>a.dust=Infinity,a=>a.marks=9,a=>a.bag.push(a.bag[0])
 ]){const copy=structuredClone(s);change(copy.hero);assert(!heroValid(copy))}
 const {s:guard,j,n}=fixture();
 n.wind=.25;n.force=45;const old=j.hp;assert(heroCast(guard,0));advance(guard,.3);assert.equal(j.hp,old);assert(j.counter>0);
 assert(!heroCast(guard,0));j.stamina=0;assert(!heroCast(guard,1));
 const kinds=new Set,elites=new Set,bosses=new Set;
 for(let r=0;r<12;r++){
  for(let v=0;v<18;v++){
   const t=fixture();t.s.visits=v;t.n.elite=true;
   assert(heroEnemy(t.s,t.n,r,false));kinds.add(t.n.heroType);elites.add(t.n.heroElite);
   assert(!heroEnemy(t.s,t.n,r,false));advance(t.s,1.1);assert(t.n.wind>0);
  }
  const t=fixture();assert(heroEnemy(t.s,t.n,r,true));bosses.add(t.n.heroName);
  t.n.cycle=2;windUp(t.j,t.n);assert.equal(t.n.wind,1.72);
 }
 assert.equal(kinds.size,36);assert.equal(elites.size,18);assert.equal(bosses.size,12);
 const classes=new Set;
 for(let i=0;i<20;i++){
  const w=heroCatalog[i];if(w.slot)continue;
  classes.add(w.weapon);
  const t=fixture();t.s.hero.bag.push({id:i,gem:-1,enchant:-1});heroKit(t.s).wear[0]=i;
  const ranged=[3,5].includes(w.weapon);
  if(ranged)t.j.x=t.n.x+4;
  const hp=t.n.hp;assert(attack(t.s,t.n));
  if(ranged){assert.equal(hp,t.n.hp);advance(t.s,.1);assert.equal(hp,t.n.hp);advance(t.s,.13)}
  assert(t.n.hp<hp);
 }
 assert.equal(classes.size,6);
 const synergy=kingdom();synergy.town.push({t:'barracks',l:1});
 synergy.hero.wins=60;synergy.hero.marks=1;
 for(const base of [30,45])for(const idx of [0,2,4])assert(heroChange(synergy,'learn',base+idx));
 assert.equal(heroCost(synergy,6),8,'Wayfarer and Mystic both know their first arts');
 const missile=fixture();
 missile.s.hero.bag.push({id:10,gem:-1,enchant:-1});heroKit(missile.s).wear[0]=10;
 heroEnemy(missile.s,missile.n,3);missile.j.x=missile.n.x+6.2;
 assert(attack(missile.s,missile.n));
 assert(heroValid(missile.s));
 const bad=structuredClone(missile.s);delete bad.journey.mark;
 assert(!heroValid(bad),'Loading a flying arrow without its target must fail');
 const oldX=missile.n.x;advance(missile.s,.3);advance(missile.s,.05);
 assert(missile.n.x>oldX,'A bow outside initial aggro range must not allow free kills');
 console.log('PASS 150 patterns, eight slots, six weapon families, delayed hits, three kits, 90 talents, 14 arts, 36 foe types, 18 elites, 12 lords, reward and save checks');
}
