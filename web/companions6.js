'use strict';
// Evidence indexes are positions in the scene. Each matched pair supports a different mandate.
const houseBook6=[
 {name:'Kit',title:'The cooper’s fire',site:'Fox Ford',realm:'Kestrel',color:'#72d4b5',
  origin:['The refuge smells of pitch. Kit saw someone cut a firebreak.','Two school desks burned. Kit found a bucket tipped over the sill.'],
  evidence:[['sack','Blue dust','Flour ground from the relief grain.'],['candle','Cold wick','Horsehair soaked in black pitch.'],['letter','Dock pass','A black stain reeks of pitch.'],['woman','Baker','“Blue flour? We shared the last sack.”']],
  paths:[
   [[0,3],'Clear the baker','Neighbors shared the ration. Kit asks them to keep a common store.',2,0,0,'A widow took the winter key. The guards want it back.','Give every family a key','Put a sentry at the door','Kit turns the mill into a public granary.','A sentry counts every scoop at the new gate.'],
   [[1,2],'Seize the fireboats','A convoy carries the same fuel. Kit will guide the river watch.',5,1,1,'The pilot confesses to save a deckhand. Somebody must answer for the fire.','Pardon the crew','Confiscate the convoy','The crew joins Kit as fire wardens.','Kit gives the captured boats to the town watch.']
  ]},
 {name:'Ona',title:'A fare for the dead',site:'Moss Port',realm:'Myr',color:'#88c6ff',
  origin:['A guest at the sanctuary paid with a coin buried years ago.','Ona sees a widow boarding a ferry under a dead man’s name.'],
  evidence:[['boat','Hull','A funeral wreath caught in the rudder.'],['man','Pilot','“We ferry the bereaved for a wreath.”'],['chain','Chain','The final link is stamped with a crow.'],['stamp','Token','The smuggler’s toll bears a crow.']],
  paths:[
   [[0,1],'Protect the mourners','The names belong to witnesses in hiding. Ona offers them passage.',1,3,3,'The ferryman leaves his boat to the nameless. His daughter comes to claim it.','Give the daughter a seat','Give the boat to the fleet','Ona seats the daughter beside the nameless.','A floating court replaces the old landing.'],
   [[2,3],'Block the smugglers','Toll collectors are selling forged names. Ona volunteers for the blockade.',6,2,2,'The blockade catches a barge of fever medicine. Its owner sold the forged names.','Let the cargo pass','Arrest the owner','Apothecaries mark each free crossing with a white oar.','Customs officers answer to the captives they once sold.']
  ]},
 {name:'Tern',title:'Snow in the rookery',site:'Ash Spire',realm:'Vespin',color:'#f1aa78',
  origin:['The sentry swears he saw a hawk fly through the locked gate.','The scout returns with two orders tied to one hawk.'],
  evidence:[['banner','Pennant','A triangle was cut from the indigo hem.'],['guard','Sentry','“I followed bare feet into the snow.”'],['window','Sill','Bare footprints turn away from the gate.'],['scroll','Dispatch','An indigo triangle covers the seal.']],
  paths:[
   [[1,2],'Hide the deserter','An unarmed runner escaped the fort. Tern has a plan to take testimony.',4,2,2,'The runner names a captain who once sheltered Tern. Her soldiers demand proof.','Hear both accounts','Seal the garrison','Tern founds an open court in the rookery.','The runner trains an independent watch.'],
   [[0,3],'Hunt the standard bearer','Only an officer could have cut that banner. Tern calls his scouts.',3,1,1,'The traitor has taught the hawks a new call. A prisoner offers to teach it to us.','Exchange the prisoner','Train a secret wing','Border patrols now share one warning call.','Tern carries the last royal code beyond the pass.']
  ]}
];
const houseBonuses6=['+8 timber','−2 foe damage','−4 trap damage','+8 coins'];
const fieldPledges6=[
 ['Return with a shelter','Win a shelter project'],
 ['Catch the arsonists','Win at risk 2+'],
 ['Deliver the sick','Win above half health'],
 ['Trace the toll','Win underground'],
 ['Copy a frontier map','Win with 55% mapped'],
 ['Find the signal','Win with a side trail']
];
function household6(){
 return {active:-1,heir:-1,folk:houseBook6.map(()=>({seen:0,vow:0,service:0,trial:0,loyalty:0,moves:[]}))};
}
function lineHouse6(s,i){
 const a=s?.stories5;
 return [a?.decisions,a?.ferry,a?.wax][i]||[];
}
function housePath6(i,p){return houseBook6[i].paths[p.vow-1]}
function oathReady6(p,path){return path[0].every(k=>p.seen&(1<<k))}
function validCompanions6(s){
 const c=s?.companions6;
 if(c===undefined)return true;
 const integer=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi;
 if(s.chapter<2||!c||!integer(c.active,-1,2)||!integer(c.heir,-1,2)||!Array.isArray(c.folk)||c.folk.length!==3)return false;
 for(let i=0;i<3;i++){
  const p=c.folk[i],line=lineHouse6(s,i);
  if(!p||!integer(p.seen,0,15)||!integer(p.vow,0,2)||!integer(p.service,0,2)||!integer(p.trial,0,2)||!integer(p.loyalty,0,5))return false;
  if(p.seen&&(!Array.isArray(line)||!line.length||!s.inquiries?.[i]?.choice))return false;
  if(p.vow?!oathReady6(p,housePath6(i,p)):(p.service||p.trial||p.loyalty))return false;
  if(p.service===2&&!(s.realms5?.wards?.[housePath6(i,p)[3]]>0))return false;
  if(c.active===i&&(!p.service||line.length<3))return false;
  if(!Array.isArray(p.moves)||p.moves.length>40)return false;
  if(p.moves.length&&(!p.service||line.length<5||!houseReplay6(i,p)))return false;
  if(p.trial&&!houseReplay6(i,p)?.done)return false;
  if(c.heir===i&&(!p.trial||line.length!==7))return false;
 }
 return true;
}
function governor6(s){
 const c=s?.companions6,i=c?.active;
 if(!(i>=0))return null;
 const p=c.folk[i];
 return {name:houseBook6[i].name,realm:i,policy:p.trial||p.vow,loyalty:p.loyalty};
}
function tiltHouse6(p,n){
 const before=p.loyalty;
 p.loyalty=Math.max(0,Math.min(5,before+n));
 return before!==p.loyalty;
}
function affectGovernor6(s,realm,policy){
 const g=governor6(s);
 if(!g||g.realm!==realm||![1,2].includes(policy))return false;
 return tiltHouse6(s.companions6.folk[realm],g.policy===policy?1:-1);
}
function serveHouse6(s,p,i,kind){
 if(p.service)return false;
 p.service=kind;tiltHouse6(p,1);
 recordDeed(s,houseBook6[i].name+' · '+(kind===1?'Field pledge':'City pledge'));
 return true;
}
function resolveCompanions6(s){
 const c=s.companions6;
 if(!c)return;
 c.folk.forEach((p,i)=>{
  if(p.vow&&!p.service&&s.realms5?.wards?.[housePath6(i,p)[3]]>0)serveHouse6(s,p,i,2);
 });
}
function companionJourney6(s,j,fell){
 const c=s.companions6,receipts=typeof riverHome7==='function'?riverHome7(s,j,fell):[];
 if(!c||fell||j!==s.journey||!j.cleared||!(j.hp>0)||j.expanse==null)return receipts;
 const tests=[()=>j.season5?.grant===1&&j.season5.paid,()=>j.tier>=2,()=>j.hp*2>health(s),
  ()=>!!j.under43,()=>exploration(j)>=55,()=>!!j.front43?.paid];
 c.folk.forEach((p,i)=>{
  if(!p.vow||!tests[i*2+p.vow-1]())return;
  if(serveHouse6(s,p,i,1))receipts.push(houseBook6[i].name+' · Pledge kept');
  else if(p.loyalty<3&&tiltHouse6(p,1))receipts.push(houseBook6[i].name+' · Trust +1');
 });
 return receipts;
}
function houseSeatVote6(i,p,verdict){
 if(verdict===2)return 1;
 const seat=housePath6(i,p)[5];return seat===1?0:seat;
}
function householdVotes6(s){
 const votes=typeof riverVotes7==='function'?riverVotes7(s):[0,0,0,0],c=s.companions6;
 c?.folk.forEach((p,i)=>{
  if(!p.trial)return;
  const seat=houseSeatVote6(i,p,p.trial);
  votes[seat]+=3+(c.heir===i?9:0);
 });
 return votes;
}
function oathBenefit6(s,type){
 const extra=typeof riverBuff7==='function'?riverBuff7(s,type):0;
 const g=governor6(s);
 if(!g||!g.loyalty)return extra;
 const p=s.companions6.folk[g.realm];
 return extra+(housePath6(g.realm,p)[4]===type?Math.min(2,g.loyalty):0);
}
function succession6(s){
 const c=s.companions6,i=c?.heir;
 if(!(i>=0))return '';
 const p=c.folk[i],path=housePath6(i,p);
 return '<p>'+houseBook6[i].name+' inherits the seal. '+path[8+p.trial]+'</p>';
}
function householdMove6(s,op,i,n){
 if(s.journey||![0,1,2].includes(i)||!lineHouse6(s,i).length||!s.inquiries?.[i]?.choice||s.stories5?.open!==-1)return false;
 const c=s.companions6||household6(),p=c.folk[i],k=lineHouse6(s,i).length;
 let note='';
 if(op==='inspect'){
  if(p.vow||![0,1,2,3].includes(n)||p.seen&(1<<n))return false;
  p.seen|=1<<n;
 }else if(op==='vow'){
  if(p.vow||![1,2].includes(n)||!oathReady6(p,houseBook6[i].paths[n-1]))return false;
  p.vow=n;p.loyalty=lineHouse6(s,i)[0]===n?3:2;
  note=housePath6(i,p)[1];
 }else if(op==='govern'){
  if(k<3||!p.service||c.active===i||n!==c.active)return false;
  c.active=i;note=houseBook6[i].site+' · Governor';
 }else if(op==='turn'||op==='undo'||op==='reset'){
  if(k<5||!p.service||p.trial)return false;
  if(op==='turn'){
   if(p.moves.length>=40||!houseReplay6(i,{...p,moves:[...p.moves,n]}))return false;
   p.moves.push(n);
  }else{
   if(!p.moves.length)return false;
   if(op==='undo')p.moves.pop();else p.moves=[];
  }
 }else if(op==='trial'){
  if(k<5||p.trial||!p.service||![1,2].includes(n)||!houseReplay6(i,p).done)return false;
  p.trial=n;tiltHouse6(p,n===p.vow?1:-1);
  const other=c.folk[(i+1)%3];
  if(other.vow)tiltHouse6(other,(other.trial||other.vow)===n?1:-1);
  note=housePath6(i,p)[6+n];
 }else if(op==='heir'){
  if(k!==7||!p.trial||p.loyalty<3||c.heir!==-1||c.active!==i||n!==p.trial)return false;
  c.heir=i;note='Heir to the crown';
 }else return false;
 s.companions6=c;
 if(note)recordDeed(s,houseBook6[i].name+' · '+note);
 resolveCompanions6(s);return true;
}

function houseGame6(i,p){
 const mirror=k=>p.vow===1?k:i?15-k:3-Math.floor(k/4)+(k%4)*4;
 const tiles=Array.from({length:16},(_,k)=>k),inside=(a,b)=>b>=0&&b<16&&Math.abs(a%4-b%4)<=1;
 if(i===0){
  const fire=mirror(5),homes=[3,12,15].map(mirror),stone=[4,1,10].map(mirror);
  const spread=v=>{
   const hot=new Set([fire]);
   for(const k of hot)for(const n of [k+1,k-1,k+4,k-4])
    if(inside(k,n)&&!stone.includes(n)&&!(v&(1<<n)))hot.add(n);
   return hot;
  };
  return {start:0,n:16,hint:'Block the fire · save 3 homes with 2 ditches',
   step:(v,k)=>k===fire||homes.includes(k)||stone.includes(k)||!(v&(1<<k))&&clueCount({mask:v})===2?undefined:v^(1<<k),
   done:v=>homes.every(k=>!spread(v).has(k)),view:v=>{
    const hot=spread(v);
    return tiles.map(k=>[k===fire?'fire':homes.includes(k)?'house':stone.includes(k)?'stone':v&(1<<k)?'water':'land',hot.has(k)]);
   }};
 }
 if(i===1){
  const rocks=[3,4,8,10].map(mirror),marks=[7,9].map(mirror),pier=mirror(15);
  return {start:[mirror(0),0],n:4,hint:'Collect both passengers, stop at the anchor · glide to a bank',
   step:([at,seen],k)=>{
    const d=[-4,-1,1,4][k];let a=at;
    while(inside(a,a+d)&&!rocks.includes(a+d)){
     a+=d;
     if(marks.includes(a))seen|=1<<marks.indexOf(a);
    }
    if(a!==at)return [a,seen];
   },done:([a,z])=>a===pier&&z===3,
   view:([a,z])=>tiles.map(k=>[k===a?'boat':rocks.includes(k)?'stone':marks.includes(k)?z&(1<<marks.indexOf(k))?'rescued':'person':k===pier?'pier':'wave',false])};
 }
 const flags=[0,2,5,7,10,13].map(mirror);
 const reaches=(a,b)=>a%4===b%4||Math.floor(a/4)===Math.floor(b/4);
 const safe=(v,k)=>tiles.some(n=>v&(1<<n)&&reaches(n,k));
 return {start:0,n:16,hint:'Set 2 beacons · signal all flags along rows or columns',
  step:(v,k)=>flags.includes(k)||!(v&(1<<k))&&clueCount({mask:v})===2?undefined:v^(1<<k),
  done:v=>flags.every(k=>safe(v,k)),view:v=>tiles.map(k=>[flags.includes(k)?safe(v,k)?'lit':'flag':v&(1<<k)?'beacon':safe(v,k)?'beam':'land',false])};
}
function houseReplay6(i,p){
 const r=houseGame6(i,p);
 let v=r.start;
 for(const n of p.moves){
  if(!Number.isInteger(n)||n<0||n>=r.n||r.done(v))return null;
  v=r.step(v,n);if(v===undefined)return null;
 }
 return {r,v,done:r.done(v)};
}


function houseButton6(op,i,n,text,active=false,off=false,aria=''){
 return '<button type="button" data-house="'+[op,i,n].join(':')+'"'+(active?' aria-pressed="true"':'')+(off?' disabled':'')+
  (aria?' aria-label="'+aria+'"':'')+'>'+text+'</button>';
}
function houseScene6(i,p,selected){
 const h=houseBook6[i],positions=[[[22,74],[77,37],[67,81],[28,30]],[[27,75],[21,33],[75,34],[76,75]],[[18,46],[76,75],[72,26],[29,79]]][i];
 const scene=[
  '<path fill="#5c3533" d="M0 112V29L78 0L145 31V112M144 112V39H288V112"/><path stroke="#301b28" stroke-width="8" d="M0 32L78 0L145 31M18 15V115M129 19V108M162 40V106M270 40V108"/><g class="turn6" transform-origin="141 104"><g transform="translate(141 104) scale(.83)">'+dossierProp('wheel')+'</g></g>',
  '<path fill="#142745" d="M0 42L50 6L122 55L171 9L262 56L288 30V92H0Z"/><path fill="#337088" d="M0 77H288V162H0Z"/><path class="wake6" stroke="#8bc6c7" stroke-width="3" d="M7 100H58M67 111H148M139 108H182M212 119H282M107 144H155"/><path fill="#492e2a" d="M0 66H85V81H75V92H64V81H24V92H10V81H0M181 131H288V162H181Z"/>',
  '<path fill="#45445e" d="M0 68L92 13L160 62L221 10L288 50V162H0Z"/><path fill="#8cb0c9" d="M0 111L68 80L132 108L236 62L288 88V162H0Z"/><path fill="#171a31" d="M0 162V77H14V90H31V77H41V99L112 115V27H109V13H123V22H136V13H150V22H165V13H180V27H177V113L288 94V162Z"/><path fill="#efb365" d="M134 51H144V72H134ZM155 51H165V72H155Z"/>'
 ][i];
 const points=selected.map(k=>positions[k].map((v,a)=>v*(a?1.62:2.88)).join(',')).join(' ');
 return '<div class="stage6"><svg viewBox="0 0 288 162" aria-hidden="true">'+
  '<defs><linearGradient id="skyHouse6" x2="0" y2="1"><stop stop-color="#151a32"/><stop offset="1" stop-color="'+h.color+'"/></linearGradient></defs><path fill="url(#skyHouse6)" d="M0 0H288V162H0Z"/><circle fill="#ffde98" cx="143" cy="40" r="20"/>'+scene+
  (selected.length===2?'<polyline stroke="#ffe89b" stroke-width="3" stroke-dasharray="4 4" points="'+points+'"/>':'')+'</svg>'+
  h.evidence.map(([img,name],k)=>{
   const [x,y]=positions[k],size=img==='banner'?.36:img==='stamp'||img==='scroll'||img==='candle'?.46:img==='boat'?.49:.61;
   const glyph='<svg aria-hidden="true" viewBox="-26 -26 52 52"><g transform="translate(0 '+(img==='banner'?13:['guard','man','woman'].includes(img)?8:0)+') scale('+size+')">'+dossierProp(img)+'</g></svg>';
   return '<div style="left:'+x+'%;top:'+y+'%">'+houseButton6('inspect',i,k,glyph,selected.includes(k),false,name+(p.seen&(1<<k)?' examined':''))+'</div>';
  }).join('')+'</div>';
}
function houseEvidence6(s,i,p,selected){
 const h=houseBook6[i],lead=h.origin[lineHouse6(s,i)[0]-1],vow=h.paths.findIndex(path=>path[0].every(k=>selected.includes(k)));
 const facts=selected.map(k=>h.evidence[k][2]).join(' ');
 let action='';
 if(vow>=0){
  const path=h.paths[vow];
  action='<p>'+path[2]+'</p>'+houseButton6('vow',i,vow+1,'Swear · '+path[1]+'<small>'+houseBonuses6[path[4]]+' · '+(vow?'War':'Peace')+' · final</small>');
 }else if(selected.length===2)action='<p>Unrelated · choose another clue</p>';
 return '<h3>'+h.title+'</h3><p>'+lead+'</p>'+houseScene6(i,p,selected)+
  '<p aria-live="polite">'+(facts||'Link two clues · two possible oaths')+'</p>'+action;
}
function houseBoard6(i,p){
 const {r,v,done}=houseReplay6(i,p),view=r.view(v);
 const names={land:'Empty',water:'Ditch',stone:'Rock',house:'Home',boat:'Boat',wave:'Water',pier:'Pier',person:'Passenger',flag:'Flag',beam:'Light',fire:'Fire',rescued:'Rescued',lit:'Signalled',beacon:'Beacon'};
 const next=n=>r.step(v,n)!==undefined&&p.moves.length<40;
 const cells=view.map(([kind,hot],k)=>{
  const label=names[kind]+(hot?' on fire':'')+', row '+(1+Math.floor(k/4))+', column '+(1+k%4),token='<span class="tile6 '+kind+(hot?' hot':'')+'">'+heraldry6(kind)+'</span>';
  return i===1?'<span role="img" aria-label="'+label+'">'+token+'</span>':houseButton6('turn',i,k,token,false,!next(k),label);
 }).join('');
 const steer=i===1?'<div class="grid6">'+['↑','←','→','↓'].map((g,k)=>houseButton6('turn',i,k,g,false,!next(k),['North','West','East','South'][k])).join('')+'</div>':'';
 return done?'<p class="won6">✓ '+['Families safe','Evacuation complete','Watchtowers linked'][i]+'</p>':
  '<p>'+r.hint+'</p>'+turns229(p.moves.length,40,!!p.moves.length&&p.moves.length<40&&!Array.from({length:r.n},(_,k)=>k).some(next))+'<div class="grid6 sceneGame6">'+cells+'</div>'+steer+
  '<div class="tools6">'+houseButton6('undo',i,0,'Undo',false,!p.moves.length)+houseButton6('reset',i,0,'Reset',false,!p.moves.length)+'</div>';
}
function houseSeat6(s,c,i){
 const p=c.folk[i],h=houseBook6[i],path=housePath6(i,p),stage=lineHouse6(s,i).length,active=c.active===i;
 const mandate=(p.trial||p.vow)===1?'Peace':'War';
 const pledge=fieldPledges6[i*2+p.vow-1];
 let body='<p>'+path[1]+' · '+h.realm+' · '+mandate+'</p>';
 if(!p.service||p.loyalty<3)body+='<p>'+(p.service?'Restore trust':pledge[0])+' · Frontiers · '+pledge[1]+'</p>';
 if(!p.service)return body+'<p>Or fund '+issueBook5[path[3]][7]+' · Border council</p>';
 if(stage<3)return body+'<p>✓ '+(p.service===1?'Field':'City')+' pledge · Office at story 3/7</p>';
 body+='<p>'+h.site+' · '+(p.loyalty>=2?(mandate==='Peace'?'Trade discount':'Attack +2'):'Court needs 2 trust')+'</p>';
 const half=['+4 timber','−1 foe damage','−2 trap damage','+4 coins'];
 const reward=!p.loyalty?'No bonus':(p.loyalty===1?half:houseBonuses6)[path[4]];
 body+=houseButton6('govern',i,c.active,(active?'Governor':'Appoint')+' · '+h.name+'<small>Sagas · '+reward+'</small>',active,active);
 if(stage<5)return body+'<p>Hearing at story 5/7</p>';
 if(!p.trial){
  body+='<h3>Hearing · '+h.site+'</h3><p>'+path[6]+'</p>'+houseBoard6(i,p);
  if(houseReplay6(i,p).done){
   const rival=(i+1)%3,other=c.folk[rival];
   for(let n=1;n<=2;n++){
    const consequence=(who,preference)=>houseBook6[who].name+' '+(preference===n?'+1':'−1');
    const trust=consequence(i,p.vow)+(other.vow?' · '+consequence(rival,other.trial||other.vow):'');
    const court=s.saga.ending<0?' · '+sagaFactions[houseSeatVote6(i,p,n)]+' +3':'';
    body+=houseButton6('trial',i,n,path[6+n]+'<small>'+(n===1?'Peace':'War')+' · '+trust+court+'</small>');
   }
  }
  return body;
 }
 body+='<p>'+path[8+p.trial]+'</p>';
 if(c.heir===i)return body+'<p>✓ Heir · '+h.name+'</p>';
 if(c.heir!==-1)return body+'<p>Heir · '+houseBook6[c.heir].name+'</p>';
 if(stage<7)return body+'<p>Succession at story 7/7</p>';
 if(!active||p.loyalty<3)return body+'<p>Succession · Governor with 3 trust</p>';
 return body+'<details><summary>Name an heir</summary>'+houseButton6('heir',i,p.trial,'Crown '+h.name+'<small>Permanent'+(s.saga.ending<0?' · +9 court votes':' · Legacy')+'</small>')+'</details>';
}
function houseBody6(s,i,selected){
 const c=s.companions6||household6(),p=c.folk[i],h=houseBook6[i];
 return '<div class="names6">'+houseBook6.map((q,n)=>houseButton6('tab',n,0,q.name,n===i,!lineHouse6(s,n).length)).join('')+'</div>'+
  (p.vow?'<span class="trust6" aria-label="Trust '+p.loyalty+' of 5">Trust · '+'♥'.repeat(p.loyalty)+'♡'.repeat(5-p.loyalty)+'</span>'+houseSeat6(s,c,i):houseEvidence6(s,i,p,selected));
}
function houseEntry6(s){
 if(!houseBook6.some((_,i)=>lineHouse6(s,i).length))return '';
 return '<details class="house6"><summary>'+icon('crown')+'Household · Oaths</summary><section></section></details>';
}
function bindHouse6(el){
 const door=el.querySelector('.house6');
 if(!door)return;
 let i=governor6(state)?.realm??houseBook6.findIndex((_,n)=>lineHouse6(state,n).length),selected=[];
 const area=door.querySelector('section');
 const draw=()=>{area.innerHTML=houseBody6(state,i,selected)};
 door.addEventListener('toggle',()=>{if(door.open)draw()});
 door.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-house]');
  if(!b||b.disabled||!door.open||!b.isConnected)return;
  const [op,who,k]=b.dataset.house.split(':'),n=+k,oldTop=b.getBoundingClientRect().top;
  if(op==='tab'){i=+who;selected=[];draw();return}
  if(i!==+who)return;
  if(op==='inspect'){
   if(selected.includes(n))selected=selected.filter(v=>v!==n);
   else selected=[...selected.slice(-1),n];
  }
  const applied=householdMove6(state,op,i,n);
  if(!applied&&op!=='inspect')return;
  if(applied){save();screen()}
  draw();
  const again=area.querySelector('[data-house="'+b.dataset.house+'"]');
  if(again){
   modal.firstElementChild.scrollTop+=again.getBoundingClientRect().top-oldTop;
   if(!again.disabled)again.focus({preventScroll:true});
  }else if(op==='turn')area.querySelector('.won6')?.scrollIntoView({block:'center'});
  else door.scrollIntoView({block:'nearest'});
  soundCue(['trial','heir','vow'].includes(op)?'victory':'gear');
 });
}


// Keep the board readable across WebViews with different symbol and emoji fonts.
function heraldry6(kind){
 const flame='<path fill="#ffb142" d="M8 32Q0 22 11 12L12 20Q23 14 18 3Q40 22 28 32Q18 39 8 32"/><path d="M14 32Q11 27 20 19Q19 23 23 25Q28 35 14 32" fill="#fff0a8"/>';
 const flag='<path stroke="#ffe9ac" stroke-width="3" d="M9 34V6"/><path fill="#ffd369" d="M10 6L32 9L28 16L31 22L10 19Z"/>';
 const check='<path d="M8 20L16 28L33 10" stroke="#f8ffde" stroke-linejoin="round" stroke-linecap="round" stroke-width="4" fill="none"/>';
 const water='<path d="M4 16Q9 12 15 16T26 16T36 16M4 24Q9 20 15 24T26 24T36 24" stroke="#8edaff" stroke-width="2.5" fill="none"/>';
 const paths={
  land:'<path fill="#dcdfbd" d="M16 20L20 16L24 20L20 24Z"/>',
  stone:'<path fill="#838da6" d="M3 26L11 11L22 7L35 20V31H5Z"/><path fill="#b9c1cf" d="M3 26L11 11L22 7L17 21Z"/>',
  house:'<path fill="#ffebb3" d="M8 18H32V33H8Z"/><path fill="#d5803c" d="M2 19L20 4L38 19Z"/><path fill="#3e2026" d="M16 33V23H24V33"/>',
  boat:'<path fill="#ffb45c" d="M2 24H38L30 32H10Z"/><path fill="#ffe2ac" d="M17 4V21H4ZM21 3L34 21H21Z"/>',
  pier:'<path stroke="#ffedc6" stroke-width="3.5" stroke-linecap="round" fill="none" d="M20 13V34M10 16H30M4 22Q20 44 36 22"/><circle stroke="#ffedc6" stroke-width="3" fill="none" cx="20" cy="9" r="4"/>',
  person:'<path fill="#f5bf70" d="M7 33L12 21L20 17L28 21L33 33Z"/><circle fill="#fff1c3" cx="20" cy="10" r="7"/>',
  beam:'<path d="M3 20H37M20 3V37" stroke="#fff5b0" stroke-width="2" stroke-dasharray="4 4"/>',
  beacon:'<path d="M20 0V40M0 20H40M5 5L35 35M5 35L35 5" stroke="#fff6bc" stroke-width="2"/><circle fill="#fff8bf" cx="20" cy="20" r="10"/>',
  fire:flame,water,wave:water,flag,lit:check,rescued:check
 };
 return '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">'+paths[kind]+'</svg>';
}

