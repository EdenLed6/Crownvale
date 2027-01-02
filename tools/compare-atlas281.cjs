'use strict';
// Supply directories containing the unpacked APK web roots in release order, then an evidence directory.
const {chromium}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const [reference,candidate,destination]=process.argv.slice(2);
 assert(reference&&candidate&&destination,'Pass the 26.0 web directory, current web directory and output folder');
 fs.mkdirSync(destination,{recursive:true});
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--disable-accelerated-2d-canvas','--disable-gpu-rasterization']});
 const results=['Viewport,Scene,SamePixels,SameActions,SameView'];
 try{
  for(const [width,height] of [[320,568],[360,740],[412,915],[640,360]]){
   if(process.env.ATLAS281_CASES&&!process.env.ATLAS281_CASES.split(',').some(s=>s.startsWith(width+'-')))continue;
   const baseline=new Map();
   for(const [version,dir] of [['26',reference],['281',candidate]]){
    const p=await b.newPage({viewport:{width,height},userAgent:require('playwright').devices['Pixel 5'].userAgent,hasTouch:true,isMobile:true}),errors=[];
    p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));
    const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').first().tap();
    const shot=async key=>{
     if(process.env.ATLAS281_CASES&&!process.env.ATLAS281_CASES.split(',').includes(width+'-'+key))return;
     await ev('document.fonts.ready');
     await p.waitForFunction(()=>document.querySelector('.cvTerrain .atlasPaper7')&&document.querySelector('.cvChart'));
     const image=await p.screenshot({animations:'disabled'});
     const actions=await ev(`JSON.stringify([...modal.querySelectorAll('button[data-do]')].filter(el=>el.getClientRects().length)
      .map(el=>[el.dataset.do,el.disabled,el.getAttribute('aria-label'),el.innerText]))`);
     const view=await ev('JSON.stringify([atlas23.mode,atlas23.scale,atlas23.offset,atlas23.selection,atlas23.filter175,state.trackedQuest])');
     if(process.env.ATLAS_ACTIONS){
      const bounds=await ev(`['.atlasTools','.enter219'].map(sel=>{
       const rect=modal.querySelector(sel)?.getBoundingClientRect();
       return rect?[rect.left,rect.top,rect.right,rect.bottom]:null;
      })`);
      fs.writeFileSync(path.join(destination,version+'-'+width+'-'+key+'.json'),JSON.stringify({bounds,view:JSON.parse(view),buttons:JSON.parse(actions)}));
     }
     if(version==='26')baseline.set(key,{image,actions,view});
     else{
      const old=baseline.get(key),same=image.equals(old.image);
      results.push([width+'x'+height,key,same,old.actions===actions,old.view===view].join(','));
      if(!same||width===360){
       for(const [label,png] of [['26',old.image],['281',image]])fs.writeFileSync(path.join(destination,label+'-'+width+'-'+key+'.png'),png);
      }
     }
    };
    await p.goto(pathToFileURL(path.resolve(dir,'index.html')).href);
    await ev('document.fonts.ready');await tap('travel');await shot('start');
    await tap('brief:0');await shot('brief');await ev('gameBack()');await shot('back');
    await tap('atlasIn');await shot('zoom');await tap('atlasOut');
    await tap('outdoors');await shot('wild');await tap('expeditions');await shot('frontier');
    await tap('travel');await tap('quests175');await shot('quests');await tap('dismissWorld');
    await ev("closePanel();state=fresh();state.chapter=3;state.trackedQuest='pale';refresh();worldAtlas()");
    await shot('tracked');await tap('brief:0');await shot('hunt');
    await tap('wolf11');await shot('wolf');await tap('backHunts17');await shot('return');
    await ev("closePanel();state=fresh();state.chapter=10;state.trackedQuest='bells';refresh();worldAtlas()");
    await shot('stars');
    assert.deepEqual(errors,[]);await p.close();
   }
  }
  fs.writeFileSync(path.join(destination,'comparison.csv'),results.join('\n')+'\n');
  const differences=results.slice(1).filter(row=>row.includes('false'));
  console.log(results.length-1,'screen pairs',differences.length,'differences',differences.slice(0,12));
  assert.equal(results.length-1,process.env.ATLAS281_CASES?process.env.ATLAS281_CASES.split(',').length:48);
  assert.equal(differences.length,0);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
