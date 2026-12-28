'use strict';
// A pair of dedicated wall guards. Legacy towns start beside the gates. After
// the first order, posts are explicit and a missing tile provides no cover.
const wallNames250=['Aster','Dane'];
const isWall250=(s,b)=>b?.t==='wall'&&nearGuard240(s,b);
function wallPosts250(s){
 const walls=s.trim||[];
 if(s.wall250)return s.wall250.map(q=>q&&walls.find(b=>b.x===q[0]&&b.z===q[1]&&isWall250(s,b)));
 const gates=new Set(walls.filter(p=>p.t==='gate').map(p=>p.x*100+p.z));
 const posts=[null,null];
 let i=0;
 if(gates.size)for(const b of walls){
  if(!isWall250(s,b)||![1,-1,100,-100].some(d=>gates.has(b.x*100+b.z+d)))continue;
  posts[i++]=b;if(i===2)break;
 }
 return posts;
}
function validWall250(s){
 const posts=s.wall250;
 if(posts!==undefined){
  if(!Array.isArray(posts)||posts.length!==2||!(0 in posts&&1 in posts))return false;
  for(const q of posts)if(q!==null&&(!Array.isArray(q)||q.length!==2||!(0 in q&&1 in q)||!q.every(n=>Number.isInteger(n)&&Math.abs(n)<=64)))return false;
  if(posts[0]&&posts[1]&&posts[0][0]===posts[1][0]&&posts[0][1]===posts[1][1])return false;
 }
 if(Array.isArray(s.front16?.forts)&&s.front16.forts.some(b=>b?.pike250!==undefined)){
  if(!Array.isArray(s.trim)||!s.trim.every(Boolean)||!s.town?.[0])return false;
  const active=wallPosts250(s);
  for(const b of s.front16.forts)if(b?.pike250!==undefined){
   if(![1,2].includes(b.pike250))return false;
   const p=active[b.pike250-1];
   if(!p||p.x!==b.x||p.z!==b.z)return false;
  }
 }
 return true;
}
function wallDoor250(s){
 if(!s.trim?.some(p=>isWall250(s,p)))return '';
 const n=wallPosts250(s).filter(Boolean).length;
 return btn('front16:wall-open',icon('sword')+'<span>Wall guards</span><strong>'+n+' / 2 posted</strong>','wallDoor250');
}
function tapWall250(x,y){
 if(townEditor||state.journey||state.front16||!modal.hidden)return;
 const trim=state.trim||[];
 let d=23,index=-1;
 for(let i=0;i<trim.length;i++){
  const b=trim[i];if(b.t!=='wall')continue;
  const [u,v]=screenAt(b.x,1,b.z),r=Math.hypot(x-u,y-v);
  if(r<d){index=i;d=r}
 }
 if(index>=0){
  if(isWall250(state,trim[index]))wallPanel250(index);
  else toast('Outside Highkeep defense');
 }
}
function wallPanel250(index){
 const b=state.trim[index],k=state.town[0],posts=wallPosts250(state);
 if(!isWall250(state,b))return;
 const target=posts.indexOf(b);
 const blocks=state.trim.filter(n=>(n.t==='wall'||n.t==='gate')&&nearGuard240(state,n));
 const limits=axis=>{
  const coords=[k,...blocks].map(p=>p[axis]);
  const low=Math.min(...coords),high=Math.max(...coords);
  return {length:high-low+5,origin:(high+low)/2};
 };
 const ew=limits('x'),ns=limits('z'),scale=Math.min(222/ew.length,138/ns.length);
 const x=p=>130+(p.x-ew.origin)*scale,y=p=>78+(p.z-ns.origin)*scale;
 const compass=p=>{
  const dx=p.x-k.x,dz=p.z-k.z;
  return Math.abs(dx)>Math.abs(dz)?(dx>0?'East':'West'):(dz>0?'South':'North');
 };
 const nearby=p=>x(p)>14&&x(p)<246&&y(p)>12&&y(p)<144;
 const homes=state.town.slice(1).filter(nearby).map(p=>{
  const w=Math.min(17,scale*1.6);
  return '<path transform="translate('+x(p)+' '+y(p)+') scale('+w/16+')" d="M-8 8V-2l8-6 8 6V8H2V2h-4v6Z" fill="#577367"/>';
 }).join('');
 const roads=state.trim.filter(p=>p.t==='road'&&nearby(p)).map(p=>'<circle cx="'+x(p)+'" cy="'+y(p)+'" r="'+scale*.3+'" fill="#645843"/>').join('');
 const art=blocks.map(p=>{
  const w=Math.max(3,scale-.45);
  return '<rect x="'+(x(p)-w/2)+'" y="'+(y(p)-w/2)+'" width="'+w+'" height="'+w+'" rx="1" fill="'+(p===b?'#ffcf65':p.t==='gate'?'#ae7855':'#b2bdb5')+'"/>';
 }).join('');
 const postArt=posts.map((p,i)=>!p?'':'<g transform="translate('+x(p)+' '+y(p)+')"><circle r="7" fill="#185b66" stroke="#a0fadc"/><text y="4">'+wallNames250[i][0]+'</text></g>').join('');
 const svg='<svg viewBox="0 0 260 156" role="img" aria-label="Highkeep and walls. Gold marks the selected post.">'+
  homes+roads+'<path transform="translate('+x(k)+' '+y(k)+')" d="M-10 8V-7h4v4h4v-4h4v4h4v-4h4v15h-8v-6h-4v6Z" fill="#fae2ad"/>'+art+
  '<circle cx="'+x(b)+'" cy="'+y(b)+'" r="'+(2.5*scale)+'" fill="#ffce6526" stroke="#f5ce72" stroke-dasharray="3 3"/>'+
  '<circle cx="'+x(b)+'" cy="'+y(b)+'" r="10" fill="none" stroke="#ffcf65" stroke-width="2"/>'+postArt+'<text x="12" y="16">N</text><path d="M12 19L7 32L12 29L17 32Z" fill="#dbbd72"/></svg>';
 const walls=blocks.filter(p=>p.t==='wall'),label=compass(b)+' wall';
 const location=label+' '+(walls.indexOf(b)+1)+' of '+walls.length;
 const nav=(op,d)=>btn('front16:wall-'+op,'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'" stroke="currentColor" stroke-width="3" fill="none"/></svg>','step250',(op==='prev'?'Previous':'Next')+' wall. Selected '+location);
 const actions=wallNames250.map((name,i)=>{
  if(target>=0&&target!==i)return '';
  const title=(target===i?'Recall ':posts[i]?'Move ':'Post ')+name;
  const from=target===i?'On duty':posts[i]?'From '+compass(posts[i]):'Ready';
  return btn('front16:wall-'+(target===i?'recall':'post')+'-'+i,'<b>'+title+'</b><small>'+from+'</small>','shift250');
 }).join('');
 panel('Wall guards','shield','<section class="wall250" data-wall="'+index+'"><div class="plan250">'+svg+'</div>'+
  '<div class="duty250"><div class="pick250">'+nav('prev','M15 5L8 12L15 19')+'<strong>'+label+'</strong>'+nav('next','M9 5L16 12L9 19')+'</div>'+
  '<div class="reach250">'+icon('sword')+'8 base damage inside the ring</div><div class="posts250">'+actions+'</div></div></section>',false);
 const controls=modal.querySelector('.wall250');
 controls.selected=b;
 if(walls.length===1){
  for(const step of controls.querySelectorAll('.step250'))step.disabled=true;
 }
 const chart=controls.querySelector('.plan250 svg');
 chart.addEventListener('click',e=>{
  if(!chart.isConnected)return;
  const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(chart.getScreenCTM().inverse());
  let near=26,n=null;
  for(const p of blocks){
   if(p.t!=='wall')continue;
   const d=Math.hypot(x(p)-point.x,y(p)-point.y);
   if(d<near){near=d;n=p}
  }
  if(n&&n!==b&&state.trim.includes(n))wallPanel250(state.trim.indexOf(n));
 });
}
function wallAction250(op){
 if(state.journey||state.front16||townEditor||placement||brush||modal.hidden)return;
 if(op==='wall-open'){
  if(!modal.querySelector('.wallDoor250'))return;
  const current=wallPosts250(state).find(Boolean);
  return wallPanel250(current?state.trim.indexOf(current):state.trim.findIndex(p=>isWall250(state,p)));
 }
 const panel=modal.querySelector('.wall250');
 if(!panel)return;
 const index=+panel.dataset.wall,b=state.trim[index];
 if(!isWall250(state,b)||b!==panel.selected)return;
 if(op==='wall-prev'||op==='wall-next'){
  const walls=state.trim.filter(p=>isWall250(state,p));
  const to=(walls.indexOf(b)+(op==='wall-next'?1:-1)+walls.length)%walls.length;
  wallPanel250(state.trim.indexOf(walls[to]));
  modal.querySelector('[data-do="front16:'+op+'"]').focus({preventScroll:true});
  return;
 }
 const match=/^wall-(post|recall)-([01])$/.exec(op);if(!match)return;
 const id=+match[2],posts=wallPosts250(state),assigned=posts.indexOf(b);
 if(match[1]==='post'?assigned!==-1:assigned!==id)return;
 posts[id]=assigned===-1?b:null;
 state.wall250=posts.map(p=>p?[p.x,p.z]:null);
 save();rebuild();screen();soundCue('gear');redrawScene();
 wallPanel250(index);
 modal.querySelector('.shift250').focus({preventScroll:true});
}
