'use strict';
// The six border markets share the courts' real envoys and pacts. Only victories move time.
const border13=[
 ['Elmholt','wood','The king’s deer ate the seed crop. Who may hunt the herd?', 'Marshals','Village archers','Deer tracks mark a new watch trail.','Smokehouses feed the sawyers.'],
 ['Rookfell','gold','A bandit queen offers her toll road for a pardon.','Scout riders','Caravan guild','Her riders guide our patrols.','Her toll buys insurance for every cart.'],
 ['Saltwick','food','A wreck blocks the fishing fleet. Where should its timbers go?','Breakwater','Fish market','A sheltered inlet hides the fleet.','Fishwives auction the salvage.'],
 ['Eelport','wood','A flood carried a frigate into the reed beds. Refit it for whom?','River wardens','Barge crews','No raider passes the reed beds.','Houseboats carry timber upriver.'],
 ['Firescar','stone','A mason hears digging below the quarry. Who takes the tunnel?','Sappers','Stonecutters','The sappers lay a false trail.','Carvers reopen the buried face.'],
 ['Bronzegate','gold','The last bell founder is going deaf. What will be his final cast?','Warning bell','Mint press','Every tower hears the deep bronze.','A new coin bears the founder’s mark.']
];
const congress13=[
 ['Ash at the ford','The village archers caught Yara burning a deed. Her father stole the ford.','Restore the deed','Make a free road','The old families guard every new holding.','Pilgrims may cross without a toll.','+1 guard on capture','−3 food to claim'],
 ['The salt debt','Dessa’s last ship returns with a ledger of children pledged for salt.','Sink the ledger','Tax the fleet','Ferry families carry our letters in secret.','Every captain buys back a family’s debt.','−2 per exchange','+3 per exchange'],
 ['A hollow crown','Cato’s ceremonial crown holds ore from the enemy mines.','Melt the crown','Seal the mine','All six towns share the new alloy.','The watch trains in the sealed shaft.','−2 steel per upgrade','+2 guard when repairing']
];
const marchProof13=[
 ['land:0','wild:wood'],['land:15','wild:frost'],['land:6','wild:coast'],
 ['land:14','wild:marsh'],['land:9','wild:hollow'],['land:12','wild:ember']
];
const marchNames13=['Kestrel','Myr','Vespin','Highkeep'],marchColor13=['#f29c65','#55dacb','#bba7ff','#ffdc70'];
const marchGoods13=['wood','stone','food','gold'];
function newMarch13(){
 return {turn:0,seq:0,seals:0,sold:false,recent:[],owner:[0,0,1,1,2,2],guard:[0,0,0,0,0,0],
  path:[0,0,0,0,0,0],rank:[0,0,0,0,0,0],proofs:[0,0,0,0,0,0],ruling:[0,0,0],compact:false};
}
function validCouncil13(s){
 const c=s?.council13;
 if(c===undefined)return true;
 const int=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
 const yieldLimit=Array.isArray(s.works13?.levels)&&guildGift13(s,2)?3:2;
 const list=(v,n,max)=>Array.isArray(v)&&v.length===n&&v.every(k=>int(k,max));
 if(!c||typeof c!=='object'||Array.isArray(c)||s.chapter<2||!int(c.turn,1e8)||!int(c.seq,1e9)||!int(c.seals,Math.min(18,c.turn*yieldLimit))||
  !list(c.owner,6,3)||!list(c.guard,6,8)||!list(c.path,6,2)||!list(c.rank,6,3)||!list(c.ruling,3,2)||
  !Array.isArray(c.recent)||c.recent.length!==Math.min(c.turn,3)||new Set(c.recent).size!==c.recent.length||
  c.recent.some(k=>typeof k!=='string'||!Object.hasOwn(trailTable,k))||typeof c.sold!=='boolean'||typeof c.compact!=='boolean')return false;
 if(!list(c.proofs,6,1)||c.owner.some((h,i)=>(h===3)!==!!c.guard[i]||!!c.path[i]!==!!c.rank[i]||
  c.rank[i]===3&&!c.proofs[i]||c.proofs[i]&&!c.path[i]))return false;
 if(c.ruling.some((v,h)=>v&&(c.rank[h*2]<2||c.rank[h*2+1]<2)))return false;
 if(c.compact&&(c.owner.includes(0)||c.owner.includes(1)||c.owner.includes(2)||c.rank.includes(0)||c.rank.some(n=>n!==3)||c.ruling.includes(0)))return false;
 return c.owner.filter(i=>i===3).length+c.seals+c.rank.reduce((a,b)=>a+b*(b+1)/2,0)<=c.turn*yieldLimit;
}
function councilInit13(s){
 if(!validCouncil13(s))delete s.council13;
 return s.council13;
}
const marchAlly13=(s,h)=>s.realms5?.peers[h]?.pact===true;
const marchHouse13=(c,i)=>c.owner[i]===3?i>>1:c.owner[i];
const hold13=c=>c.owner.filter(h=>h===3).length;
const allMarch13=c=>c.ruling.every(Boolean)&&hold13(c)===6&&c.rank.every(n=>n===3);
function councilTown13(s){
 const c=s.council13;
 return !c?'Trade & treaties':c.compact?'Six free towns':hold13(c)+'/6 towns · '+c.seals+' seals';
}
function attackMarch13(s,c){
 if(c.compact||(c.turn+1)%3)return null;
 const step=(c.turn+1)/3,house=(step+Math.floor(step/3))%3;
 const targets=c.owner.map((o,i)=>i).filter(i=>c.owner[i]!==house&&(c.owner[i]!==3||!marchAlly13(s,house)));
 if(!targets.length)return null;
 const order=i=>((i>>1)===house?8:0)+(c.owner[i]===3&&s.realms5?.peers[house].trust<0?6:0)+(i+step)%6;
 const i=targets.sort((a,b)=>order(b)-order(a))[0];
 return {house,i};
}
function councilReturn13(s,j,win){
 const c=s.council13;
 if(!c||!win||!j||j.road||j.hp<=0||j.settledMarch13||c.turn>=1e8)return '';
 const key=trailKey(j);
 if(!Object.hasOwn(trailTable,key))return '';
 const proof=c.path.findIndex((p,i)=>p&&!c.proofs[i]&&marchProof13[i][p-1]===key);
 const signed=proof<0?'':border13[proof][0]+' · Charter sealed';
 if(proof>=0)c.proofs[proof]=1;
 if(c.recent.includes(key))return signed;
 j.settledMarch13=true;
 const next=attackMarch13(s,c);
 const bonus=(trailTable[key][1]>=3||j.tier>=3?2:1)+(j.expanse!=null&&typeof guildGift13==='function'&&guildGift13(s,2)?1:0);
 const add=Math.min(18-c.seals,bonus);
 c.recent.unshift(key);if(c.recent.length>3)c.recent.pop();
 c.turn++;c.seq++;c.seals+=add;c.sold=false;
 let event=add?'Trade restored · March seals +'+add:'March market open';
 if(next){
  const {house,i}=next,own=c.owner[i]===3;
  if(own&&(s.siege14?.flags&(65<<i))){
   const flags=s.siege14.flags&(65<<i);
   s.siege14.flags^=flags&-flags;
   return (signed?signed+' · ':'')+border13[i][0]+' · Raid blocked'+(add?' · +'+add+' seals':'');
  }
  if(own)c.guard[i]--;
  if(!c.guard[i])c.owner[i]=house;
  event=border13[i][0]+(c.guard[i]?' held · '+c.guard[i]+' guard':' → '+marchNames13[house])+(add?' · +'+add+' seals':'');
 }
 return signed?signed+' · '+event:event;
}
function marketOffer13(s,c,i){
 const out=border13[i][1],pool=marchGoods13.filter(k=>k!==out);
 const ask=pool[(c.turn+i+c.owner[i]+Math.floor(c.turn/4))%3];
 const owns=c.owner[i]===3,ally=marchAlly13(s,marchHouse13(c,i));
 const askCount=14+(out==='gold'?4:0)-(ask==='gold'?4:0)-2*Number(owns||ally)-2*Number(c.ruling[1]===1);
 const giveCount=(out==='gold'?6:10)+(owns?c.rank[i]*(c.path[i]===2?3:1):0)+2*Number(ally)+3*Number(c.ruling[1]===2);
 return {ask,out,askCount,giveCount};
}
function marchOrder13(s,c,i,op){
 const mine=c.owner[i]===3,h=marchHouse13(c,i),ally=marchAlly13(s,h),level=c.rank[i],rank=level+1;
 const room=lvl(s,'keep');
 const order=(caption,seals,cost,need=1)=>({caption,seals,cost,need,ready:room>=need&&seals<=c.seals&&canPay(s,cost)});
 if(op==='claim'&&!mine){
  const n=hold13(c),need=level?1:1+Math.floor(n/2);
  return order(ally?'Charter':'Capture',level?1:1+Math.floor(n/2),ally?{gold:7+n*2}:{food:11+n*3-3*Number(c.ruling[0]===2)},need);
 }
 if(op==='repair'&&mine&&!c.compact&&c.guard[i]<8)return order('Reinforce',1,{stone:9});
 if(op==='raise'&&mine&&rank<=3&&(rank<3||c.proofs[i])){
  const cost={wood:14*rank,stone:11*rank,gold:6*rank};
  if(rank>1)cost.steel=rank*3-2*Number(c.ruling[2]===1);
  return order(level?'Upgrade':'Found',rank,cost,[1,3,5][level]);
 }
 if(op==='congress'&&!c.ruling[h]&&[2*h,2*h+1].every(k=>c.owner[k]===3&&c.rank[k]>=2))return order('Ratify',2,{gold:28},3);
 if(op==='compact'&&allMarch13(c)&&!c.compact)return order('Crown six free towns',6,{gold:80,steel:20},6);
 if(op==='reserve'&&c.compact)return order('Import 3 starsteel',4,{gold:34,stone:25},6);
}
function marchDo13(s,op,i,value,seq){
 const c=s.council13;
 if(!c||s.journey||s.chapter<2||!Number.isInteger(i)||!border13[i]||seq!==c.seq||c.seq>=1e9)return '';
 let result='';
 if(op==='trade'){
  const {ask,out,askCount,giveCount}=marketOffer13(s,c,i);
  if(c.sold||!pay(s,{[ask]:askCount}))return '';
  give(s,{[out]:giveCount});c.sold=true;
  result=border13[i][0]+' · -'+askCount+' '+ask+' · +'+giveCount+' '+out;
 }else if(op==='envoy'){
  const h=i>>1;
  if(s.realms5?.peers[h].pact)return '';
  result=realmAction5(s,'envoy',h,0,s.realms5?.seq||0);
  if(!result)return '';
 }else{
  const a=marchOrder13(s,c,i,op);
  if(!a||!a.ready||((op==='raise'&&!c.path[i]||op==='congress')&&![1,2].includes(value))||!pay(s,a.cost))return '';
  c.seals-=a.seals;
  const h=marchHouse13(c,i),name=border13[i][0];
  if(op==='claim'){
   c.owner[i]=3;c.guard[i]=2+Number(c.ruling[0]===1)+(c.path[i]===1?c.rank[i]:0);
   result=name+' · '+(a.caption==='Charter'?'Chartered':'Captured');
  }else if(op==='repair'){
   c.guard[i]=Math.min(8,c.guard[i]+2+2*Number(c.ruling[2]===2));result=name+' · '+c.guard[i]+' guard';
  }else if(op==='raise'){
   c.rank[i]++;if(!c.path[i])c.path[i]=value;
   if(c.path[i]===1)c.guard[i]=Math.min(8,c.guard[i]+2);
   result=name+' · '+border13[i][2+c.path[i]]+' '+c.rank[i];
  }else if(op==='congress'){
   c.ruling[h]=value;result=congress13[h][1+value]+' · '+congress13[h][5+value];
  }else if(op==='compact'){
   c.compact=true;result='Free towns · No more invasions';
  }else if(op==='reserve'){
   s.steel+=3;result='Free towns · +3 starsteel';
  }
 }
 c.seq++;
 if(op!=='envoy')recordDeed(s,result);
 return result;
}

// A single scroll surface keeps the same destination selected while comparing offers.
let marchView13=null;
const marchButton13=(cmd,label,cls='',off=false,aria='')=>btn('council13:'+cmd,label,cls,aria,off);
function seal13(n){
 return '<span class="c13seal"><svg viewBox="0 0 28 32" aria-hidden="true"><path d="M6 19 4 31 12 26 17 32 22 19" fill="#d23b39"/><circle cx="14" cy="13" r="11" fill="#b84533" stroke="#ffc575" stroke-width="2"/><path d="m14 5 6 8-6 7-6-7Z" fill="#ffcc78" stroke="#822425"/></svg>'+n+'</span>';
}
function marchMap13(s,c,focus){
 const river='M160 -10 Q98 6 135 36 T123 83 Q65 125 111 145 T139 205';
 const svg='<svg viewBox="0 0 340 188" preserveAspectRatio="none" aria-hidden="true"><path fill="#284d48" d="M0 0H340V188H0Z"/>'+
  '<path fill="#466c51" d="M0 0H145L112 47 149 80 76 140 0 125Z"/><path fill="#365c51" d="M0 105 165 68 340 126V188H0Z"/>'+
  '<path fill="#625956" d="M240 0 211 42 240 93 340 126V0Z"/>'+
  '<g fill="#1c3d38" stroke="#8aaa7b" stroke-width=".6">'+Array.from({length:39},(_,k)=>'<path transform="translate('+(k*67%299)+' '+(k*37%176)+')" d="M0 12 5 0 10 12 7 12 12 18H-2L3 12Z"/>').join('')+'</g>'+
  '<g stroke="#e0c8a5" fill="#918780">'+[212,239,272,300,320].map((x,k)=>'<path transform="translate('+x+' '+(k*37%123)+')" d="M0 47 24 1 48 47 21 19Z"/>').join('')+'</g>'+
  '<g fill="none"><path stroke="#a9c2a7" stroke-width="15" d="'+river+'"/><path stroke="#358eaa" stroke-width="11" d="'+river+'"/>'+
  '<path stroke="#ffe4b6" stroke-width="2" stroke-dasharray="4 4" d="M45 47 65 132 163 43 265 145 294 40 163 43 45 47 M65 132 169 145 265 145"/></g></svg>';
 const next=attackMarch13(s,c);
 const pins=border13.map(([name,out],i)=>{
  const owner=c.owner[i],hue=marchColor13[owner],n=c.rank[i];
  const badge='<svg viewBox="0 0 72 57" aria-hidden="true"><ellipse cx="36" cy="51" rx="32" ry="5" fill="#192c2a99"/>'+
   '<path d="M35 33V2" stroke="#452c24" stroke-width="3"/><path fill="'+hue+'" stroke="#553329" d="M35 2H62L56 8 62 14H35Z"/>'+
   '<path fill="#ccac81" stroke="#482d26" stroke-width="1.8" d="M16 51V27H29V18H43V27H56V51Z"/>'+
   '<path fill="'+hue+'" stroke="#4c372b" stroke-width="1.6" d="M9 31 21 16 32 31ZM40 31 51 16 63 31ZM24 19 35 7 48 19Z"/>'+
   '<path d="M19 36h4v6h-4zM49 36h4v6h-4zM30 51V40Q36 32 42 40V51" fill="#382932"/>'+
   (n?'<path stroke="#5d3c30" stroke-width="1.5" fill="#ffda6f" d="'+[0,1,2].slice(0,n).map(k=>'M'+(27+7*k)+' 27l3-4 3 4-3 4Z').join('')+'"/>':'')+'</svg>';
  return marchButton13('pick-'+i,badge+'<span>'+name+'</span>'+icon(out)+(next?.i===i?'<b>!</b>':''),'c13pin'+(i===focus?' active':''),false,name+', '+marchNames13[owner]+', '+out);
 }).join('');
 return '<div class="c13map">'+svg+pins+'</div>';
}
function marchBoard13(s,i,tab,confirm){
 const c=s.council13||newMarch13(),mine=c.owner[i]===3,h=i>>1,t=border13[i],rank=c.rank[i],path=c.path[i];
 const send=(op,k=0)=>op+'-'+i+'-'+k+'-'+c.seq;
 const a=attackMarch13(s,c);
 const forecast=a?marchNames13[a.house]+' → '+border13[a.i][0]+' next win':c.compact?'Free towns · Peace':hold13(c)+'/6 towns';
 const header='<div class="c13summary">'+icon(a?'sword':'crown')+(a?marchButton13('pick-'+a.i,forecast,'alert15'):'<b>'+forecast+'</b>')+seal13(c.seals+' / 18 seals')+'</div>'+marchMap13(s,c,i);
 const place='<div class="c13place"><strong>'+t[0]+'</strong><span style="color:'+marchColor13[c.owner[i]]+'">'+marchNames13[c.owner[i]]+'</span>'+(mine?icon('shield')+'Guard '+c.guard[i]:'')+'</div>';
 const tabs='<div class="c13tabs">'+['market','works','court'].map((v,k)=>marchButton13(v,icon(['gold','build','quest'][k])+['Trade','Town','Pact'][k],v===tab?'active':'')).join('')+'</div>';
 const status='<details class="c13info"><summary>Earn seals · Win on new roads</summary>Win away from your last three roads. Risk 3+ earns two seals. Each new win resets trade. Every third win a rival marches.'+
  (c.recent.length?'<small>Resting · '+c.recent.map(k=>routeInfo(k,s).name).join(' · ')+'</small>':'')+'</details>';
 const run=(op,a,k=0,caption=a.caption)=>marchButton13(send(op,k),caption,'c13go c13'+op,!a.ready);
 const prices=a=>'<div class="c13price">'+seal13(a.seals)+Object.entries(a.cost).map(([k,n])=>'<span class="'+(s[k]<n?'short':'')+'">'+icon(k)+(s[k]<n?s[k]+'/':'')+n+'</span>').join('')+
  (a.need>lvl(s,'keep')?'<b>Keep '+a.need+'</b>':'')+'</div>';
 const decree=(op,a,row,idx,branches)=>{
  const chosen=confirm?.op===op&&confirm.k;
  if(chosen)return '<strong>'+row[idx+chosen]+'</strong><p>'+row[idx+2+chosen]+'</p><small>'+branches[chosen-1]+' · Permanent</small>'+prices(a)+
   '<div class="c13pair">'+marchButton13(tab,'Back')+run(op,a,chosen,'Confirm')+'</div>';
  return '<p>'+row[idx]+'</p><div class="c13pair">'+branches.map((text,k)=>marchButton13('view-'+op+'-'+(k+1),'<span>'+row[idx+k+1]+'<small>'+text+'</small></span>')).join('')+'</div>'+prices(a);
 };
 let controls='';
 if(!s.council13){
  controls='<p>Practice here. Join to defend six towns and earn raid shields.</p>'+
   marchButton13('join',s.chapter<2?'Join towns · Finish chapter 2':'Join the border towns','c13go c13join',s.chapter<2);
 }else if(tab==='market'){
  const {ask,out,askCount,giveCount}=marketOffer13(s,c,i);
  controls='<div class="c13deal"><div><small>Give</small><b>'+icon(ask)+askCount+'</b><small>'+short(s[ask])+' → '+Math.max(0,s[ask]-askCount)+'</small></div><strong>→</strong><div><small>Get</small><b>'+icon(out)+giveCount+'</b><small>'+short(s[out])+' → '+(s[out]+giveCount)+'</small></div></div>'+
   marchButton13(send('trade'),c.sold?'Traded · Win on a new road':s[ask]<askCount?'Need '+(askCount-s[ask])+' '+ask:'Exchange once','c13go c13trade',c.sold||s[ask]<askCount,'Exchange '+askCount+' '+ask+' for '+giveCount+' '+out)+
   '<small>One trade across all towns per new win.</small>';
 }else if(tab==='works'){
  const claim=marchOrder13(s,c,i,'claim'),raise=marchOrder13(s,c,i,'raise'),repair=marchOrder13(s,c,i,'repair');
  if(claim)controls='<p>'+(marchAlly13(s,c.owner[i])?'Your ally grants a peaceful charter.':'Take this post for Highkeep.')+(rank?' Its workshops stay intact.':'')+'</p>'+prices(claim)+run('claim',claim,0,claim.seals>c.seals?'Need '+(claim.seals-c.seals)+' seal(s)':claim.need>lvl(s,'keep')?'Need Highkeep '+claim.need:!claim.ready?'Need '+Object.entries(claim.cost).filter(([k,n])=>s[k]<n).map(([k,n])=>(n-s[k])+' '+k).join(', '):(claim.caption==='Capture'?'Claim':claim.caption)+' · '+claim.seals+' seal'+(claim.seals===1?'':'s')+' · '+(2+Number(c.ruling[0]===1)+(path===1?rank:0))+' guard');
  else if(!rank)controls=decree('raise',raise,t,2,['+2 guard','+3 export']);
  else controls='<strong>'+t[2+path]+' · Town '+rank+(rank<3?' → '+(rank+1):'/3')+'</strong><small>'+t[4+path]+'</small>'+
   (rank===2&&!c.proofs[i]?'<b>Rank 3 · Win in '+routeInfo(marchProof13[i][path-1],s).name+'</b>':'')+
   (raise?prices(raise)+run('raise',raise,0,path===1?'Upgrade · +2 guard':'Upgrade · +3 export'):rank===3?'<small>Fully built</small>':'');
  if(repair&&!confirm)controls+=marchButton13(send('repair'),icon('shield')+'+'+Math.min(8-c.guard[i],c.ruling[2]===2?4:2)+' guard '+seal13(1)+icon('stone')+'9','c13repair',!repair.ready);
 }else{
  const court=congress13[h],peer=s.realms5?.peers[h],ally=peer?.pact,orders=s.realms5?.orders??3;
  const congress=marchOrder13(s,c,i,'congress'),compact=marchOrder13(s,c,i,'compact'),reserve=marchOrder13(s,c,i,'reserve');
  controls='<strong>'+marchNames13[h]+' · '+(ally?'Ally':(peer?.trust||0)<0?'At war':'Trust '+(peer?.trust||0))+'</strong>'+
   (ally?'<small>Will not raid your towns. Better rates.</small>':marchButton13(send('envoy'),!orders?'Win to restore orders':((peer?.trust||0)>=2?'Sign alliance':'Send envoy · +2 trust')+' · '+orders+' orders left','c13go c13envoy',!orders));
  if(c.ruling[h]){
   controls+='<p>'+court[3+c.ruling[h]]+'</p><small>'+court[5+c.ruling[h]]+'</small>';
  }else{
   controls+='<b>'+court[0]+'</b>'+(congress?decree('congress',congress,court,1,court.slice(6)):'<small>Hold '+border13[h*2][0]+' and '+border13[h*2+1][0]+' at rank 2.</small>');
  }
  if(compact)controls+='<small>End raids · Open starsteel imports</small>'+prices(compact)+run('compact',compact);
  else if(reserve)controls+=prices(reserve)+run('reserve',reserve);
  else if(!confirm)controls+='<small>Peace · Rule all three disputes and hold six rank 3 towns.</small>';
 }
 return '<section class="c13board">'+header+(s.council13?place+frontDoor16(s,i)+siegeEntry14(s,i)+tabs:frontDoor16(s,i))+'<div class="c13controls">'+controls+'</div>'+(s.council13?status:'')+'</section>';
}
function council13(i=0,tab='market',confirm=null){
 if(state.journey)return;
 const card=modal.querySelector('.c13board')?.closest('.card'),scroll=card?.scrollTop||0;
 panel('Border towns','crown',marchBoard13(state,i,tab,confirm),false);
 modal.firstElementChild.classList.add('c13card');
 modal.firstElementChild.scrollTop=scroll;
 marchView13={i,tab,confirm,s:state};
}
function councilAction13(cmd){
 if(state.journey)return;
 if(cmd==='open')return council13();
 if(marchView13?.s!==state||!modal.querySelector('.c13board'))return;
 const {i,tab,confirm}=marchView13;
 if(/^pick-[0-5]$/.test(cmd))return council13(+cmd.slice(-1),tab);
 if(cmd==='join'&&state.chapter>=2&&!state.council13){
  state.council13=newMarch13();save();return council13(i);
 }
 if(!state.council13)return;
 if(['market','court','works'].includes(cmd))return council13(i,cmd);
 if(/^view-(raise|congress)-[12]$/.test(cmd))return council13(i,tab,{op:cmd.split('-')[1],k:+cmd.slice(-1)});
 const m=/^(trade|envoy|claim|repair|raise|congress|compact|reserve)-([0-5])-([012])-(\d+)$/.exec(cmd);
 if(!m||+m[2]!==i||+m[3]&&(confirm?.op!==m[1]||confirm.k!==+m[3]))return;
 const msg=marchDo13(state,m[1],i,+m[3],+m[4]);
 if(msg){
  save();rebuild();screen();council13(i,tab);soundCue('gear');toast(msg);
 }
}
function mountMarch13(s){
 const c=s.council13;
 if(!c||s.journey||!hold13(c))return;
 const m=s.town.find(b=>b.t==='market');
 if(!m)return;
 const g=new T.Group();
 for(let k=0;k<6;k++){
  if(c.owner[k]!==3)continue;
  const x=(k-2.5)*.45,hue=c.compact?0xffd150:[0xe77137,0x25bf9b,0xa87bd8][k>>1];
  box3(g,0x59371d,x,1.12,1.68,.055,2.24,.055);
  box3(g,hue,x,1.91,1.7,.365,.62,.06);
  for(let n=0;n<c.rank[k];n++)box3(g,0xffdf91,x,2.09-.17*n,1.745,.1,.1,.026).rotation.z=.785;
 }
 const obj=bake(g,false);obj.position.set(m.x,0,m.z);obj.rotation.y=(m.turn||0)*Math.PI/2;
 obj.name='March banners';root3.add(obj);cityScenery.push(obj);
}

