'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {field270,forms270,style270}=Function(fs.readFileSync('web/regional270.js','utf8')+';return {field270,forms270,style270}')();
assert.equal(forms270.length,15);
const solve=o=>{
 const queue=[[]],seen=new Set();
 for(const moves of queue){
  const q=field270({...o,moves});
  assert(q,'replay must be valid');
  if(q.win)return moves;
  if(q.lost)continue;
  const key=[q.turn,q.pos,q.marks.join(','),q.task,q.hint,q.pics.join(',')].join('/');
  if(seen.has(key))continue;seen.add(key);
  assert(moves.length<24,'dead end');
  for(const n of q.options)queue.push([...moves,n]);
 }
 throw Error('Unsolvable '+JSON.stringify(o));
};
module.exports=solve;
if(require.main===module){
 const covered=new Set(),wins=[];
 for(let r=0;r<12;r++){
  const s={routes270:{recent:[]}};
  for(const [k,count] of Object.entries({story:8,bond:8,city:4,trial:4,contract:40})){
   for(let i=0;i<count;i++){
    const type=style270(s,r,k,i);
    assert(!s.routes270.recent.includes(type));
    s.routes270.recent=[type,...s.routes270.recent].slice(0,5);
    const o={r,k,i,type},moves=solve(o);covered.add(type);
    assert(!field270({...o,moves:[...moves,9]}));
    assert(!field270({...o,moves:[-1]}));
    wins.push(moves.length);
   }
  }
 }
 assert.equal(covered.size,15);
 console.log('PASS',wins.length,'regional jobs across',covered.size,'mechanics, valid paths, bounded input and recent-history rotation');
}
