'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
 await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
 const ev=s=>p.evaluate(s),tap=q=>p.locator(q).first().tap();
 assert.equal(await ev("typeof settleCrown209"),'function');
 assert.equal(await ev(`(()=>{
 const s=fresh(),trip=i=>({expanse:i,wild:'expanse',hp:10,cleared:true});
 for(const bad of [{hp:0},{road:true},{cleared:false},{under43:true},{wild:'mine'},{expanse:-1}]){
  if(settleCrown209(s,{...trip(0),...bad},false)||s.crown209)return 'bad trip';
 }
 if(settleCrown209(s,trip(0),true)||s.crown209)return 'fall';
 for(let i=0;i<20;i++){
  const j=trip(i);if(!settleCrown209(s,j,false)||settleCrown209(s,j,false))return 'settle';
  const x=JSON.stringify(s),v=s.crown209;
  if(!validCrown209(JSON.parse(x))||dealCrown209(s,i,8)||x!==JSON.stringify(s))return 'state';
  const g=s.gold;s.gold=0;
  if(dealCrown209(s,i,1))return 'overdraft';
  s.gold=g+10;
  if(!dealCrown209(s,i,1+i%2)||dealCrown209(s,i,1))return 'treaty';
 }
 const t=JSON.parse(JSON.stringify(s));
 if(t.crown209.town.filter(k=>k>=1&&k<=2).length!==20||!validCrown209(t))return 'town';
 for(const bad of [null,{},[],{...s.crown209,town:Array(20).fill(-1)},{...s.crown209,turn:Infinity}])if(validCrown209({...s,crown209:bad}))return 'corrupt';
 return 'ok'})()`),'ok');
 await ev('state.sound=false;refresh();management(0)');
 await tap('.fair209 summary');await tap('[data-do="citizen190:fair-0-1"]');
 await ev("closePanel();worldAtlas('lands');atlasPreview('land:0')");
 assert.equal(await p.locator('.worldSheet small.offer209').count(),1);
 assert.match(await p.locator('.worldSheet button.offer209').innerText(),/side path/i);
 for(const [width,height] of [[320,568],[390,844],[740,360],[412,915]]){
  await p.setViewportSize({width,height});
  await ev("closePanel();state=fresh();state.sound=false;refresh();realmPanel()");
  await tap('.people209 button');assert.match(await p.locator('.interior190').innerText(),/Iva/);
  await ev("closePanel();state=fresh();state.sound=false;settleCrown209(state,{expanse:0,wild:'expanse',hp:9,cleared:true},false);refresh();worldAtlas('lands');atlasPreview('land:0')");
  await tap('.treaty209 summary');
  assert.equal(await ev('modal.querySelector(".treaty209").scrollWidth<=modal.querySelector(".treaty209").clientWidth+1'),true);
  await tap('[data-do="treaty209:0-1"]');
  assert.equal(await ev('state.crown209.town[0]'),1);
  assert.equal(await ev('!!modal.querySelector(".cvChart .worldSheet")'),true);
  assert.equal(await ev('modal.querySelector(".peace209").scrollWidth<=modal.querySelector(".peace209").clientWidth+1'),true);
 }
 await p.reload();assert.equal(await ev('state.crown209?.town[0]'),1);
 assert.deepEqual(errors,[]);console.log('PASS 20 rebuilt towns, rejected duplicate and corrupt state, 4 layouts, resident and diplomacy touch, saved treaty');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
