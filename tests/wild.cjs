'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','horizon'].map(n=>fs.readFileSync('web/'+n+'.js','utf8').split('const veilMat=')[0]).join('\n');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
eval(src+'\n('+suite.toString()+')()');
function suite(){
 const state=fresh();
 assert(!startWild(state,'bad'));
 const side=fresh();side.wolves=1;startWild(side,'wood');const wolf=side.journey.nodes.find(enemy);side.journey.x=wolf.x;side.journey.z=wolf.z;wolf.hp=1;attack(side,wolf);assert(!side.alpha,'The forest wolf must not complete the dungeon story');
 for(const k of wildKeys){
  for(let r=0;r<4;r++){
   assert(startWild(state,k));assert(!startWild(state,k));const j=state.journey;
   const go=n=>{j.x=n.x;j.z=n.z;updateWild(j,.1)};
   const take=n=>{go(n);return wildUse(state,n)};
   const far=j.nodes.find(n=>dist(j,n)>12);
   assert(!inSight(j,far));assert.equal(wildUse(state,far),'');
   assert(checkSave(JSON.parse(JSON.stringify(state))));
   const corrupt=JSON.parse(JSON.stringify(state));corrupt.journey.fog.pop();assert(!checkSave(corrupt));
   const seen=j.fog.flat().reduce((a,b)=>a+b,0);assert(seen>20&&seen<200);
   if(k==='wood'){
    const deer=findNode(j,'stag'),tree=findNode(j,'treeheart');
    assert(!inSight(j,deer));assert(!inSight(j,tree));
    for(const w of allNodes(j,'wisp')){take(w);assert(!wildUse(state,w))}
    assert.equal(j.found,3);assert.equal(sight(j),7.6);
    go(deer);for(let i=0;i<80;i++)go(deer);
    assert(dist(deer,tree)<1.5);take(tree);
   }else if(k==='coast'){
    const wreck=findNode(j,'wreck'),pier=findNode(j,'landing'),npc=findNode(j,'survivor');
    take(wreck);assert(!j.rescued);assert.equal(inSight(j,npc),false);const before=sight(j);updateWild(j,2);assert.notEqual(before,sight(j));
    for(const f of [...allNodes(j,'beacon')]){take(f);assert.equal(sight(j),8.6);assert.equal(f.t,'lit')}
    take(wreck);assert(j.rescued);take(pier);assert(!j.cleared);for(let i=0;i<95;i++)updateWild(j,.1);
    assert(dist(npc,pier)<2);take(pier);
   }else{
    const machine=findNode(j,'orrery');take(machine);assert(!alignSky(state));
    for(const n of allNodes(j,'relic'))take(n);
    for(const n of allNodes(j,'obelisk')){take(n);take(n)}
    assert.equal(j.reading.length,4);assert.equal(take(machine),'align');
    const perms=a=>a.length?a.flatMap(n=>perms(a.filter(k=>k!==n)).map(p=>[n,...p])):[[]];
    const [first,second,third,last]=j.pattern;
    const orders=perms([0,1,2,3]).filter(v=>v.indexOf(third)===v.indexOf(second)+1&&v[3]===last&&v.indexOf(first)<v.indexOf(third));
    assert.deepEqual(orders,[j.pattern]);assert(!alignSky(state));
    j.code=j.pattern.map(i=>skyHue.indexOf(allNodes(j,'obelisk')[i].hue));assert(alignSky(state));assert(!alignSky(state));
   }
   assert(j.cleared);assert.equal(state.explorations[k],r+1);assert(!finishWild(state));
   assert(j.fog.flat().reduce((a,b)=>a+b,0)>seen);assert(checkSave(JSON.parse(JSON.stringify(state))));
   j.x=-16;j.z=16;evade(j,{x:-1,z:1});assert.equal(j.x,-16);assert.equal(j.z,16);
   state.journey=null;
  }
 }
 console.log('PASS 12 field runs, fog, landmark gating, coast rescue, stag guide, unique sky orders, duplicate reward prevention, bounds, save shape');
}
