'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 page.setDefaultTimeout(5000);
 const errors=[],ev=s=>page.evaluate(s),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const photo=async name=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/campaign5-'+name+'.png'})};
 await ev('state=fresh();state.sound=false;state.chapter=5;refresh()');
 await tap('bag');
 assert.equal(await page.locator('.calling5').count(),1,'missing kit paths');
 await page.locator('.calling5 summary').tap();
 const pick=key=>page.locator('[data-call="'+key+'"]').tap();
 await pick('path:1');await pick('path:7');await photo('pair');
 assert(await ev('skill5(state,"Ranger")&&skill5(state,"Engineer")&&checkSave(state)'));
 assert(await ev('!setCalling5(state,"path",0)&&!setCalling5(state,"item",5)'));
 await tap('hr:kit:1');assert(!await ev('skill5(state,"Ranger")'));
 await tap('hr:kit:0');await page.reload();
 assert(await ev('skill5(state,"Engineer")&&skill5(state,"Ranger")&&checkSave(state)'));
 const result=await ev(`(()=>{
 const ok=(x,k)=>{if(!x)throw Error(k)};
 const sample=fresh(),r=[];
 for(const [ch,n] of [[0,0],[2,0],[5,0],[10,0],[10,16],[10,36],[10,60],[10,84]]){
  sample.chapter=ch;sample.saga.books.forEach((b,i)=>b.story=Math.min(8,Math.max(0,n-i*8)));
  r.push(era5(sample));
 }
 const s=sample;s.city42={loads:1};s.outlands=Array(20).fill(1);s.discoveries42=[2];s.hunts=1;s.under43=[9];
 for(let i=0;i<10;i++)for(let k=i+1;k<10;k++){
  delete s.calling5;
  ok(setCalling5(s,'path',i)&&setCalling5(s,'path',k)&&validCampaign5(s),'pair');
  ok(skill5(s,callings5[i][0])&&skill5(s,callings5[k][0]),'missing skill');
 }
 const portraits=new Set(),models=new Set();
 for(let i=0;i<6;i++){
  ok(setCalling5(s,'item',i)&&legend5(s,legends5[i][0])&&validCampaign5(s),'item');
  portraits.add(gearPortrait(s));
  const model=gearedPawn(s);
  models.add(JSON.stringify(model.geometry.attributes.color.array));model.geometry.dispose();
 }
 ok(portraits.size===6&&models.size===6,'missing heirloom on player');
 ok(checkSave({...fresh(),chapter:10,calling5:emptyCalling5(),saga:{books:{}}})===false,'malformed books');
 const j={expanse:2,cleared:true};s.journey=j;
 ok(!setCalling5(s,'path',0)&&!returnCrown5(s,j,true)&&returnCrown5(s,j,false)&&!returnCrown5(s,j,false),'guard');
 for(const entry of [{guard:[2,2]},{guard:[20]},{kits:[]},{kits:[{paths:[0,0],item:0},{paths:[],item:0},{paths:[],item:0}]}])ok(!validCampaign5({...s,calling5:{...s.calling5,...entry}}),'invalid');
 const choices=fresh();
 choices.echo43={record:[0,2,4]};const a=sagaFame(choices);
 choices.echo43.record=[1,3,5];const b=sagaFame(choices);
 ok(a[0]===b[0]+5&&a[1]+5===b[1],'echo influence');
 return r;
 })()`);
 assert.deepEqual(result,[0,1,2,3,4,5,6,7]);
 await ev('state.hunts=1;refresh();bagPanel()');await page.locator('.calling5 summary').tap();await pick('tab:1');const before=await ev('$("wearModel").toDataURL()');await pick('item:4');assert.notEqual(await ev('$("wearModel").toDataURL()')===before,true);
 assert(await ev('legend5(state,"horn")'));await photo('treasure');
 for(const [width,height] of [[320,640],[740,360],[412,860]]){
  await page.setViewportSize({width,height});
  assert(await ev('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'));
 }
 assert.deepEqual(errors,[]);console.log('PASS 8 eras, 45 skill pairs, 6 heirlooms, kit persistence, first recruit and verdict weights');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
