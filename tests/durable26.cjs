'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.5/web/index.html':'web/index.html')).href);
  await require('./classic16.cjs')(p);
  await ev('document.fonts.ready');

  const result=await p.evaluate(()=>{
   let disk='',fail=false;
   window.CrownStorage={read:()=>disk,write:data=>{if(fail)return false;disk=data;return true}};
   const old=JSON.stringify(state);
   localStorage.setItem(key,old);
   action('build');action('plan:mill');action('put');action('doneBuild');
   const count=state.town.length,paid=state.wood;
   localStorage.setItem(key,old);
   const cold=restore(),kept=count>JSON.parse(old).town.length&&cold.town.length===count&&cold.wood===paid;
   fail=true;
   action('erase');
   const protectedReset=state.town.length===count;
   fail=false;
   action('erase');
   localStorage.setItem(key,JSON.stringify(cold));
   const reset=restore().town.length===JSON.parse(old).town.length;
   disk='bad-data';
   const recovered=restore().town.length===cold.town.length;
   return {kept,protectedReset,reset,recovered};
  });
  console.log(result);
  for(const [key,pass] of Object.entries(result))check(pass,key);
  await ev('action("settings")');await tap('help');
  check((await p.locator('#modal').innerText()).includes('Field guide'),'help missing');
  await ev('gameBack();action("settings")');await tap('records');
  await ev("document.addEventListener('copy',()=>{window.export15=document.activeElement.value},{once:true})");
  await tap('copySave');
  const code=await ev('window.export15');
  if(!code||JSON.parse(code).town.length!==await ev('state.town.length'))throw Error('Invalid copied kingdom');
  check(JSON.parse(code).town.length===await ev('state.town.length'),'wrong export');
  await tap('emptySave');
  check((await p.locator('#saveText').inputValue())==='','clear');
  await p.locator('#saveText').fill(code);
  await tap('readSave');
  const before=await ev('state.wood');
  await ev('CrownStorage.write=()=>false;state.wood+=1');
  await tap('commitSave');check(await ev('state.wood')===before+1,'partial import');
  await ev('CrownStorage.write=()=>true');
  await tap('commitSave');check(await ev('state.wood')===before,'import did not complete');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
