'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','realm','hero','sagas'].map(f=>fs.readFileSync('web/'+f+'.js','utf8')).join('\n');
eval(src+'\n('+exercise.toString()+')()');
function exercise(){
 const s=fresh();s.chapter=10;s.town[0].l=12;
 let checks=0,unsafe=0,covered=0;
 for(let r=0;r<12;r++){
  for(let i=0;i<40;i++){
   assert(sagaLaunch(s,r,'contract',i));
   const j=s.journey;
   for(const q of Object.values(j.rooms)){
    if(!q.nodes.some(enemy))continue;
    const spikes=q.nodes.filter(n=>n.t==='trap');
    if(r===1||r===8||i%4===3)if(['hunt','cache','trial'].includes(q.kind))assert(spikes.length,'Lost the hazard');
    for(const n of spikes){
     if(q.nodes.some(node=>node!==n&&dist(node,n)<1.3))covered++;
     if(Math.min(Math.abs(n.x),Math.abs(n.z))<1.48)unsafe++;
     const target={x:n.x,z:n.z,hp:99};
     danger(target,n,.01);assert(n.wind>0);
     assert.equal(danger(target,n,n.wind),r===8?31:14);
     checks++;
    }
   }
   s.journey=null;
  }
  Object.assign(s.saga.books[r],{story:8,choice:0});
 }
 console.log({checks,unsafe,covered});
 assert.equal(covered,0,'Hazard obscures loot or a guard');
 assert(checks>600);assert.equal(unsafe,0,'Trap covers the central combat approach');
}
