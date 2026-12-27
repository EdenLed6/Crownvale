'use strict';
// All four trades level independently. A seal changes benefits, never earned marks.
const guilds8=[
 ['build','Mason','Build +3 · Upgrade +4','Wood refund up to'],
 ['gold','Merchant','Ship goods +4','Extra gold per shipment'],
 ['map','Scout','Map 75% and win +3','Faster trips on horseback'],
 ['sword','Warden','Win a fight and return victorious +2','Extra maximum health']
];
const thresholds8=[0,6,16,32,54,82,120,172,238,322,430,570,750];
const newPaths8=()=>({active:-1,points:[0,0,0,0],freight:0,ready:true,recent:[],notes:[]});
const pathRank8=(s,i)=>thresholds8.filter(t=>t<=(s.paths8?.points[i]||0)).length-1;
const pathBoon8=(s,i)=>s.paths8?.active===i?[1,1,6,4][i]+[1,1,2,2][i]*pathRank8(s,i):0;
function validPaths8(s){
 const p=s.paths8,integer=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
 return p===undefined||!!p&&integer(p.active,-1,3)&&Array.isArray(p.points)&&p.points.length===4&&p.points.every(n=>integer(n,0,750))&&
 integer(p.freight,0,1e7)&&typeof p.ready==='boolean'&&Array.isArray(p.recent)&&p.recent.length<=5&&p.recent.every(k=>typeof k==='string'&&Object.hasOwn(trailTable,k))&&
 Array.isArray(p.notes)&&p.notes.length<=48&&p.notes.every(a=>Array.isArray(a)&&a.length===3&&integer(a[0],0,Number.MAX_SAFE_INTEGER)&&integer(a[1],0,2)&&integer(a[2],-1,3));
}
function takePath8(s,i){
 if(s.journey||!Number.isInteger(i)||!guilds8[i])return false;
 (s.paths8??=newPaths8()).active=i;return true;
}
function mark8(s,i,n){
 const p=s.paths8??=newPaths8(),before=pathRank8(s,i),old=p.points[i];
 p.points[i]=Math.min(750,old+n);
 const up=pathRank8(s,i)>before;
 if(up){s.xp+=30;s.domain.ink+=1}
 return p.points[i]===old?'':icon(guilds8[i][0])+' +'+(p.points[i]-old)+(up?' ★ +30 XP +1 ink':'');
}
function construction8(s,b,raised){
 const rebate=Math.min(pathBoon8(s,0),Math.floor(price(b.t,b.l-1).wood/3));
 s.wood+=rebate;
 mark8(s,0,(raised?4:3)+(districtAt(b.x,b.z)?2:0));
 s.paths8.ready=true;
}
function ship8(s,i){
 const p=s.paths8||newPaths8();
 if(s.journey||!p.ready||!lvl(s,'market')||p.freight>=1e7||p.freight%3!==i||!pay(s,{[goods[i]]:20}))return false;
 s.paths8=p;s.gold+=8+pathBoon8(s,1);p.freight++;p.ready=false;mark8(s,1,4);
 return true;
}
function pathReturn8(s,j,fell){
 if(s.journey!==j||j.paidPath8||!j.cleared||fell||!(j.hp>0))return '';
 const key=trailKey(j);
 if(!Object.hasOwn(trailTable,key))return '';
 j.paidPath8=true;
 const p=s.paths8??=newPaths8(),novel=!p.recent.includes(key),paid=[];
 p.ready=true;p.recent=[key,...p.recent].slice(0,5);
 const mapped=j.wild&&j.fog?exploration(j)>=75:j.rooms&&visited(j)>=Math.ceil(Object.keys(j.rooms).length*.75);
 if(mapped)paid.push(mark8(s,2,novel?5:3));
 if(j.kills>0)paid.push(mark8(s,3,novel?4:2));
 if(!paid.some(Boolean))return '';
 return '<p class="earned8">'+paid.filter(Boolean).join(' · ')+(novel?' · New ground':'')+'</p>';
}
function pathsView8(s,i){
 const p=s.paths8||newPaths8(),rank=pathRank8(s,i),next=thresholds8[rank+1],g=guilds8[i];
 const bonus=[1+rank,1+rank,6+rank*2,4+rank*2][i];
 const tab=(v,k)=>'<button data-path8="'+k+'" aria-pressed="'+(i===k)+'">'+icon(v[0])+v[1]+'<b>'+(p.active===k?'✓ ':'')+pathRank8(s,k)+'</b></button>';
 const freight=p.freight%3;
 return '<div class="pathTabs8">'+guilds8.map(tab).join('')+'</div><div class="bar8"><strong>'+g[1]+' · Rank '+rank+'/12</strong><b>'+(next?(next-p.points[i])+' marks left':'Master')+'</b></div>'+
 meter(next?p.points[i]-thresholds8[rank]:1,next?next-thresholds8[rank]:1)+
 '<small>'+g[2]+(i===0?' · Outer ward +2':i>=2?' · New route +2 <span aria-label="Last five routes">'+Array.from({length:5},(_,n)=>p.recent[n]?'●':'○').join(' ')+'</span>':'')+'</small>'+
 '<button data-take8 aria-pressed="'+(p.active===i)+'" '+(p.active===i?'disabled':'')+'>'+(p.active===i?'✓ Active':'Activate free')+' · '+g[3]+' +'+bonus+(i===2?'%':'')+'</button>'+
 '<small>Switch freely · Rank up +30 XP '+glyph('ink')+'1</small>'+
 (i===1?'<button data-ship8="'+freight+'" '+(!lvl(s,'market')||!p.ready||s[goods[freight]]<20?'disabled':'')+'>'+(!lvl(s,'market')?'Build a Bazaar':!p.ready?'✓ Sold · Restock on build, upgrade or win':'Sell now · '+icon(goods[freight])+'20 → '+icon('gold')+(8+pathBoon8(s,1))+' · +'+Math.min(4,750-p.points[1])+' marks')+'</button>':'');
}
function mountPaths8(parent){
 const box=document.createElement('details');box.className='paths8';
 parent.querySelector('.wards7').before(box);
 let i=Math.max(0,state.paths8?.active??0);
 function draw(){
  const k=state.paths8?.active??-1;
  box.innerHTML='<summary>'+icon(k<0?'helm':guilds8[k][0])+'Professions</summary><section><div class="seal9">'+(k<0?'All professions earn marks':'✓ Bonus · '+guilds8[k][1])+'</div>'+pathsView8(state,i)+'</section>';
 }
 draw();
 box.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b?.isConnected||b.disabled||!box.open||state.journey)return;
  if(b.hasAttribute('data-path8'))i=+b.dataset.path8;
  else{
   if(!(b.hasAttribute('data-take8')?takePath8(state,i):ship8(state,+b.dataset.ship8)))return;
   save();screen();soundCue('seal7');
   if(b.hasAttribute('data-ship8')){
    const card=box.closest('.card'),top=card.scrollTop;
    const filter=card.querySelector('.hallFilter .active')?.dataset.do.split(':')[1];
    upgrades(filter);
    modal.querySelector('.paths8 summary').click();
    modal.querySelector('[data-path8="1"]').click();
    modal.querySelector('.card').scrollTop=top;
    return;
   }
  }
  draw();
 });
}
const diaryLabels8=['Repetitive','Steady','One more'];
function diary8(s){
 const h=Math.floor((s.activeMs||0)/3600000),next=[2,10,40,100,200,320].find(n=>n>h);
 const notes=s.paths8?.notes||[],last=notes.at(-1);
 return '<details class="diary8"><summary>'+icon('quest')+' Play diary · '+h+'h played'+'</summary><section><small>How did this session feel? · Saved offline</small><div>'+diaryLabels8.map((v,i)=>'<button data-note8="'+i+'">'+v+'</button>').join('')+'</div><output aria-live="polite">'+(last?'Saved · '+diaryLabels8[last[1]]:'')+'</output>'+(typeof reflection190==='function'?reflection190(s):'')+notes.slice(-6).reverse().map(([m,v,i])=>'<small>'+Math.floor(m/60)+'h '+m%60+'m · '+(guilds8[i]?.[1]||'Free')+' · '+diaryLabels8[v]+'</small>').join('')+'</section></details>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-note8]'),box=b?.closest('.diary8');
 if(!box?.open||!modal.contains(box)||state.journey)return;
 const p=state.paths8??=newPaths8(),m=Math.floor((state.activeMs||0)/60000);
 if(p.notes.at(-1)?.[0]===m)p.notes.pop();
 p.notes.push([m,+b.dataset.note8,p.active]);p.notes=p.notes.slice(-48);if(typeof reflect190==='function')reflect190(state,+b.dataset.note8);save();
 box.outerHTML=diary8(state);modal.querySelector('.diary8').open=true;
});
