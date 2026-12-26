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
  const list=[...layer.querySelectorAll('button:not([disabled]),summary,input:not([disabled]),textarea,select,[tabindex="0"]')].filter(el=>el.checkVisibility?el.checkVisibility():!!el.offsetWidth);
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
 const el=e.target.closest('.dvBoard button,.pzTorch,.dig5 button,.pzNum');
 if(!el)return;
 const row=el.parentElement,tiles=[...row.querySelectorAll('button')],i=tiles.indexOf(el);
 const mark=(t,type='linked15')=>t?.classList.add(type);
 if(el.matches('.pzNum')){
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
   tiles.forEach((t,k)=>{if(v.cells[k]!==trial.cells[k])mark(t)});
  }else if(v.kind===8){
   tiles.forEach((t,k)=>{if(k!==i&&(i%4===k%4||(i>>2)===(k>>2)||Math.abs(i%4-k%4)===Math.abs((i>>2)-(k>>2))))mark(t,v.cells[k]?'conflict15':'linked15')});
  }else if(v.kind===7)mark(tiles[i],adjTile(i,v.cells.indexOf(8))?'linked15':'conflict15');
 }
}
document.addEventListener('pointerdown',linkTiles15,true);
function unmarkTiles15(){
 if(document.getElementById('modal').hidden)return;
 document.querySelectorAll('.linked15,.conflict15').forEach(t=>t.classList.remove('linked15','conflict15'));
 const ghost=document.querySelector('.pzTile[data-ghost]');if(ghost)delete ghost.dataset.ghost;
}
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,unmarkTiles15,true);
