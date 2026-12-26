'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),sharp=require('sharp');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:900,height:550},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.stack));
 try{
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('Crownvale.html')).href);
  await page.evaluate(()=>document.fonts.ready);
  const ev=s=>page.evaluate(s);
  const save=async name=>page.screenshot({path:'qa/'+name+'.png',animations:'disabled'});
  const summary=await page.evaluate(()=>{
   state=fresh();Object.assign(state,{chapter:10,blade:4,coat:3,steel:500,moon:true,alpha:true,boss:true,hunts:4,convoys:4,medals:[3,3,3,3],explorations:{wood:1,dunes:1,coast:1},xp:1800});
   give(state,cost(12500,12500,12500,12500));
   if(!upgrade(state,0)||!upgrade(state,0))throw Error('Highkeep');
   for(const k of ['east','west','north','south'])if(!annex(state,k))throw Error(k);
   const plan=[
    ['mill',6,-3,2],['forge',-3.7,-6,0],['stable',-2.1,9.4,3],
    ['abbey',1.5,-6.5,1],['garden',6.8,6.1,1],['tower',7.7,1,2],
    ['barracks',10,-3,0],['guild',-12.8,4.8,0],['quarry',11.8,2,1],['granary',1.8,10.6,2]
   ];
   for(const [t,x,z,dye] of plan){
    if(!construct(state,t,x,z))throw Error(t+' '+plot(state,x,z));
    state.town.at(-1).paint=dye;
   }
   if(!upgrade(state,0)||!upgrade(state,0))throw Error('Capital');
   for(const [i,b] of state.town.entries()){
    if(i===0)continue;
    const rank=[4,3,5,2,4][i%5];
    while(b.l<rank)if(!upgrade(state,i))throw Error(b.t+' upgrade');
   }
   for(let z=-7;z<=12;z++)markPlot(state,0,z,'road');
   for(let x=-6;x<=12;x++)markPlot(state,x,4,'road');
   for(let x=1;x<=9;x+=2)for(const z of [3,5])markPlot(state,x,z,'lamp');
   for(const x of [-5,-3,-1,1,3,5,7])markPlot(state,x,12,'flag');
   for(let x=2;x<13;x++)markPlot(state,x,-9,'wall');
   for(let z=4;z<=10;z++)markPlot(state,9,z,'hedge');
   state.wood=54;state.stone=72;state.gold=24;state.food=46;state.steel=4;
   state.charters=charterRows.flatMap((_,k)=>charterDone(state,k)?[k]:[]);
   recenter(.25,.6);zoom=.8;refresh();animateWorld(.1);
   return [distinctPlans(state),state.town.length,checkSave(state),state.trim.length,renderer.info.render.calls,renderer.info.render.triangles];
  });
  assert.equal(summary[0],14);assert.equal(summary[1],15);assert(summary[2]);assert(summary[3]>30);
  await save('capital');
  await page.reload();assert(await ev('lvl(state,"keep")===5&&distinctPlans(state)===14'));
  await page.setViewportSize({width:390,height:844});
  await ev('recenter(.5,1);changeZoom(.74);animateWorld(.1)');await save('capital-portrait');
  await ev("action('realm');action('charters')");await save('charters');
  await ev("action('oaths')");await save('oaths');
  for(const [id,key] of [[1,'choir'],[2,'flames']]){
   await ev('state.journey=null;depart(state,'+id+');const run'+id+'=state.journey;state.journey.room="lair";state.journey.nodes=current(state.journey).nodes;refresh();animateWorld(.1);puzzle(state.journey)');
   if(id===1)await ev("action('seal:2');action('seal:1')");
   else await ev("action('light:0')");
   await save(key);
  }
  await ev("state.journey=null;startWild(state,'dunes');state.journey.found=3;state.journey.reading=[0,1,2,3];refresh();animateWorld(.1);alignPanel()");
  await save('orrery');
  assert.deepEqual(errors,[]);
  const sheets=[['capital-portrait','choir','charters'],['choir','flames','orrery']];
  for(const [i,keys] of sheets.entries()){
   const parts=await Promise.all(keys.map(async (key,k)=>({input:await sharp('qa/'+key+'.png').resize(330).png().toBuffer(),top:0,left:k*335})));
   await sharp({create:{width:1000,height:715,channels:3,background:'#261c29'}}).composite(parts).png().toFile('qa/'+(i?'puzzles':'city')+'-preview.png');
  }
  console.log('PASS late city preview, 14 plans, 15 buildings, 5 tiers, reload, council, oaths, puzzle views. [types, buildings, save, decorations, draw calls, triangles]',summary);
 }finally{await browser.close()}
})();
