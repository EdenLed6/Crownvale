'use strict';
const accessChoices43={left:'Left-hand actions',large:'Larger text',contrast:'Strong outlines',quiet:'Soften loud sounds'};
function validAccess43(s){
 if(s?.motion6!==undefined&&typeof s.motion6!=='boolean')return false;
 const prefs=s?.access43;
 return prefs===undefined||!!prefs&&typeof prefs==='object'&&!Array.isArray(prefs)&&Object.keys(prefs).every(k=>Object.hasOwn(accessChoices43,k)&&typeof prefs[k]==='boolean');
}
function applyAccess43(){
 const el=document.documentElement;
 el.dataset.controls9=state.shell9?.scale||0;
 el.classList.toggle('still6',!!state.motion6);
 for(const k in accessChoices43)el.classList.toggle(k+'43',!!state.access43?.[k]);
}
function accessOptions43(){
 return '<fieldset class="access43"><legend>Controls & accessibility</legend>'+Object.entries(accessChoices43).map(([k,v])=>'<button type="button" data-do="access43:'+k+'" aria-pressed="'+!!state.access43?.[k]+'">'+v+'<b>'+(state.access43?.[k]?'On':'Off')+'</b></button>').join('')+'</fieldset>';
}
function switchAccess43(k){
 if(!Object.hasOwn(accessChoices43,k)||state.journey||!modal.querySelector('.access43'))return;
 const p=state.access43??={};
 p[k]=!p[k];applyAccess43();soundtrack.sceneMix();save();
 const b=modal.querySelector('[data-do="access43:'+k+'"]');
 b.setAttribute('aria-pressed',p[k]);b.querySelector('b').textContent=p[k]?'On':'Off';
}
