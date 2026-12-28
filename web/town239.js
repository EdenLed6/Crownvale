'use strict';

function quiet239(){return state.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches}

function town239(){
 const cue=hud.querySelector('.guide17'),ribbon=hud.querySelector('.quest');
 if(!cue||!ribbon)return;
 const step=nextStep(state).op.split(':');
 if(activeQuest(state).key==='main'&&step[0]==='plan'&&structures[step[1]]){
  const tile=ribbon.querySelector('i');
  if(tile){
   tile.className='plan239';tile.dataset.site=step[1];tile.innerHTML=modelTile(step[1]);
  }
 }
 cue.setAttribute('aria-current','step');
 if(!quiet239())cue.animate([{outlineStyle:'solid',outlineWidth:'2px',outlineOffset:'0px',outlineColor:'#ffeaba'},{outlineOffset:'4px',outlineColor:'transparent'}],{duration:820,iterations:2});
}
function project239(){
 for(const job of state.jobs16?.queue||[]){
  if(job.kind==='study')continue;
  const el=document.createElement('button');
  el.type='button';el.dataset.do='site240:'+job.id;el.className='siteClock239';el.dataset.job240=job.id;
  el.setAttribute('aria-label','Manage crew at '+structures[job.t][0]+' · '+job.hands+' workers · '+etaJob16(job));
  el.innerHTML=crewIcon229()+'<b>'+job.hands+'</b><time>'+etaJob16(job)+'</time>';
  pins.append(el);pinList.push({el,n:job,y:job.t==='keep'?5:3.55,banner:true,project239:true});
 }
}
function hideProject239(x,y,el){
 if(y>innerHeight-180||x>innerWidth-107&&y<300)return true;
 for(const p of pinList){
  if(p.el===el)break;
  if(p.el.hidden)continue;
  if(Math.abs(x-p.el._px42)<(p.project239?108:p.banner?121:78)&&Math.abs(y-p.el._py42)<49)return true;
 }
 return false;
}

function source239(b){
 const k=b.dataset.material239,need=Number(b.dataset.cost239),wrap=b.closest('.card');
 if(!wrap||!Number.isFinite(need)||state.journey)return;
 const have=k==='embers'?Number(b.dataset.have239):stockCount(k),missing=Math.max(0,need-have),name=materialName10(k);
 const t=Object.keys(yields).find(t=>yields[t]===k)||(k==='bars'?'forge':null);
 const site=t&&state.town.find(n=>n.t===t);
 const panel=document.createElement('aside');
 panel.className='route229 supply239';panel.source=b;panel.originCard=wrap;
 panel.setAttribute('role','dialog');panel.setAttribute('aria-label',name);
 const delivery=t&&site&&yields[t]?ready(site):0;
 const source=materialSource11(k)||ledger4[k]?.[1]||materialName10(k)||'';
 const output=t&&site&&yields[t]?(delivery?delivery+' ready':'+'+site.l+' / '+workText16(batch239(state,site))):'';
 const station=t?'<div>'+modelTile(t,site||{})+'<span>'+structures[t][0]+'<small>'+(output||(site?'Craft':booked16(state,t)?'Under construction':'Build · '+Object.keys(groups229).find(c=>groups229[c].split(' ').includes(t))))+'</small></span></div>':'';
 panel.innerHTML='<header>'+ledgerIcon(k==='embers'?'fire':k)+'<div><strong>'+name+'</strong><small>'+short(have)+' / '+need+(missing?' · Need '+missing:' · In stock')+'</small></div><button class="round" aria-label="Close source" type="button">×</button></header>'+
 '<div class="planCost229">'+station+(source?'<div>'+glyph('map')+'<span>'+source+'</span></div>':'')+'</div>';
 wrap.inert=true;modal.append(panel);b.setAttribute('aria-expanded','true');
 const back=panel.querySelector('button');
 back.onclick=()=>closeGuide229();back.focus({preventScroll:true});
 pulse9();soundCue(missing?'follow11':'tap');
}
function impact239(q,known,effectText){
 const value=studyValue(q),before=effect(state,q.kind)-(known?value:0);
 const pic=q.kind==='health'?'heart':q.kind==='power'?'sword':q.kind==='alloy'?'ore':q.kind;
 return '<div class="studyEffect effect239" data-change="'+before+':'+(before+value)+'">'+ledgerIcon(pic)+'<span>+'+value+' '+effectText+'</span>'+
 '<b aria-label="Kingdom bonus from '+before+' to '+(before+value)+'">'+before+iconLine('<path d="M4 16H28M19 7L28 16 19 25"/>')+'<em>'+(before+value)+'</em></b></div>';
}

function fly239(items,b){
 document.querySelectorAll('.flight239').forEach(e=>e.remove());
 pulse9();
 if(quiet239()||items.length===0||!modal.hidden||state.journey||townEditor)return;
 delivery240(b||state.town.find(n=>yields[n.t]===items[0][0]));
 for(const [key] of items){
  const site=b||state.town.find(n=>yields[n.t]===key);
  const end=hud.querySelector('[data-stock="'+key+'"]');
  if(!end||!site)continue;
  const [x,y]=screenAt(site.x,1,site.z);
  const target=end.getBoundingClientRect();
  const node=document.createElement('div');
  node.className='flight239';node.setAttribute('aria-hidden','true');node.innerHTML=ledgerIcon(key);document.body.append(node);
  const transform=(x,y,s)=>'translate('+(x-16)+'px,'+(y-16)+'px) scale('+s+')';
  const a=node.animate([{transform:transform(clamp(x,20,innerWidth-20),clamp(y,133,innerHeight-155),1.2)},
   {transform:transform(target.left+15,target.top+12,.6)}],{duration:510,easing:'ease-in'});
  a.onfinish=a.oncancel=()=>node.remove();
 }
}

// A long press explains a town control in place. Releasing it must never also activate the control.
function townHelp239(){
 const actions={catalog:'Craft · Compare gear and supplies',learn:'Research · Spend Insight at the Academy',build:'Build · Place, move or paint',quest:'Journal · Choose a goal',travel:'World · Choose a destination',bag:'Hero · Equip or compare',realm:'Kingdom · Upgrades and allies',all:'Collect ready stores',cityMap:'Find a building',home:'Center on Highkeep',jobs16:'Work · Assign workers and manage projects'};
 let press,block;
 function cancel(){
  if(press)clearTimeout(press.timer);
  press=null;
 }
 document.addEventListener('pointerdown',e=>{
  cancel();block=null;
  const b=e.target.closest('#hud button[data-do]');
  if(!b||!e.isPrimary||!modal.hidden||townEditor||state.journey||frontActive16())return;
  const k=e.target.closest('[data-stock]')?.dataset.stock;
  const text=k?ledger4[k][0]+' · '+ledger4[k][1]:actions[b.dataset.do];
  if(!text)return;
  press={x:e.clientX,y:e.clientY,id:e.pointerId,timer:setTimeout(()=>{
   if(!b.isConnected||!modal.hidden||state.journey)return;
   block=b;toast(text);pulse9();
  },510)};
 },true);
 document.addEventListener('pointermove',e=>{
  if(press&&(e.pointerId!==press.id||Math.hypot(e.clientX-press.x,e.clientY-press.y)>9))cancel();
 },true);
 for(const event of ['pointerup','pointercancel','visibilitychange'])document.addEventListener(event,cancel,true);
 document.addEventListener('touchend',e=>{if(block&&block.contains(e.target)&&e.cancelable)e.preventDefault()},{capture:true,passive:false});
 document.addEventListener('click',e=>{
  if(block?.contains(e.target)&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
  block=null;
 },true);
}
townHelp239();
function courtPreview239(v,k,rival,choice){
 const change=(pic,a,b)=>icon(pic)+a+' → '+b+' ';
 return [k,rival].map(i=>{
  const aided=choice===(i===k?0:1);
  const favor=clamp(v.favor[i]+(choice===0?(i===k?2:-1):(i===k?-2:1)),-5,5);
  const outcome=choice===2?change('sword',v.army[i],Math.max(1,v.army[i]-1)):change('heart',v.favor[i],favor)+
   (aided?change('food',v.grain[i],Math.min(12,v.grain[i]+4))+change('sword',v.army[i],Math.min(9,v.army[i]+1)):'');
  return '<span><b>'+realms219[i][0]+'</b> '+outcome+'</span>';
 }).join('');
}
