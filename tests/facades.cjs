'use strict';
const fs=require('fs'),assert=require('assert/strict'),THREE=require('../web/three.min.js');
const model=Function('THREE',fs.readFileSync('web/buildings.js','utf8')+'\nreturn makeBuilding')(THREE);
const types='keep house farm market forge mill quarry tower barracks abbey stable granary guild garden council treasury embassy court archive manor tavern infirmary academy baths mine armory carpenter tannery alchemist range siege fortress harbor caravan cartographer lodge'.split(' ');
function hash(g){
 g.updateMatrixWorld(true);
 let h=0;g.traverse(m=>{if(m.isMesh)h+=m.matrixWorld.elements.reduce((a,x,i)=>a+(i+3)*x,0)});
 return h.toFixed(6)
}
for(const rank of [1,3,6,9,12]){
 const signatures=new Set([0,1,2,3].map(v=>hash(model('house',rank,0,0,v))));
 assert.equal(signatures.size,4,'Four unique cottages at rank '+rank);
}
for(const type of types)for(const rank of [4,8,12]){
 const signatures=new Set(['trade','guard',null].map(s=>hash(model(type,rank,0,0,0,s))));
 assert.equal(signatures.size,3,type+' rank '+rank+' schools');
}
console.log('PASS 4 cottages at 5 milestone ranks and distinct silhouettes for trade, guard and neutral schools of 36 buildings at 4, 8, 12');

const world=fs.readFileSync('web/world.js','utf8');
const facade=Function(world.slice(world.indexOf('function buildingVariant'),world.indexOf('function plannedModel'))+'return buildingVariant')();
const home={t:'house',facade:3};
assert.equal(facade(home,1),3);
assert.equal(facade(home,0),3,'demolition of an earlier building must preserve the cottage');
for(const bad of [-1,4,1.5,null,'0',{},undefined]){
 assert.equal(facade({t:'house',facade:bad},0),2);
}
assert.equal(facade({t:'mine',facade:3},0),0);
console.log('PASS persistent facades and malformed or legacy save fallback');
