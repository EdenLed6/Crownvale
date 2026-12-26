'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[],ev=s=>page.evaluate(s);
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(6500);
  const tap=a=>page.locator('[data-do="'+a+'"]:visible').last().tap();
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  // Old, non-room saves exercise the original terrain and path renderer.
  const old=fs.readFileSync('tests/legacy-field.js','utf8');
  const legacy=await ev('(()=>{'+old+';const rows=[];for(let id=0;id<4;id++){const s=fresh();s.chapter=10;oldField(s,id);state=unpackVale(JSON.stringify(s));refresh();animateWorld(.5);rows.push([zone,actors.length===state.journey.nodes.length+1,renderer.info.render.triangles>1000]);}return rows})()');
  assert.deepEqual(legacy,[0,1,2,3].map(n=>[n,true,true]));
  await ev("state=fresh();state.chapter=10;refresh()");
  const projection=await ev('(()=>{const [x,y]=screenAt(-2,0,3);const p=ground(x,y);return Math.hypot(p.x+2,p.z-3)})()');
  assert(projection<1e-8);
  await tap('travel');
  const terrain=page.locator('.cvTerrain');
  await terrain.hover();
  await page.mouse.wheel(0,-500);
  await page.waitForFunction('atlas23.scale>1');
  await page.mouse.wheel(0,2000);
  await page.waitForFunction('atlas23.scale===1');
  const cdp=await page.context().newCDPSession(page);
  const gesture=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  const left={id:1,x:145,y:365},right={id:2,x:230,y:365};
  await gesture('Start',left);await gesture('Start',left,right);
  await gesture('Move',{...left,x:70},{...right,x:295});await gesture('Cancel');
  assert(await ev('atlas23.scale>1.5&&!atlas23.drag.size&&!atlas23.selection'));
  await tap('atlasCenter');
  await tap('outdoors');
  assert.equal(await page.locator('.cvPin.contract').count(),12);
  await page.setViewportSize({width:844,height:390});
  await tap('expeditions');
  assert.equal(await ev("Object.keys(atlas23.view.routes).length"),20);
  await page.setViewportSize({width:390,height:844});
  await tap('country:0');
  for(let i=1;i<=5;i++){
   await tap('risk:'+i);
   assert.equal(await ev('atlas23.tier'),i);
   assert.equal(await page.locator('.riskLevels .chosen').getAttribute('data-do'),'risk:'+i);
  }
  await tap('dismissWorld');await tap('close');
  const colors=await ev(`(()=>{
   state.trim=brushes.map((t,i)=>({t,x:i-4,z:-5}));cityMap();
   const rects=[...modal.querySelectorAll('svg.townSurvey rect[width="1.04"]')];
   return rects.map(r=>r.getAttribute('fill'));
  })()`);
  assert.deepEqual(colors,['#ffe7a5','#fff98c','#e64630','#493332','#286342','#77351c','#774d35']);
  assert.equal(await ev("routeInfo('zone:0').roads"),1);
  assert.equal(await ev("validRoad({...state,routes:['bogus']})"),false);
  assert.equal(await ev("atlasPlaces('saga').length"),12);
  assert(await ev("(()=>{state=fresh();state.chapter=10;startExpanse(state,0,1);const n=exploration(state.journey);return n>0&&n<100})()"));
  // The atlas replaced the contract list. Test the older helpers as isolated entry points.
  const cards=await ev(`(()=>{
   closePanel();state=fresh();state.chapter=10;
   state.explorations={wood:1,coast:2,dunes:3,ash:1};
   wildJournal();
   const all=[...modal.querySelectorAll('button.contract')],art=all.map(b=>b.querySelector('svg').outerHTML);
   return [all.length,new Set(art).size,art.every(x=>!/(NaN|undefined)/.test(x)),modal.querySelectorAll('.roamOffer').length,wildMenus().includes('3/3 keepsakes'),keepsakes().includes('Trailblazer')];
  })()`);
  assert.deepEqual(cards,[12,12,true,3,true,true]);
  await tap('wildBrief:wood');
  assert.match(await page.locator('.roamTale').textContent(),/Search follows the compass/);
  assert.equal(await page.locator('.roamTale .roamSteps span').count(),3);
  await page.locator('#roamHunt').tap();
  assert.deepEqual(await ev('[state.journey.hunt.signs,state.journey.nodes.filter(n=>n.trail!=null).length,!!state.journey.road,checkSave(state)]'),[0,3,true,true]);
  await ev(`(()=>{
   action('walkRoad');tickRoad(10);
   const j=state.journey,n=wildObjective(j).n;j.x=n.x;j.z=n.z;
   interactWild(j,n);animateWorld(1);action('status');
  })()`);
  await page.locator('#roamRush').tap();
  assert.equal(await ev('state.journey.hunt.rushed&&trailPrey(state.journey).heroName===huntName(state.journey)&&checkSave(state)'),true);
  const frontiers=await ev(`(()=>frontierKeys.map(k=>{
   state=fresh();state.chapter=10;startWild(state,k);const j=state.journey;
   const n=frontierTask(j).n,before=sight(j);
   j.x=n.x;j.z=n.z;
   if(!enemy(n))wildUse(state,n);
   return [k,validFrontier(j)&&checkSave(state),Number.isFinite(before)&&sight(j)>0];
  }))()`);
  assert.equal(frontiers.length,9);
  for(const [k,valid,visible] of frontiers)assert(valid&&visible,k);
  await ev("state=fresh();startWild(state,'dunes');refresh();action('status')");
  const atlas=page.locator('#atlas');
  await atlas.tap({position:{x:6,y:7}});
  assert.equal(await ev('!modal.hidden&&!goal&&$("toast").textContent.includes("unknown")'),true);
  const box=await atlas.boundingBox();
  await atlas.tap({position:{x:box.width*.5,y:box.height*26.5/33}});
  assert.equal(await ev('modal.hidden'),true);
  const trials=await ev(`(()=>{
   const reports=[];
   for(let run=0;run<4;run++){
    state=fresh();state.explorations={dunes:run};startWild(state,'dunes');
    const j=state.journey;
    screen();goal=null;scout(j);
    const moving=!!goal&&dist(goal,j)>0;
    const visit=n=>{j.x=n.x;j.z=n.z;survey(j);wildUse(state,n)};
    for(const n of allNodes(j,'relic'))visit(n);
    const target=wildObjective(j).n,near=allNodes(j,'obelisk').every(n=>dist(n,j)>=dist(target,j));
    for(let i=0;i<4;i++)visit(wildObjective(j).n);
    const log=skyRecord(j);
    const found=allNodes(j,'obelisk').every(n=>log.includes(sigils[n.index]+' = '+colorsOfSky[skyHue.indexOf(n.hue)]));
    visit(findNode(j,'orrery'));
    const answer=j.pattern.map(i=>(i+run)%4);
    j.code=answer.slice().reverse();const wrong=alignSky(state);
    if(!run){alignPanel();closePanel()}
    j.code=answer;const ok=alignSky(state),again=alignSky(state);
    if(!run){wildComplete(j);closePanel()}
    reports.push([moving,near,found,wrong,ok,again,j.cleared,state.explorations.dunes,checkSave(state)]);
   }
   return reports;
  })()`);
  assert.deepEqual(trials,[1,2,3,4].map(n=>[true,true,true,false,true,false,true,n,true]));
  const rest=await ev(`(()=>{
   state=fresh();startWild(state,'coast');refresh();const j=state.journey,n=findNode(j,'beacon');
   j.x=n.x;j.z=n.z;wildUse(state,n);j.hp=health(state)-2;
   const msg=wildUse(state,n),healed=j.hp===health(state);j.hp-=6;wildUse(state,n);
   return [msg,healed,j.hp===health(state)-6];
  })()`);
  assert.deepEqual(rest,['Rested by the fire · +2 health',true,true]);
  const full=await ev(`(()=>{
   const j=state.journey,n=findNode(j,'beacon');j.hp=health(state);j.x=n.x;j.z=n.z;
   wildUse(state,n);wildUse(state,n);
   if(n.rested)return false;
   j.hp-=31;
   return wildUse(state,n).includes('+25 health')&&j.hp===health(state)-6&&checkSave(state);
  })()`);
  assert(full);
  assert.deepEqual(errors,[]);
  console.log('PASS four legacy terrains, atlas wheel and five risk tiers, seven marks, twelve contract views, hunt, fog tap, scout, four sky rotations and accurate single-use rest');
 }finally{await browser.close()}
})();
