'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),files=['rules','legends','progress','dungeon','hunt','wild','realm','hero','sagas','marches','archive'];
eval(files.map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n')+'\n('+run.toString()+')()');
function run(){
 const s=fresh();assert(!marchOpen(s,0));
 for(let id=0;id<48;id++){
  s.saga.books[id>>2].city.push(id%4);assert(marchOpen(s,id));
  const original=s.march;
  assert(!marchDo(original,'claim',32));assert(!marchDo(original,'claim',0));
  const seen=new Set();
  function explore(m){
   if(marchComplete(m))return m;
   const key=m.owned.slice().sort().join(',')+'|'+m.camp.join(',')+'|'+m.stores+'|'+m.men;
   if(seen.has(key)||seen.size>10000)return null;seen.add(key);
   const target=m.goals.filter(p=>!m.owned.includes(p));
   const distance=i=>Math.min(...target.map(n=>Math.abs(n%6-i%6)+Math.abs((n/6|0)-(i/6|0))));
   const options=[...new Set(m.owned.flatMap(marchNext))].filter(i=>!m.owned.includes(i));
   options.sort((a,b)=>distance(a)-distance(b)||marchPrice(m,a)[0]-marchPrice(m,b)[0]);
   for(const n of options)for(const op of (marchNext(n).some(p=>target.includes(p))&&m.id%4===1?['camp','claim']:['claim','camp'])){
    const q=structuredClone(m);
    if(marchDo(q,op,n)){const win=explore(q);if(win)return win}
   }return null;
  }
  const win=explore(original);assert(win,'No route '+id);
  assert(marchValid(s));assert(unpackVale(JSON.stringify(s)).march.id===id);
  s.march=win;assert(marchReward(s));assert(!marchReward(s));assert(!marchOpen(s,id));
 }
 assert.equal(s.honors.length,48);
 console.log('PASS 48 logistics maps solvable with minimum strength, locked access, restore and no double reward');
}
