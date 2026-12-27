'use strict';
// Compare optional routes under fixed progression. This isolates the effect of travel history.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage();
  await p.goto(require('url').pathToFileURL(path.resolve('web/index.html')).href);
  const rows=await p.evaluate(()=>{
   const out=[];
   for(const chapter of [0,2,5,10]){
    const s=fresh();s.chapter=chapter;
    const pool=mapChoices11(s).filter(g=>g.risk<=Math.min(5,2+Math.floor(chapter/3)));
    const seen=[],goals=[],biomes=[];
    for(let i=0;i<60;i++){
     const g=variedTrips189(s,pool)[0];
     if(!g)throw Error('Empty pool');
     remember189(s,{...g.j,nodes:[],cleared:true},false);
     const row=s.recent189[0].split('/');
     if(!validRecent189(s))throw Error('Invalid history');
     seen.push(g.key);goals.push(row[1]);biomes.push(row[2]);
    }
    const count=list=>new Set(list).size;
    out.push({chapter,options:pool.length,places:count(seen),first12:count(seen.slice(0,12)),goals:count(goals),biomes:count(biomes),consecutive:seen.filter((k,i)=>seen[i-1]===k).length,history:s.recent189.length});
   }
   return out;
  });
  console.table(rows);
  assert(rows.every(x=>x.history===24&&x.first12>=Math.min(4,x.options)&&!x.consecutive));
  console.log('PASS 240 optional recommendations with fixed gates and synthetic successes');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
