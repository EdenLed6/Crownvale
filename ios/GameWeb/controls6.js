'use strict';
// A fling can suppress a synthesized click in WebView. Limit fallback to stationary navigation.
(()=>{
 const selector='.nav button,.cityServices button,.atlasTabs button,.atlasTools button,.atlasExit,.cvChart .cvPin,.shift239 .add229,.shift239 .sub229,.roster239 summary,.perks239 summary';
 let tap;
 document.addEventListener('touchstart',e=>{
  const b=e.target.closest(selector),p=e.touches[0];
  tap=b&&!b.disabled&&e.touches.length===1?{b,id:p.identifier,x:p.clientX,y:p.clientY}:null;
 },{passive:true});
 document.addEventListener('touchmove',e=>{
  if(!tap)return;
  const p=e.touches[0];
  if(e.touches.length!==1||p.identifier!==tap.id||Math.hypot(p.clientX-tap.x,p.clientY-tap.y)>=6)tap=null;
 },{passive:true});
 document.addEventListener('touchcancel',()=>{tap=null},{passive:true});
 document.addEventListener('touchend',e=>{
  const t=tap;tap=null;
  if(!t||e.touches.length||!e.cancelable||e.defaultPrevented||!t.b.isConnected||t.b.disabled||graphicsLost)return;
  const p=e.changedTouches[0];
  if(!p||p.identifier!==t.id||Math.hypot(p.clientX-t.x,p.clientY-t.y)>=6||!t.b.contains(document.elementFromPoint(p.clientX,p.clientY)))return;
  e.preventDefault();t.b.click();
 },{passive:false});
})();
function motionOption6(){
 return '<button type="button" data-do="motion6" class="cta" aria-pressed="'+!!state.motion6+'">Reduce motion · '+(state.motion6?'On':'Off')+'</button>';
}
function motionToggle6(){
 const b=modal.querySelector('[data-do="motion6"]');if(!b||state.journey)return;
 state.motion6=!state.motion6;applyAccess43();save();b.setAttribute('aria-pressed',String(state.motion6));
 b.textContent='Reduce motion · '+(state.motion6?'On':'Off');
}
let nextSpeech6=0,speechOwner6,speechKey6;
function statusVoice6(j){
 const now=performance.now(),bar=$('health')?.closest('.hp');
 if(bar){
  const prior=bar.health91;
  if(prior!==j.hp||bar.owner91!==j||now>=nextSpeech6&&bar.max91!==health(state)){
   bar.max91=health(state);
   if(bar.owner91===j&&prior>j.hp){
    bar.dataset.loss=String(prior-j.hp);
    bar.until91=now+950;
   }else delete bar.dataset.loss;
   bar.owner91=j;bar.health91=j.hp;
   bar.setAttribute('aria-label','Health '+Math.ceil(j.hp)+' of '+bar.max91);
   bar.classList.toggle('critical91',j.hp<=bar.max91*.35);
  }else if(bar.until91&&now>=bar.until91){delete bar.dataset.loss;bar.until91=0}
 }
 if(j===speechOwner6&&now<nextSpeech6)return;
 nextSpeech6=now+1000;
 const last=speechOwner6;speechOwner6=j;
 const hp=health(state),life=Math.ceil(j.hp*4/hp);
 const target=$('hud').querySelector('.strike')?.getAttribute('aria-label')||'Explore';
 const objective=$('hud').querySelector('.area')?.innerText.replaceAll('\n',' ')||'';
 const id=life+' '+target+' '+objective;
 if(last===j&&id===speechKey6)return;
 speechKey6=id;
 $('speak6').textContent=objective+' · '+target+' · Health '+Math.ceil(j.hp)+' of '+hp;
}
