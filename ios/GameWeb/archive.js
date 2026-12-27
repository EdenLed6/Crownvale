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
let restored15='';
function readSlot15(store,key,raw){
 try{return unpackVale(raw)}
 catch(original){
  if(original.message!=='Unrecognized kingdom'||typeof masterId7!=='function')throw original;
  const s=JSON.parse(raw);
  if(!Array.isArray(s?.master7)||!Array.isArray(s.hero?.bag)||s.master7.length>10)throw original;
  let repaired=0;
  for(const n of s.master7){
   if(!Number.isInteger(n)||n<0||n>=10)throw original;
   const id=masterId7(n>>1,n%2);
   if(!s.hero.bag.some(i=>i?.id===id)){
    const prior=['-backup','-previous'].map(k=>store.getItem(key+k)).filter(Boolean);
    let matching;
    for(const old of prior){
     try{const candidate=unpackVale(old);if(candidate.master7?.includes(n))matching=candidate.hero.bag.find(i=>i.id===id)}
     catch(err){console.warn('Skipped invalid recovery copy',err.message)}
     if(matching)break;
    }
    s.hero.bag.push(matching||{id,gem:-1,enchant:-1});repaired++;
   }
  }
  if(!repaired)throw original;
  const valid=unpackVale(JSON.stringify(s));
  if(!store.getItem(key+'-repair15'))store.setItem(key+'-repair15',raw);
  restored15='Masterwork recovered · Check equipment';
  return valid;
 }
}
function readKingdom(store,key){
 if(globalThis.CrownStorage&&store===globalThis.localStorage){
  const raw=CrownStorage.read();
  if(raw){
   try{return readSlot15(store,key,raw)}
   catch(err){console.warn('Checkpoint recovery',err.message)}
  }
 }
 for(const path of [key,key+'-backup',key+'-previous',key+'-legacy']){
  const raw=store.getItem(path);
  if(!raw)continue;
  try{const saved=readSlot15(store,key,raw);if(path!==key)restored15='Restored previous save · Check progress';return saved}
  catch(err){console.warn('Save recovery',path,err.message)}
 }
 return typeof initJobs16==='function'?initJobs16(fresh()):fresh();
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
 if(s.master7?.length&&!checkSave(s))throw Error('Invalid masterwork checkpoint');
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
 panel('Kingdom records','quest','<div class="guest12"><b>Offline guest · Level '+level(state)+'</b><small>'+state.town.length+' buildings · '+state.victories+' victories</small><small>'+(storageOK?'On this device only':'Storage blocked · Copy now')+'</small></div><p>Uninstalling deletes local saves. Copy your code to a safe place. Anyone with it can restore this kingdom.</p>'+cta('copySave','Copy my save')+'<h3>Import code</h3><textarea placeholder="Paste a save here" id="saveText" maxlength="1800000" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Kingdom save code"></textarea>'+
 '<div class="split">'+cta('emptySave','Clear input','')+cta('readSave','Preview','')+'</div><h3>Recover previous</h3>'+cta('oldSave','Preview previous save','')+cta('settings','Back to settings',''),false);
 $('saveText').value='';
}
let loadedVale;
function archiveAction(op){
 if(state.journey)return false;
 switch(op){
 case 'records':archivePanel();break;
 case 'copySave':{
  const box=document.createElement('textarea');box.value=JSON.stringify(state);box.style.position='fixed';box.style.top='0';box.style.opacity='0';modal.append(box);box.focus();box.select();
  const ok=document.execCommand('copy');box.remove();if(!ok){$('saveText').value=JSON.stringify(state);$('saveText').focus();$('saveText').select()}toast(ok?'Save code copied':'Long press the selected text and copy');break;
 }
 case 'emptySave':$('saveText').placeholder='Paste your other save here';$('saveText').value='';$('saveText').focus();break;
 case 'readSave':case 'oldSave':
  try{
   const v=unpackVale(op==='oldSave'?localStorage.getItem(key+'-backup'):$('saveText').value);
   panel('Restore this town?','crown','<div class="compare15"><b>Current → Incoming</b><p>Chapter '+(state.chapter+1)+' → '+(v.chapter+1)+' · Hero '+level(state)+' → '+level(v)+'</p><p>Buildings '+state.town.length+' → '+v.town.length+' · Gold '+state.gold+' → '+v.gold+'</p><strong>'+(op==='oldSave'?'Previous checkpoint':'Imported town')+'</strong></div><h3>'+v.town.length+' buildings · Highkeep '+lvl(v,'keep')+'</h3><p>'+v.victories+' victories · '+v.domain.known.length+' discoveries</p>'+prices(v)+cta('records','Cancel')+cta('commitSave','Replace current town','red'),false);
   loadedVale=v;
  }catch(err){loadedVale=null;toast('Invalid or unavailable save. Town unchanged.')}
  break;
 case 'commitSave':
  if(loadedVale){
   try{storeKingdom(localStorage,key,loadedVale)}catch(err){toast('Save failed. Town unchanged.');return true}
   state=loadedVale;loadedVale=null;readFailed=false;recenter();refresh();if(state.front16){resetFront16();frontAction16('pause')}else if(state.journey)status();
  }break;
 default:return false;
 }
 return true;
}
