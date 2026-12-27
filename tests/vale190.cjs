'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:760}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const tap=q=>p.locator(q+':visible').last().tap(),ev=s=>p.evaluate(s);
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  assert.equal(await ev('typeof digSite190'),'function','Hidden excavation missing');
  const data=await p.evaluate(()=>{
   const s=fresh();s.chapter=10;let found=0;
   for(let i=0;i<20;i++)for(const risk of [1,3,5]){
    if(!startExpanse(s,i,risk))throw Error('start '+i);
    const j=s.journey,k=digSite190(j),t=digTarget190(j);
    if(!Number.isInteger(k)||!j.grid[k]||fieldFlood(j.grid,fieldCell(j.x,j.z)).dist[k]<1)throw Error('unreachable '+i);
    if(digSite190(JSON.parse(JSON.stringify(j)))!==k)throw Error('site moved');
    if(digHit190(s,j,t))throw Error('long distance');
    Object.assign(j,fieldPoint(k));
    if(digHit190(s,j,t))throw Error('undiscovered ground');
    j.fog[k]=1;
    if(!digHit190(s,j,(t+1)%12)||digHit190(s,j,(t+1)%12)||!digHit190(s,j,t)||digHit190(s,j,7))throw Error('hit');
    if(!validVale190(s)||returnVale190(s,j,true)||!validVale190(JSON.parse(JSON.stringify(s))))throw Error('lost');
    if(risk===5){
     if(!returnVale190(s,j,false)||returnVale190(s,j,false))throw Error('receipt');
     found++;
    }
    s.journey=null;
   }
   return [found,s.relics190,validVale190(s),validVale190({...s,relics190:1<<20})];
  });
  assert.deepEqual(data,[20,(1<<20)-1,true,false]);
  for(const [width,height] of [[320,540],[360,760],[393,852],[640,360]]){
   await p.setViewportSize({width,height});
   await ev("closePanel();state=fresh();state.sound=false;state.chapter=4;refresh();worldAtlas('lands');atlasPreview('land:0')");
   assert.equal(await p.locator('.itinerary190').count(),1);
   assert(await ev("modal.querySelector('.atlasScroll91').scrollWidth<=modal.querySelector('.atlasScroll91').clientWidth+1"));
   await ev("closePanel();questPanel()");
   assert.equal(await p.locator('.folio .course190').count(),1);
  }
  await p.setViewportSize({width:360,height:760});
  await ev("closePanel();state=fresh();state.sound=false;startExpanse(state,0,1);const field190=state.journey,site190=digSite190(field190);Object.assign(field190,fieldPoint(site190));field190.fog[site190]=1;refresh();fieldMap(field190)");
  const target=await ev("digTarget190(state.journey)");
  await tap('[data-do="dig190:'+target+'"]');
  assert.match(await p.locator('.dig190').innerText(),/Return alive/);
  assert(await ev("checkSave(state)&&unpackVale(JSON.stringify(state)).journey.dig190.length===1"));
  await ev("closePanel();state=fresh();state.sound=false;refresh()");
  assert.equal(await p.locator('.banner .portrait190').count(),1,'Entry point to first resident');
  await tap('.banner');await tap('.door190');
  assert(await p.locator('.interior190').count());
  const log=await ev(`(()=>{
   const s=fresh();s.activeMs=60*60000;
   for(let i=0;i<8;i++){s.activeMs+=i*60*60000;reflect190(s,i%3)}
   return [s.diary190.length,validVale190(s),checkSave(s),validVale190({...s,diary190:[['bad']]}),unpackVale(JSON.stringify(s)).diary190.length];
  })()`);
  assert.deepEqual(log,[6,true,true,false,6]);
  assert.deepEqual(errors,[]);console.log('PASS 60 reachable excavations, 20 recoveries, death and double payments, four phone layouts, touch and reload');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
