'use strict';
// Neighborhoods use the same seven-tile radius as district pairs. A producer must
// serve both partners. A second shop never doubles the same delivery.
const streets209=[
 [1,2,'granary','The last cart','Bread for families','food','Sell at dawn','gold'],
 [0,1,'mill','Royal timber','Mend the gate','wood','Build ovens','food'],
 [2,3,'stable','The empty stable','Bring in silk','gold','Bring in oats','food'],
 [4,6,'mill','One furnace','Hammer braces','wood','Fire bricks','stone'],
 [5,1,'garden','Honey shortage','Make salves','food','Sell cakes','gold'],
 [7,0,'house','The flooded vault','Dry old maps','wood','Raise a dam','stone'],
 [6,3,'granary','A cellar cave-in','Shore the roof','stone','Save barrels','food'],
 [4,5,'tower','A sealed well','Forge a pump','stone','Distil remedies','gold'],
 [2,7,'guild','Two buyers','Sell the atlas','gold','Print copies','wood'],
 [3,0,'barracks','A hungry patrol','Feed the inn','food','Stock the keep','stone'],
 [6,5,'farm','White clay','Shape tiles','stone','Glaze bowls','gold'],
 [7,4,'abbey','The old bell','Carve its name','wood','Cast a new one','stone']
].map(([a,b,boost,title,left,k,right,h])=>({a,b,boost,title,offers:[[a,left,k],[b,right,h]]}));
function validCity209(s){
 const d=s.fair209;
 if(d===undefined)return true;
 return !!d&&Number.isInteger(d.pick)&&Array.isArray(d.rows)&&d.rows.length===streets209.length&&!!d.rows[d.pick]&&
  d.rows.every(r=>r===null||!!r&&[1,2].includes(r.side)&&[0,1,2,3].includes(r.won)&&Array.isArray(r.visits)&&
   r.visits.length<=3&&new Set(r.visits).size===r.visits.length&&r.visits.every(k=>typeof k==='string'&&/^(land|zone|wild):/.test(k)&&Object.hasOwn(trailTable,k))&&
   (r.visits.length<3||!!(r.won&r.side)));
}
function link209(s,index){
 const r=streets209[index],near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)<=7;
 const list=t=>s.town.filter(b=>b.t===t&&b.l>0),left=list(people190[r.a].site),right=list(people190[r.b].site),supply=list(r.boost);
 let pair=null;
 for(const a of left)for(const b of right)if(near(a,b)){
  const boost=supply.find(c=>near(a,c)&&near(b,c));
  if(boost)return {a,b,boost};
  pair??={a,b};
 }
 return pair;
}
function bid209(s,i,side){
 if(s.journey||!Number.isInteger(i)||!streets209[i]||![1,2].includes(side)||!link209(s,i))return false;
 const d=s.fair209??={pick:i,rows:streets209.map(()=>null)};
 const row=d.rows[i];
 if(row&&row.visits.length<3){
  if(side!==row.side||d.pick===i)return false;
 }else d.rows[i]={side,won:row?.won||0,visits:[]};
 d.pick=i;
 return true;
}
function rate209(s,i,side,link){
 const [resident,,item]=streets209[i].offers[side-1],bond=s.citizens190?.[resident]?.vows.length||0;
 const plus=Number(!!link?.boost)+Number(bond>=2)+Number(s.fair209?.rows[i]?.won===3);
 return {item,n:(item==='gold'?1:2)+plus};
}
function shipment209(s,j,won){
 const d=s.fair209;
 if(!d||!won||!j?.cleared||!(j.hp>0)||j.fairPaid209||j.road||j.under43||j.deep6?.below||j.saga||j.trial||j.legend)return '';
 const i=d.pick,r=d.rows[i],k=trailKey(j);
 if(!Object.hasOwn(trailTable,k)||r.visits.length>=3)return '';
 const link=link209(s,i);
 if(!link)return '';
 j.fairPaid209=true;
 if(r.visits.includes(k))return '<p>Trade · Clear a different place ('+r.visits.length+'/3)</p>';
 const {item,n}=rate209(s,i,r.side,link);
 s[item]+=n;r.visits.push(k);
 const feast=r.visits.length===3;
 if(feast){
  r.won|=r.side;
  s.xp+=25;
 }
 return '<div class="haul174">'+icon(item)+'+'+n+' · '+(feast?'Fair at home · +25 XP':'Trade '+r.visits.length+'/3')+'</div>';
}
function fairCard209(s,i){
 const d=s.fair209,r=d?.rows[i],l=link209(s,i),def=streets209[i],picked=i===d?.pick;
 const rows=streets209.map((_,k)=>k).sort((a,b)=>Number(!!link209(s,b))-Number(!!link209(s,a)));
 const at=rows.indexOf(i),n=rows.length,ended=r?.visits.length===3,open=r&&!ended;
 const navigate=(dir,name,icon)=>btn('citizen190:fair-'+rows[(at+dir+n)%n]+'-0',icon,'leaf209',name);
 const title=ended?'Fair day':open?(picked&&l?'Street trade':'Trade paused'):'Street fairs';
 const chain=[def.a,def.b].map(id=>structures[people190[id].site][0]).join(' + ');
 const district=l?chain:chain+' within 7 tiles';
 const boost=structures[def.boost][0];
 const progress=r?.visits.length||0;
 const order=def.offers.map(([id,label],index)=>{
  const p=people190[id],side=index+1,{item,n}=rate209(s,i,side,l),chosen=r?.side===side,delivered=!!(r?.won&side);
  const blocked=!l||open&&(picked||!chosen);
  const lead=chosen&&open?(picked?(l?'Trading':'Paused'):'Resume'):delivered?'Again':p.name;
  const friend=s.citizens190?.[id]?.vows.length>=2?'♥ ':'';
  return btn('citizen190:fair-'+i+'-'+side,portrait190(s,p.site)+'<strong>'+friend+lead+'</strong><span>'+label+'</span><b>'+icon(item)+'+'+n+'</b>',
   'bid209'+(chosen&&open?' chosen':'')+(delivered?' stamp':''),p.name+' · '+label+' · '+n+' '+item,blocked);
 }).join('');
 const visited=r?.visits.map(k=>routeInfo(k,s).name).join(' · ')||'';
 const bond=r?.won===3?'Partners · +1 / win':r?.won?'Help both sides for +1 / win':'3 places · Fair +25 XP';
 return '<summary>'+glyph('gold')+'<span>'+title+'<small>'+(picked?def.title+' · '+progress+'/3':'Choose neighbors')+'</small></span><em>⌄</em></summary>'+
 '<div class="bids209"><div class="turn209">'+navigate(-1,'Previous district','‹')+'<span><small>'+ (at+1)+' / '+n+'</small>'+def.title+'</span>'+navigate(1,'Next district','›')+'</div>'+
 '<div class="map209'+(l?' linked':'')+'">'+glyph(l?'check':'lock')+'<span>'+district+'</span></div>'+
 '<strong>'+(open?'Win in 3 different places':ended?'Choose the next trade':'Choose one · Paid per win')+'</strong>'+
 '<div class="twins209">'+order+'</div>'+
 '<div class="chain209" aria-label="'+progress+' of 3">'+[0,1,2].map(j=>'<b class="'+(progress>j?'lit':'')+'">'+(progress>j?'✓':j+1)+'</b>').join('')+'</div>'+
 (visited?'<small>'+visited+'</small>':'')+
 '<strong>'+bond+'</strong><small>'+(l?.boost?'✓ '+boost+' · +1':boost+' within 7 of both · +1')+'</small>'+
 '<small>Dungeon, wild or surface wins</small></div>';
}
function fairDoor209(s,t){
 if(t!=='keep'&&t!=='market')return '';
 const i=s.fair209?.pick??Math.max(0,streets209.findIndex((_,k)=>!!link209(s,k)));
 return '<details class="fair209">'+fairCard209(s,i)+'</details>';
}
function fairAction209(arg){
 if(state.journey||modal.hidden||!/^fair-([0-9]|1[01])-[012]$/.test(arg))return;
 const details=modal.querySelector('.fair209[open]'),b=details?.querySelector('[data-do="citizen190:'+arg+'"]');
 if(!b||b.disabled)return;
 const [,id,a]=arg.split('-'),i=+id,side=+a;
 if(side){
  if(!bid209(state,i,side))return;
  save();rebuild();screen();soundCue('gear');
 }
 details.innerHTML=fairCard209(state,i);
 details.scrollIntoView({block:'nearest'});
}

// Use the existing walking grid once on rebuild. Blocked streets can suppress a
// procession without revoking the district bonus for nearby buildings.
function fairPath209(tile,start,end){
 const queue=[],from=new Map(),steps=new Map(),near=(p,b)=>Math.hypot(p.x-b.x,p.z-b.z);
 const r=start.t==='keep'?3:2;
 for(let i=0;i<4;i++){
  const a=((start.turn||0)+i)*Math.PI/2,p=tile(Math.round(start.x+r*Math.sin(a)),Math.round(start.z+r*Math.cos(a)));
  if(p&&['land','road'].includes(p.t)&&!from.has(p)){queue.push(p);from.set(p,null);steps.set(p,0)}
 }
 for(let i=0;i<queue.length&&i<240;i++){
  const p=queue[i],n=steps.get(p);
  if(n>=2&&near(p,end)<(end.t==='keep'?3.6:2.7)){
   const line=[];
   for(let t=p;t;t=from.get(t))line.unshift(t);
   return line;
  }
  if(n>=16)continue;
  for(const [x,z] of [[1,0],[0,1],[-1,0],[0,-1]]){
   const t=tile(p.x+x,p.z+z);
   if(t&&['land','road'].includes(t.t)&&!from.has(t)){
    from.set(t,p);steps.set(t,n+1);queue.push(t);
   }
  }
 }
 return null;
}
function fairLife209(s,tile){
 const d=s.fair209;
 if(!d)return null;
 const link=link209(s,d.pick);
 if(!link)return null;
 const r=d.rows[d.pick],def=streets209[d.pick],ends=[def.a,def.b];
 const tint=id=>parseInt(people190[id].hue.slice(1),16);
 return {ends,sites:[link.a,link.b],host:tint(ends[r.side-1]),bond:r.won===3,feast:r.visits.length===3,visits:r.visits.length,
  route:tile&&fairPath209(tile,link.a,link.b)};
}
function fairStage209(door,z,fair){
 const gold=0xffc552,red=0xad303c;
 for(const x of [-1,1]){
  box3(door,0x81502d,x,.95,z,.078,1.9,.078);
  box3(door,gold,x,2,z,.18,.18,.18).rotation.z=.785;
  if(fair.feast){
   box3(door,0xff8428,x,1.65,z+.09,.28,.37,.24);
   box3(door,0xffed90,x,1.65,z+.09,.31,.19,.27);
   box3(door,red,x,1.39,z+.08,.08,.12,.08);
  }
 }
 for(let i=-3;i<=3;i++){
  const x=i*.29,y=1.72+.19*x*x;
  box3(door,gold,x,y,z,.31,.04,.05).rotation.z=x*.37;
  const c=fair.feast?(i%2?red:gold):i+3<fair.visits?gold:fair.host;
  box3(door,c,x,y-.125,z,.185,.185,.065).rotation.z=.785;
 }
 if(fair.bond)box3(door,gold,0,1.93,z,.28,.28,.07).rotation.z=.785;
}
function fairDance209(actor,time,side,fair){
 const route=fair.route,len=route.length-1,phase=time%(len*2+6),back=phase>len+3;
 const at=back?Math.max(0,len*2+3-phase):Math.min(phase,len);
 const u=side?len-at:at,k=Math.min(len-1,Math.floor(u)),p=route[k],q=route[k+1],v=u-k;
 const rest=phase>=len&&!back||phase>=len*2+3;
 const wave=rest&&fair.feast?Math.abs(Math.sin(time*5))*.18:0;
 actor.position.set(p.x+(q.x-p.x)*v,p.y+(q.y-p.y)*v+wave,p.z+(q.z-p.z)*v);
 actor.rotation.y=Math.atan2(q.x-p.x,q.z-p.z)+(side?Math.PI:0);
 actor.translateX(-.24);
 if(back)actor.rotation.y+=Math.PI;
 if(rest&&fair.feast)actor.rotation.y+=Math.sin(4*time)*1.1;
 actor.userData.routine=rest?(fair.feast?'Dance':'Trade'):back?'Return':'Deliver';
 const leg=rest?0:Math.sin(time*10)*.59;
 actor.children[1].rotation.x=leg;actor.children[2].rotation.x=-leg;
 actor.children[0].rotation.x=rest?.15*Math.sin(4*time):0;
}

// The interior clock has two daylight and two evening shifts, driven by active
// play. Nobody misses a contract or loses production by leaving the game.
const shifts209=[
 ['Hear petitions','Inspect granaries','Approve bids','Seal decrees'],
 ['Knead dough','Serve bread','Feed neighbors','Bank the oven'],
 ['Mix pigments','Haggle','Fold silks','Count coins'],
 ['Light the hearth','Serve lunch','Tune the lute','Tell tales'],
 ['Stoke coals','Hammer steel','Temper blades','Sharpen tools'],
 ['Pick leaves','Mix tonics','Tend fevers','Dry herbs'],
 ['Split blocks','Cut arches','Polish stone','Mark orders'],
 ['Sort letters','Read reports','Copy maps','Study stars']
];
function shift209(s){return Math.floor((s.activeMs||0)/60000)%4}
function couple209(s,i){
 const d=s.fair209;
 if(!d)return '';
 const row=d.rows[d.pick],r=streets209[d.pick];
 if(i!==r.a&&i!==r.b||!link209(s,d.pick))return '';
 const partner=people190[i===r.a?r.b:r.a];
 const label=row.visits.length===3?'Feast with ':row.won===3?'Partner · ':'Trade with ';
 return label+partner.name;
}
function roomLight209(s,i){
 const shift=shift209(s),d=s.fair209;
 const fest=d?.rows[d.pick].visits.length===3&&couple209(s,i);
 if(fest)return '<path d="M0 8Q144 48 288 8" stroke="#592c28" stroke-width="4" fill="none"/>'+
  Array.from({length:11},(_,n)=>'<path d="M'+(n*26+4)+' '+(8+n*(10-n)*.78)+'h20l-10 18Z" fill="'+['#ffce55','#b52d36','#64b0a7'][n%3]+'"/>').join('');
 const light=['#ffc765','#fff7b8','#fc7656','#25254b'][shift];
 return '<path d="M0 0h288v152H0z" fill="'+light+'" opacity="'+(shift===3?.32:.12)+'"/>'+
  (shift===3?'<path fill="#fff5b3" d="M162 33l3 5 5 1-5 2-3 6-2-6-5-2 5-1zM132 23l1 4 4 1-4 2-1 4-2-4-4-2 4-1z"/>':'');
}
function shiftsPose209(actor,time,shift,i,rest,back){
 const trunk=actor.children[0],role=(i+shift)%4;
 actor.userData.shift209=shifts209[i][shift];
 trunk.rotation.z=0;
 if(!rest)return;
 const swing=Math.sin(time*(4+role));
 if(shift===3){trunk.rotation.x=.14;trunk.rotation.z=.12*swing;return}
 if(shift===2){actor.rotation.y+=swing*.56;trunk.rotation.z=swing*.12;return}
 if(back){trunk.rotation.x=.12+.27*Math.abs(swing);return}
 trunk.rotation.x=.1+.12*swing;
}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('toggle',event=>{
 const panel=event.target;
 if(panel.open&&panel.isConnected&&panel.classList.contains('fair209'))panel.scrollIntoView({block:'nearest'});
},true);

function fairPreview209(s,key,blocked){
 const d=s.fair209;
 if(!d||blocked||!/^(land|zone|wild):/.test(key))return '';
 const row=d.rows[d.pick];
 if(row.visits.length===3)return '';
 const pair=link209(s,d.pick);
 if(!pair)return '';
 const paid=row.visits.includes(key),{item,n}=rate209(s,d.pick,row.side,pair);
 const label=paid?'Delivered · Try another place':'Trade · '+place190(key)+' win · +'+n;
 return '<small class="offer209">'+(paid?glyph('check'):icon(item))+label+'<b>'+row.visits.length+'/3</b></small>';
}
