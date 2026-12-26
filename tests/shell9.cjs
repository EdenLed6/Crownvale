'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const host=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(6000);
 await p.goto('http://127.0.0.1:'+host.address().port+'/');
 const tap=q=>p.locator(q+':visible').last().tap(),act=k=>tap('[data-do="'+k+'"]'),ev=x=>p.evaluate(x);
 const shot=async k=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/UX90-'+k+'.png'})};
 assert(await ev("typeof validShell9==='function'"),'shell missing');
 await shot('town');await tap('[data-stock=ink]');assert.equal(await p.locator('.stockEntry.focus9 strong').textContent(),'Insight');await shot('stock');await act('close');await act('catalog');
 assert.equal(await p.locator('.packs9').count(),6);
 await act('catalog:pick-r9');await shot('packs');await tap('[data-fav9]');
 await act('close');await act('catalog');
 assert(await ev("document.querySelector('.craftBook').selected==='r9'"));
 await act('close');await act('learn');await act('learn:1');await act('study:23');await shot('study');
 assert(await ev("document.querySelectorAll('.thread.trace9').length>=4"));
 await act('close');await act('learn');assert(await ev("!!modal.querySelector('[data-do=\"study:23\"].selected')"));
 await act('close');await act('bag');await shot('hero');await act('close');
 await act('settings');await p.locator('[data-section151=controls]>summary').tap();await tap('[data-setting9="pulse"]');await tap('[data-setting9="scale"]');await shot('settings');
 const at=()=>ev("document.querySelector('.preview9 .hit9').getBoundingClientRect().left");
 const origin=await at();await act('access43:left');assert(await at()<origin);
 await act('access43:left');
 await p.reload();assert(await ev("state.shell9.favorites.includes('r9')&&state.shell9.scale===1&&!state.shell9.pulse&&checkSave(state)"));
 const results=await ev(()=>{
  const check=(v,n)=>{if(!v)throw Error(n)},s=fresh();check(checkSave(s),'legacy');
  const shell=ensureShell9(s);
  for(const defect of [{pulse:2},{scale:20},{favorites:['bad']},{favorites:['g0','g0']},{stars:[0]},{choices:[3,0,0,0,0,0]}]){
   check(!checkSave({...s,shell9:{...shell,...defect}}),'bad save '+JSON.stringify(defect));
  }
  for(let weapon=0;weapon<6;weapon++){
   const item=heroCatalog.find(v=>!v.slot&&v.weapon===weapon);
   s.hero.bag.push({id:item.id,gem:-1,enchant:-1});heroKit(s).wear[0]=item.id;
   for(let i=0;i<90;i++){
    const j=s.journey={hp:10,id:i%4,kills:4,cleared:true};
    check(!finishStyle9(s,j,true),'death');
    finishStyle9(s,j,false);const n=shell.stars[weapon];check(!finishStyle9(s,j,false)&&shell.stars[weapon]===n,'duplicate');
    check(!pickStyle9(s,0),'in field');s.journey=null;
   }
   check(pickStyle9(s,0),'pick');const v=JSON.stringify(heroStats(s));
   check(pickStyle9(s,1)&&v!==JSON.stringify(heroStats(s)),'passive');
  }
  check(checkSave(s),'mixed save');
  state=s;state.sound=true;refresh();heroPanel();return shell.stars;
 });
 await shot('mastery');await tap('.style9 summary');await p.locator('[data-style9="0"]').waitFor({state:'visible'});await shot('styles');
 assert(await ev("[...modal.querySelectorAll('[data-style9]')].filter(x=>x.getBoundingClientRect().height>=48).length===2"));
 await tap('[data-style9="0"]');
 assert(await ev('state.shell9.choices[heroWeapon(state)]===0'));
 await act('hr:slot:0');await tap('[data-do^="hr:item:"]');await tap('[data-fav9]');
 assert(await ev("state.shell9.favorites.includes('g'+hrPage.item)"),'hero favorite');
 await act('close');await ev("state.chapter=10;startExpanse(state,6,2);refresh();soundtrack.sceneMix()");
 await ev("soundtrack.status.loading");
 assert(await ev("soundtrack.status.buffers.harbor.duration>45&&soundtrack.status.buffers.timber.duration>17"));
 assert.deepEqual(errors,[]);console.log('PASS shell',results);
 }finally{await b.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
