'use strict';
// All persistent effects derive from completed passages and signed receipts.
const wakeStories42=[
 {
  name:'The stolen river',sky:'#68566d',land:'#293d49',ink:'#f6ba55',
  scene:'Kit found three tolls for a ferry that sank last winter.',
  aim:'Rebuild the crossing in time order.',
  clues:[['gold','Fare','The coins lie in fresh pitch.'],['wood','Plank','The split board was dry when patched.'],['fire','Hot pitch','The patch covers the split.']],
  key:'120',truth:'The ferry sails again. Someone charged the dead to cross.',
  choices:[['Protect the ferryman','He guides families past the toll.'],['Seize the ledger','A clerk gives you the mint stamp.']],
  next:['The ferryman points to a kiln.','The stamp was cast in a kiln.']
 },{
  name:'The glass witness',sky:'#96543c',land:'#452d39',ink:'#c2ece9',
  scene:'A glassmaker denies ever seeing the forged seals.',
  aim:'Trace one seal from mould to wreck.',
  clues:[['brassKey','Mould','A chipped lock left a crescent in wax.'],['shield','Hull','A crescent seal under the waterline.'],['gem','Glass','A perfect wax cast trapped inside the glass.']],
  key:'021',truth:'The seal travelled under the hull, hidden inside a glass float.',
  choices:[['Smuggle out the witness','Her skiff joins your ferry.'],['Buy her furnace','A guild apprentice fires it each morning.']],
  next:['The witness shows you a green flame.','The furnace burns an impossible green.']
 },{
  name:'Green fire',sky:'#314958',land:'#142f37',ink:'#71f6bb',
  scene:'A false beacon lures the grain boats onto rocks.',
  aim:'Follow the signal from the hill to the wreck.',
  clues:[['food','Flour','The last sack is soaked in seawater.'],['fire','Beacon','A mirrored beam strikes the tiller.'],['map','Tiller','The helmsman turned toward the light.']],
  key:'120',truth:'A guild mirror turned the beacon. The orders bear your seal.',
  choices:[['Break the mirror','Pilots return to navigating by stars.'],['Turn it inland','Caravans use the light to reach your gate.']],
  next:['A pilot leads you to a forger.','A caravan brings the forger in chains.']
 },{
  name:'The borrowed face',sky:'#4a4161',land:'#252039',ink:'#ffdea3',
  scene:'Your double has been signing orders in the keep.',
  aim:'Put the forger’s tools in order.',
  clues:[['quest','Letter','Fresh wax stains a finished signature.'],['brassKey','Ring','Wax covers the carved face.'],['helm','Mask','Worn to pass the guards before writing.']],
  key:'201',truth:'The double is a hungry actor. His patron runs the lock gates.',
  choices:[['Hide the actor','The masks become a floating theatre.'],['Call a hearing','The guild names its patron in court.']],
  next:['The actor slips a key into your palm.','The court surrenders the last key.']
 },{
  name:'The last lock',sky:'#7f5360',land:'#322737',ink:'#e7c880',
  scene:'The gatekeeper is gone. Floodwater rises beneath the mills.',
  aim:'Drain the lock without sinking the barge.',
  clues:[['gold','Chain','The gate lifts only with the barge tied.'],['map','Sluice','Water must drain before the gate lifts.'],['wood','Mooring','Tie up while water is high.']],
  key:'210',truth:'The false tolls paid for a second channel. Its charter is yours.',
  choices:[['Free the water','The river belongs to every house.'],['Charter the locks','Guild dues keep the gates repaired.']]
 }
];
const guilds42=['Riverfolk','Iron Guild'];
const cargo42=[
 {name:'Ferry bread',icon:'food',a:'farm',b:'market',start:{food:8},end:{wood:2},out:'gold',n:5,side:1},
 {name:'Kiln bricks',icon:'stone',a:'quarry',b:'forge',start:{stone:10},end:{wood:5},out:'ore',n:1,side:2},
 {name:'Field kits',icon:'potion',a:'granary',b:'alchemist',start:{food:12},end:{gold:3},out:'potion',n:1,side:1},
 {name:'Signal lenses',icon:'gem',a:'forge',b:'academy',start:{stone:14},end:{gold:4},out:'ink',n:1,side:2}
];
function blankCity42(){return {treaties:[],trail:'',marks:{},cargo:null,loads:0,deals:0}}
function voyages42(s){
 return (s.victories||0)+Object.values(s.explorations||{}).reduce((n,v)=>n+v,0)+
  (Array.isArray(s.outlands)?s.outlands.reduce((n,v)=>n+v,0):0)+(s.discoveries42?.length||0);
}
function validCity42(s){
 if(typeof validCrew43==='function'&&!validCrew43(s))return false;
 const c=s.city42;
 if(c===undefined)return true;
 if(!c||!Array.isArray(c.treaties)||c.treaties.length>wakeStories42.length||!c.treaties.every(v=>v===1||v===2))return false;
 if(typeof c.trail!=='string'||!/^[012]{0,3}$/.test(c.trail)||new Set(c.trail).size!==c.trail.length)return false;
 if(c.treaties.length===wakeStories42.length&&c.trail||c.trail.length===3&&wakeStories42[c.treaties.length]?.key!==c.trail)return false;
 if(c.dial!==undefined){
  if(c.trail.length!==3||![2,4].includes(c.treaties.length)||!Number.isInteger(c.dial)||c.dial<0||c.dial>(c.treaties.length===2?31:39))return false;
 }
 if(!c.marks||typeof c.marks!=='object'||Array.isArray(c.marks))return false;
 if(!Object.entries(c.marks).every(([d,v])=>s.districts?.includes(d)&&Object.hasOwn(districts,d)&&Number.isInteger(v)&&cargo42[v]))return false;
 if(c.cargo!==null&&(!Number.isInteger(c.cargo)||!cargo42[c.cargo]))return false;
 if(s.outlands!=null&&!Array.isArray(s.outlands)||s.explorations!=null&&typeof s.explorations!=='object')return false;
 const earned=voyages42(s);
 return Number.isSafeInteger(earned)&&c.treaties.length<=earned&&[c.loads,c.deals].every(v=>Number.isSafeInteger(v)&&v>=0&&v<=earned)&&
  (c.cargo===null||c.loads<earned);
}
function storyNeed42(s){
 const i=s.city42?.treaties.length||0;
 if(s.chapter<2)return 'Complete chapter 2';
 if(i===wakeStories42.length)return '';
 if(voyages42(s)<=i)return 'Win another expedition';
 if(i===1&&!s.city42.loads)return 'Ship a load · Highkeep › Charters';
 if(i===2&&!Object.values(s.explorations||{}).some(Boolean))return 'Win in the Wild lands';
 if(i===3&&!s.outlands?.some(Boolean))return 'Clear a Frontier';
 if(i===4&&!Object.keys(s.city42.marks).length)return 'Assign a district · Highkeep › Charters';
 return '';
}
function sealed42(c){
 const i=c.treaties.length;
 return i===2?c.dial===31:i===4?c.dial%8===5:true;
}
function adjustRiver42(s,n){
 const c=s.city42,i=c?.treaties.length;
 if(s.journey||!c||storyNeed42(s)||sealed42(c)||c.trail!==wakeStories42[i]?.key||!Number.isInteger(n)||n<0||n>(i===2?4:2))return false;
 if(i===2)c.dial=(c.dial??21)^[3,7,14,28,24][n];
 else{
  const a=(c.dial||0)>>3,b=(c.dial||0)%8,flow=Math.min(7-b,a);
  c.dial=n===0?32+b:n===1?(a-flow)*8+b+flow:a*8;
 }
 return true;
}
function lockPanel42(c){
 if(c.treaties.length===2){
  const mask=c.dial??21;
  return '<h3>Light all five lanterns</h3><small>Tap one to flip it and its neighbors.</small><div class="lamps42">'+Array.from({length:5},(_,k)=>
   '<button data-dial="'+k+'" aria-label="Lantern '+(k+1)+'" aria-pressed="'+!!(mask>>k&1)+'">'+icon('fire')+'</button>').join('')+'</div>';
 }
 const a=(c.dial||0)>>3,b=(c.dial||0)%8;
 const basin=(x,n)=>'<div class="basin42" style="--depth:'+x/n*100+'%"><strong>'+x+' / '+n+'</strong></div>';
 return '<h3>Hold 5 in the lock</h3><div class="pools42">'+basin(a,4)+'<b>→</b>'+basin(b,7)+'</div><div class="pools42">'+
  ['Fill tank','Pour →','Drain lock'].map((label,k)=>'<button data-dial="'+k+'" '+([a===4,!a||b===7,!b][k]?'disabled':'')+'>'+label+'</button>').join('')+'</div>';
}
function witness42(s,n,sign=false){
 if(s.journey||storyNeed42(s)||!Number.isInteger(n))return false;
 const c=s.city42||blankCity42(),story=wakeStories42[c.treaties.length];
 if(!story)return false;
 if(sign){
  if(c.trail!==story.key||!sealed42(c)||![1,2].includes(n))return false;
  c.treaties.push(n);c.trail='';delete c.dial;s.xp+=60;
  recordDeed(s,story.name+' · '+story.choices[n-1][0]);
 }else{
  if(n<0||n>2||c.trail.includes(n))return false;
  c.trail+=n;
  if(c.trail.length===3&&c.trail!==story.key)c.trail='';
 }
 s.city42=c;return true;
}
function fleet42(s,side){
 return s.city42?.treaties.filter(v=>v===side).length||0;
}
function loadPlan42(s,i){
 const p=cargo42[i],c=s.city42||blankCity42(),need=[p.a,p.b].filter(t=>!lvl(s,t));
 const local=s.town.find(b=>(b.t===p.a||b.t===p.b)&&c.marks[districtAt(b.x,b.z)]===i);
 const tier=Math.min(lvl(s,p.a),lvl(s,p.b));
 const extra=Number(!!local)+Number(tier>=5)+Number(tier>=10)+Number(fleet42(s,p.side)>=3);
 const pair=typeof crewExtra43==='function'?crewExtra43(s,'load',i):0;
 const n=p.n+extra*(i?1:2)+pair;
 return {p,local,need,n,tier,extra,pair};
}
function charter42(s,d,i){
 if(s.journey||!s.districts?.includes(d)||!Object.hasOwn(districts,d)||!Number.isInteger(i)||!cargo42[i]||s.chapter<2)return false;
 const c=s.city42||blankCity42();
 if(c.marks[d]===i||c.cargo!==null)return false;
 c.marks[d]=i;s.city42=c;return true;
}
function loadAction42(s,i,finish){
 if(s.journey||s.chapter<2||!Number.isInteger(i)||!cargo42[i])return false;
 const c=s.city42||blankCity42();
 if(c.loads>=voyages42(s)||c.cargo!==(finish?i:null))return false;
 const {p,n,need}=loadPlan42(s,i);
 if(need.length||!pay(s,finish?p.end:p.start))return false;
 if(finish){
  const wallet=p.out==='ink'||p.out==='ore'?s.domain:s;
  wallet[p.out]+=n;c.cargo=null;c.loads++;
 }else c.cargo=i;
 s.city42=c;return true;
}
function cancelLoad42(s,i){
 const c=s.city42;
 if(s.journey||!c||!Number.isInteger(i)||c.cargo!==i)return false;
 give(s,cargo42[i].start);c.cargo=null;return true;
}
const arrivals42=[
 ['Storm refugees','Lysa of the Ford','food',9,'gold',4,1],
 ['Guild fair','Eron the smith','wood',12,'ore',1,2],
 ['Broken levee','Old Nara','stone',15,'potion',1,1],
 ['Glass festival','Seth the jeweller','gold',8,'ink',1,2],
 ['Pilgrim train','Lysa of the Ford','wood',11,'food',16,1],
 ['Night auction','Eron the smith','stone',12,'gold',6,2]
];
function trader42(s){
 const i=s.city42?.deals||0,[event,name,k,cost,out,n,side]=arrivals42[i%arrivals42.length];
 const discount=fleet42(s,side);
 const pair=typeof crewExtra43==='function'?crewExtra43(s,'deal',i):0;
 return {event,name,k,price:cost-discount,out,n:n+pair,side,discount,i,pair};
}
function trade42(s,i){
 if(s.journey||!lvl(s,'market')||s.chapter<2||!Number.isInteger(i))return false;
 const c=s.city42||blankCity42();
 if(i!==c.deals||i>=voyages42(s))return false;
 const {k,price,out,n}=trader42(s);
 if(!pay(s,{[k]:price}))return false;
 const wallet=out==='ore'||out==='ink'?s.domain:s;
 wallet[out]+=n;c.deals++;s.city42=c;return true;
}

function wakeEntry42(s){
 const done=s.city42?.treaties.length||0;
 const progress=done===5?'Five chapters sealed':storyNeed42(s)||wakeStories42[done].name;
 return row('wake42','brassKey','The river charter · '+done+'/5',progress);
}
function riverWindow42(story,i){
 const towers=Array.from({length:9},(_,n)=>{
  const x=6+n*36,y=51+((n+1)*(13+i))%29;
  return '<g transform="translate('+x+' '+y+')"><path d="M0 43V0H22V43" fill="#24192a"/><path d="M-3 0L11 -18 25 0" fill="#432839"/><path d="M4 15V6H8V15M14 15V6H18V15" fill="'+story.ink+'"/></g>';
 }).join('');
 const scenes=[
  '<path d="M97 78H206L193 91H114Z" fill="#43222a"/><path d="M155 78V17H150V78M153 22L202 66H154Z" fill="#e1b175"/>',
  '<path d="M108 88V53L140 36V19H163V36L196 54V88Z" fill="#371824"/><path d="M132 87V67Q150 40 170 67V87Z" fill="#ffad3b"/><path class="smoke42" d="M145 14Q134 9 142 3T137 -6" fill="none" stroke="#f4ccaa" stroke-width="7"/>',
  '<path d="M166 42L288 4V49Z" fill="#97ffcc" opacity=".45"/><path d="M136 90L143 39H168L176 90M136 39L156 14L176 39" fill="#2b2835"/><path d="M150 44H162V55H150Z" fill="#c7ffda"/>',
  '<path d="M104 36L154 45L203 36Q199 83 154 90Q110 83 104 36Z" fill="#d2ac71"/><path d="M114 48L146 56Q128 73 114 48M194 48L162 56Q180 73 194 48" fill="#2a1720"/>',
  '<path d="M90 90V26H124V65Q160 24 196 65V26H230V90H196V82Q160 40 124 82V90Z" fill="#241d2e"/><path d="M103 38H111V51H103ZM209 38H217V51H209Z" fill="#ffbc57"/>'
 ];
 return '<svg class="river42" aria-hidden="true" viewBox="0 0 320 112"><defs><linearGradient id="locksky42" x2="0" y2="1"><stop stop-color="'+story.sky+'"/><stop offset="1" stop-color="'+story.ink+'"/></linearGradient></defs>'+
 '<rect fill="url(#locksky42)" width="320" height="112"/><circle cx="66" cy="34" r="19" fill="#fff6c9"/><path d="M0 77L44 39L65 54L100 31L171 66L222 20L253 48L293 24L320 47V93H0Z" fill="'+story.land+'" opacity=".68"/>'+
 towers+'<rect fill="'+story.land+'" y="81" width="320" height="31"/>'+scenes[i]+'<path class="ripples42" stroke="'+story.ink+'" opacity=".72" d="M4 88h36m7 5h74m89 0h35m-5 9h40M85 105h26m26 -6h57M19 100h27m188 -16h49"/></svg>';
}
function wakePanel42(note='',last=''){
 if(state.journey)return;
 const s=state,c=s.city42||blankCity42(),i=c.treaties.length,story=wakeStories42[i],previous=wakeStories42[i-1],choice=c.treaties.at(-1)-1;
 const gate=storyNeed42(s),solved=story&&c.trail===story.key;
 const standing='<small>Influence</small><div class="compact42">'+guilds42.map((g,k)=>'<span>'+icon(k?'shield':'map')+g+' '+fleet42(s,k+1)+'</span>').join('')+'</div>';
 let html=riverWindow42(story||previous,Math.min(4,i))+standing;
 if(last)html+='<div class="paid42" role="status">'+last+'</div>';
 if(!story||gate){
  if(gate)html+='<h3>'+gate+'</h3><small>Eligible wins and caches · '+voyages42(s)+' / '+(i+1)+'</small>';
  if(!story)html+='<h3>'+guilds42[Number(fleet42(s,2)>fleet42(s,1))]+' holds the river</h3>';
  html+=(last?c.treaties.slice(0,-1):c.treaties).map((v,k)=>'<p>✓ '+wakeStories42[k].choices[v-1][1]+'</p>').join('')+cta('close','Done');
 }else if(solved&&!sealed42(c)){
  html+=lockPanel42(c);
 }else if(solved){
  html+='<p>'+story.truth+'</p>'+story.choices.map(([name,effect],index)=>'<button class="cta fate42" data-side="'+(index+1)+'">'+name+'<small>'+effect+'</small><b>'+guilds42[index]+' +1</b></button>').join('')+
  '<small>Permanent · +60 XP · Cheaper trades<br>3 allies boost their cargo</small>';
 }else{
  html+='<b>'+story.name+'</b><p>'+(previous?previous.next[choice]+' ':'')+story.scene+'</p><h3>'+story.aim+'</h3>'+
  '<div class="order15">'+story.clues.map((_,index)=>'<span>'+(index+1)+' '+(c.trail[index]!==undefined?icon(story.clues[+c.trail[index]][0]):'○')+'</span>').join('')+'</div><div class="proof42">'+story.clues.map(([pic,name,tip],k)=>{
   const pos=c.trail.indexOf(k);
   return '<button data-piece="'+k+'" '+(pos>=0?'disabled':'')+'>'+icon(pic)+'<b>'+(pos<0?'':(pos+1)+'. ')+name+'</b><small>'+tip+'</small></button>';
  }).join('')+'</div><div class="note42" role="status">'+(note||'Tap the evidence in sequence')+'</div>'+
  (c.trail?'<button class="cta" data-clear>Reset order</button>':'');
 }
 panel('River Charter · '+Math.min(5,i+1)+' of 5','brassKey','<div class="wake42">'+html+'</div>',false);
 const box=modal.querySelector('.wake42');
 box.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||!box.isConnected||s!==state||s.journey||!story||storyNeed42(s))return;
  if(b.hasAttribute('data-dial')){
   if(adjustRiver42(s,Number(b.dataset.dial))){soundCue('gear');save();wakePanel42()}
   return;
  }
  if(b.hasAttribute('data-clear')){c.trail='';save();wakePanel42();return}
  const sign=b.hasAttribute('data-side'),n=Number(sign?b.dataset.side:b.dataset.piece);
  if(!witness42(s,n,sign))return;
  save();
  if(sign){
   rebuild();screen();fanfare();
   wakePanel42('',story.choices[n-1][1]+' +60 XP');
  }else{
   const miss=!s.city42.trail;
   soundCue(miss?'stone':'gear');
   wakePanel42(miss?'That order contradicts the evidence':'');
  }
 };
}
function goods42(k,n){
 return '<span class="goods42">'+ledgerIcon(k)+n+'</span>';
}
function caravan42(s){
 if(s.chapter<2)return '';
 const v=trader42(s),available=voyages42(s)-v.i;
 if(!available)return '<small class="rest42">Next caravan · Win an expedition</small>';
 return '<div class="stall42"><b>'+v.event+'</b><small>'+v.name+' · '+guilds42[v.side-1]+(v.discount?' · Save '+v.discount:'')+(v.pair?' · Pair +1':'')+'</small>'+
 cta('deal42:'+v.i,'Trade '+goods42(v.k,v.price)+' → '+goods42(v.out,v.n),'primary',s[v.k]<v.price)+'</div>';
}
function loadCard42(s,i){
 const c=s.city42||blankCity42(),{p,n,need,local,tier,pair}=loadPlan42(s,i),pending=c.cargo===i,price=pending?p.end:p.start;
 const caption=(pending?'2. Ship':'1. Pack')+' '+Object.entries(price).map(([k,n])=>goods42(k,n)).join('');
 const route=[p.a,p.b].map(t=>'<span class="'+(!lvl(s,t)?'missing42':'')+'">'+structures[t][0]+'</span>').join(' → ');
 const badges=(local?' · District ✓':'')+(tier>=5?' · Tier '+tier:'')+(fleet42(s,p.side)>=3?' · Ally ✓':'')+(pair?' · Pair +'+pair:'');
 return '<div class="cargo42"><div><b>'+icon(p.icon)+p.name+'</b><b>+'+goods42(p.out,n)+'</b></div><small>'+route+'</small>'+
 '<small>'+guilds42[p.side-1]+badges+'</small>'+(!pending&&!need.length?'<small>2. Ship · '+Object.entries(p.end).map(([k,n])=>goods42(k,n)).join('')+'</small>':'')+
 (need.length?'<small>Build '+structures[need[0]][0]+'</small>':cta((pending?'ship42:':'pack42:')+i,caption,'primary',!canPay(s,price)||!pending&&voyages42(s)<=c.loads))+
 (pending?'<small>✓ Packed '+Object.entries(p.start).map(([k,n])=>goods42(k,n)).join('')+'</small>'+cta('refund42:'+i,'Unpack · Full refund',''):'')+'</div>';
}
function cargoHouse42(s,open=false){
 if(s.chapter<2)return '';
 const c=s.city42||blankCity42(),credits=voyages42(s)-c.loads;
 const districtsHTML=s.districts.map(d=>'<div class="district42"><b>'+districts[d][0]+'</b><div>'+cargo42.map((p,i)=>
 btn('charter42:'+d+':'+i,icon(p.icon),c.marks[d]===i?'selected':'',p.name,c.cargo!==null)).join('')+'</div>'+
 '<small>'+(c.marks[d]===undefined?'Choose a specialty':cargo42[c.marks[d]].name+' · '+[cargo42[c.marks[d]].a,cargo42[c.marks[d]].b].map(t=>structures[t][0]).join(' or '))+'</small></div>').join('');
 return (typeof courtPanel5==='function'?courtPanel5(s):'')+(typeof crewHouse43==='function'?crewHouse43(s):'')+'<details class="cargoHouse42" '+(open||c.cargo!==null?'open':'')+'><summary>'+icon('chest')+'River trade · '+credits+(credits===1?' load':' loads')+'</summary>'+
 '<small>1 load per win or frontier cache. Both buildings at Lv 5 and 10 boost output.</small>'+
 '<div class="cargoGrid42">'+(c.cargo===null?cargo42.map((_,i)=>loadCard42(s,i)).join(''):loadCard42(s,c.cargo))+'</div>'+
 '<h3>District specialties</h3><small>'+(districtsHTML?'Place either workshop in its district for extra goods. Change freely between loads.':'Expand the town to assign a specialty.')+'</small>'+districtsHTML+'</details>';
}
function portAction42(a){
 const [op,k,v]=a.split(':');
 if((op==='hire43'||op==='craft43')&&typeof peopleAction43==='function')return peopleAction43(op,k,v);
 if(op==='wake42'){wakePanel42();return true}
 if(!['deal42','pack42','ship42','refund42','charter42'].includes(op))return false;
 const deal=op==='deal42';
 if(state.journey||activeService()!==(deal?'market':'keep'))return true;
 const i=Number(k),vessel=deal?trader42(state):null;
 const ok=deal?trade42(state,i):op==='charter42'?charter42(state,k,Number(v)):op==='refund42'?cancelLoad42(state,i):loadAction42(state,i,op==='ship42');
 if(!ok)return true;
 save();screen();
 if(op==='charter42'||op==='ship42'||deal)rebuild();
 if(deal)market();else council(true);
 const mark=op==='refund42'?modal.querySelector('[data-do="pack42:'+i+'"]')?.closest('.cargo42'):op==='charter42'?modal.querySelector('[data-do="'+a+'"]')?.closest('.district42'):modal.querySelector(deal?'.stall42,.rest42':'.cargoHouse42');
 if(mark)mark.scrollIntoView({block:op==='charter42'||op==='refund42'?'center':'nearest'});
 if(deal||op==='ship42'){
  const reward=deal?'+'+vessel.n+' '+vessel.out:'+'+loadPlan42(state,i).n+' '+cargo42[i].out;
  const target=modal.querySelector(deal?'.stall42,.rest42':'.cargoHouse42 summary');
  target?.insertAdjacentHTML('afterend','<div role="status" class="paid42">'+reward+'</div>');
 }
 soundCue('gear');return true;
}

// A chartered channel has room for one boat per reach. Crossings stay clear.
function ferryTraffic42(s,register){
 const winch=typeof worksMarker6==='function'&&worksMarker6(s,register);
 const c=s.city42;
 if(!c)return winch||null;
 const boats=[],colors=[0x40b0b1,0xda8b32],crests=new T.Group();
 for(const b of s.town){
  const i=c.marks[districtAt(b.x,b.z)],p=cargo42[i];
  if(!p||b.t!==p.a&&b.t!==p.b)continue;
  const standard=new T.Group(),hue=[0xffbd36,0xcf5743,0x219b99,0x8b5ccd][i];
  post(standard,0x684031,0,1.34,0,.055,2.64);
  box3(standard,hue,.29,2.1,0,.55,.93,.05);
  box3(standard,0xffda7a,.29,2.2,.04,.24,.24,.03).rotation.z=.79;
  box3(standard,0xffda7a,.29,1.78,.04,.53,.058,.033);
  standard.position.set(b.x-.97,0,b.z+1.02);crests.add(standard);
 }
 if(crests.children.length){const m=register(bake(crests));m.name='charterMarks42'}
 for(const [k,side] of c.treaties.entries()){
  const anchor=[3,-3,9,-9,15][k];
  if(s.trim?.some(t=>t.t==='bridge'&&Math.abs(t.z-anchor)<3.4))continue;
  const boat=new T.Group(),color=colors[side-1];
  box3(boat,0x794127,0,.17,0,.73,.25,1.52);
  for(const sign of [-1,1]){
   box3(boat,0xd59759,sign*.33,.34,0,.08,.17,1.5);
   box3(boat,0xb5653d,0,.24,sign*.8,.7,.26,.38).rotation.x=-sign*.42;
  }
  post(boat,0x502b25,0,.99,0,.041,1.78);
  if(side===1){
   for(let x=0;x<5;x++)box3(boat,x===2?0xffebbc:color,(x-2)*.204,1.21,.14-.035*(x-2)**2,.212,.88,.058);
  }else{
   for(const x of [-.18,.18])for(const z of [-.4,.4])box3(boat,0x8d9393,x,.46,z,.29,.31,.39);
   box3(boat,color,.29,1.55,0,.57,.42,.08);
  }
  const mesh=register(bake(boat,false));mesh.name='ferry42';boats.push({mesh,anchor});
 }
 return t=>{
  if(winch)winch(t);
  for(const {mesh,anchor} of boats){
   const phase=t*.52+anchor,z=anchor+Math.sin(phase)*1.43;
   mesh.position.set(river(z),.02*Math.sin(t*2+anchor),z);
   mesh.rotation.y=Math.atan(.34+.462*Math.cos(z*.44-.4));mesh.rotation.z=.04*Math.sin(t*1.6+anchor);
  }
 };
}
