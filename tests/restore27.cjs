'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.6/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');

  const issues=await p.evaluate(()=>{
   const out=[],ok=(x,label)=>{if(!x)out.push(label)};
   const valid=JSON.stringify({...state,gold:401});
   const previous=JSON.stringify({...state,gold:333});
   const legacy=JSON.stringify({...state,gold:222});
   for(const [data,msg] of [['x'.repeat(1800001),'Invalid size'],['{"name":"<tag>"}','Invalid characters'],[JSON.stringify({...state,v:1,targetPlan:'r:982'}),'Migration failed']]){
    let rejected=false;
    try{unpackVale(data)}catch(e){rejected=e.message===msg}
    ok(rejected,msg);
   }
   const v={...makeVault(7,778061),actions:[],region:false,cells:Array.from({length:9},(_,i)=>i)};
   const migrated=unpackVale(JSON.stringify({...state,vault:v}));
   ok(!vaultWin(migrated.vault)&&vaultValid(migrated.vault),'legacy Drift vault is playable');
   localStorage.setItem(key,'bad');
   localStorage.setItem(key+'-backup',previous);
   ok(restore().gold===333,'backup recovery');
   localStorage.setItem(key,valid);
   localStorage.setItem(key+'-previous',legacy);
   window.CrownStorage={read:()=>valid,write:()=>false};
   let rejected=false;
   try{storeKingdom(localStorage,key,state)}catch(e){rejected=e.message==='Checkpoint write failed'}
   ok(rejected&&localStorage.getItem(key)===valid,'failed write primary');
   ok(localStorage.getItem(key+'-backup')===previous&&localStorage.getItem(key+'-previous')===legacy,'failed checkpoint destroyed backup history');
   delete window.CrownStorage;
   const original=Storage.prototype.getItem;
   Storage.prototype.getItem=()=>{throw Error('temporary read failure')};
   try{state=restore()}finally{Storage.prototype.getItem=original}
   save();
   ok(localStorage.getItem(key)===valid&&!storageOK,'temporary failure replaced existing town on autosave');
   const remove=Storage.prototype.removeItem;
   Storage.prototype.removeItem=()=>{throw Error('cleanup unavailable')};
   try{action('erase')}finally{Storage.prototype.removeItem=remove}
   ok($('toast').textContent.includes('backups')&&storageOK,'reset warning after blocked backup cleanup');
   action('records');action('copySave');
   ok($('saveText').selectionEnd===$('saveText').value.length,'copy selection');
   $('saveText').value='{}';action('readSave');
   ok(!loadedVale&&$('toast').textContent.includes('Invalid'),'invalid preview');
   return out;
  });
  console.log('Recovery faults',issues);errors.push(...issues);
  await p.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('storage denied')}})});
  await p.reload();check(await ev('!storageOK&&$("toast").textContent.includes("temporary")'),'blocked storage warning');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
