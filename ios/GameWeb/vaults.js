'use strict';
// The trial is a compact, reproducible state machine. Hints and the solver use the same legal moves as touch input.
const vaultTypes=[
 ['Sun lock','☼','Turn each wheel upright'],['Silver mirrors','╱','Align the tilted mirrors'],['Twin runes','ᛟ','Find matching runes'],['Stone plates','✥','Flip center + neighbors · All dark'],
 ['Star trail','✦','Join the stars in order'],['Spring sluice','≈','Rotate each channel to its stencil'],['Bell echoes','♫','Repeat the lit sequence'],['Drift tiles','▧','Slide 1 to 8 into order'],
 ['Watch fires','♜','One per row and column. No diagonals.'],['Wayward winds','✧','Aim east · Also turns right and below'],['Shadow dial','☾','Match each pair of shadows'],['The final seal','✵','· → I → II → ·  |  Same row right + column below']
];
function makeVault(kind,seed,legacy=false){
 let z=seed>>>0;
 const roll=n=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return Math.floor(z/4294967296*n)};
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=roll(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const id=n=>Array.from({length:n},(_,i)=>i),v={kind,seed,cells:[],target:[],trail:[],moves:0,focus:-1};
 if(kind===2||kind===10){v.cells=shuffle([...id(6),...id(6)]);return v}
 if(kind===4||kind===6){v.cells=kind===4?shuffle(id(9)):id(9);v.target=kind===4?id(9):shuffle(id(9)).slice(0,5+roll(3));return v}
 if(kind===8){v.cells=Array(16).fill(0);v.target=roll(2)?[1,7,8,14]:[2,4,11,13];v.clue=v.target[roll(4)];v.cells[v.clue]=1;return v}
 if(kind===7){
  v.cells=id(9);let p=8,last=-1;
  for(let i=0;i<24;i++){
   const opts=id(9).filter(n=>n!==last&&adjTile(n,p));
   const n=opts[roll(opts.length)];v.cells[p]=v.cells[n];v.cells[n]=8;last=p;p=n;
  }
  if(!legacy&&vaultWin(v))for(const n of [7,6,3,4,1,2,5,4,7,6,3,0]){v.cells[p]=v.cells[n];v.cells[n]=8;p=n}
  return v;
 }
 const m=[4,2,0,2,0,4,0,0,0,4,0,3][kind];
 v.target=kind===5?[1,2,0,1,3,0,0,1,3]:kind===1?id(9).map(()=>roll(2)):Array(9).fill(0);
 v.cells=v.target.slice();
 for(let i=0;i<9;i++){const n=roll(m);for(let r=0;r<n;r++)wheel(v,i)}
 if(vaultWin(v))wheel(v,0);
 return v;
}
const adjTile=(a,b)=>Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3))===1;
function wheel(v,i){
 const k=v.kind,m=k===1||k===3?2:k===11?3:4;
 for(let p=0;p<9;p++){
  const linked=k===3&&adjTile(p,i)||k===9&&p>i&&adjTile(p,i)||k===11&&p>i&&(p%3===i%3||Math.floor(p/3)===Math.floor(i/3))||k===1&&p===i+3;
  if(i===p||linked)v.cells[p]=(v.cells[p]+1)%m;
 }
}
function vaultWin(v){
 switch(v.kind){
 case 2:case 10:return v.trail.length===12;
 case 4:case 6:return v.trail.length===v.target.length;
 case 7:return v.cells.every((x,i)=>x===i);
 case 8:return v.cells.every((x,i)=>!!x===v.target.includes(i));
 default:return v.cells.every((x,i)=>x===v.target[i]);
 }
}
function vaultStep(v,i){
 if(!Number.isInteger(i)||i<0||i>=v.cells.length||vaultWin(v))return false;
 const a=v.cells;
 switch(v.kind){
 case 2:case 10:
  if(v.trail.includes(i)||v.focus===i)return false;
  if(v.focus<0)v.focus=i;
  else{if(a[v.focus]===a[i])v.trail.push(v.focus,i);v.focus=-1}
  break;
 case 4:case 6:if(a[i]===v.target[v.trail.length])v.trail.push(i);else v.trail=[];break;
 case 7:{const p=a.indexOf(8);if(!adjTile(i,p))return false;a[p]=a[i];a[i]=8;break}
 case 8:if(i===v.clue)return false;a[i]=1-a[i];break;
 default:wheel(v,i);
 }
 v.moves++;return true;
}
const vaultSlide=new Map();
function slideHint(cells){
 if(!vaultSlide.size){
  const todo=['012345678'];vaultSlide.set(todo[0],-1);
  for(let k=0;k<todo.length;k++){
   const a=todo[k].split(''),p=a.indexOf('8');
   for(let j=0;j<9;j++)if(adjTile(p,j)){
    const b=a.slice();b[p]=b[j];b[j]='8';const str=b.join('');
    if(!vaultSlide.has(str)){vaultSlide.set(str,p);todo.push(str)}
   }
  }
 }
 return vaultSlide.get(cells.join(''));
}
function vaultHint(v){
 const a=v.cells,k=v.kind;
 if(k===7)return slideHint(a);
 if(k===2||k===10)return a.findIndex((x,i)=>!v.trail.includes(i)&&i!==v.focus&&(v.focus===-1||x===a[v.focus]));
 if(k===4||k===6)return a.indexOf(v.target[v.trail.length]);
 if(k===3){
  for(let n=1;n<512;n++){
   const t={...v,cells:a.slice()};for(let i=0;i<9;i++)if(n>>i&1)wheel(t,i);
   if(vaultWin(t))return Math.log2(n&-n);
  }
 }
 if(k===8)return a.findIndex((x,i)=>!!x!==v.target.includes(i));
 return a.findIndex((x,i)=>x!==v.target[i]);
}
function vaultValid(v){
 if(!Number.isInteger(v.kind)||!vaultTypes[v.kind]||!Number.isSafeInteger(v.seed)||!Number.isInteger(v.moves)||v.moves<0||!Array.isArray(v.actions)||v.actions.length>4000)return false;
 const clean=makeVault(v.kind,v.seed);
 for(const i of v.actions)if(!vaultStep(clean,i))return false;
 return ['focus','clue','moves','cells','target','trail'].every(k=>JSON.stringify(v[k])===JSON.stringify(clean[k]));
}
function openVault(type,region=false){
 const s=state;
 if(!region&&s.journey)return;
 const v=makeVault(type,1009+s.domain.solves*103+type*47);
 s.vault={...v,actions:[],region};save();drawVault();
}
function sagaPuzzle(j){
 if(!j?.saga||j.saga.solved)return;
 if(state.vault?.region&&state.vault.kind===j.saga.region)drawVault();
 else openVault(j.saga.region,true);
}
function drawVault(hint=false,demo=false){
 const scroll=modal.querySelector('.dvBoard')?modal.firstElementChild.scrollTop:0;
 const v=state.vault,k=v.kind,[title,symbol,help]=vaultTypes[k],win=vaultWin(v),pick=hint&&!win?vaultHint(v):-1;
 const width=[2,8,10].includes(k)?4:3,face='♞✦☾✚✿☀';
 const display=(n,i)=>{
  if(k===2||k===10)return i===v.focus||v.trail.includes(i)||k===10?(k===10&&v.cells.indexOf(n)!==i?'<span style="opacity:.82;transform:scaleX(-1)">'+face[n]+'</span>':face[n]):'?';
  if(k===7)return n===8?'':n+1;
  if(k===8)return v.clue===i?'♛':n?'♜':'·';
  if(k===4)return n+1;
  if(k===6)return ['☼','☾','♜','♣','▲','●','✦','♞','✚'][i];
  if(k===3)return n?'☀':'·';
  if(k===11)return ['·','Ⅰ','Ⅱ'][n];
  const icons=k===1?'╱╲':k===5?'└┌┐┘':k===9?'→↓←↑':'↑→↓←';
  return icons[n]+([1,5].includes(k)?'<small>'+icons[v.target[i]]+'</small>':'');
 };
 const done=(i,n)=>[2,4,6,10].includes(k)?v.trail.includes(i):k===7?n===i:k===8?n:v.target[i]===n;
 const buttons=v.cells.map((n,i)=>'<button aria-label="'+tileLabel15(v,i)+'" class="'+(done(i,n)?'owned ':'')+(pick===i?'focus ':'')+(v.focus===i?'held':'')+'" data-do="vaultStep:'+i+'">'+display(n,i)+'</button>').join('');
 const award=state.domain.secrets.includes(k)?'':'+3 research insight';
 const purpose=v.region?(win?'Gate unsealed':'Unlock the gate')+(award?' · '+award:''):award||'Practice';
 vaultPanel(title,v.region?'brassKey':'quest','<div class="lockGoal'+(win?' opened':'')+'">'+icon(v.region?'brassKey':'quest')+purpose+'</div><div class="rank">'+symbol+' · '+help+'</div>'+
 (k===6?'<div class="dvSequence">'+v.target.map((n,i)=>'<b style="animation-delay:'+i*.42+'s">'+display(n,n)+'</b>').join('')+'</div>':'')+
 (k===6?btn('vaultReplay15','↻ Replay','cta'):'')+
 ([2,10].includes(k)?'<div class="rank">'+v.trail.length/2+' / 6 pairs</div>':[4,6].includes(k)?'<div class="rank">'+v.trail.length+' / '+v.target.length+' steps'+(k===4&&!win?' · Next '+(1+v.target[v.trail.length]):'')+'</div>':'')+
 '<div class="dvBoard kind15-'+k+'" style="--cols:'+width+'">'+buttons+'</div>'+
 (win?cta('vaultClaim',v.region?'Unseal the gate':state.domain.secrets.includes(k)?'Finish practice':'Claim 3 insight'):
 '<div class="split">'+cta('vaultHint','Hint','')+cta('vaultUndo','Undo','',!v.actions.length)+cta('vaultReset','Reset','')+'</div>')+(!v.region?cta('vaults','All vaults',''):''),false);
 if(scroll)modal.firstElementChild.scrollTop=scroll;
}
function vaultAction(a){
 const s=state,d=s.domain,[op,num]=a.split(':'),v=s.vault,i=Number(num);
 if(op==='vaults'&&!s.journey){
  vaultPanel('Vault of symbols','quest','<div class="rank">'+d.secrets.length+' / 12 mastered · 3 insight each</div>'+
   vaultTypes.map(([name,symbol],k)=>row('vaultOpen:'+k,'quest',symbol+' · '+name,d.secrets.includes(k)?'✓ Practice':v?.kind===k&&!v.region?'Resume':'3 insight')).join(''));return true;
 }
 if(op==='vaultOpen'&&vaultTypes[i]&&!s.journey){if(v?.kind===i&&!v.region)drawVault();else openVault(i);return true}
 if(!v||v.region&&!s.journey?.saga)return false;
 if(op==='vaultReplay15'&&v.kind===6){drawVault();return true}
 if(op==='vaultHint'){drawVault(true);return true}
 if(op==='vaultStep'&&v.actions.length<4000){
  const first=v.focus,was=v.trail.length;
  if(!vaultStep(v,i)){if(v.kind===7)toast('Slide beside the empty square');return true}
  v.actions.push(i);
  if([2,10].includes(v.kind)&&first>=0&&v.trail.length===was){
   const faces='♞✦☾✚✿☀';
   const pair=[first,i].map(x=>faces[v.cells[x]]);
   save();drawVault();toast(pair.join('  ≠  '));return true;
  }
  if([4,6].includes(v.kind)&&v.trail.length===0){save();drawVault();toast('↶ Sequence reset');return true}
 }
 if(op==='vaultUndo'||op==='vaultReset'){
  const actions=op==='vaultUndo'?v.actions.slice(0,-1):[];
  Object.assign(v,makeVault(v.kind,v.seed),{actions});for(const q of actions)vaultStep(v,q);
 }
 if(op==='vaultClaim'&&vaultWin(v)){
  if(v.region)s.journey.saga.solved=true;
  if(!d.secrets.includes(v.kind)){d.secrets.push(v.kind);d.ink+=3}
  d.solves++;recordDeed(s,vaultTypes[v.kind][0]+' solved');delete s.vault;save();screen();
  if(v.region){closePanel();toast('The gate is unsealed')}else vaultAction('vaults');
  return true;
 }
 save();drawVault();return true;
}
