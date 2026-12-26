'use strict';
// The three sovereigns share a ring of six border estates. They can lose a dynasty but never their capital.
const houses6=[
 ['Yara','Daven','Hett','Surin'],['Dessa','Pil','Mirren','Cey'],['Cato','Orla','Thane','Rill']
];
const trades6=[
 ['Carpenters','mill','market','wood','Braces','shield',0xcb6641],
 ['Bakers','farm','granary','food','Loaves','food',0xf5bd55],
 ['Masons','quarry','forge','stone','Pavers','stone',0x88adaf]
];
const crisisBook6=[
 // Minimum era, title, need, premise, civic route, military route
 [1,'Smoke on the quay',0,'Pilots find pitch under a burning jetty.','Raise a pier','Arm fire boats'],
 [1,'Ransom barges',1,'Three debtors are chained to the oars.','Buy their freedom','Storm the deck'],
 [1,'A fallen arch',2,'The pass is blocked by a single carved stone.','Clear the road','Hold the pass'],
 [2,'The flour strike',1,'Soldiers took the bakers’ last grain.','Pay the guild','Seize the stores'],
 [2,'A hidden stockade',0,'An exile built a gate on the old border.','Offer a home','Break the gate'],
 [3,'The missing census',2,'A tax collector buried the records.','Rebuild the rolls','Purge the guard'],
 [3,'The succession',0,'Twins each claim the same royal seal.','Seat a council','Back a claimant'],
 [4,'Fever at dawn',1,'Two houses hide a sick patrol.','Open a ward','Close the gates'],
 [4,'A siege of salt',2,'Blockade ships cut the island off.','Build a causeway','Sink the fleet'],
 [5,'The crownless',1,'Six captains march for unpaid families.','Settle the debt','Recruit the captains'],
 [5,'The burning fleet',0,'An ally sends a scorched ship as a warning.','Send a new fleet','Take their arsenal'],
 [6,'Winter without bells',2,'All three towers fell silent before dawn.','Relight the beacons','Mobilize the guard'],
 [6,'The broken compact',0,'A splinter court asks to build a new capital.','Charter a city','Demand tribute'],
 [7,'The last election',1,'Grain ships carry rival ballots.','Feed the voters','Install a regent'],
 [7,'The hollow throne',2,'The royal crypt is empty. Three heirs return.','Share the crown','Choose one ruler']
];
function newLiving6(c){
 return {turn:c.turn,origin:c.turn,pressure:Array(6).fill(0),stores:[0,0,0],dispatch:0,
  court:c.peers.map((p,i)=>({life:5,heir:0,loss:0,focus:i})),pact:-1,recent:[],event:null,
  peaceful:0,martial:0,polity:0,brief:[]};
}
function validLiving6(s){
 const w=s?.living6,c=s?.realms5;
 if(w===undefined)return true;
 const between=(v,max,min=0)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
 const row=(a,len,max)=>Array.isArray(a)&&a.length===len&&a.every(n=>between(n,max));
 if(!w||!c||!Array.isArray(c.acts)||!between(w.turn,c.turn,c.turn)||!between(w.origin,w.turn)||
  !row(w.pressure,6,9)||!row(w.stores,3,6)||!between(w.dispatch,2)||!between(w.polity,2)||!between(w.pact,2,-1)||
  !Array.isArray(w.court)||w.court.length!==3||w.court.some(n=>!n||!between(n.life,6)||!between(n.heir,3)||
   !between(n.focus,2)||!between(n.loss,w.turn-w.origin)||(!n.life&&!n.loss))||
  !between(w.peaceful,c.acts[3])||!between(w.martial,c.acts[1])||w.peaceful+w.martial+Number(!!w.event)>Math.ceil((w.turn-w.origin)/3)||
  w.polity===1&&!w.peaceful||w.polity===2&&!w.martial||
  !Array.isArray(w.recent)||w.recent.length>4||w.recent.some(n=>!between(n,crisisBook6.length-1))||
  !Array.isArray(w.brief)||w.brief.length>4||w.brief.some(b=>!row(b,3,6)||b[1]>2))return false;
 const e=w.event;
 return e===null||!!e&&between(e.id,crisisBook6.length-1)&&between(e.realm,2)&&between(e.lot,5)&&
  between(e.since,w.turn,w.origin+1)&&(e.since-w.origin-1)%3===0&&e.id===w.recent.at(-1)&&e.realm===Math.floor(e.lot/2);
}
function magistrate6(s,i,policy){
 const g=typeof governor6==='function'?governor6(s):null;
 return !!g&&g.realm===i&&g.policy===policy&&g.loyalty>=2;
}
function links6(s,k){
 const [,a,b]=trades6[k],first=s.town.filter(q=>q.t===a);
 const near=first.some(q=>s.town.some(p=>p.t===b&&Math.hypot(p.x-q.x,p.z-q.z)<=6));
 return {a,b,near,ready:!!first.length&&!!lvl(s,b)};
}
function dispatch6(s,c,w){
 const i=w.dispatch,link=links6(s,i);
 if(link.ready)w.stores[i]=Math.min(6,w.stores[i]+1+Number(link.near));
}
const bloc6=(w,i,k)=>w.pact>=0&&i!==w.pact&&k!==w.pact&&k!==3;
function compact6(w,i){
 return w.pact===-1||w.pact===i?-1:3-w.pact-i;
}
function headline6(w,event,i,lot=6){
 w.brief.unshift([event,i,lot]);
 w.brief.length=Math.min(4,w.brief.length);
}
function news6(w,[event,i,k]){
 const realm=courts5[i].name,lot=k<6?lotName5(k):'';
 return [realm+' lost its crown',realm+' crowned a new ruler',lot+' rose for '+realm,
  realm+' seized '+lot,realm+' faced a coalition',realm+' broke the league',realm+' ended our pact'][event];
}
// Neighbor pacts follow the balance of land. Greed breaks them, and a common threat can reunite them.
function align6(c,w){
 const power=c.peers.map((p,i)=>p.power+2*c.owner.filter(k=>k===i).length+p.stock*.25);
 const leader=power.indexOf(Math.max(...power));
 const enough=power[leader]-Math.min(...power)>=3;
 const before=w.pact;
 if(before!==-1){
  const a=(before+1)%3,b=(before+2)%3;
  if(!w.court[a].life||!w.court[b].life||leader!==before||Math.min(c.peers[a].stock,c.peers[b].stock)<1){
   w.pact=-1;headline6(w,5,power[a]>power[b]?a:b);
  }
 }else if(enough&&w.court[(leader+1)%3].life&&w.court[(leader+2)%3].life){
  w.pact=leader;headline6(w,4,leader);
 }
 if(w.pact!==-1){
  const a=c.peers[(w.pact+1)%3],b=c.peers[(w.pact+2)%3];
  if(Math.abs(a.stock-b.stock)>=3){const n=Math.sign(a.stock-b.stock);a.stock-=n;b.stock+=n}
 }
}
function mobilize6(s,c,w,i){
 const p=c.peers[i],r=w.court[i],territory=c.owner.filter(n=>n===i).length,era=realmEra5(s);
 if(!r.life){
  p.stock=Math.min(9,p.stock+1);
  if(p.stock>=4){
   p.stock-=3;p.power=4;r.life=4;r.heir=(r.heir+1)%4;r.focus=(r.focus+1)%3;
   headline6(w,1,i);
  }
  return;
 }
 const drain=Number(territory>2)+Number(era>=4&&p.power>6)+Number(p.power>=8&&p.stock>0);
 p.stock=Math.max(0,p.stock-drain);
 const unrest=!p.stock||!territory&&c.turn%2===i%2||territory>=4&&c.turn%3===i;
 r.life=realmBound5(r.life+(unrest?-1:territory&&p.stock>=3?1:0),0,6);
 if(!r.life){
  r.loss++;p.stock=0;p.power=1;headline6(w,0,i);
  if(p.pact&&!magistrate6(s,i,1)){p.pact=false;p.trust=1;headline6(w,6,i)}
  // A conquered outpost reverts to its original house during a succession.
  const k=c.owner.findIndex((owner,n)=>owner===i&&Math.floor(n/2)!==i);
  if(k>=0){c.owner[k]=Math.floor(k/2);headline6(w,2,c.owner[k],k)}
  return;
 }
 if(r.focus===1&&p.stock<9)p.stock++;
 if(r.focus===0&&p.stock>=5&&p.power<9){p.stock-=2;p.power++}
 if(r.focus===2&&territory>0&&p.stock>=3)r.life=Math.min(6,r.life+1);
}
function revolt6(s,c,w){
 const count=c.owner.filter(v=>v===3).length;
 const high=realmEra5(s)>=4,house=borough5(s,c),garrison=house.helped>=5?1:0;
 for(let k=0;k<6;k++){
  if(c.owner[k]!==3){w.pressure[k]=0;continue}
  const owner=Math.floor(k/2),p=c.peers[owner];
  const peril=Number(count>=3)+Number(high)+Number(count>=5)+Number(p.trust<0);
  const relief=Number(p.pact)+Number(c.garrison[k]===3)+garrison+Number(magistrate6(s,owner,1));
  const change=peril-relief;
  // Civil pressure at a single remote settlement each turn. The player sees warnings before losing control.
  w.pressure[k]=realmBound5(w.pressure[k]+(change>0?Number((w.turn+k)%3===0):change<0?-1:0),0,9);
  if(w.pressure[k]<9)continue;
  if(w.stores[1]>=2){w.stores[1]-=2;w.pressure[k]=2;continue}
  w.pressure[k]=0;c.owner[k]=owner;c.garrison[k]=0;
  c.peers[owner].stock=Math.min(9,c.peers[owner].stock+2);
  headline6(w,2,owner,k);
 }
}
function crisis6(s,c,w){
 const age=realmEra5(s);
 if(w.event||age<1||w.turn-w.origin<1||(w.turn-w.origin-1)%3!==0)return;
 const pressure=Math.max(...w.pressure);
 const lot=pressure?w.pressure.indexOf(pressure):(w.turn+2*c.wins+w.martial)%6;
 const realm=Math.floor(lot/2);
 const eligible=crisisBook6.map((a,i)=>i).filter(i=>crisisBook6[i][0]<=age&&!w.recent.slice(-2).includes(i));
 const key=(c.peers[realm].power+lot+w.peaceful+3*w.martial+w.turn)%eligible.length;
 const recent=eligible.filter(i=>!w.recent.includes(i)),newest=recent.filter(i=>crisisBook6[i][0]===age);
 const pool=newest.length?newest:recent.length?recent:eligible,id=pool[key%pool.length];
 w.recent.push(id);if(w.recent.length>4)w.recent.shift();
 w.event={id,realm,lot,since:w.turn};
}
function resolveLiving6(s){
 const c=s.realms5;
 if(!c?.seq)return;
 const w=s.living6??=newLiving6(c);
 w.turn=Math.max(w.turn,c.turn-12);
 while(w.turn<c.turn){
  w.turn++;
  if(c.event>=0&&c.from>=0)headline6(w,3,c.from,c.event);
  dispatch6(s,c,w);
  for(let i=0;i<3;i++)mobilize6(s,c,w,i);
  align6(c,w);revolt6(s,c,w);crisis6(s,c,w);
  if(s.dominions7&&typeof stepDominions7==='function')stepDominions7(s);
 }
}

// Crises persist until the player signs one response. No verdict expires.
function crisisTerms6(s,c,w){
 const e=w.event;
 if(!e)return null;
 const [age,title,k,lead,civic,force]=crisisBook6[e.id],p=c.peers[e.realm];
 const war=magistrate6(s,e.realm,2),diplomat=magistrate6(s,e.realm,1);
 const amount=Math.max(2,4+age+(p.stock<=2?2:0)-Number(diplomat)-Number(c.support>=4));
 const ward=[5,0,3][k],local=neighborhood5(s,c,ward).need===0;
 const material=trades6[k][3],units=2-Number(local);
 const forceCost=4+age-Number(war)*2;
 const benefit=mandate6(s,c,w,false)[0],penalty=mandate6(s,c,w,true)[0];
 return {age,title,k,lead,civic,force,ward,local,amount,material,units,forceCost,benefit,penalty};
}
function worldPolicy6(s,i,op){
 const w=s.living6,c=s.realms5;
 if(!c)return;
 const policy=['envoy','trade','accord','relief'].includes(op)?1:['deploy','raid','decree'].includes(op)?2:0;
 if(!policy)return;
 if(typeof affectGovernor6==='function')affectGovernor6(s,i,policy);
 if(!w)return;
 const officer=w.court[i],p=c.peers[i];
 // An explicit act of war can pull a trade dynasty into the arms race.
 if(policy===2)officer.focus=0;
 else if(p.pact)officer.focus=1;
 if(op==='trade')officer.life=officer.life?Math.min(6,officer.life+1):0;
 if(op==='accord'||op==='deploy')for(let k=0;k<6;k++)if(c.owner[k]===3&&c.garrison[k]===1)w.pressure[k]=Math.max(0,w.pressure[k]-1);
}
function livingOrder6(s,c,op,i,k){
 const w=s.living6;
 if(!w||c!==s.realms5||!Number.isInteger(k)||w.turn!==c.turn)return;
 if(op==='dispatch'){
  if(k<0||k>2||k===w.dispatch)return;
  w.dispatch=k;
  return {lane:3,note:trades6[k][0]+' · Supply charter'};
 }
 if(op==='calm'){
  if(k<0||k>5||c.owner[k]!==3||w.pressure[k]<1)return;
  if(w.stores[2])w.stores[2]--;
  else if(!pay(s,{gold:4}))return;
  w.pressure[k]=0;
  return {lane:3,note:lotName5(k)+' · Peace restored'};
 }
 if(!['relief','decree','parley'].includes(op)||w.event?.realm!==i||w.event.id!==k)return;
 const terms=crisisTerms6(s,c,w),p=c.peers[i],lot=w.event.lot;
 const {title,age,civic,force,amount,material,units,forceCost}=terms;
 const xp=10+age*3;
 let note,lane=3;
 if(op==='relief'){
  if(w.stores[terms.k]>=units)w.stores[terms.k]-=units;
  else if(!pay(s,{[material]:amount}))return;
  p.trust=Math.min(4,p.trust+2);p.stock=Math.min(9,p.stock+2);
  w.peaceful++;w.polity=1;c.support=Math.min(8,c.support+1,c.acts[0]*2);
  w.pressure=w.pressure.map(x=>Math.max(0,x-3));
  note=civic;
 }else if(op==='decree'){
  if(!pay(s,{food:forceCost}))return;
  p.pact=false;p.trust=-2;p.power=Math.max(1,p.power-2);
  w.martial++;w.polity=2;lane=1;
  w.pressure[lot]=0;
  for(let n=0;n<6;n++)if(c.owner[n]===3)c.garrison[n]=3;
  note=force;
 }else{
  // A mediation order is the way out when there are no materials at all.
  p.stock=Math.min(9,p.stock+1);w.polity=0;w.pressure[lot]=0;
  w.event=null;
  return {lane,note:title+' · Truce'};
 }
 const [effect,consequence]=mandate6(s,c,w,op==='decree');
 consequence();
 w.event=null;s.xp+=xp;
 return {lane,note:note+' · '+effect+' · +'+xp+' XP'};
}
function need6(s,c,i){
 const w=s.living6;
 if(!w)return 0;
 const scarcity=Number(w.court[i].life===0)+Number(w.event?.realm===i);
 const friendly=Number(w.polity===1&&c.peers[i].pact)+Number(magistrate6(s,i,1));
 return scarcity-friendly;
}
function league6(s,c){
 const w=s.living6;
 if(!w)return '';
 const name=i=>courts5[i].name;
 const rows=w.court.map((r,i)=>{
  const ally=compact6(w,i),flag=magistrate6(s,i,1)?' · Trade −1':magistrate6(s,i,2)?' · Attack +2':'';
  const status=r.life?['Army','Trade','Stability'][r.focus]:'Crown vacant';
  const color=r.life?courts5[i].hue:'#c7c0b2';
  return '<div class="house6"><div><strong style="color:'+color+'">'+name(i)+'</strong> · '+houses6[i][r.heir]+
   '<small>'+status+flag+'</small></div><div><b>'+icon('crown')+r.life+'/6</b><small>'+(ally>=0?'Ally · '+name(ally):r.loss?'Falls · '+r.loss:'Independent')+'</small></div></div>';
 }).join('');
 return rows;
}
function councilWorld6(s,c,i){
 const w=s.living6;
 if(!w)return '<article>Choose a Border or People order to convene the three courts.</article>';
 const e=w.event,t=crisisTerms6(s,c,w);
 const cmd=(op,i,k,text,lock=false,cls='')=>realmButton5(c,op,i,k,text,cls,'',lock||!c.orders);
 let h='<div class="world6">';
 if(e){
  const {title,lead,civic,force,k,material,units,amount,forceCost,age}=t,stock=w.stores[k]>=units;
  h+='<article class="crisis6"><b>'+icon(trades6[k][5])+title+' · '+lotName5(e.lot)+'</b><p>'+lead+'</p><small>'+
   courts5[e.realm].name+' · Price +1 until settled · +'+(10+age*3)+' XP for aid or force</small>'+
   '<div class="pair5">'+cmd('relief',e.realm,e.id,civic+'<small>'+(stock?units+' '+trades6[k][4]:goods42(material,amount))+'<br>Trust +2 · unrest −3<br>'+t.benefit+'</small>',!stock&&s[material]<amount,'hot5')+
   cmd('decree',e.realm,e.id,force+'<small>'+goods42('food',forceCost)+'<br>War · fortify all<br>'+t.penalty+'</small>',s.food<forceCost)+'</div>'+
   cmd('parley',e.realm,e.id,'Mediate · Lift unrest here<small>1 order · no XP · end policy</small>')+
   '<small>Policy · Aid −1 ally price | War +1 attack</small></article>';
 }else{const left=3-(w.turn-w.origin+2)%3;h+='<div class="dispatch5">Next crisis · '+left+(left===1?' turn':' turns')+'<small>Win or resolve a case</small></div>'}
 h+='<div class="report5"><b>'+['Free ports','Allied trade −1','Royal army +1'][w.polity]+'</b><span>'+
  icon('heart')+w.peaceful+' '+icon('sword')+w.martial+'</span></div>';
 const land=c.owner.map((v,k)=>v===3?k:-1).filter(k=>k>=0);
 if(land.length)h+='<div class="towns6">'+land.map(k=>cmd('calm',Math.floor(k/2),k,lotName5(k)+' · '+w.pressure[k]+'/9<small>'+(w.pressure[k]?'Calm · '+(w.stores[2]?'1 Paver':goods42('gold',4)):'Quiet')+'</small>',!w.pressure[k]||!w.stores[2]&&s.gold<4)).join('')+'</div><small>9 unrest · use 2 loaves or lose the site</small>';
 h+='<div class="courts5">'+trades6.map((row,k)=>{
  const a=links6(s,k);
  return cmd('dispatch',i,k,icon(row[5])+row[4]+'<small>'+w.stores[k]+'/6'+(w.dispatch===k?(a.ready?' · +'+(1+Number(a.near)):' · Idle'):'')+'</small>',w.dispatch===k,w.dispatch===k?'active5':'');
 }).join('')+'</div>';
 const {a,b,ready,near}=links6(s,w.dispatch);
 h+='<small>'+structures[a][0]+' + '+structures[b][0]+' · '+(ready?near?'2 per win':'1 per win':'Build both')+' · ≤ 6 tiles doubles yield</small>';
 return h+league6(s,c)+(w.brief.length?'<div class="tidings6">'+w.brief.map(x=>'<small>'+news6(w,x)+'</small>').join('')+'</div>':'')+'</div>';
}

// A working winch at the active workshop. City registration owns both meshes across rebuilds.
function worksMarker6(s,register){
 const w=s.living6;
 if(!w)return;
 const i=w.dispatch,{a,b,ready}=links6(s,i);
 if(!ready)return;
 const source=s.town.find(q=>q.t===a),target=s.town.find(q=>q.t===b);
 const ang=(source.turn||0)*Math.PI/2,hue=trades6[i][6],offset=new T.Vector3(1.1,0,1.08).applyAxisAngle(new T.Vector3(0,1,0),ang);
 const frame=new T.Group(),hoist=new T.Group();
 post(frame,0x684431,0,.96,0,.065,1.92);
 box3(frame,0x925e38,.21,1.86,0,.89,.12,.13);
 box3(frame,hue,-.12,1.55,0,.28,.42,.06);
 for(let n=0;n<w.stores[i];n++)box3(frame,hue,.36-(n%3)*.34,.14+.25*(n>2),.3,.29,.246,.31);
 box3(hoist,0x6a4524,0,0,0,.38,.33,.38);
 box3(hoist,hue,0,0,0,.197,.344,.393);
 const base=register(bake(frame,false)),cargo=register(bake(hoist,false));
 base.position.set(source.x+offset.x,0,source.z+offset.z);base.rotation.y=ang;base.name='depot6';
 cargo.name='crane6';cargo.rotation.y=ang;
 cargo.position.set(base.position.x+.49*Math.cos(ang),.93,base.position.z-.49*Math.sin(ang));
 const speed=target.l>=4?2.6:1.7;
 return t=>{cargo.position.y=1.08+.45*Math.sin(t*speed)};
}

// Each proclamation has its own immediate consequence in addition to the ruling policy.
function mandate6(s,c,w,war){
 const e=w.event,p=c.peers[e.realm],r=w.court[e.realm];
 const next=c.peers[(e.realm+1)%3],a=w.court[(e.realm+1)%3];
 const add=(k,n)=>()=>{w.stores[k]=Math.min(6,w.stores[k]+n)};
 const receive=(k,n)=>()=>{s[k]=(s[k]||0)+n};
 const burn=()=>{p.power=1};
 const buy=()=>{p.stock=0};
 const calm=()=>{w.pressure.fill(0)};
 const convert=()=>{p.pact=true;p.trust=3};
 const freedom=()=>{r.focus=2;r.life=6};
 const border=()=>{for(const q of c.peers)q.stock=Math.max(0,q.stock-2)};
 const tax=()=>{p.stock=0;s.gold+=5};
 const league=()=>{for(const q of c.peers)q.trust=Math.min(4,q.trust+1)};
 const breakLeague=()=>{w.pact=-1;next.power=Math.max(1,next.power-2)};
 const split=()=>{r.focus=0;r.life=Math.max(1,r.life-2)};
 const reconcile=()=>{next.trust=Math.min(4,next.trust+2);next.stock=Math.min(9,next.stock+3)};
 const election=()=>{r.heir=(r.heir+1)%4;r.focus=1;r.life=6};
 const purge=()=>{r.heir=(r.heir+1)%4;r.life=2;p.power=1};
 const legislate=()=>{for(const q of c.peers)q.trust=4};
 const conquest=()=>{for(const q of c.peers)q.power=Math.max(1,q.power-3)};
 const decree=[
  [['+2 pavers',add(2,2)],['Force falls to 1',burn]],
  [['+6 timber',receive('wood',6)],['Empty their stores',buy]],
  [['+2 braces',add(0,2)],['Neighbors lose 2 stock',border]],
  [['+3 loaves',add(1,3)],['+8 timber',receive('wood',8)]],
  [['House recovers',freedom],['Rival shifts to war',split]],
  [['Neighbor trust +2',reconcile],['+3 pavers',add(2,3)]],
  [['Seat a trader',election],['New heir · Force 1',purge]],
  [['+1 tonic',receive('potion',1)],['+3 braces',add(0,3)]],
  [['Sign alliance',convert],['Split coalition',breakLeague]],
  [['All trust +1',league],['+2 steel',receive('steel',2)]],
  [['+12 food',receive('food',12)],['Empty stores · +5 gold',tax]],
  [['End all unrest',calm],['Stop all exports',()=>{for(const q of c.peers)q.stock=0}]],
  [['Two houses recover',()=>{freedom();a.life=6}],['+12 stone',receive('stone',12)]],
  [['3 of every supply',()=>{for(let i=0;i<3;i++)add(i,3)()}],['Seize +12 gold',receive('gold',12)]],
  [['Max trust with all',legislate],['All rivals −3 force',conquest]]
 ];
 return decree[e.id][Number(war)];
}

// Dashed turquoise links trace partner estates. A gold halo marks the active petition.
function borderInk6(c,w,point){
 if(!w)return '';
 const lines=[];
 const anchor=i=>c.owner.findIndex(k=>k===i);
 if(w.pact!==-1){
  const a=anchor((w.pact+1)%3),b=anchor((w.pact+2)%3);
  if(a>=0&&b>=0)lines.push('<path d="M'+point(a,72).join(' ')+' Q150 30 '+point(b,72).join(' ')+'" stroke="#71fad3" stroke-width="3.2" fill="none" stroke-dasharray="6 3"/>');
 }
 for(let k=0;k<6;k++){
  const [x,y]=point(k,72),crisis=k===w.event?.lot;
  if(crisis)lines.push('<circle class="ripple6" cx="'+x+'" cy="'+y+'" r="12.5" fill="none" stroke="#ffcf55" stroke-width="2.5"/>');
  if(c.owner[k]===3&&w.pressure[k])lines.push('<circle cx="'+x+'" cy="'+y+'" r="10.8" fill="none" stroke="#fc6746" stroke-width="3.2" stroke-dasharray="'+(w.pressure[k]*7.54)+' 80"/>');
 }
 return lines.join('');
}
