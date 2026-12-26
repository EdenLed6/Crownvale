'use strict';
function unpackVale(data){
 if(typeof data!=='string'||data.length>1800000)throw Error('Invalid size');
 const s=JSON.parse(data,(k,v)=>{
  if(k==='__proto__'||k==='constructor'||k==='prototype'||typeof v==='string'&&/[<>]/.test(v)||/[<>]/.test(k))throw Error('Invalid characters');
  return v;
 });
 if(s&&typeof s==='object'){
  if(typeof validEconomy10==='function'&&!validEconomy10(s))delete s.economy10;
  if(typeof validCrown10==='function'&&!validCrown10(s)){
   delete s.routes10;
   if(s.journey)delete s.journey.intent10;
  }
 }
 const v=s?.vault;
 if(v?.kind===7&&v.moves===0&&v.actions?.length===0&&Array.isArray(v.cells)&&v.cells.length===9&&vaultWin(v)&&vaultWin(makeVault(7,v.seed,true)))Object.assign(v,makeVault(7,v.seed));
 if(!checkSave(s))throw Error('Unrecognized kingdom');
 for(const layer of [s.town,s.trim||[]]){
  const sites=new Set();
  for(const {x,z} of layer){
   const id=x+','+z,d=districtAt(x,z);
   if(sites.has(id)||d&&!s.districts?.includes(d))throw Error('Invalid kingdom layout');
   sites.add(id);
  }
 }
 const j=s.journey;
 if(j?.rooms)current(j).nodes=j.nodes;
 s.steel??=0;s.districts??=[];s.trim??=[];s.victories??=0;s.alpha??=s.wolves>=2||s.chapter>1;
 develop(s);
 if(!checkSave(s))throw Error('Migration failed');
 return s;
}
function readKingdom(store,key){
 if(globalThis.CrownStorage&&store===globalThis.localStorage){
  const raw=CrownStorage.read();
  if(raw){
   try{return unpackVale(raw)}
   catch(err){console.warn('Checkpoint recovery',err.message)}
  }
 }
 for(const path of [key,key+'-backup',key+'-previous',key+'-legacy']){
  const raw=store.getItem(path);
  if(!raw)continue;
  try{return unpackVale(raw)}
  catch(err){console.warn('Save recovery',path,err.message)}
 }
 return fresh();
}
function writePrimary(store,key,data,previous){
 store.setItem(key,data);
 if(globalThis.CrownStorage&&store===globalThis.localStorage){
  try{
   if(!CrownStorage.write(data))throw Error('Checkpoint write failed');
  }catch(err){
   if(previous==null)store.removeItem(key);else store.setItem(key,previous);
   throw err;
  }
 }
}
function storeKingdom(store,key,s){
 const data=JSON.stringify(s),previous=store.getItem(key);
 if(data===previous&&(!globalThis.CrownStorage||store!==globalThis.localStorage||CrownStorage.read()===data))return;
 if(previous){
  let old;
  try{old=JSON.parse(previous);if(!checkSave(old))old=null}
  catch(err){console.warn('Invalid prior slot',err.message)}
  if(old){
   const backup=store.getItem(key+'-backup'),earlier=store.getItem(key+'-previous');
   const keepLegacy=old.v===1&&!store.getItem(key+'-legacy');
   try{
    if(keepLegacy)store.setItem(key+'-legacy',previous);
    if(backup)store.setItem(key+'-previous',backup);
    store.setItem(key+'-backup',previous);
    writePrimary(store,key,data,previous);
   }catch(err){
    if(keepLegacy)store.removeItem(key+'-legacy');
    if(backup===null)store.removeItem(key+'-backup');else store.setItem(key+'-backup',backup);
    if(earlier===null)store.removeItem(key+'-previous');else store.setItem(key+'-previous',earlier);
    throw err;
   }
   return;
  }
 }
 writePrimary(store,key,data,previous);
}
function archivePanel(){
 panel('Kingdom records','quest','<div class="guest12"><b>Offline guest · Level '+level(state)+'</b><small>'+state.town.length+' buildings · '+state.victories+' victories</small><small>'+(storageOK?'On this device only':'Storage blocked · Copy now')+'</small></div><p>Keep your code private. Copy it before changing phones. Anyone with it can restore your kingdom.</p><textarea id="saveText" maxlength="1800000" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Kingdom save code"></textarea>'+
 '<div class="split">'+cta('copySave','Copy code')+cta('emptySave','Clear box','')+'</div>'+cta('readSave','Preview pasted code','')+cta('oldSave','Preview previous save','')+cta('settings','Settings',''));
 $('saveText').value=JSON.stringify(state);
}
let loadedVale;
function archiveAction(op){
 if(state.journey)return false;
 switch(op){
 case 'records':archivePanel();break;
 case 'copySave':{
  const box=$('saveText');box.focus();box.select();
  const ok=document.execCommand('copy');toast(ok?'Save code copied':'Long press the selected text and copy');break;
 }
 case 'emptySave':$('saveText').value='';$('saveText').focus();break;
 case 'readSave':case 'oldSave':
  try{
   const v=unpackVale(op==='oldSave'?localStorage.getItem(key+'-backup'):$('saveText').value);
   panel('Restore this town?','crown','<h3>'+v.town.length+' buildings · Highkeep '+lvl(v,'keep')+'</h3><p>'+v.victories+' victories · '+v.domain.known.length+' discoveries</p>'+prices(v)+cta('records','Cancel')+cta('commitSave','Replace current town','red'));
   loadedVale=v;
  }catch(err){loadedVale=null;toast('Invalid or unavailable save. Town unchanged.')}
  break;
 case 'commitSave':
  if(loadedVale){
   try{storeKingdom(localStorage,key,loadedVale)}catch(err){toast('Save failed. Town unchanged.');return true}
   state=loadedVale;loadedVale=null;readFailed=false;recenter();refresh();if(state.journey)status();
  }break;
 default:return false;
 }
 return true;
}
