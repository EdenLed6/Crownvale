'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','realm','sagas','hero','archive','vaults'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
eval(src+'\n('+test.toString()+')()');
function test(){
 const seed=fresh();
 for(let i=0;i<=120;i++){
  seed.domain.known=studies.slice(0,i).map(q=>q.id);
  assert.deepEqual(unpackVale(JSON.stringify(seed)).domain.known,seed.domain.known);
 }
 const s=fresh();s.town[0].l=12;s.gold=s.domain.ink=99999;
 for(const [, ,site] of colleges)s.town.push({t:site,l:6});
 for(const first of [1,2]){
  s.domain.known=[];
  for(let b=0;b<6;b++){
   for(let t=20*b;t<20*b+20;t+=5){
    assert(!research(s,t+3));assert(research(s,t));
    assert.equal(studyBlock(s,studies[t+2]),'','second route available without first');
    const paid=[s.gold,s.domain.ink];
    assert(research(s,t+first));
    const q=studies[t+first];
    assert.deepEqual([s.gold,s.domain.ink],[paid[0]-q.gold,paid[1]-q.ink]);
    assert(!research(s,t+first));assert(!research(s,t+4));
    assert(research(s,t+3));assert(research(s,t+4));
    seed.domain.known=[...s.domain.known];
    assert.deepEqual(unpackVale(JSON.stringify(seed)).domain.known,s.domain.known);
    assert(studies[t+1].ink<studies[t+2].ink&&studies[t+1].gold>studies[t+2].gold);
   }
  }
  assert.equal(s.domain.known.length,96);
  for(const q of studies)if(!s.domain.known.includes(q.id))assert(research(s,q.id));
  assert.equal(s.domain.known.length,120);
 }
 for(const combo of [[0,3],[2],[0,2,4],[0,1,2,3,5],[0,1,3,4,7],[0,1,3,4,4],[0,20,23],[0,1,3,4,5,8]]){
  seed.domain.known=combo;assert.throws(()=>unpackVale(JSON.stringify(seed)));
 }
 assert.equal(studies.reduce((n,q)=>n+q.gold,0),6*(3+79)*10);
 console.log('PASS 121 legacy save prefixes, both routes in 24 forks, 120 discoveries, costs, locked paths, duplicate protection and save restoration');
}
