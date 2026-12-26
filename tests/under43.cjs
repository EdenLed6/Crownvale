'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
 const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
 await ev('state=fresh();state.chapter=10;state.sound=false;refresh();worldAtlas("lands");atlasPreview("land:7")');
 assert.equal(await p.locator('[data-do="under43"]').count(),1,'no alternative route');
 await tap('under43');await tap('risk:1');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/under43-'+tag+'.png'})};
 await photo('route');await tap('venture');
 assert(await ev('state.journey.under43&&state.journey.expanse===7&&checkSave(state)'));
 await p.reload();
 assert(await ev('state.journey.under43&&checkSave(state)'));
 const cases=await ev(`(()=>{
  const rng=Math.random,result=[];
  try{
   for(const i of [7,8,9,11,12]){
    let count=0;const hashes=new Set();
    for(let k=0;k<80;k++){
     Math.random=roll23(10000*i+k);
     const s=fresh();s.chapter=10;startExpanse(s,i,2,true);
     const j=s.journey;
     if(!j.front43||!j.under43||!checkSave(s))throw Error('bad route '+i+' / '+k);
     hashes.add(j.grid.join(''));
     const graph=fieldFlood(j.grid,fieldCell(j.x,j.z));
     for(const p of [...j.nodes.map(n=>fieldCell(n.x,n.z)),...j.front43.sites,...terrain42(j).gates.map(g=>g.cell)]){
      if(graph.dist[p]<0)throw Error('unreachable '+p);count++;
     }
     const invalid={...s,journey:{...j,under43:2}};
     if(checkSave(invalid))throw Error('invalid flag');
     j.cleared=true;
     if(!vaultPay43(s,j)||vaultPay43(s,j)||s.under43.length!==1)throw Error('duplicate');
    }
    result.push([i,hashes.size,count]);
   }
  }finally{Math.random=rng}
  return result;
 })()`);
 assert(cases.every(x=>x[1]===80));
 for(const i of [7,8,9,11,12]){
  await ev(`state=fresh();state.chapter=10;state.sound=false;startExpanse(state,${i},1,true);refresh();animateWorld(1)`);
  await photo(i);
  assert(await ev('actors.filter(a=>a.n.stash).every(a=>a.obj.userData.source)&&renderer.getContext().getError()===0'));
  await ev('status()');if(i===9)await photo('map');await tap('close');
 }
 assert.deepEqual(errors,[]);console.log('PASS continuous routes, touch launch and reload, all nodes reached, varied layouts, single payout',cases);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
