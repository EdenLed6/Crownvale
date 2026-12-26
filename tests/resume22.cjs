'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:320,height:568}});
 const ev=s=>p.evaluate(s),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 await ev('state.chapter=10;state.sound=false;action("wild:ash");action("walkRoad");tickRoad(10)');
 for(let i=1;i<=4;i++){
  assert(await ev('!!state.journey.road&&state.journey.road.stage==='+i+'&&checkSave(state)'));
  const before=await ev('JSON.stringify(state.journey.road)');
  await ev('loadedVale=unpackVale(JSON.stringify(state));state.journey=null;archiveAction("commitSave")');
  assert(await ev('modal.hidden&&!!hud.querySelector("[data-do=cutRoad]")'),'import on a road opened a destination before arrival');
  assert.equal(await ev('JSON.stringify(state.journey.road)'),before);
  await ev('action("walkRoad");tickRoad(10)');
 }
 assert(await ev('!state.journey.road&&state.routes.includes("wild:ash")&&state.journey.wild==="ash"'));
 await ev('state=fresh();refresh();action("settings")');
 await p.locator('[data-section151=about]>summary').tap();
 const version=require('node:fs').readFileSync('android/AndroidManifest.xml','utf8').match(/android:versionName="([^"]+)"/)[1];
 assert.equal((await ev('modal.innerText')).match(/Crownvale ([\d.]+) /)[1],version);
 await ev('closePanel();state.sound=false;action("cityMap")');
 await p.waitForFunction('!modal.querySelector("[data-model]")');
 assert(await ev('[...modal.querySelectorAll(".townDot canvas")].every(c=>c.getContext("2d").getImageData(0,0,c.width,c.height).data.filter((v,i)=>i%4===3&&v>0).length>2000)'));
 await ev('action("survey")');assert.equal(await p.locator('.townChart.wide .townDot').count(),5);
 for(const [width,height] of [[320,568],[568,320],[360,780],[844,390]]){
  await p.setViewportSize({width,height});
  assert.deepEqual(await ev(`(()=>{
   const failures=[];
   for(let i=0;i<=10;i++){
    state.chapter=i;questPanel();
    if(modal.querySelector('[data-do]:not([data-do=close]):not([data-do=claim])'))failures.push(i);
   }
   closePanel();action("wild:ash");action("walkRoad");tickRoad(9);
   for(let n=0;n<crossings.length;n++){
    state.journey.road.seed=n;roadView();
    for(const el of hud.querySelectorAll('button')){
     const b=el.getBoundingClientRect();
     if(b.bottom>innerHeight||b.left<0||b.right>innerWidth||el.scrollWidth>el.clientWidth+1)failures.push([n,el.dataset.do,b.left,b.right,b.bottom,el.scrollWidth,el.clientWidth]);
    }
   }
   state.journey.road.seed=1;state.gold=0;roadView();
   if(!hud.querySelector('[data-do=cutRoad]').disabled)failures.push('unfunded');
   action('turnHome');return failures;
  })()`),[],'viewport '+width);
 }
 assert.deepEqual(errors,[]);console.log('PASS 4 imported trail stages, 11 journal states, 8 encounters, no-funds gate, city model pixels and version at four sizes');
 }finally{await browser.close()}
})();
