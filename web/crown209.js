'use strict';
// Two frontier houses vie for roads. A rebuilt village never changes hands.
const houses209=['','River League','Sun Guard','Free village','League road','Guard road'];
const shields209=['','#378b97','#ba5739','#64734b','#378b97','#ba5739'];
const frontier209=['Sail loft','Signal mill','Lighthouse','Stone ferry','Alpine granary','Snow gate','Bee yard','Glassworks','Spring shrine','Locks','Weavers','Granite yard','Salt quay','Rain cistern','Falcon mews','Observatory','Cedar pier','Horse fair','Copper kiln','Royal garden'];
const crowned209=new WeakSet();
function validCrown209(s){
 const v=s.crown209;
 if(v===undefined)return true;
 return !!v&&Number.isSafeInteger(v.turn)&&v.turn>0&&v.turn<=1e8&&Array.isArray(v.town)&&v.town.length===20&&
  v.town.every(x=>Number.isInteger(x)&&x>=0&&x<=5)&&v.town.filter(k=>k&&k<=3).length<=v.turn;
}
function nearby209(i){
 return [i-4,i+4,i%4?i-1:-1,i%4<3?i+1:-1].filter(n=>n>=0&&n<20);
}
function influence209(v,i){
 const a=[0,0,0];
 for(const k of nearby209(i)){
  const side=v.town[k];
  if(side===1||side===2)a[side]++;
 }
 return a;
}
function tribute209(v,i){
 const side=v.town[i],near=influence209(v,i);
 return 1+near[side]+Math.floor(v.town.filter(k=>k===side).length/4);
}
function league209(v,i,side){
 const n=nearby209(i),rot=v.turn%n.length;
 const choice=n.slice(rot).concat(n.slice(0,rot)).find(k=>!v.town[k]||v.town[k]===6-side);
 if(choice==null)return '';
 v.town[choice]=3+side;
 return ' · '+houses209[side]+' → '+regions23[choice].name;
}
function settleCrown209(s,j,fell){
 const i=j?.expanse;
 if(!Number.isInteger(i)||i<0||i>=20||fell||!j.cleared||!(j.hp>0)||j.road||j.wild!=='expanse'||j.under43||j.deep6?.below||crowned209.has(j))return '';
 crowned209.add(j);
 const v=s.crown209??={turn:0,town:Array(20).fill(0)};
 v.turn=Math.min(1e8,v.turn+1);
 let side=v.town[i],msg='';
 if(side===1||side===2){
  const n=tribute209(v,i),goods=side===1?'food':'stone';s[goods]+=n;
  msg=frontier209[i]+' · +'+n+' '+icon(goods);
 }else{
  v.town[i]=3;
  msg=frontier209[i]+' · Rebuild on the map';
  side=v.turn%2+1;
 }
 const moved=league209(v,i,side);
 return '<p class="peace209">'+msg+moved+'</p>';
}
function dealCrown209(s,i,side){
 const v=s.crown209;
 if(!v||s.journey||!Number.isInteger(i)||i<0||i>=20||v.town[i]!==3||![1,2].includes(side)||!pay(s,{gold:4}))return false;
 v.town[i]=side;
 const links=influence209(v,i)[side];
 s.xp+=25+10*links;
 league209(v,i,side);return true;
}
function crest209(side){
 return '<svg viewBox="0 0 40 46" aria-hidden="true"><path stroke="#ffdf98" stroke-width="2" fill="'+shields209[side]+'" d="M2 6L20 2L38 6V23Q35 36 20 44Q5 36 2 23Z"/><path fill="#fff0b8" d="'+(side===1||side===4?'M5 17Q12 11 20 17T35 17V22Q28 28 20 22T5 22ZM7 26Q13 20 20 26T33 26L30 32Q25 35 20 31T10 31Z':side===3?'M7 21L20 9L33 21H29V32H23V24H17V32H11V21Z':'M20 6L24 16L34 14L28 23L34 31L23 29L20 39L17 29L6 31L12 23L6 14L16 16Z')+'"/></svg>';
}
function treaty209(s,i){
 const v=s.crown209,k=v?.town[i];
 if(!k)return '';
 const head=crest209(k)+frontier209[i],near=influence209(v,i);
 if(k>3)return '<small class="peace209">'+crest209(k)+houses209[k]+' · Clear to free village</small>';
 if(k!==3)return '<small class="peace209">'+head+' · '+houses209[k]+' +'+tribute209(v,i)+icon(k===1?'food':'stone')+'/win</small>';
 return '<details class="treaty209"><summary>'+head+' · Rebuild</summary><small>Choose a permanent ally · 4 gold</small><div>'+[1,2].map(side=>{
  const reward=1+near[side]+Math.floor((1+v.town.filter(x=>x===side).length)/4);
  return '<button '+(s.gold<4?'disabled':'data-do="treaty209:'+i+'-'+side+'"')+'>'+crest209(side)+'<b>'+houses209[side]+'</b><span>+'+reward+icon(side===1?'food':'stone')+'/win</span><small>+'+(25+10*near[side])+' XP</small></button>';
 }).join('')+'</div><small>'+(s.gold<4?'Need '+(4-s.gold)+' more gold':'Allied neighbors increase yield')+'</small></details>';
}
function sign209(arg){
 const [i,k]=arg.split('-').map(Number);
 const d=modal.querySelector('.worldSheet[data-destination="land\\:'+i+'"] .treaty209');
 if(!d?.open||!d.querySelector('[data-do="treaty209:'+i+'-'+k+'"]')||!dealCrown209(state,i,k))return;
 d.outerHTML=treaty209(state,i);paintBorders209(state);save();soundCue('charter7');
}
function paintBorders209(s){
 for(const el of modal.querySelectorAll('.cvPin[data-do^="country:"]')){
  const i=+el.dataset.do.slice(8),v=s.crown209?.town[i];
  if(!el.dataset.base209)el.dataset.base209=el.getAttribute('aria-label');
  if(!v)continue;
  el.dataset.border209=v;el.style.setProperty('--house209',shields209[v]);
  el.setAttribute('aria-label',el.dataset.base209+', '+houses209[v]);
  el.querySelector('.flag209')?.remove();
  el.insertAdjacentHTML('beforeend','<span class="flag209">'+crest209(v)+'</span>');
 }
}
function peopleStrip209(){
 const parent=modal.querySelector('.buildingList9');
 if(!parent||typeof people190==='undefined')return;
 const rows=people190.map((p,i)=>{
  const idx=state.town.findIndex(b=>b.t===p.site);
  return idx===-1?'':btn('meet209:'+idx,portrait190(state,p.site),'','Visit '+p.name+' · '+p.trade);
 }).join('');
 if(rows)parent.insertAdjacentHTML('afterbegin','<div role="group" aria-label="Visit residents" class="people209">'+rows+'</div>');
}
function meet209(idx){
 const b=state.town[idx],i=people190.findIndex(p=>p.site===b?.t);
 if(i>=0&&!state.journey&&!townEditor)visit190(i,idx);
}
function focus209(){
 const chart=modal.querySelector('.cvChart');
 if(!chart)return;
 for(const pin of chart.querySelectorAll('.lands15 .cvPin,.cvPin[data-do^="country:"]')){
  if(!pin.querySelector('.outpost209'))pin.insertAdjacentHTML('afterbegin',outpost209(+pin.dataset.do.split(':')[1]));
 }
 const has=chart.querySelector('.cvTerrain [data-rank175],.cvTerrain .pledged190');
 chart.classList.toggle('focus209',!!has);
 paintBorders209(state);
}

function outpost209(i){
 const roof=['#32766f','#682b4f','#2a5061','#b04130','#5c4139'][Math.floor(i/4)];
 const tower=(x,y,h,w)=>'<g transform="translate('+x+' '+y+')"><path fill="#edc980" d="M0 0h'+w+'v'+h+'H0Z"/><path fill="#9c6946" stroke="none" d="M0 0h'+w/3+'v'+h+'H0Z"/><path fill="'+roof+'" d="M-2 0L'+w/2+' '+(-w*.8-1)+'L'+(w+2)+' 0Z"/><path fill="#583729" d="M'+(w/2-1)+' 3h2v3h-2Z"/></g>';
 return '<svg class="outpost209" aria-hidden="true" viewBox="0 0 54 38"><ellipse cx="27" cy="33" rx="23" ry="4" fill="#46342566"/><g stroke="#382726" stroke-linejoin="round" stroke-width="1.1">'+
 (i%4===1?'<path d="M28 10L31 3L14 5L15 10Z" fill="#c43e30"/>':'')+
 tower(6,23,9,11)+tower(17,16,17,18)+tower(33,22,11,12)+
 (i%4===2?tower(10,15,17,9):i%4===3?tower(35,14,18,9):'')+
 '<path d="M22 33v-5a4 4 0 1 1 8 0v5Z" fill="#442d28"/></g></svg>';
}
