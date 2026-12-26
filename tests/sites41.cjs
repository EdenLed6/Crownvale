'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.0/web/index.html':'web/index.html')).href);
  const result=await p.evaluate(()=>{
   const sources=[],terrain=[],awards=[],patterns=new Set(),reserves=[];
   for(let id=0;id<4;id++){
    const s=fresh();s.chapter=10;depart(s,id);
    const j=s.journey;
    terrain.push(floorPlan(j).outline.length);
    j.room='cache';j.nodes=current(j).nodes;
    reserves.push(j.nodes.find(n=>n.t==='chest').reserve);
    for(let visits=0;visits<8;visits++){
     const w=fresh();w.chapter=10;w.visits=visits;depart(w,id);
     const nodes=w.journey.rooms.cache.nodes;
     patterns.add(nodes.map(n=>[n.x,n.z].join(':')).join('/'));
     if(nodes.some(n=>nodes.some(m=>n!==m&&dist(m,n)<2.3)))throw Error('Overlapping stock markers');
    }
    sources.push(j.nodes.map(n=>roomSupply(j,n).kind).join('/'));
    for(const n of j.nodes){
     if(n.t==='chest')continue;
     Object.assign(j,{x:n.x,z:n.z});
     const before=s.potion,c=harvest(s,n);
     if(!c[n.t]||harvest(s,n))throw Error('Stock '+id);
     if(typeof siteBonusLabel!=='function'||!siteBonusLabel(n))continue;
     awards.push([id,n.t,s.potion-before,c.gold,siteBonusLabel(n)]);
    }
   }
   return {sources,terrain,awards,patterns:patterns.size,reserves};
  });
  console.log(result);
  assert.equal(new Set(result.sources).size,4);
  assert(result.terrain.every(n=>n>=32),'Need continuous terrain at every trailhead');
  assert.deepEqual(result.reserves,['food','gold','stone','wood']);
  assert.equal(result.patterns,32);
  assert(result.awards.some(([id,t,p])=>id===1&&t==='food'&&p===1));
  assert(result.awards.some(([id,t,p,g])=>id===2&&t==='stone'&&g>0));
  assert.equal(result.awards.length,4);
  for(const [id,room] of [[0,'entry'],[1,'entry'],[2,'entry'],[3,'entry'],[0,'cache'],[1,'cache'],[2,'cache'],[3,'cache'],[0,'camp'],[0,'lair']]){
   await p.evaluate(([id,k])=>{
    closePanel();state=fresh();state.sound=false;state.chapter=10;depart(state,id);
    const j=state.journey;j.room=k;j.nodes=current(j).nodes;current(j).seen=true;
    recenter();refresh();animateWorld(1);
    if(floorPlan(j).site){
     const floor=root3.children.find(x=>x.userData.fixed&&x.geometry?.type==='PlaneGeometry');
     const edge=floor.geometry.parameters.height/2;
     if(screenAt(0,0,-edge)[1]>=0||screenAt(0,0,edge)[1]<=innerHeight)throw Error('Visible ground cutoff at '+id+' '+k);
    }
   },[id,room]);
   await p.screenshot({path:'qa/sites41-'+id+'-'+room+'.png'});
  }
  assert.deepEqual(errors,[]);
  console.log('PASS site stock, real rewards, 10 mobile views');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
