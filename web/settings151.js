'use strict';
const issueUrl151='https://github.com/EdenLed6/Crownvale/issues';
function support151(){
 return '<section class="support151"><b>Report a problem</b><small>GitHub Issues is public. Do not post save codes or personal details.</small>'+
  '<a class="helpdesk151" rel="noreferrer" referrerpolicy="no-referrer" href="'+issueUrl151+'">Open GitHub Issues ↗</a>'+
  '<button type="button" data-copy151>Copy support link</button><input aria-label="Support link" readonly hidden value="'+issueUrl151+'"></section>';
}
function fieldSample151(){
 const key=(cls,body)=>'<b data-key151 class="'+cls+'">'+body+'</b>';
 return '<div class="preview9" aria-label="Sample field controls"><div class="top151">'+
  key('hp151',icon('heart')+'82 / 110')+key('leave151','Return')+key('map151',icon('map'))+'</div>'+
  '<small>Track the wolf · 1/3</small><div class="lower151"><div class="move151">'+
  key('job151','Side job')+key('run151','Auto')+key('joystick151','')+'</div><div class="arts151">'+
  key('skill151',icon('shield'))+key('skill151',icon('sword'))+key('skill151',icon('potion'))+
  '</div><div class="fight151">'+key('roll151','Dodge')+key('hit9',icon('sword'))+'</div></div></div>';
}
function optionIcon151(pic){
 if(pic==='bell'||pic==='moon')return '<i>'+iconLine('<path d="M5 20V12H10L18 6V26L10 20Z"/>'+(pic==='bell'?'<path d="M21 11Q26 16 21 21M24 7Q33 16 24 25"/>':'<path d="M21 12L29 20M21 20L29 12"/>'))+'</i>';
 return icon(pic);
}
function settings151(local){
 const group=(k,pic,title,content)=>'<details class="fold config151" data-section151="'+k+'"><summary>'+optionIcon151(pic)+'<strong>'+title+'</strong></summary><div class="part151">'+content+'</div></details>';
 const quick=(cmd,pic,text,aria)=>btn(cmd,optionIcon151(pic)+text,'',aria);
 return '<div class="settings15"><div class="quick151">'+
  quick('help','quest','How to play')+quick('records','chest','Your save')+
  quick('audio',state.sound?'bell':'moon',state.sound?'Sound on':'Sound off')+
  quick('graphics','map',state.quality?'High detail':'Battery saver','Graphics · '+(state.quality?'High detail':'Battery saver'))+'</div>'+
  group('play','sword','Play',cta('hr:aid:0','Combat assist · '+(state.hero.assist?'On':'Off')+'<small>Take 28% less damage</small>','')+motionOption6())+
  group('sound','bell','Sound',soundtrack.options(true)+'<small>'+(state.sound?'Volume · 0 to 100':'Turn sound on above to preview')+'</small><div class="audioDemo15">'+['triumph','lament'].map((cue,i)=>btn('sample15:'+cue,'▶ '+(i?'Defeat':'Victory'),'','Play '+cue,!state.sound)).join('')+'</div>')+
  group('controls','shield','Controls',shellSettings9()+accessOptions43())+
  group('save','chest','Save & recovery','<small>'+local+'</small>'+cta('records','Transfer or recover','')+'<hr>'+cta('reset','New game','red'))+
  group('about','codex','About & support','<small>Crownvale 17.0 · Offline guest</small>'+cta('privacy','Privacy & credits','')+support151()+
   '<details class="feedback151"><summary>Optional feedback</summary>'+diaryTools10()+diary8(state)+'</details>')+'</div>';
}
function gestureDemo151(k){
 const name={pinch:'Pinch to zoom',swap:'Swap defenders',strike:'Hold to strike'}[k];
 const art=k==='pinch'?roof15+'<i class="finger151"></i><i class="finger151 second151"></i>':
  k==='swap'?icon('shield')+icon('bow')+icon('wolf'):icon('sword')+'<i class="finger151"></i>';
 return '<button type="button" data-demo151="'+k+'" aria-pressed="false" aria-label="Replay '+name+'"><span aria-hidden="true">'+art+'</span><b>'+name+'</b><small>↻ '+({swap:'1 ↔ 2 · Resolve',pinch:'Spread two fingers',strike:'Hold Attack'})[k]+'</small></button>';
}
function guide151(){
 return '<div class="lessons151">'+['pinch','swap','strike'].map(gestureDemo151).join('')+'</div>'+
  '<details class="manual151"><summary>All controls</summary>'+compactGuide()+'</details>';
}
document.addEventListener('click',e=>{
 const section=e.target.closest('.config151>summary');
 if(section){
  const row=section.parentElement;
  if(!row.open){
   for(const sibling of row.parentElement.querySelectorAll('.config151[open]'))sibling.open=false;
   requestAnimationFrame(()=>{
    if(!row.isConnected||!row.open)return;
    const card=row.closest('.card'),top=card.querySelector('header').getBoundingClientRect().bottom+4;
    const before=row.getBoundingClientRect();
    if(before.top<top||before.bottom>card.getBoundingClientRect().bottom)card.scrollTop+=before.top-top;
   });
  }
 }
 const copy=e.target.closest('[data-copy151]');
 if(copy){
  const input=copy.nextElementSibling;
  input.hidden=false;input.focus();input.select();
  if(document.execCommand('copy')){copy.focus();input.hidden=true;copy.textContent='Link copied ✓'}
  else copy.textContent='Select link below to copy';
 }
 const demo=e.target.closest('[data-demo151]');
 if(!demo)return;
 for(const button of modal.querySelectorAll('[data-demo151]'))button.setAttribute('aria-pressed','false');
 void demo.offsetWidth;
 demo.setAttribute('aria-pressed','true');
},true);
