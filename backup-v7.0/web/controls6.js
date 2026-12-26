'use strict';
// A fling can suppress a synthesized click in WebView. Limit fallback to stationary navigation.
(()=>{
 const selector='.nav button,.cityServices button,.atlasTabs button,.atlasTools button,.atlasExit,.cvChart .cvPin';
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
 const now=performance.now();if(j===speechOwner6&&now<nextSpeech6)return;
 nextSpeech6=now+1000;
 const last=speechOwner6;speechOwner6=j;
 const hp=health(state),life=Math.ceil(j.hp*4/hp);
 const target=$('hud').querySelector('.strike')?.getAttribute('aria-label')||'Explore';
 const objective=$('hud').querySelector('.area')?.innerText.replaceAll('\n',' ')||'';
 const id=life+' '+target+' '+objective;
 const meter=$('hud').querySelector('.hp');
 if(meter)meter.setAttribute('aria-label','Health '+Math.ceil(j.hp)+' of '+hp);
 if(last===j&&id===speechKey6)return;
 speechKey6=id;
 $('speak6').textContent=objective+' · '+target+' · Health '+Math.ceil(j.hp)+' of '+hp;
}
