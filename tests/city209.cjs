'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(5000);
  await page.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const run=src=>page.evaluate(src),tap=key=>page.locator('.fair209 [data-do="citizen190:fair-'+key+'"]').tap();
  const shot=async label=>{if(process.argv.includes('--shots'))await page.screenshot({path:'../run209/city-'+label+'.png'})};
  await run('state.sound=false;refresh();management(0)');
  assert.equal(await page.locator('.fair209').count(),1,'A new town should show its first neighborhood bid in Highkeep');
  await page.locator('.fair209 summary').tap();
  await tap('0-1');
  assert(await run('state.fair209.pick===0&&checkSave(state)'));
  await page.reload();await run('management(stationIndex("market"))');
  await page.locator('.fair209 summary').tap();await page.locator('.fair209').evaluate(el=>el.scrollIntoView({block:'center'}));
  await shot('route');
  await run("closePanel();worldAtlas();atlasPreview('zone:0')");
  assert.equal(await page.locator('.offer209').count(),1,'No trade payout shown before departure');
  await shot('preview');await run('closePanel()');
  assert(await run('state.fair209.rows[0].side===1'));
  const evidence=await page.evaluate(()=>{
   const ok=(v,k)=>{if(!v)throw Error(k)};
   const row=state.fair209.rows[0],j={id:0,hp:10,cleared:true};
   const initial=state.food;
   ok(citizenReturn190(state,j,true)&&state.food===initial+2,'first shipment');
   ok(!citizenReturn190(state,j,true)&&state.food===initial+2,'duplicate receipt');
   const food=state.food;
   ok(citizenPreview190(state,'zone:0').includes('Delivered'),'missing duplicate warning');
   ok(citizenPreview190(state,'zone:1').includes('Dungeon win'),'missing activity');
   atlas23.under43=true;ok(!citizenPreview190(state,'land:0').includes('offer209'),'invalid cave bid');atlas23.under43=false;
   for(const bad of [{id:0},{id:1,hp:0},{id:1,road:{}},{id:1,trial:true},{id:1,under43:true},{id:1,deep6:{below:true}},{id:1,saga:{}},{id:1,legend:1},{id:1,cleared:false},{id:232}])citizenReturn190(state,{...j,fairPaid209:false,...bad},true);
   citizenReturn190(state,{id:1,hp:4,cleared:true},false);
   ok(state.food===food&&row.visits.length===1,'invalid win paid');
   const market=state.town.find(b=>b.t==='market'),x=market.x;
   market.x=13;citizenReturn190(state,{id:1,hp:4,cleared:true},true);market.x=x;
   ok(state.food===food&&row.visits.length===1,'remote source paid');
   citizenReturn190(state,{id:1,hp:4,cleared:true},true);
   const festival=citizenReturn190(state,{id:2,hp:4,cleared:true},true);
   ok(festival.includes('Fair')&&row.won===1&&row.visits.length===3,'fair did not open');
   ok(checkSave(state),'invalid finished save');
   refresh();animateWorld(1);
   const set=cityScenery.find(o=>o.name==='Age190'),actors=cityScenery.filter(o=>o.userData.fair209);
   ok(set?.userData.fair209==='Feast'&&actors.length,'missing fair');
   const initialRoute=actors[0].userData.routine;
   animateWorld(8);ok(actors[0].userData.routine!==initialRoute,'no change of shift');
   townEditor=true;animateWorld(12);ok(!set.visible&&actors.every(o=>!o.visible),'edit view clutter');
   townEditor=false;animateWorld(13);
   return {actors:actors.length,celebration:set.userData.fair209};
  });
  await shot('festival');
  const activity=await page.evaluate(()=>{
   const keep=()=>cityScenery.find(o=>o.userData.name==='Iva');
   const shifts=[];
   const dest=state.activeMs;
   for(let k=0;k<4;k++){
    state.activeMs=60000*k;
    animateWorld(2);
    shifts.push(keep().userData.shift209);
   }
   state.activeMs=dest;
   visit190(1,stationIndex('farm'));
   return shifts;
  });
  assert.equal(new Set(activity).size,4,'A household should have four shifts');
  assert.match(await page.locator('.hostName190 small').innerText(),/Feast with Nessa/);
  await shot('guest');
  await page.reload();await run('management(0)');
  await page.locator('.fair209 summary').tap();
  await tap('0-2');
  assert(await run('state.fair209.rows[0].side===2&&state.fair209.rows[0].won===1'));
  await tap('1-0');
  assert.match(await page.locator('.fair209').innerText(),/Royal timber/);
  await page.locator('.fair209').evaluate(el=>el.scrollIntoView({block:'center'}));await shot('district');
  for(const [width,height] of [[320,480],[360,780],[393,852],[568,320]]){
   await page.setViewportSize({width,height});
   const bad=await page.evaluate(()=>{
    const failures=[];
    for(let i=0;i<streets209.length;i++){
     const el=modal.querySelector('.fair209');
     el.innerHTML=fairCard209(state,i);
     if(el.scrollWidth>el.clientWidth+1||[...el.querySelectorAll('button')].some(b=>b.getBoundingClientRect().width<44||b.getBoundingClientRect().height<44))failures.push(i);
    }
    return failures;
   });
   assert.deepEqual(bad,[],width+' layout');
  }
  const routeChecks=await page.evaluate(()=>{
   const s=fresh();
   bid209(s,0,1);
   const first={id:0,hp:8,cleared:true};
   shipment209(s,first,true);
   const pivot=bid209(s,1,2)&&bid209(s,0,1);
   const previous=s.fair209.rows[0].visits.join();
   const prices=[rate209(s,0,1,link209(s,0)).n];
   s.town.push({t:'granary',l:1,x:0,z:6});
   prices.push(rate209(s,0,1,link209(s,0)).n);
   s.citizens190=[emptyBond190(),{vows:'21',found:0,ready:false}];
   prices.push(rate209(s,0,1,link209(s,0)).n);
   const grid=new Map();
   for(let x=-2;x<10;x++)for(let z=-3;z<=3;z++)grid.set(x+','+z,{x,z,t:x===4?'road':'land'});
   const tile=(x,z)=>grid.get(x+','+z);
   const start={t:'farm',x:0,z:0},end={t:'market',x:7,z:0};
   const open=fairPath209(tile,start,end);
   const closed=fairPath209((x,z)=>x!==4&&tile(x,z),start,end);
   return {pivot,previous,prices,open:open?.some(p=>p.x===4),closed};
  });
  assert.deepEqual(routeChecks,{pivot:true,previous:'zone:0',prices:[2,3,4],open:true,closed:null});
  const checked=await page.evaluate(()=>{
   const ok=(v,k)=>{if(!v)throw Error(k)};
   let runs=0;
   for(const [i,r] of streets209.entries()){
    const s=fresh(),site=n=>people190[n].site;
    s.town=[{t:site(r.a),x:0,z:0,l:1},{t:site(r.b),x:7.01,z:0,l:1},{t:r.boost,x:4,z:4,l:1}];
    ok(!bid209(s,i,1),'over 7 tiles');
    s.town[1].x=7;
    ok(link209(s,i).boost,'missing supply');
    for(const side of [1,2]){
     ok(bid209(s,i,side),'offer');
     ok(!bid209(s,i,3-side),'changed in progress');
     for(let n=0;n<3;n++){
      const j={hp:1,cleared:true,expanse:n};
      ok(shipment209(s,j,true)&&!shipment209(s,j,true),'shipment');runs++;
      ok(validCity209(s),'invalid progression');
     }
    }
    ok(s.fair209.rows[i].won===3,'missing partnership');
    ok(rate209(s,i,1,link209(s,i)).n===(r.offers[0][2]==='gold'?3:4),'missing partner bonus');
    const corrupt=structuredClone(s);
    for(const bad of [{visits:['land:0','land:0']},{won:4},{side:0},{visits:['invalid']},{visits:['zone:0','zone:1','zone:2','land:2']}]){
     corrupt.fair209.rows[i]={...s.fair209.rows[i],...bad};
     ok(!validCity209(corrupt),'bad record accepted');
    }
   }
   return runs;
  });
  assert.deepEqual(errors,[]);
  console.log('PASS Street fairs, distinct shipments, partnerships, touch, reload, four layouts and celebration',checked,evidence);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
