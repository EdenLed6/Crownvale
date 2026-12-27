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
  group('about','codex','About & support','<small>Crownvale 18.10 · Offline guest</small>'+cta('privacy','Privacy & credits','')+support151()+
   '<details class="feedback151"><summary>Optional feedback</summary>'+report1810()+diaryTools10()+diary8(state)+'</details>')+'</div>';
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

// Optional, bounded, in-memory intervals between eligible game ticks. No save or device identifiers.
const probe1810={on:false,rows:{},last:0,scene:'',suspended:false};
function sample1810(t,scene,auto){
 const p=probe1810,elapsed=t-p.last,prior=p.scene;
 p.scene=scene;p.last=t;
 if(!scene||scene!==prior||elapsed<=0)return;
 const r=p.rows[scene]??={n:0,total:0,auto:0,slow:0,ms:new Uint32Array(501)};
 r.n++;r.total+=elapsed;
 if(auto)r.auto+=elapsed;
 if(elapsed>50)r.slow++;
 r.ms[Math.min(500,Math.round(elapsed))]++;
}
function percentile1810(r,q){
 let count=0;
 for(let k=0;k<r.ms.length;k++)if((count+=r.ms[k])>=r.n*q)return k;
}
function probeText1810(){
 const rows=Object.entries(probe1810.rows);
 const p=probe1810;
 const result=rows.map(([scene,r])=>{
  const ms=percentile1810(r,.95);
  return scene+' · '+Math.round(r.total/1000)+'s · P95 '+ms+(ms===500?'+':'')+' ms · '+r.slow+' slow · '+Math.round(r.auto/1000)+'s auto';
 });
 return ['Crownvale 18.10 · '+(state.quality?'High detail':'Battery saver'),...result].join('\n');
}
function report1810(){
 const cmd=(id,label)=>'<button type="button" data-probe1810="'+id+'">'+label+'</button>';
 const p=probe1810,has=Object.keys(p.rows).length>0;
 return '<section class="report1810"><b>Phone check · '+(p.on?'Recording':'Local only')+'</b>'+
 (has?'<small>Game ticks over 50 ms count as slow. P95 covers 95% of intervals.</small><textarea aria-label="Timing report" readonly rows="5">'+escapeVale(probeText1810())+'</textarea>':'<small>Measure game timing until stopped. Cleared on restart.</small>')+
 (p.on?cmd('stop','Stop check'):cmd('start',has?'Continue check':'Start check'))+(has?cmd('clear','Clear results'):'')+'</section>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-probe1810]'),box=b?.closest('.report1810');
 if(!box||!modal.contains(box))return;
 const op=b.dataset.probe1810;
 probe1810.scene='';probe1810.on=op==='start';
 if(op==='clear')probe1810.rows={};
 box.outerHTML=report1810();
});
