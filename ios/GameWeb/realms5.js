'use strict';
// Factions and council advance on earned victories and verdicts. The clock never owns a turn.
const courts5=[
 {name:'Kestrel',lord:'Yara',pic:'bow',hue:'#ca7650',out:'wood',ask:'food',special:'ore',blazon:'Marchers',lot:['Fox Ford','Flint Tor']},
 {name:'Myr',lord:'Dessa',pic:'wolf',hue:'#4ea79f',out:'food',ask:'stone',special:'ink',blazon:'Pilots',lot:['Moss Port','Bay Oaks']},
 {name:'Vespin',lord:'Cato',pic:'shield',hue:'#9880d7',out:'stone',ask:'wood',special:'steel',blazon:'Iron guard',lot:['Ash Spire','Quill Hill']}
];
const walls5=['Pikes','Bows','Riders'];
const seasonsCourt5=['Spring','Summer','Autumn','Winter'];
const issueBook5=[
 ['meal','Empty ovens','Nara wants grain for the night shift.','food','farm','granary','food','Oven'],
 ['fever','Marsh fever','Eron asks for a ward beside the baths.','heart','infirmary','baths','gold','Clinic'],
 ['home','Three families','Lysa shelters new arrivals at the quay.','helm','house','market','wood','Hostel'],
 ['fire','Roof fire','Seth needs a water line beside the forge.','fire','forge','tower','stone','Cistern'],
 ['school','Stolen chalk','Nara teaches six apprentices after dark.','quest','academy','archive','wood','School'],
 ['theft','Cut purses','The market guild wants an honest patrol.','shield','market','tower','food','Watch'],
 ['fraud','False scales','A collector is pocketing the ferry toll.','gold','market','court','stone','Audit'],
 ['fair','The lantern fair','Lysa promises the river children a feast.','gem','tavern','house','gold','Feast']
];
const civicPetitions5=[
 ['The bread line','Flooded fields leave the potters without flour.'],
 ['Sleepless watch','A ferry brings ten coughing children.'],
 ['A tent by the wall','Fox Ford families wait outside the gates.'],
 ['A bucket chain','Embers drift from the kiln to the thatch.'],
 ['Night lessons','Dock hands ask to read their own ledgers.'],
 ['The second bell','Seth asks for a second watch at dusk.'],
 ['The salt tax','The weighmaster uses lead weights at dawn.'],
 ['Homecoming','Returning scouts ask for a riverside feast.']
];
const service5=['Battles cost 1 less food','+2 XP per appeal','Room for 1 family','Fortify for 2 less stone','Spy for 1 extra turn','+1 outpost defense','Trade for 1 less supply','Buy land for 2 less gold'];
const agenda5=c=>[0,3,6,1,4,7,2,5].find(k=>!(c.served&(1<<k)));
const realmSkill5=(s,k)=>typeof skill5==='function'&&!!skill5(s,k);
const realmSeason5=s=>typeof season5==='function'?season5(s):0;
const realmEra5=s=>typeof era5==='function'?era5(s):0;
const realmLegacy5=s=>typeof legacy5==='function'?legacy5(s):0;
const courtSignet5=s=>typeof legend5==='function'&&legend5(s,'signet');
const realmBound5=(v,a,b)=>Math.max(a,Math.min(b,v));
function realmEvents5(s){
 const total=m=>Object.values(m||{}).reduce((a,b)=>a+(Number.isSafeInteger(b)?b:0),0);
 return (s.victories||0)+total(s.explorations)+total(s.outlands)+(s.echo43?.record?.length||0)+
  (s.inquiries?.filter(c=>c.choice).length||0)+(s.city42?.treaties?.length||0)+
  ['decisions','ferry','wax'].reduce((n,k)=>n+(s.stories5?.[k]?.length||0),0);
}
function newRealms5(s){
 const start=realmEvents5(s);
 return {start,turn:0,orders:3,seq:0,acts:[0,0,0,0],wins:0,wards:Array(8).fill(0),
  support:0,served:0,owner:[0,0,1,1,2,2],garrison:Array(6).fill(0),
  peers:courts5.map((_,i)=>({power:4+i,stock:6-i,trust:0,pact:false,intel:0,stance:(i+start)%3})),
  event:-1,from:-1};
}
function validRealms5(s){
 const c=s?.realms5;
 if(c===undefined)return true;
 const range=(k,max,min=0)=>Number.isSafeInteger(k)&&k>=min&&k<=max;
 const set=(v,n,max)=>Array.isArray(v)&&v.length===n&&v.every(k=>range(k,max));
 if(!c||s.chapter<2||!range(c.start,Number.MAX_SAFE_INTEGER)||!range(c.turn,Number.MAX_SAFE_INTEGER)||
  !range(c.orders,4)||!range(c.seq,c.turn+3,1)||c.seq+c.orders>c.turn+3||
  !set(c.acts,4,c.seq)||c.acts.reduce((a,b)=>a+b,0)!==c.seq||!range(c.wins,c.acts[1])||
  !set(c.wards,8,3)||c.wards.reduce((a,b)=>a+b,0)>c.acts[0]||!range(c.support,Math.min(8,c.acts[0]*2))||!range(c.served,254)||
  issueBook5.filter((_,k)=>c.served&(1<<k)).length!==c.acts[0]%8||
  !set(c.owner,6,3)||!set(c.garrison,6,3)||c.garrison.some((n,i)=>!!n!==(c.owner[i]===3))||
  c.owner.filter(v=>v===3).length>c.wins+c.acts[3]||
  !range(c.event,5,-1)||!range(c.from,2,-1)||(c.event===-1)!==(c.from===-1)||
  !Array.isArray(c.peers)||c.peers.length!==3||!c.peers.every(p=>p&&range(p.power,9,1)&&range(p.stock,9)&&range(p.trust,4,-3)&&
   typeof p.pact==='boolean'&&(!p.pact||p.trust>=2)&&range(p.intel,4)&&range(p.stance,2)))return false;
 if(!Array.isArray(s.inquiries??[])||s.inquiries?.some(a=>!a))return false;
 return c.peers.filter(p=>p.intel).length<=c.acts[2]&&c.peers.filter(p=>p.pact).length<=c.acts[3]&&Number.isSafeInteger(c.start+c.turn)&&c.start+c.turn===realmEvents5(s);
}
function reign5(s){
 const c=s?.realms5;
 if(!c)return [0,0,0,0];
 return [c.acts[0]+c.support,c.wins*2+c.owner.filter(k=>k===3).length,
  c.acts[2]+c.wards[4]*2,Math.floor(c.acts[3]/2)+c.peers.filter(p=>p.pact).length*4].map(v=>Math.min(18,v));
}
function neighborhood5(s,c,k){
 const [,,,,a,b]=issueBook5[k],blocks=s.town.filter(q=>q.t===a);
 const close=blocks.some(q=>s.town.some(p=>p.t===b&&Math.hypot(q.x-p.x,q.z-p.z)<=6));
 const legacy=realmLegacy5(s),aid=k===2&&legacy===1||k===4&&legacy===2;
 const school=k===4&&realmSkill5(s,'Scholar');
 const demand=3+Number(realmEra5(s)>=3)+Number(realmEra5(s)>=6)+Number(realmSeason5(s)===[3,0,3,1,0,2,1,2][k]);
 const supply=Number(!!blocks.length)+Number(!!lvl(s,b))+2*Number(close)+c.wards[k]+2*Number(aid)+Number(school);
 return {need:Math.max(0,demand-supply),close,aid,school,a,b};
}
function serviceCost5(s,c,k){return neighborhood5(s,c,k).need?[3,0,0,4,3,0,0,6][k]:[2,2,1,2,4,1,1,4][k]}
function borough5(s,c){
 const wards=issueBook5.map((_,k)=>neighborhood5(s,c,k));
 const helped=wards.filter(w=>!w.need).length;
 const households=Math.min(6,c.wards[2]+serviceCost5(s,c,2)+Number(realmLegacy5(s)===1)+Math.floor(c.support/3),sum(s,'house')+sum(s,'manor'));
 return {helped,households,wards};
}
function army5(s,c){
 const guard=s.calling5?.guard?.length||0;
 const allies=c.peers.filter(q=>q.pact).length;
 return 3+Math.min(3,Math.ceil((lvl(s,'barracks')+lvl(s,'range')+lvl(s,'siege'))/5))+
  Math.min(2,allies)+Number(realmSkill5(s,'Knight'))+Number(guard>=1)+Number(guard>=5);
}
const lotName5=i=>courts5[Math.floor(i/2)].lot[i%2];
function courtTurn5(s,c){
 const winter=realmSeason5(s)===3,era=realmEra5(s),t=++c.turn;
 c.orders=Math.min(4,c.orders+1);
 c.event=c.from=-1;
 for(const [i,p] of c.peers.entries()){
  const territory=c.owner.filter(k=>k===i).length;
  const harvest=1+Number(i===1)+Number(territory>=3)-Number(winter&&i!==1);
  p.stock=realmBound5(p.stock+harvest,0,9);
  if(p.stock>=4&&p.power<Math.min(9,4+Math.floor(era/2)+territory+Number(i===2))){p.stock-=2;p.power++}
  if(!territory&&p.stock>=3&&p.power<8){p.stock-=2;p.power++}
  if(p.intel)p.intel--;
  if(!p.intel)p.stance=(p.stance+1+((i+p.power+t)%2))%3;
 }
 // Each sovereign pursues a contested site. A treaty protects our outposts from that realm.
 const from=(t+c.start)%3,p=c.peers[from];
 const living=s.living6;
 if(living&&!living.court[from].life)return;
 const rivals=c.owner.map((owner,k)=>({owner,k})).filter(q=>q.owner!==from&&(q.owner!==3||!p.pact)&&(!living||!bloc6(living,from,q.owner)));
 if(!rivals.length||p.power<3||!p.stock)return;
 const patrol=serviceCost5(s,c,5);
 const threat=({owner,k})=>owner===3?4+c.garrison[k]+Math.min(2,lvl(s,'fortress'))+patrol:c.peers[owner].power;
 const preference=q=>threat(q)-(Math.floor(q.k/2)===from?2:0)-(q.owner===3&&p.trust<0?3:0);
 rivals.sort((a,b)=>preference(a)-preference(b)||(a.k+t)%6-(b.k+t)%6);
 const target=rivals[0];
 if(target.owner===3&&p.trust>=2)return;
 const attack=p.power+Number(from===0)+Number(t%4===0)-Number(winter)+Number(!!living&&compact6(living,from)>=0&&target.owner===living.pact);
 p.stock--;
 if(attack>=threat(target)){
  if(target.owner!==3)c.peers[target.owner].power=Math.max(1,c.peers[target.owner].power-1);
  c.owner[target.k]=from;c.garrison[target.k]=0;c.event=target.k;c.from=from;
  p.power=Math.max(1,p.power-2);
 }else p.power--;
}
function resolveRealms5(s){
 const c=s.realms5;
 if(!c)return;
 const now=realmEvents5(s);
 if(!Number.isSafeInteger(now)||now<=c.start+c.turn)return;
 // Normally one victory is booked at a time. Bound catch-up on imported checkpoints.
 c.turn=Math.max(c.turn,now-c.start-12);
 while(c.turn<now-c.start){
  courtTurn5(s,c);
  if(s.living6&&typeof resolveLiving6==='function')resolveLiving6(s);
  for(let k=0;k<6;k++)if(c.owner[k]===3)s[courts5[Math.floor(k/2)].out]++;
 }
}
function exchange5(s,c,i){
 const p=c.peers[i],leader=courts5[i],signet=courtSignet5(s),allied=p.pact,merchant=realmSkill5(s,'Merchant');
 const special=signet&&p.stock>=4;
 const need=Math.max(1,4+Number(realmSeason5(s)===3)+Number(p.stock<3)-Number(p.trust>=2)-Number(lvl(s,'embassy')>0)-serviceCost5(s,c,6)+(typeof need6==='function'?need6(s,c,i):0)+(typeof tradeShift7==='function'?tradeShift7(s,i):0));
 const n=(special?1:3)+Number(allied)+Number(!special&&p.stock>=5)+(merchant?2:0)+Number(borough5(s,c).households>=3)+Number(s.dominions7?.legacy?.[5]===1&&!special);
 return {need,ask:leader.ask,n,out:special?leader.special:leader.out,blocked:p.trust<0&&!signet,signet,merchant};
}
function conflict5(s,c,i){
 const p=c.peers[i],slots=c.owner.map((v,k)=>v===i?k:-1).filter(k=>k>=0);
 const next=slots.find(k=>Math.floor(k/2)!==i)??slots[0];
 const fort=next!=null&&Math.floor(next/2)===i&&i===2;
 const strength=army5(s,c)+Number(s.living6?.polity===2)+(typeof magistrate6==='function'&&magistrate6(s,i,2)?2:0)+Number(realmSkill5(s,'Engineer')&&fort)+Number(!!p.intel);
 const defend=p.power+Number(fort)+Number(realmSeason5(s)===3);
 const tactics=walls5.map((_,k)=>strength+(k===p.stance?0:(k+2)%3===p.stance?3:-2));
 return {next,strength,defend,tactics};
}
// A treaty lets a neighboring ruler entrust a distant holding to Crownvale.
function cession5(c,i){
 return c.peers[i].pact?c.owner.findIndex((v,k)=>v===i&&Math.floor(k/2)!==i):-1;
}
function realmAction5(s,op,i,k,seq){
 if(s.chapter<2||s.journey||!Number.isInteger(i)||i<0||i>2)return false;
 const c=s.realms5??newRealms5(s),p=c.peers[i],name=courts5[i].name;
 if(!c.orders||seq!==c.seq||c.start+c.turn!==realmEvents5(s))return false;
 let lane=0,note='';
 if(op==='trade'){
  const {need,ask,n,out,blocked}=exchange5(s,c,i);
  if(!p.stock||blocked||!pay(s,{[ask]:need}))return false;
  const wallet=['ore','ink'].includes(out)?s.domain:s;
  wallet[out]=(wallet[out]||0)+n;p.stock--;lane=3;
  p.trust=Math.min(4,p.trust+1+Number(realmSkill5(s,'Diplomat')));
  note=name+' · +'+n+' '+(out==='ink'?'insight':out);
 }else if(op==='envoy'){
  if(p.pact)return false;
  lane=3;
  if(p.trust>=2){p.pact=true;note=name+' · Alliance'}
  else{p.trust=Math.min(4,p.trust+2);note=name+' · Trust '+p.trust}
 }else if(op==='accord'){
  if(k<0||k!==cession5(c,i)||!pay(s,{gold:serviceCost5(s,c,7)}))return false;
  lane=3;c.owner[k]=3;c.garrison[k]=1;p.stock=Math.min(9,p.stock+3);
  note=lotName5(k)+' · Peaceful handover';
 }else if(op==='break'){
  if(!p.pact)return false;
  lane=3;p.trust=0;p.pact=false;note=name+' · Treaty ended';
 }else if(op==='scout'){
  if(p.intel)return false;
  lane=2;p.intel=serviceCost5(s,c,4);note=name+' · '+walls5[p.stance]+' deployed';
 }else if(op==='raid'){
  if(!p.intel||p.pact||p.power<=1)return false;
  const loss=Math.min(2,p.power-1);
  lane=2;p.intel=0;p.power-=loss;p.stock=Math.max(0,p.stock-2);p.trust=Math.min(-1,p.trust-1);
  note=name+' · Raid · Force −'+loss+' · War';
 }else if(op==='deploy'){
  const {next,tactics,defend}=conflict5(s,c,i);
  if(!Number.isInteger(k)||k<0||k>2||next==null||p.pact||!pay(s,{food:serviceCost5(s,c,0)}))return false;
  lane=1;
  const won=tactics[k]>=defend;
  p.trust=-3;p.intel=0;
  p.power=Math.max(1,p.power-(won?2:1));p.stance=(p.stance+1)%3;
  if(won){
   c.owner[next]=3;c.garrison[next]=2;c.wins++;
   const good=courts5[Math.floor(next/2)].out;
   s[good]+=6;note=lotName5(next)+' secured · +6 '+good;
  }else note=lotName5(next)+' held · Enemy strength -1';
 }else if(op==='fortify'){
  if(!Number.isInteger(k)||c.owner[k]!==3||c.garrison[k]===3)return false;
  if(s.living6?.stores[0])s.living6.stores[0]--;
  else if(!pay(s,{stone:serviceCost5(s,c,3)}))return false;
  c.garrison[k]=3;lane=1;note=lotName5(k)+' · Fortified';
 }else if(op==='rally'||op==='fund'){
  if(!Number.isInteger(k)||k<0||k>7||c.served&(1<<k))return false;
  const {need}=neighborhood5(s,c,k),request=issueBook5[k],fund=op==='fund';
  const title=Math.floor(c.acts[0]/8)%2?civicPetitions5[k][0]:request[1];
  const xp=6+Number(!need)*4+Number(fund)*5+serviceCost5(s,c,1);
  if(fund&&(c.wards[k]>=3||!pay(s,{[request[6]]:3+need})))return false;
  if(fund)c.wards[k]++;
  c.support=realmBound5(c.support+(fund?2:need?0:1),0,8);
  s.xp+=xp;
  note=title+' · +'+xp+' XP';
  c.served=(c.served|(1<<k))%255;
 }else{
  const result=op?.endsWith('7')&&typeof maritime7==='function'?maritime7(s,c,op,i,k):typeof livingOrder6==='function'&&livingOrder6(s,c,op,i,k);
  if(!result)return false;
  ({lane,note}=result);
 }
 c.orders--;c.seq++;c.acts[lane]++;s.realms5=c;
 if(typeof worldPolicy6==='function')worldPolicy6(s,i,op);
 if(s.dominions7?.tide8&&typeof succession8==='function')succession8(s,s.dominions7);
 recordDeed(s,note);return note;
}

function realmButton5(c,op,i,k,label,cls='',aria='',locked=false){
 return btn(['r5',op,i,k,c.seq].join(':'),label,cls,aria,locked);
}
function councilMap5(c,i,w){
 const point=(k,r)=>[150+r*Math.sin(k*Math.PI/3),68-r*.68*Math.cos(k*Math.PI/3)];
 const hue=k=>k===3?'#ffe59b':courts5[k].hue;
 const stone=(k,owner)=>{
  const [x,y]=point(k,72),color=hue(owner),name=lotName5(k);
  const label=owner===3?'Crownvale':courts5[owner].name;
  const border=owner===i?'#fff3d8':'#2c1723';
  const align=k===0||k===3?'middle':k<3?'start':'end';
  return '<g transform="translate('+x+','+y+')"><title>'+name+' · '+label+'</title>'+
   '<path d="M-9 -7h18v11L0 10l-9 -6Z" stroke="'+border+'" stroke-width="2" fill="'+color+'"/>'+
   '<text x="0" y="4" text-anchor="middle" fill="#231829">'+(owner===3?'C':courts5[owner].name[0])+'</text>'+
   '<text text-anchor="'+align+'" x="'+(k%3?(k<3?14:-14):0)+'" y="'+(k%3?4:k===0?-10:19)+'" fill="#fff0ca">'+name+'</text></g>';
 };
 return '<svg viewBox="0 -5 300 147" class="realmChart5" role="img" aria-label="Border ownership · '+c.owner.map((v,k)=>lotName5(k)+' held by '+(v===3?'Crownvale':courts5[v].name)).join(', ')+'">'+
  '<path d="M128 0C97 43 161 42 153 79S211 121 215 148" fill="none" stroke="#275b6c" stroke-width="9"/>'+
  '<path d="M126 -3C95 40 159 40 150 79S208 121 212 148" fill="none" stroke="#468794" stroke-width="1.5"/>'+
  '<g fill="none" stroke="#deb67c" stroke-dasharray="3 4" stroke-width="1.2"><polygon points="'+c.owner.map((_,k)=>point(k,72).join(',')).join(' ')+'"/>'+
  '<path d="M150 20v96M88 44l124 48M88 92l124 -48"/></g>'+
  (typeof borderInk6==='function'?borderInk6(c,w,point):'')+c.owner.map((v,k)=>stone(k,v)).join('')+
  '<path d="M132 54l9 8 9-13 9 13 9-8-4 18h-28Z" fill="#ffd062" stroke="#6d3d24" stroke-width="2"/>'+
  '<text x="150" y="88" text-anchor="middle" fill="#ffdf91">Crownvale</text></svg>';
}
function realmBody5(s,c,i,mode,pick){
 const p=c.peers[i],lord=courts5[i],ready=!!c.orders;
 const command=(op,k,label,off=false,cls='')=>realmButton5(c,op,i,k,label,cls+' orderCmd15','',off||!ready);
 const route=(op,caption,sel)=>realmButton5(c,op,i,0,caption,sel?'hot5':'');
 const life=typeof councilWorld6==='function'&&!!s.living6;
 const sea=life&&typeof seaCouncil7==='function';
 const header='<div class="tabs5'+(sea?' liveTabs6 seaTabs7':life?' liveTabs6':'')+'">'+route('select',icon('map')+'Border',mode===0)+route('homes',icon('helm')+'People',mode===1)+(life?route('world',icon('crown')+'Crises'+(s.living6.event?' !':''),mode===3):'')+(sea?route('coast7',icon('map')+'Sea',mode>=4):'')+'</div>';
 if(mode>=4&&sea)return (s.dominions7?'<div class="seaBack15">'+route('select','‹ Border council · Sea',false)+'</div>':header)+seaCouncil7(s,c,i,mode,pick);
 if(mode===3&&life)return header+councilWorld6(s,c,i);
 if(mode===1){
  const {households,wards,helped}=borough5(s,c);
  const k=Number.isInteger(pick)&&pick>=0&&pick<8?pick:agenda5(c),[,,,pic,,,,name]=issueBook5[k],good=issueBook5[k][6];
  const [title,story]=Math.floor(c.acts[0]/8)%2?civicPetitions5[k]:issueBook5[k].slice(1,3);
  const {need,close,aid,school,a,b}=wards[k],n=3+need,full=c.wards[k]===3;
  const served=!!(c.served&(1<<k)),xp=(need?6:10)+serviceCost5(s,c,1);
  return header+'<div class="report5">'+icon('helm')+households+(households===1?' family · ':' families · ')+helped+'/8 needs met</div>'+
   '<div class="loyal5">Goodwill '+meter(c.support,8)+' '+c.support+'/8</div>'+
   '<div class="needs5">'+wards.map((w,j)=>realmButton5(c,'request',i,j,icon(issueBook5[j][3])+'<small>'+issueBook5[j][7]+' '+(w.need?'○'.repeat(w.need):'✓')+'</small>',j===k?'active5':c.served&(1<<j)?'served5':'')).join('')+'</div>'+
   '<article><b>'+icon(pic)+title+'</b><p>'+story+'</p>'+
   '<small>'+structures[a][0]+' + '+structures[b][0]+' ≤ 6 tiles '+(close?'✓':'· need −2')+(aid?' · Legacy ✓':'')+(school?' · Scholar ✓':'')+'</small><small>'+(need?'Unlock · ':'✓ ')+service5[k]+'</small></article>'+
   (served?'<div class="dispatch5">Answered · Choose another request</div>':'<div class="pair5">'+command('rally',k,'Volunteer<small>+'+xp+' XP'+(need||c.support===8?'':' · +1 goodwill')+'</small>')+
   command('fund',k,(full?name+' ✓':'Fund '+name+' '+goods42(good,n))+'<small>'+(full?'Max level':'+'+(xp+5)+' XP · '+c.wards[k]+'/3 · +'+Math.min(2,8-c.support)+' goodwill · Need '+Math.max(0,need-1))+'</small>',full||s[good]<n,'hot5')+'</div>')+
   '<small>Fund · need −1, goodwill +2. At 3 families, trade +1.</small>';
 }
 const tabs=courts5.map((q,n)=>realmButton5(c,'select',n,0,'<b style="color:'+q.hue+'">'+q.name+'</b><small>'+(c.peers[n].pact?'Ally':c.peers[n].trust<0?'War':'Trust '+c.peers[n].trust)+'</small>',n===i?'active5':'')).join('');
 const strip='<div class="courts5">'+tabs+'</div>';
 const stats='<div class="report5"><b>'+(life?(s.living6.court[i].life?houses6[i][s.living6.court[i].heir]:'Interregnum'):lord.lord)+' · '+lord.blazon+'</b><span>'+icon('sword')+p.power+icon('chest')+p.stock+'</span></div>';
 const forecast=p.intel?'Scouts · '+walls5[p.stance]+' · '+p.intel+' turns':'Scout their formation';
 if(mode===2){
  const {next,strength,defend,tactics}=conflict5(s,c,i),cost=serviceCost5(s,c,0);
  const site=next==null?'No outpost':lotName5(next),formation=Number.isInteger(pick)&&pick>=0&&pick<3?pick:0;
  return header+strip+stats+'<article><b>'+site+' · '+strength+' vs '+(p.intel?defend:'?')+'</b><p>'+forecast+'</p>'+
   '<small>Bows beat pikes. Riders beat bows. Pikes beat riders.</small></article>'+
   '<div class="courts5">'+walls5.map((v,k)=>realmButton5(c,'preview',i,k,(formation===k?'✓ ':'')+v+'<small>'+(p.intel?(tactics[k]>=defend?'Win ':'Lose ')+tactics[k]:'?')+'</small>',formation===k?'active5':'')).join('')+'</div>'+
   command('deploy',formation,'Start war · '+walls5[formation]+'<small>'+goods42('food',cost)+' + 1 order · Win site + 6 supplies</small>',next==null||p.pact||s.food<cost,'war15')+
   '<div class="pair5">'+route('select','Back',false)+(p.pact?command('break',0,'End alliance'):p.intel?
    command('raid',0,'Raid · War<small>Spend intel · −'+Math.min(2,p.power-1)+' force</small>',p.power<=1):command('scout',0,icon('map')+'Spy · 1 order<small>Reveal formation</small>',false,'hot5'))+'</div>';
 }
 const q=exchange5(s,c,i),current=c.owner.filter(v=>v===3).length;
 const trade=q.blocked?'Truce first':!p.stock?'Stock empty':goods42(q.ask,q.need)+' → '+goods42(q.out,q.n);
 const urgent=life&&s.living6.brief.length?news6(s.living6,s.living6.brief[0]):c.event===-1?'':courts5[c.from].name+' took '+lotName5(c.event);
 const offer=cession5(c,i),price=serviceCost5(s,c,7),masonry=serviceCost5(s,c,3);
 const fort=c.garrison.findIndex((v,k)=>v<3&&c.owner[k]===3);
 const braces=s.living6?.stores[0];
 return header+(life&&s.living6.event?'<div class="dispatch5">Crises · '+crisisBook6[s.living6.event.id][1]+'</div>':'')+councilMap5(c,i,s.living6)+strip+stats+
  '<div class="pair5">'+command('trade',0,'Exchange · 1 order<small>'+trade+'</small>',q.blocked||!p.stock||s[q.ask]<q.need,'hot5')+
  (offer>=0?command('accord',offer,'Buy '+lotName5(offer)+'<small>'+goods42('gold',price)+'</small>',s.gold<price):command('envoy',0,p.pact?'Alliance ✓':(p.trust>=2?'Ally':(p.trust<0?'Truce':'Envoy')+' · Trust '+p.trust+' → '+(p.trust+2))+'<small>1 order</small>',p.pact))+
  command('scout',0,p.intel?walls5[p.stance]+' · '+p.intel:icon('map')+'Spy · 1 order',!!p.intel)+
  route('campaign',icon('sword')+'War table ›',false)+'</div>'+
  '<small>'+(p.pact?'Allies · +1 force (max 2) and +1 goods':p.trust<0?'War · truce raises trust':'Trust 2 opens an alliance')+(q.signet?' · Signet ✓':'')+(q.merchant?' · Merchant ✓':'')+'</small>'+
  (urgent?'<small>'+urgent+'</small>':'')+
  (current?'<small>'+current+'/6 held · +'+current+' supplies per turn</small>':'')+
  (fort>=0?command('fortify',fort,'Fortify '+lotName5(fort)+' '+(braces?'1 Brace':goods42('stone',masonry)),!braces&&s.stone<masonry,'fort5'):'');
}
function councilView5(s,i=0,mode=0,msg='',pick){
 const c=s.realms5||newRealms5(s);
 const news=msg?'<div class="dispatch5" role="status">'+msg+'</div>':'';
 return '<summary>'+icon('shield')+'Border council'+(s.living6?.event?' !':'')+' · '+c.orders+(c.orders===1?' order':' orders')+'</summary><div class="council5">'+
  '<div class="season5">'+seasonsCourt5[realmSeason5(s)]+' · Turn '+c.turn+'<small>+1 order per win or case</small></div>'+news+realmBody5(s,c,i,mode,pick)+'</div>';
}
function courtPanel5(s){
 return s.chapter<2?'':'<details class="dais5">'+councilView5(s)+'</details>';
}
function courtInput5(a){
 if(state.journey||activeService()!=='keep')return true;
 const el=modal.querySelector('details.dais5[open]');
 if(!el)return true;
 const [,op,num,choice,nonce]=a.split(':'),i=+num,k=+choice;
 if(!Number.isInteger(i)||i<0||i>2||!/^[0-9]+$/.test(nonce))return true;
 if(op==='deploy'&&!Array.from(el.querySelectorAll('.war15')).some(button=>button.dataset.do===a&&!button.disabled))return true;
 const marine=op.endsWith('7');
 const mode=marine?(['policy7','peace7','incite7'].includes(op)?5:['scroll7'].includes(op)?6:4):['rally','fund','homes','request'].includes(op)?1:(op==='campaign'||op==='preview')?2:['world','relief','decree','parley','dispatch','calm'].includes(op)?3:0;
 let msg='';
 if(!['select','campaign','preview','homes','request','world','coast7','find7','policy7','scroll7'].includes(op)){
  msg=realmAction5(state,op,i,k,+nonce);
  if(!msg)return true;
  save();rebuild();screen();soundCue(marine?'charter7':'gear');
 }
 el.innerHTML=councilView5(state,i,mode,msg,op==='request'||op==='preview'||marine&&!['coast7','chart7','mercy7','iron7'].includes(op)?k:null);
 const scroller=modal.firstElementChild;
 const offset=(op==='preview'?el.querySelector('article')||el:el).getBoundingClientRect().top-scroller.querySelector('header').getBoundingClientRect().bottom;
 scroller.scrollTop+=offset-5;
 return true;
}
// Each estate displays a standard for its sworn patrons. No markers are placed in build mode.
function realmCourtFlags5(s,register){
 const c=s.realms5;
 if(!c?.seq)return;
 const pos=s.town.find(b=>b.t==='keep');if(!pos)return;
 const g=new T.Group(),staff=new T.Group();
 const hues=c.peers.map((p,i)=>p.pact?parseInt(courts5[i].hue.slice(1),16):p.trust<0?0xe33224:0xc8914a);
 post(staff,0x533524,0,1.34,0,.057,2.76);
 box3(staff,0xdcaa53,0,2.61,0,1.65,.09,.105);
 for(const [i,hue] of hues.entries()){
  const x=(i-1)*.5;
  box3(g,hue,x,-.42,0,.434,.84,.05);
  box3(g,0xffecac,x,-.37,.042,.21,.21,.056).rotation.z=.785;
  if(c.peers[i].pact)box3(g,0x75f3e4,x,-.67,.042,.36,.082,.045);
 }
 const pole=register(bake(staff,false)),banner=register(bake(g,false));
 const angle=(pos.turn||0)*Math.PI/2,offset=new T.Vector3(-1.63,0,2.23).applyAxisAngle(new T.Vector3(0,1,0),angle);
 pole.position.set(pos.x+offset.x,0,pos.z+offset.z);banner.position.set(pole.position.x,2.59,pole.position.z);
 pole.rotation.y=banner.rotation.y=angle;
 banner.name='realmCrest5';
 return banner;
}
