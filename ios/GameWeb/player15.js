'use strict';
function sawmill15(s){return s.chapter>0||s.town.some(b=>b.t==='mill'||b.t==='sawmill')}
(function scopeDialogs15(){
 const layer=document.getElementById('modal'),behind=['hud','pins'].map(id=>document.getElementById(id));
 let opener=null,active=false;
 const sync=()=>{
  if(layer.hidden===!active)return;
  active=!layer.hidden;
  if(active)opener=document.activeElement;
  for(const el of behind)el.inert=active;
  if(!active&&opener?.isConnected)opener.focus({preventScroll:true});
 };
 new MutationObserver(sync).observe(layer,{attributeFilter:['hidden']});
 document.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||layer.hidden)return;
  const list=[...layer.querySelectorAll('button:not([disabled]),summary,input:not([disabled]),a[href],textarea,select,[tabindex="0"]')].filter(el=>el.checkVisibility?el.checkVisibility():!!el.offsetWidth);
  const i=list.indexOf(document.activeElement);
  if(!list.length||i>=0&&(e.shiftKey?i>0:i<list.length-1))return;
  e.preventDefault();list[e.shiftKey?list.length-1:0].focus();
 },true);
})();

let undoNine15=[],nineOwner15=null;
function stashNine15(s){
 if(nineOwner15!==s){undoNine15=[];nineOwner15=s}
 undoNine15.push({tiles:[...s.tiles],selected});
 if(undoNine15.length>50)undoNine15.shift();
}
function tileLabel15(v,i){
 const k=v.kind,n=v.cells[i],w=[2,8,10].includes(k)?4:3,matched=v.trail.includes(i);
 const faces=['Knight','Star','Moon','Cross','Flower','Sun'];
 const value=[
 ['North','East','South','West'][n]+', turn clockwise',
 ['Rising mirror','Falling mirror'][n]+', aim '+(v.target[i]?'down':'up'),
 matched?faces[n]+', matched':v.focus===i?faces[n]+', face up':'Face down, reveal',
 n?'Lit, flip cross':'Dark, flip cross',
 (n+1)+(matched?', selected':', choose'),
 ['Up right','Down right','Down left','Up left'][n]+', rotate channel',
 ['Sun','Moon','Castle','Club','Triangle','Circle','Star','Knight','Cross'][i]+', play',
 n===8?'Empty space':(n+1)+', slide',
 v.clue===i?'Fixed queen':n?'Rook, remove':'Place rook',
 ['East','South','West','North'][n]+', turn vane',
 faces[n]+(matched?', matched':v.cells.indexOf(n)!==i?', shadow':', bright'),
 ['Clear','One','Two'][n]+', cycle seal'
 ][k];
 return 'Tile '+(i+1)+', row '+(1+Math.floor(i/w))+', column '+(i%w+1)+', '+value;
}
function linkTiles15(e){
 const el=e.target.closest('.dvBoard button,.pzTorch,.dig5 button,.pzNum,.rudder5 button');
 if(!el)return;
 const row=el.parentElement,tiles=[...row.querySelectorAll('button')],i=tiles.indexOf(el);
 const mark=(t,type='linked15')=>t?.classList.add(type);
 if(row.matches('.rudder5')){
  const steps=el.dataset.trace15?.split(',').map(Number),cells=modal.querySelectorAll('.currents5 b');
  steps?.forEach((index,step)=>{if(cells[index]){mark(cells[index]);cells[index].dataset.after15=String(step+1)}});
 }else if(el.matches('.pzNum')){
  const slot=modal.querySelector('.pzTile.pzActive');
  if(slot&&!el.disabled)slot.dataset.ghost=el.textContent;
 }else if(el.matches('.pzTorch')){
  [i-1,i,i+1].forEach(k=>mark(tiles[k]));
 }else if(row.matches('.dig5')){
  tiles.forEach((t,k)=>{if(k!==i&&Math.abs(k%4-i%4)<=1&&Math.abs((k>>2)-(i>>2))<=1)mark(t)});
 }else if(state.vault){
  const v=state.vault;
  if([0,1,3,5,9,11].includes(v.kind)){
   const trial={...v,cells:v.cells.slice()};wheel(trial,i);
   const face={0:'↑→↓←',1:'╱╲',3:'·☀',5:'└┌┐┘',9:'→↓←↑',11:'·ⅠⅡ'}[v.kind];
   tiles.forEach((t,k)=>{
    if(v.cells[k]===trial.cells[k])return;
    mark(t);t.dataset.after15=face[trial.cells[k]];
   });
  }else if(v.kind===8){
   tiles.forEach((t,k)=>{if(k!==i&&(i%4===k%4||(i>>2)===(k>>2)||Math.abs(i%4-k%4)===Math.abs((i>>2)-(k>>2))))mark(t,v.cells[k]?'conflict15':'linked15')});
  }else if(v.kind===7){
   const end=v.cells.indexOf(8),dir=end-i;
   if(adjTile(i,end)){mark(el);el.dataset.after15=({'-1':'←','-3':'↑',1:'→',3:'↓'})[dir]}
   else mark(el,'conflict15');
  }
 }
}
document.addEventListener('pointerdown',linkTiles15,true);
function unmarkTiles15(){
 if(document.getElementById('modal').hidden)return;
 document.querySelectorAll('.linked15,.conflict15').forEach(t=>{delete t.dataset.after15;t.classList.remove('linked15','conflict15')});
 const ghost=document.querySelector('.pzTile[data-ghost]');if(ghost)delete ghost.dataset.ghost;
}
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,unmarkTiles15,true);

const roof15='<i><svg viewBox="0 0 40 40" stroke="#39222a" stroke-width="1.6"><path fill="#f6cd86" d="M6 17h27v19H6z"/><path fill="#a03a33" d="M2 19 17 4l16 15z"/><path fill="#744336" d="M13 36V24h8v12"/><path stroke="#fff3c8" stroke-width="3" fill="#25596a" d="M30 35Q16 16 30 15Q44 16 30 35Z"/><circle cx="30" cy="22" r="3" fill="#fff3c8"/></svg></i>';
let selectedStock15='',borderSeen15=false;
function newBorder15(s){
 if(s.chapter<2||borderSeen15)return '';
 try{borderSeen15=localStorage.getItem('seen-border15')==='1'}catch(e){console.warn('Local notices unavailable',e)}
 return borderSeen15?'':'<small class="fresh15">New</small>';
}
function seeBorder15(){
 if(state.chapter<2||borderSeen15)return;
 borderSeen15=true;
 document.querySelector('.fresh15')?.remove();
 try{localStorage.setItem('seen-border15','1')}catch(e){console.warn('Local notice kept this session',e)}
}
document.addEventListener('pointerdown',e=>{
 selectedStock15=e.target.closest('[data-stock]')?.dataset.stock||'';
},true);
function showStock15(){
 stockPanel();
 const target=[...modal.querySelectorAll('.stockEntry')].find(row=>row.dataset.good===selectedStock15);
 selectedStock15='';
 if(target){target.classList.add('chosen15');target.scrollIntoView({block:'nearest'})}
}

function impactCue15(j,text){
 if(state.journey!==j||!modal.hidden)return;
 const bar=document.getElementById('health')?.closest('.hp');
 if(!bar)return;
 bar.querySelector('.impactCue15')?.remove();
 const cue=document.createElement('small');
 cue.className='impactCue15';cue.textContent=text;
 cue.onanimationend=()=>cue.remove();
 bar.append(cue);
}
