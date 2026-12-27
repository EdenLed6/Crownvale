'use strict';
// The shapes of the central valley and the eight purchases are defined by districtAt.
const wards7=['','north','east','south','west','heath','sunrise','wharf','cliff'];
const specialty8=[0,4,2,0,3,0,3,2,1];
const wardName7=i=>i?districts[wards7[i]][0]:'Old Town';
const wardColors7=[0x5d903e,0xad4242,0x287f9b,0x7a568f,0xda8330];
const trades7=[
 ['Orchard','food',['farm','granary','garden'],'Meals','food',0],
 ['Foundry','fire',['forge','mine','armory'],'Tools','ore',2],
 ['Harbor','map',['market','harbor','caravan'],'Freight','gold',3],
 ['School','quest',['academy','archive','abbey'],'Lessons','ink',1],
 ['Watch','shield',['tower','barracks','range'],'Patrol','stone',4]
];
const needs7=[['food','Supper',['farm','tavern','granary']],['heart','Care',['garden','infirmary','baths']],['shield','Safety',['tower','fortress','barracks']],['gold','Supplies',['market','caravan','harbor']],['quest','Lessons',['academy','archive','abbey']]];
const grantKinds7=[0,1,4,2,3];
const wardPlot7=(s,i)=>s.town.filter(b=>districtAt(b.x,b.z)===wards7[i]);
const wardOpen7=(s,i)=>i===0||s.districts.includes(wards7[i]);
const wardTrade7=s=>+(s.wards7?.lots.some(a=>a?.job===2&&a.folk>=3&&a.short===0)||false);
function validWards7(s){
 const w=s.wards7;
 if(s.master7!==undefined&&(!w||!Array.isArray(s.master7)||s.master7.length>10||!Array.isArray(s.hero?.bag)||new Set(s.master7).size!==s.master7.length||s.master7.some(n=>!Number.isInteger(n)||n<0||n>=10||!s.hero.bag.some(v=>v?.id===masterId7(n>>1,n%2)))))return false;
 if(w===undefined)return true;
 if(w?.colonies9!==undefined&&(typeof validColonies9!=='function'||!validColonies9(w)))return false;
 const inRange=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
 return !!w&&inRange(w.day,0,1e7)&&Array.isArray(w.lots)&&w.lots.length===9&&w.lots.some(Boolean)&&
  Array.isArray(w.stock)&&w.stock.length===5&&w.stock.every(n=>inRange(n,0,12))&&
  w.lots.every((a,i)=>a===null||!!a&&Array.isArray(s.districts)&&wardOpen7(s,i)&&inRange(a.job,0,4)&&inRange(a.folk,1,6)&&inRange(a.short,0,2)&&inRange(a.streak,0,2)&&inRange(a.since,0,w.day)&&inRange(a.star,0,3)&&a.folk<=1+w.day-a.since&&a.star<=Math.floor((w.day-a.since)/3)&&typeof a.aid==='boolean'&&(a.route===undefined||typeof a.route==='boolean')&&(!a.short||!a.streak));
}
function wardView7(s,i,job){
 const w=s.wards7,a=w?.lots[i],buildings=wardPlot7(s,i);
 const homes=buildings.filter(b=>['house','manor','keep'].includes(b.t));
 const cap=Math.min(6,homes.reduce((n,b)=>n+(b.t==='keep'?2:b.t==='manor'?3:1)+Math.floor(b.l/3),0));
 const trade=trades7[job],workshops=buildings.filter(b=>trade[2].includes(b.t));
 const near=workshops.find(b=>homes.some(h=>Math.hypot(h.x-b.x,h.z-b.z)<=7));
 const site=near||workshops[0],host=near?homes.find(h=>Math.hypot(h.x-near.x,h.z-near.z)<=7):homes[0]||site,local=!!near;
 const age=(w?.day||0)-(a?.since||0),need=(age+i+Math.floor(age/5))%5;
 const service=needs7[need],done=buildings.some(b=>service[2].includes(b.t));
 const active=!!site&&!!cap;
 const supply=!!(done||a?.aid),folk=Math.min(cap,a?.folk||1);
 const native=i>0&&specialty8[i]===job;
 const yieldAmount=1+Number(local)+Number(folk>=4)+Number(native);
 const output=active&&(supply||a?.route&&w.stock[grantKinds7[need]])?yieldAmount:0;
 return {host,site,cap,trade,need,service,done,supply,output,folk,local,active,yieldAmount,native};
}
function wardOrder7(s,i,op,k){
 if(s.journey||!Number.isInteger(i)||i<0||i>=9||!wardOpen7(s,i))return false;
 const w=s.wards7||{lots:Array(9).fill(null),stock:[0,0,0,0,0],day:0},a=w.lots[i];
 if(op==='start'){
  if(!Number.isInteger(k)||!trades7[k]||a?.job===k||a?.aid||!wardView7(s,i,k).active)return false;
  if(!pay(s,cost(10,6,4,5)))return false;
  w.lots[i]={job:k,folk:1,since:w.day,short:0,streak:0,aid:false,star:0};
  s.wards7=w;
 }else if(a&&op==='route'){a.route=!a.route
 }else if(a&&['grant','relief'].includes(op)){
  const v=wardView7(s,i,a.job),source=grantKinds7[v.need];
  if(!v.active||v.supply)return false;
  if(op==='grant'){if(w.stock[source]<1)return false;w.stock[source]--}
  else if(!pay(s,cost(0,0,3,4)))return false;
  a.aid=true;
 }else return false;
 return true;
}
function wardReturn7(s,j,fell){
 const w=s.wards7;
 if(!w||s.journey!==j||!j.cleared||fell||!(j.hp>0)||j.wardsPaid7)return '';
 j.wardsPaid7=true;
 let workers=0,arrivals=0,paused=0,alerts=0;
 const stock=w.stock.slice(),made=[0,0,0,0,0];
 w.lots.forEach((a,i)=>{
  if(!a)return;
  const v=wardView7(s,i,a.job);
  if(!v.active){paused++;return}
  const source=grantKinds7[v.need],imported=!v.supply&&a.route&&stock[source]>0;
  if(imported)stock[source]--;
  if(!v.supply&&!imported){
   a.short++;a.streak=0;
   if(a.short===3){a.short=0;a.folk=Math.max(1,a.folk-1)}
   paused++;return;
  }
  workers++;a.aid=false;a.short=0;
  if(a.folk<v.cap){a.folk++;arrivals++}
  if(++a.streak===3){a.star=Math.min(3,a.star+1);a.streak=0}
  const res=v.trade[4];
  if(res==='ink'||res==='ore')s.domain[res]+=v.yieldAmount;
  else s[res]+=v.yieldAmount*2;
  made[a.job]++;
 });
 w.stock=stock.map((n,k)=>Math.min(12,n+made[k]));
 const settlement=typeof settle9==='function'?settle9(s):'';
 w.day++;
 w.lots.forEach((a,i)=>{if(a&&wardAlert7(s,i))alerts++});
 return '<p>'+icon('helm')+' '+workers+' wards working'+(arrivals?' · +'+arrivals+' families':'')+(paused?' · '+paused+' idle':'')+(alerts?' · '+alerts+' need help':'')+'</p>'+settlement;
}
function wardAlert7(s,i){
 const w=s.wards7,a=w.lots[i];
 if(!a)return false;
 const v=wardView7(s,i,a.job);
 if(!v.active||v.supply||!a.route)return !v.active||!v.supply;
 return !wardForecast10(s)[i].working;
}
function wardTile7(s,i,chosen){
 const a=s.wards7?.lots[i],t=trades7[a?.job],v=t&&wardView7(s,i,a.job),owned=wardOpen7(s,i);
 const note=!owned||!a&&i?trades7[specialty8[i]][0]+' +1':!a?'Settle':!v.active?'Paused':!v.supply?v.service[1]:v.folk+' / '+v.cap;
 const name=wardName7(i);
 return '<button type="button" data-ward7="go:'+i+'" aria-label="'+name+' · '+note+'" aria-pressed="'+(chosen===i)+'" '+(owned?'':'disabled')+' class="'+(v&&wardAlert7(s,i)?'needs':'')+'">'+glyph(!owned?'lock':t?t[1]:'build')+'<b>'+name+'</b><small>'+note+'</small></button>';
}
function changeTrade15(s,i,k){
 const a=s.wards7.lots[i],lots=s.wards7.lots.slice();
 lots[i]=null;
 const next={...s,wards7:{...s.wards7,lots}};
 const paused=readyCargo9(s,a.job)&&!readyCargo9(next,a.job);
 const heirs=(s.wards7.colonies9||[]).flatMap((c,n)=>paused&&c.heir>=0&&legacyTrades9[n][c.heir]===a.job?[colonies9[n][0]]:[]);
 return '<div class="review15"><b>'+glyph(trades7[a.job][1])+trades7[a.job][0]+' → '+glyph(trades7[k][1])+trades7[k][0]+'</b><div>'+glyph('helm')+'Families '+a.folk+' → 1 · ★ '+a.star+' → 0</div>'+
  (paused?'<small>Pauses '+trades7[a.job][3]+(heirs.length?' · '+heirs.join(' / '):'')+'</small>':'')+
  '<small>Crates kept · Streak resets</small>'+prices(cost(10,6,4,5))+
  '<div class="split"><button data-ward7="keep:0">Keep '+trades7[a.job][0]+'</button><button data-ward7="replace:'+k+'">Replace</button></div></div>';
}
function wardCard7(s,i,k,review){
 const w=s.wards7,a=w?.lots[i],on=a?.job===k;
 const trial=a&&!on?{...s,wards7:{...w,lots:w.lots.map((lot,n)=>n===i?null:lot)}}:s;
 const v=wardView7(trial,i,k),job=v.trade;
 const tab=(t,n)=>'<button type="button" data-ward7="plan:'+n+'" aria-pressed="'+(k===n)+'">'+glyph(t[1])+'<small>'+t[0]+'</small></button>';
 const list=types=>types.map(t=>structures[t][0]).join(' / ');
 const tip=!v.cap?'Add a Cottage or Manor':!v.site?'Add '+list(job[2]):!v.local?'Within 7 tiles of a home · +1 yield':'Near home · +1 yield';
 const forecast=on?wardForecast10(s)[i]:null;
 const source=grantKinds7[v.need],stock=w?.stock[source]||0;
 const next='<div class="wardLine7">'+glyph(v.service[0])+'<b>'+v.service[1]+'</b>'+(v.supply?'✓':list(v.service[2]))+'</div>';
 const help=v.supply||!v.active?'':forecast?.imported?'<small>Next win · Import 1 '+trades7[source][3]+'</small>':'<div class="wardHelp7"><button data-ward7="grant:0" '+(!stock?'disabled':'')+'>'+glyph(trades7[source][1])+'Use 1 '+trades7[source][3]+' · '+stock+'</button><button data-ward7="relief:0" '+(!canPay(s,cost(0,0,3,4))?'disabled':'')+'>Aid once '+icon('food')+'3 '+icon('gold')+'4</button></div>';
 const map=typeof plots9==='function'?plots9(s,i,v):'<div class="wardGrid7">'+[5,1,6,4,0,2,8,3,7].map(n=>wardTile7(s,n,i)).join('')+'</div>';
 if(!wardOpen7(s,i))return map;
 return map+
 '<div class="wardTabs7">'+trades7.map(tab).join('')+'</div>'+
 (review?changeTrade15(s,i,k):
 (on?'<div class="wardLine7">'+glyph(job[1])+'<b>'+job[0]+'</b> '+'★'.repeat(a.star)+'☆'.repeat(3-a.star)+' · '+a.streak+'/3'+'</div>':'')+
 '<small>'+tip+'</small>'+
 (on?'<div class="wardLine7">'+glyph('helm')+v.folk+'/'+v.cap+' families · Next win '+glyph(job[4])+'+'+forecast.units+' · '+job[3]+' '+w.stock[k]+'/12</div>'+next+help+
 '<button data-ward7="route:0" aria-pressed="'+!!a.route+'">'+icon('map')+'Auto import · '+(a.route?'On':'Off')+'</button>'+
 (!forecast.working&&v.active?'<small class="loss15">Miss resets streak · '+'●'.repeat(a.short)+'○'.repeat(3-a.short)+' · '+(a.short===2&&a.folk>1?'Next miss loses 1 family':'3 misses cost 1 family')+'</small>':'<small>3 supplied wins → ★</small>'):
 next+'<div class="wardLine7">Next win '+glyph(job[4])+' +'+v.output*(['ink','ore'].includes(job[4])?1:2)+' · '+(v.output?'+1 ':'+0 ')+job[3]+' crate</div>'+
 (a?'<small>Changing trade restarts families and stars.'+(a.aid?' Deliver aid first.':'')+'</small>':'')+
 '<button data-ward7="start:'+k+'" '+(!v.active||a?.aid||!canPay(s,cost(10,6,4,5))?'disabled':'')+'>'+(a?'Review change':'Start '+job[0])+icon('wood')+'10'+icon('stone')+'6'+icon('food')+'4'+icon('gold')+'5</button>'));
}
function mountWards7(parent){
 if(!parent||state.journey)return;
 const box=document.createElement('details'),draw=()=>{
  const w=state.wards7,alerts=w?.lots.filter((a,i)=>a&&wardAlert7(state,i)).length;
  box.innerHTML='<summary>'+icon('map')+'Districts'+(alerts?' <b aria-label="'+alerts+' need help">!</b>':'')+'</summary><section>'+wardCard7(state,i,k,review)+'</section>';
  if(typeof drawCharters9==='function')drawCharters9(box,state);
 };
 let review=false,i=0,k=state.wards7?.lots[i]?.job??0;
 box.className='wards7';parent.querySelector('.hallFilter').before(box);draw();
 box.addEventListener('click',e=>{
  const b=e.target.closest('[data-ward7]');
  if(!b?.isConnected||b.disabled||!box.open||state.journey)return;
  const [op,index]=b.dataset.ward7.split(':'),n=+index;
  if(op==='go'){review=false;i=n;k=state.wards7?.lots[i]?.job??specialty8[i]}
  else if(op==='plan'){review=false;k=n}
  else if(op==='keep'){review=false;k=state.wards7.lots[i].job}
  else if(op==='start'&&state.wards7?.lots[i]){review=true;k=n}
  else{
   if(op==='replace'&&(!review||n!==k))return;
   if(!wardOrder7(state,i,op==='replace'?'start':op,n))return;
   save();rebuild();screen();soundCue('seal7');
   const top=box.closest('.card').scrollTop;
   upgrades();const next=modal.querySelector('.wards7');
   next.querySelector('summary').click();next.querySelector('[data-ward7="go:'+i+'"]').click();
   next.closest('.card').scrollTop=top;return;
  }
  draw();if(review)box.querySelector('.review15')?.scrollIntoView({block:'nearest'});
 });
}


function wardMarket7(s,register){
 if(!s.wards7)return;
 const m=new T.Group(),belts=new T.Group(),forecast=wardForecast10(s);
 for(let i=0;i<9;i++){
  const a=s.wards7.lots[i];if(!a)continue;
  const v=forecast[i];if(!v.active)continue;
  const x=v.site.x,z=v.site.z,y=1.76+.085*v.site.l,color=wardColors7[a.job];
  const postX=x+1.04;
  post(m,0x593830,postX,y*.5,z+.87,.055,y+.2);
  for(let f=0;f<5;f++)box3(m,f%2?0xffedc2:color,postX+.08-f*.18,y-.36,z+1,.18,.14,.74).rotation.x=.24;
  for(let n=0;n<a.star;n++)blob(m,0xffc656,postX-.03-n*.22,y+.1,z+.87,.103,.132,.103);
  for(let q=0;q<v.folk;q++)box3(m,v.working?color:0x815447,postX-q%3*.22,.17+.225*Math.floor(q/3),z+1.17,.213,.211,.21);
  if(v.working){
   box3(belts,color,postX+.26,y,z+.87,.54,.29,.055);
   box3(m,0xffdd82,postX,y-.57,z+1.16,.18,.22,.16);
  }
 }
 if(m.children.length)register(bake(m,false));
 if(belts.children.length)return register(bake(belts,false));
}
// A house teaches its craft to the smith. Its two pieces work alone or as a matched pair.
const masterworks7=[
 ['Greenwake',0,1,2,7,3,'+2 stamina/s','+3 HP on kill'],
 ['Kiln oath',41,10,26,3,.09,'+26% counter','+0.09s parry'],
 ['Cloudrunner',32,9,.48,5,12,'+0.48 m reach','12% faster arts'],
 ['Violet hour',82,14,1.6,4,15,'+1.6s buffs','15% cheaper arts'],
 ['Last sentry',100,12,21,2,6,'+21% vs elites','6% less damage']
];
function masterId7(i,k){return Math.floor(masterworks7[i][1]/10)*10+(k?5:masterworks7[i][1]%10)}
function masterIndex7(s,id){return s.master7?.find(n=>masterId7(n>>1,n%2)===id)}
function masterEffect7(s,p){
 const n=masterIndex7(s,p.id);
 if(n===undefined)return '';
 const line=masterworks7[n>>1];
 return line[0]+' · '+line[6+n%2];
}
function masterPlan7(s,n){
 const i=n>>1,k=n%2,id=masterId7(i,k),w=s.wards7,site=w?.lots.find(a=>a?.job===i&&a.star);
 const need=3+k*2,rank=2+k,steel=6+i+k*2,gold=20+10*k;
 const reason=s.master7?.includes(n)?'Forged':!site?'Earn a '+trades7[i][0]+' star':lvl(s,'forge')<rank?'Smithy Lv '+rank:
  w.stock[i]<need?'Need '+need+' '+trades7[i][3]:s.gold<gold||s.steel<steel?'Need materials':'';
 return {id,i,k,need,rank,steel,gold,reason};
}
function masterSmith7(s,n){
 if(!Number.isInteger(n)||n<0||n>=10||!s.hero||s.journey)return false;
 const {id,i,need,steel,gold,reason}=masterPlan7(s,n);
 if(reason||!pay(s,{steel,gold}))return false;
 s.wards7.stock[i]-=need;
 if(!s.hero.bag.some(v=>v.id===id))s.hero.bag.push({id,gem:-1,enchant:-1});
 (s.master7??=[]).push(n);return true;
}
function masteryStats7(s,k,traits){
 for(const n of s.master7){
  const i=n>>1,p=n%2;
  if(!k.wear.includes(masterId7(i,p)))continue;
  const m=masterworks7[i],pair=s.master7.includes(n^1)&&k.wear.includes(masterId7(i,1-p));
  traits[m[2+p*2]]+=m[3+p*2]*(pair?1.5:1);
 }
}
function mountMaster7(parent){
 if(!parent||state.journey||!state.wards7||parent.querySelector('.relics7'))return;
 const box=document.createElement('details');box.className='relics7';
 let i=state.wards7.lots.find(Boolean)?.job??0,selected=0;
 function draw(){
  const stars=Math.max(0,...state.wards7.lots.map(a=>a?.job===i?a.star:0));
  const m=masterworks7[i],paired=[0,1].every(k=>state.master7?.includes(i*2+k)&&heroKit(state).wear.includes(masterId7(i,k)));
  box.innerHTML='<summary>♛ Masterworks · '+(state.master7?.length||0)+'/10</summary><section><div class="wardTabs7">'+trades7.map(([name,g],n)=>'<button data-house7="'+n+'" aria-pressed="'+(i===n)+'">'+glyph(g)+'<small>'+name+'</small></button>').join('')+
   '</div><div class="wardLine7"><b>'+m[0]+'</b> '+glyph(trades7[i][1])+(stars?'★':'☆')+' · '+trades7[i][3]+' '+state.wards7.stock[i]+'</div>'+
   [0,1].map(k=>{
    const n=2*i+k,{id,need,gold,steel,reason}=masterPlan7(state,n),p=heroCatalog[id],owned=state.hero.bag.some(v=>v.id===id);
    return '<button type="button" data-piece15="'+k+'" aria-pressed="'+(selected===k)+'" class="masterRow7">'+heroToken(p,p.slot)+'<div><b>'+p.name+'</b><small>'+m[6+k]+'</small></div></button>'+ 
    (reason==='Forged'?'<small>✓ '+(heroKit(state).wear.includes(id)?'Equipped':'In bag')+'</small>':
     selected!==k?'':'<div class="wardLine7">'+icon('steel')+steel+icon('gold')+gold+glyph(trades7[i][1])+need+'</div><button data-smith7="'+n+'" '+(reason?'disabled':'')+'>'+(reason||((owned?'Reforge':'Forge')+' · '+p.name))+'</button>');
   }).join('')+'<small>'+(paired?'✓ Pair active':'Wear both in one kit')+' · +50% to these effects</small></section>';
 }
 if(parent.id==='craftList')isolateCraft15(box);
 draw();parent.querySelector('.runes6')?.after(box);if(!box.isConnected)parent.append(box);
 box.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b?.isConnected||b.disabled||!box.open||state.journey)return;
  if(b.hasAttribute('data-piece15')){selected=+b.dataset.piece15;draw();return}
  if(b.hasAttribute('data-house7')){i=+b.dataset.house7;selected=0;draw();return}
  if(+b.dataset.smith7!==i*2+selected)return;
  if(!masterSmith7(state,+b.dataset.smith7))return;
  save();screen();soundCue('forge7');
  if(parent.id==='craftList')craftCatalog('special-'+(parent.closest('.craftBook').selected||''));else smithy();
  const other=modal.querySelector('.relics7');
  if(other){other.open=true;other.querySelector('[data-house7="'+i+'"]').click();other.querySelector('[data-piece15="'+selected+'"]').click();other.scrollIntoView({block:'nearest'})}
 });
}
