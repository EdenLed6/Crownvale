const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n');
eval(src+'\n'+fs.readFileSync('tests/legacy-field.js','utf8')+'\nconst departLegacy=oldField;'+'\n('+tests.toString()+')()');
function tests(){
 let s=fresh();
 assert(checkSave(s));assert(!checkSave({}));assert(!checkSave({...s,gold:-1}));
 assert(!checkSave({...s,journey:{...s,id:0,nodes:[],hp:10}}));
 assert(!claim(s));assert(!departLegacy(s,3));assert(!departLegacy(s,999));assert(!craft(s,'blade'));assert(!upgrade(s,1));
 const before=JSON.stringify(s);
 for(const [x,z] of [[0,-1],[river(3),3],[16,0],[NaN,0],[3.95,1.65]])assert(!construct(s,'mill',x,z));
 assert.equal(JSON.stringify(s),before);
 assert(!construct(s,'keep',5.9,-2.7));assert(construct(s,'mill',5.9,-2.7));
 assert(claim(s));assert(!claim(s));assert.equal(s.chapter,1);
 const b=s.town.at(-1),start=b.at;
 assert.equal(collect(s,5,start-1),0);assert.equal(collect(s,5,start+29999),0);
 assert.equal(collect(s,5,start+30000),0);assert.equal(collect(s,5,start+300000),1);assert.equal(collect(s,5,start+300000),0);
 assert.equal(collect(s,5,start+900000),2);
 assert(construct(s,'mill',-1.75,-6,5));assert(!construct(s,'mill',-1.75,-6));
 assert(departLegacy(s,0));assert(!departLegacy(s,0));assert(!tonic(s));
 const j=s.journey,foe=nextTarget(j,true);
 assert.equal(attack(s,foe),0);assert(!harvest(s,foe));
 for(let n of j.nodes.filter(n=>!enemy(n))){
  j.x=n.x;j.z=n.z;assert(harvest(s,n,20));assert(!harvest(s,n));
 }
 assert.equal(s.potion,5);
 j.x=foe.x;j.z=foe.z;foe.wind=.1;assert(advance(s,.11)>0);
 assert(tonic(s));foe.wind=.1;assert(evade(j));assert(!evade(j));assert.equal(advance(s,.11),0);
 const hunt=n=>{
  const j=s.journey;
  while(!n.done&&j.hp>0){
   const d=dist(n,j);
   if(d>1.5)moveTo(j,n.x-j.x,n.z-j.z,.22);
   if(n.wind&&n.wind<.2&&!j.roll)evade(j);
   attack(s,n);advance(s,.05);
  }
  assert(j.hp>0);assert.equal(attack(s,n),0);
 };
 for(const n of j.nodes.filter(enemy))hunt(n);
 assert.equal(s.wolves,3);assert(claim(s));s.journey=null;
 function excursion(k){
   assert(startWild(s,k));assert(finishWild(s));s.journey=null;
 }
 function earn(id,legend=false){
   assert(depart(s,id,legend));
   const j=s.journey;j.tracked=true;
   for(const key of ['hunt','lair']){
    j.room=key;j.nodes=current(j).nodes;current(j).seen=true;
    const n=j.nodes[0];
    if(enemy(n))hunt(n);
    else{j.order=[...answer];j.lights.fill(true);j.x=n.x;j.z=n.z;assert(harvest(s,n))}
   }
   assert(j.cleared);s.journey=null;
 }
 earn(0);assert(construct(s,'forge',5.9,-2.7));assert(craft(s,'blade'));assert(!craft(s,'blade'));assert(!claim(s));excursion('wood');excursion('coast');assert(construct(s,'granary',2,-8));assert(claim(s));
 assert(departLegacy(s,1));
 const perms=a=>a.length?a.flatMap(v=>perms(a.filter(w=>w!==v)).map(rest=>[v,...rest])):[[]];
 const valid=perms(seals).filter(a=>{const m=a.indexOf('Moon'),o=a.indexOf('Oak'),d=a.indexOf('Stag');return d===m+1&&o<d&&o!==0&&Math.abs(a.indexOf('Sun')-m)!==1});
 assert.deepEqual(valid,[answer]);
 const shrine=()=>s.journey.nodes.find(n=>n.t==='shrine');
 for(const id of [1,2]){
  if(id===2)assert(departLegacy(s,2));
  const n=shrine();s.journey.x=n.x;s.journey.z=n.z;assert(!harvest(s,n));
  if(id===1)s.journey.order=valid[0];
  else{
   const j=s.journey;
   for(let i=0;i<2**j.lights.length;i++){
    let v=j.lights;
    for(let k=0;k<v.length;k++)if((i>>k)&1)v=toggle(v,k);
    if(v.every(Boolean)){j.lights=v;break}
   }
  }
  assert(harvest(s,n));assert(!harvest(s,n));assert(claim(s));s.journey=null;
  if(id===1){
   assert(construct(s,'quarry',6.5,5.6));assert(!upgrade(s,0));
   excursion('wood');excursion('coast');for(let r=0;r<8&&!canPay(s,price('keep',1));r++)earn(1);
   assert(upgrade(s,0));assert(claim(s))
  }
 }
 for(let i=0;i<6;i++)earn(2);assert(construct(s,'tower',-2.1,9.4));assert(!claim(s));assert(construct(s,'stable',11,-6));assert(claim(s));assert(upgrade(s,6));for(let r=0;r<4&&!canPay(s,craftCost(s,'blade'));r++)earn(2);assert(craft(s,'blade'));assert(claim(s));
 assert(departLegacy(s,3));hunt(s.journey.nodes.find(n=>n.t==='boss'));assert(claim(s));s.journey=null;
 assert(!upgrade(s,0));excursion('dunes');
 for(let i=0;i<10&&!canPay(s,price('keep',2));i++)earn(3);
 assert(upgrade(s,0));assert(!upgrade(s,0));assert(claim(s));assert.equal(s.chapter,10);assert(!claim(s));assert(checkSave(s));
 const base=health(s),atk=power(s),rankBefore=level(s);
 assert(!winNine(s));assert(!setTablet(s,0,1));assert(!setTablet(s,1,3));
 const solutions=perms([1,2,4,5,6,7]).map(nums=>fixedTablets.map(v=>v||nums.shift())).filter(solvedNine);
 assert.equal(solutions.length,1);
 for(const [i,n] of solutions[0].entries())if(!fixedTablets[i])assert(setTablet(s,i,n));
 assert(winNine(s));assert(!winNine(s));assert.equal(health(s),base+15);
 assert(!departLegacy(fresh(),0,true));assert(departLegacy(s,0,true));
 const king=s.journey.nodes.find(n=>n.legend);
 const kingAt={x:king.x,z:king.z};s.journey.x=king.x;s.journey.z=king.z;
 assert.equal(attack(s,king),0);advance(s,.2);assert.equal(king.x,kingAt.x);assert.equal(king.z,kingAt.z);
 const track=s.journey.nodes.find(n=>n.t==='track');s.journey.x=track.x;s.journey.z=track.z;
 assert(harvest(s,track));hunt(king);assert.equal(s.hunts,1);assert.equal(power(s),atk+4+2*(level(s)-rankBefore));assert.equal(power(s)-power({...s,hunts:0}),4);
 const chest=s.journey.nodes.find(n=>n.t==='chest');s.journey.x=chest.x;s.journey.z=chest.z;
 assert.equal(harvest(s,chest,null).gold,3);assert(!harvest(s,chest,20));
 assert(checkSave(JSON.parse(JSON.stringify(s))));
 s.journey=null;assert(departLegacy(s,0,true));assert(s.journey.nodes.find(n=>n.legend).max>king.max);
 console.log('PASS unique tablet solution, locked clues, relics, safe chest, legendary hunt and scaling');
 console.log('PASS economy, invalid saves, timers, placement, combat, crafting, puzzles, ten chapters, final keep');
}
