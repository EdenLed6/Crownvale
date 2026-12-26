'use strict';
// The same bit identifies an observation and the verdict it supports.
// Title, premise, witness post, partner, two field tasks, evidence, resolutions.
const chronicles9=[
 ['The hollow cradle','A child vanished from a locked room above the mill.',2,1,0,1,
 ['Mira saw small wet footprints climbing up, not down.','A red kite hangs from the roof of a forest hut.','The miller hid a spare cradle beside the underground spring.'],
 ['Mira shelters the runaway','The kite club adopts a lookout','A nursery opens by the spring']],
 ['The light upstairs','An empty inn rents the same room twice each night.',1,0,2,3,
 ['The maid swears one guest has no reflection.','The lantern glass bears two dates a century apart.','A trapdoor joins the room to a smuggling loft.'],
 ['The old guest keeps her key','The inn becomes a shrine','The loft hides escaped servants']],
 ['White silence','No bell has rung since a party crossed the pass.',2,15,4,0,
 ['The sexton packed the bells with wool.','A survivor says the first chime brought the snow down.','A line of black pennants marks a safer trail.'],
 ['The sexton trains signers','The hall opens a refuge','The pass gains a flag station']],
 ['The living furnace','An abandoned forge still delivers hot nails.',2,7,1,5,
 ['An exhausted apprentice begs you to keep her secret.','A conduit carries molten rock beneath the floor.','A tiny iron handprint marks the water wheel.'],
 ['The apprentices own the forge','The vents heat a bathhouse','A bronze foundling joins the guild']],
 ['A second sun','A caravan has started following a star below the horizon.',1,8,0,2,
 ['The well keeper says the star sings at dusk.','A chain of amber mirrors leads to a buried sanctuary.','The star moves when the astronomer turns a key.'],
 ['The well becomes a choir','The sanctuary opens to pilgrims','The star guild charts the wastes']],
 ['The bitter cure','A remedy sold on the marsh is making whole families dream alike.',0,14,3,1,
 ['A healer admits she can see through their eyes.','A captured runner carries a recipe in the hand of a prisoner.','The underground jars carry the seal of the royal hospice.'],
 ['Dreamers elect a keeper','The prisoner teaches antidotes','A public hospice replaces the cartel']],
 ['The drowned bride','A woman in salt-stiff lace returns with the tide.',1,9,4,5,
 ['The pier clerk has married the same woman seven times.','Her pilot says a husband was needed for every crossing.','Seven empty boats point toward a debt prison.'],
 ['The bride opens a ferry','The pilot carries stowaways','The prison becomes a sail loft']],
 ['Payday below','Dead miners still draw a wage.',0,3,1,6,
 ['An old clerk divides each envelope into six shares.','The pay chest holds names of children in the kiln towns.','A scratched beam records the day the owners sealed a living crew inside.'],
 ['The widows keep the ledger','A school replaces the counting house','The survivors form a union']],
 ['A kingdom reversed','The reflections in the quartz have begun casting votes.',2,4,2,0,
 ['A glazier recognizes his dead sister among the voters.','A thin brass plate can turn a portrait into a ballot.','A seam crosses both the court and the buried sanctuary.'],
 ['The departed gain a feast day','The glaziers police the polls','A common court hears two peoples']],
 ['A bath of ink','At dawn every bather wakes with the same tattoo.',1,6,5,4,
 ['The bath keeper remembers a sailor paying in blue tile.','The mark reads as a map when seen through water.','A freed mason says the mark once cancelled a debt.'],
 ['The sailors claim a guildhall','A chart house opens','Debtors gather in a free ward']],
 ['The absent enemy','Scouts return with arrows fired from inside their own camp.',0,12,7,3,
 ['A fletcher can name every archer by the cut of a feather.','The lieutenant hoards clean shafts for the city guard.','An intercepted roll lists a secret third watch.'],
 ['The fletchers lead an inquiry','The guard disbands its levy','The third watch joins the patrol']],
 ['Names in ash','A tomb bears the names of people still drawing breath.',1,19,6,5,
 ['The cantor reads a contract of sanctuary.','An open grave conceals a staircase for fugitives.','The engraver has written the date of the next eclipse.'],
 ['The choir shelters the named','The living inherit the crypt','An observatory rises over the grave']],
 ['The brass lion','An iron gate bows to beggars and shuts on soldiers.',1,10,3,7,
 ['The gatekeeper says the lion listens for a marching rhythm.','A hidden spy turns a wheel in the watch house.','The lock has been cast around a broken spear.'],
 ['The band learns a new march','The spy becomes a public warden','The gate is given to refugees']],
 ['The last wild mare','A herd circles an unmarked grave on the plain.',1,18,0,4,
 ['A groom recognizes the buried saddle of a royal messenger.','Hoofprints trace the course of a vanished river.','A rider brings a letter promising the plain to the herders.'],
 ['The stable honors the dead','The herd guards a new well','The herders govern the plain']],
 ['The ninth sluice','Someone opens a gate that the plans say was never built.',0,5,5,1,
 ['The reed cutter waits for the water to spell her name.','Under a dam slab lies an older village charter.','The hidden tunnel feeds a garden of medicinal roots.'],
 ['The reeds become a message post','The drowned village is resettled','The garden supplies a dispensary']],
 ['Cargo of clouds','A windmill grinds flour even when its sails are tied.',1,2,4,2,
 ['The miller trades bread for stories of the snow line.','An injured flier carries a sack of white feathers.','A bell rope vanishes straight up into the clouds.'],
 ['The mill becomes a wayhouse','The fliers receive a landing field','A signal tower joins the peaks']],
 ['The queen below','Every rose in the maze faces the same patch of ground.',1,17,6,0,
 ['A gardener buried a royal ring under the bower.','An old captain identifies a grave by its thorns.','An avenue of roots leads past the grave to a living orchard.'],
 ['The gardeners inherit the ring','The fallen receive a memorial','A seed bank grows in the maze']],
 ['The stitched truce','Two armies carry halves of a single banner.',2,16,7,4,
 ['A seamstress remembers stitching the oath into its hem.','The standard bears the names of deserters on both sides.','Two brothers have been exchanging prisoners in the dark.'],
 ['The seamstress witnesses a treaty','The deserters found a village','A neutral infirmary takes the field']],
 ['The walking wood','A giant oak has moved three fields in one night.',2,13,2,7,
 ['A child insists its roots walked to safety.','The rings record a century of grass fires.','A battered harness fits a trunk instead of a horse.'],
 ['The roots receive sanctuary','The grove becomes a firebreak','The timber haulers pay for new trees']],
 ['No one on the throne','A sealed court sends decrees in the handwriting of the reader.',2,11,6,3,
 ['A moth keeper has been feeding scraps of signatures to the swarm.','The dead king left a blank final will.','A masked juror carries a decree issued tomorrow.'],
 ['The court becomes an archive','The towns elect a council','A jury guards the royal seal']]
];
const traces9=[
 ['map','Chart 60%',j=>j.fog&&exploration(j)>=60],
 ['bag','Deliver cargo',j=>j.deep6?.delivered>=0],
 ['fire','Find 2 objectives',j=>j.found>=2],
 ['shield','Finish a contract',j=>j.mission8?.step===3],
 ['heart','Win with half health',(j,s)=>j.cleared&&j.hp>=health(s)/2],
 ['map','Locate all 3 posts',j=>j.deep6?.sites.every(k=>j.fog?.[k])],
 ['sword','Win on Hunt or higher',j=>j.cleared&&j.tier>=2],
 ['sword','Defeat 3 foes',j=>j.kills>=3]
];
const newTrace9=()=>({focus:-1,mask:Array(20).fill(0),ruling:Array(20).fill(0),recent:[],tasks:[],last:-1,gain:0,relay:-1,turn:0});
const bitCount9=m=>(m&1)+(m>>1&1)+(m>>2&1);
function validTrace9(s){
 const t=s?.trace9;if(t===undefined)return true;
 const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 const row=(a,max)=>Array.isArray(a)&&a.length===20&&a.every(n=>int(n,0,max));
 return !!t&&s.chapter>=2&&row(t.mask,7)&&row(t.ruling,3)&&int(t.focus,-1,19)&&int(t.last,-1,19)&&int(t.gain,0,7)&&
  (!t.gain||t.last>=0&&(t.gain&t.mask[t.last])===t.gain)&&
  t.ruling.every((v,i)=>!v||i!==t.focus&&bitCount9(t.mask[i])>=2&&!!(t.mask[i]&(1<<(v-1))))&&
  Array.isArray(t.tasks)&&t.tasks.length===Math.min(3,t.turn)&&t.tasks.every(n=>int(n,0,traces9.length-1))&&new Set(t.tasks).size===t.tasks.length&&
  Array.isArray(t.recent)&&t.recent.length<=6&&t.recent.every(n=>int(n,0,19))&&int(t.relay,-1,19)&&int(t.turn,0,1e7)&&
  (t.relay===-1||t.ruling.some(Boolean));
}
function traceCommand9(s,op,i,k=0){
 if(s.chapter<2||s.journey||!Number.isInteger(i)||!chronicles9[i])return false;
 const t=s.trace9||newTrace9();
 if(op==='follow'&&!t.ruling[i]){
  t.focus=t.focus===i?-1:i;s.trace9=t;return true;
 }
 if(op==='rule'&&!t.ruling[i]&&bitCount9(t.mask[i])>=2&&Number.isInteger(k)&&k>=0&&k<3&&(t.mask[i]&(1<<k))){
  t.ruling[i]=k+1;if(t.focus===i)t.focus=-1;
  s.xp+=60;s.domain.ink+=2;
  recordDeed(s,regions23[i].name+' · '+chronicles9[i][7][k]);
  return true;
 }
 if(op==='relay'&&t.ruling.some(Boolean)&&i===freshRegion9(s,true)&&t.relay<0){
  t.relay=i;return true;
 }
 if(op==='drop'&&t.relay===i){t.relay=-1;return true}
 return false;
}
// Prefer unseen terrain and different traversal mechanics. A bookmarked case stays put.
function freshRegion9(s,relay=false){
 const t=s.trace9||newTrace9(),old=t.recent.map(i=>regions23[i].job);
 const start=(t.turn*7+t.ruling.filter(Boolean).length*11)%20;
 const choices=regions23.map((_,i)=>(i+start)%20).filter(i=>relay||!t.ruling[i]);
 const weight=i=>(t.recent.includes(i)?-100:0)+(old.slice(0,3).includes(regions23[i].job)?-20:0)+
  (!s.outlands?.[i]?4:0)+(relay?0:bitCount9(t.mask[i])*7)+(t.ruling[chronicles9[i][3]]?2:0);
 return choices.sort((a,b)=>weight(b)-weight(a))[0]??-1;
}
function traceTask9(t,i){
 const pool=traces9.map((_,k)=>k).filter(k=>!t.tasks.includes(k));
 const seed=Math.imul(i+1,104729)^Math.imul(t.turn+1,2654435761);
 return pool[Math.floor(roll23(seed)()*pool.length)];
}
const linkedGifts9=[['food',5],['wood',5],['gold',3]];
function traceHome9(s,j,fell){
 const i=j?.expanse;
 if(s.chapter<2||!j||s.journey!==j||fell||!(j.hp>0)||j.road||j.under43||j.wild!=='expanse'||!Number.isInteger(i)||!chronicles9[i]||j.tracePaid9)return [];
 j.tracePaid9=true;
 const t=s.trace9??=newTrace9();
 const out=[],c=chronicles9[i],before=t.mask[i];
 // A bookmark guides exploration. Returning alive banks earned evidence in every frontier.
 if(!t.ruling[i]){
  for(let k=1;k<=2;k++)if(traces9[c[3+k]][2](j,s))t.mask[i]|=1<<k;
 }
 t.last=i;t.gain=(t.mask[i]^before)|(j.interview9===true?before&1:0);
 if(t.gain)out.push(c[0]+' · '+bitCount9(t.mask[i])+'/3 clues · Journal');
 if(t.focus===i&&!t.gain&&bitCount9(t.mask[i])<2)out.push(c[0]+' · Still seeking '+nextLead9(t,i));
 if(!j.cleared)return out;
 if(t.relay===i&&t.turn<1e7&&traces9[traceTask9(t,i)][2](j,s)){
  const n=8+2*j.tier;
  s.gold+=n;s.xp+=25;t.tasks=[traceTask9(t,i),...t.tasks].slice(0,3);t.turn++;t.relay=-1;
  out.push('Courier · +'+n+' gold · +25 XP');
 }
 const law=t.ruling[c[3]];
 if(law){
  const [res,n]=linkedGifts9[law-1];s[res]+=n;
  out.push(chronicles9[c[3]][7][law-1]+' · +'+n+' '+res);
 }
 t.recent=[i,...t.recent].slice(0,6);
 return out;
}
function nextLead9(t,i){
 const c=chronicles9[i];
 return !(t.mask[i]&1)?settlements6[i][c[2]]:traces9[c[!(t.mask[i]&2)?4:5]][1];
}
function witness9(s,j,k,el){
 const i=j.expanse,c=chronicles9[i];
 if(!c||s.chapter<2||c[2]!==k||j.under43||s.trace9?.ruling[i])return;
 const box=document.createElement('div');box.className='witness9';el.prepend(box);
 function draw(){
  const heard=s.trace9?.mask[i]&1,[name,role,question]=witnesses9[i];
  box.innerHTML=roomView9(i)+'<strong>'+(i===0?badge15('mill'):'')+name+' · '+role+'</strong><small>'+c[1]+'</small>'+(heard?'<b>✓ '+c[6][0]+'</b>':'<button type="button">'+icon('quest')+question+'</button>');
 }
 draw();
 box.onclick=e=>{
  if(!e.target.closest('button')||!el.isConnected||s!==state||s.journey!==j||j.deep6.below||deepDoor6(j)!==k||s.trace9?.mask[i]&1)return;
  const t=s.trace9??=newTrace9();t.mask[i]|=1;j.interview9=true;
  if(t.focus<0)t.focus=i;
  save();soundCue('seal7');draw();
 };
}

function traceGoal9(i,k){
 const c=chronicles9[i];
 return k?traces9[c[k+3]]:['quest','Interview · '+settlements6[i][c[2]]];
}
function traceBanner9(s,i){
 if(s.chapter<2)return '';
 const c=chronicles9[i],t=s.trace9,law=t?.ruling[c[3]],focused=t?.focus===i,ready=bitCount9(t?.mask[i]||0)>=2;
 const note=t?.ruling[i]?c[7][t.ruling[i]-1]:ready?'Verdict ready · Journal':focused||t?.mask[i]?nextLead9(t,i):'Interview · '+settlements6[i][c[2]];
 const gift=law?linkedGifts9[law-1]:null;
 return '<div class="traceBanner9">'+(i===0?badge15('mill'):icon('codex'))+'<span><b>'+c[0]+(i===0?' · Cedar mill':'')+'</b>'+(focused&&!ready?'<small>Map pin · '+bitCount9(t.mask[i])+'/2 · Any 2 · return alive</small>':'')+'<small>'+note+'</small></span>'+
  (gift?'<span>+'+gift[1]+icon(gift[0])+'<small>per win</small></span>':'')+'</div>'+
  (t?.relay===i?'<div class="traceCourier9">'+icon('bag')+' Courier · '+traces9[traceTask9(t,i)][1]+' + win</div>':'');
}
function traceLegend9(s,mode,guide,tracked){
 const here=tracked.find(g=>g.tool&&mode==='royal'||g.areas?.some(k=>atlasMode(k)===mode));
 if(here)return '<strong>✦ '+escapeVale(here.title)+'</strong><small>'+escapeVale(here.where)+' · '+escapeVale(here.progress)+'</small>';
 const t=s.trace9;
 if(mode==='lands'&&s.chapter>=2){
  const i=t?.focus>=0?t.focus:t?.relay>=0?t.relay:freshRegion9(s);
  if(i>=0)return '<strong>'+regions23[i].name+' · '+(t?.focus===i?'Case':t?.relay===i?'Courier':'Suggested')+'</strong><small>'+
   (t?.focus===i?(bitCount9(t.mask[i])>=2?'Verdict ready · Journal':nextLead9(t,i)):t?.relay===i?traces9[traceTask9(t,i)][1]+' + win':chronicles9[i][0])+'</small>';
 }
 return '<strong>Walk · Danger</strong><small>✓ Charted · Ride</small>';
}
function traceBook9(s){
 if(s.chapter<2)return '';
 const t=s.trace9,n=t?.ruling.filter(Boolean).length||0;
 const pending=t?.mask.filter((m,i)=>!t.ruling[i]&&bitCount9(m)>=2).length||0;
 return '<details class="chronicles9"><summary>'+icon('map')+'Frontier cases <b>'+(pending?pending+' ready':n+'/20')+'</b></summary><section></section></details>';
}
function traceHero9(i){
 const c=regions23[i],hex=n=>'#'+n.toString(16).padStart(6,'0');
 const pine='<path d="M4 1l-3 7h2l-3 4h8L5 8h2Z"/>';
 const stones='<path d="M0 11V3h1V1h2v2h2V1h2v10H5V7H2v4Z"/>';
 return '<svg aria-hidden="true" class="traceView9" viewBox="0 0 300 67" preserveAspectRatio="xMidYMid slice"><rect width="300" height="67" fill="'+hex(c.leaf)+'"/><circle cx="'+(100+8*i)+'" cy="26" r="20" fill="'+hex(c.accent)+'"/><path d="M0 21l36 11 34-22 27 18 27-4 27 9 29-15 17 12 38-20 65 16v48H0Z" fill="'+hex(c.ground)+'"/><path d="M0 40q42 16 124 0t176-1v37H0Z" fill="'+hex(c.water)+'"/><g fill="#18282d">'+[3,18,38,56,95,235,266,281].map((x,k)=>'<g transform="translate('+x+' '+(6+((k+1)*(i+2)%27))+') scale('+(1.35+((i+k*7)%17)*.1)+')">'+([3,7,8,9,10,11,12,17,19].includes(i)?stones:pine)+'</g>').join('')+'<path d="M0 26l55 12 47 1 75 31 58-35 65-7V70H0Z"/></g></svg>';
}
function traceLedger9(s,i){
 const t=s.trace9||newTrace9(),c=chronicles9[i],m=t.mask[i],won=t.ruling[i],paired=c[3],side=t.ruling[paired];
 const control=(op,id,label,attr='')=>'<button type="button" data-trace9="'+op+':'+id+'" '+attr+'>'+label+'</button>';
 const proof=k=>{
  const [pic,action]=traceGoal9(i,k);
  if(!(m&1<<k))return '<li>'+icon(pic)+action+'</li>';
  const [res,n]=linkedGifts9[k];
  return '<li class="found9"><span>'+c[6][k]+'</span><b>✓</b></li>'+
   (!won&&bitCount9(m)>=2?'<li>'+control('rule',k,'<span>'+c[7][k]+'<small>Chart '+settlements6[paired][k]+'</small></span><b>+'+n+icon(res)+'</b>')+'</li>':'');
 };
 const next=t.relay>=0?t.relay:freshRegion9(s,true),relay=t.relay===next;
 const route=next>=0&&t.ruling.some(Boolean)?'<div class="traceRoute9">'+icon('bag')+'<span><b>Courier · '+regions23[next].name+'</b><small>'+traces9[traceTask9(t,next)][1]+' + win · 25 XP + gold</small></span>'+control(relay?'drop':'relay',next,relay?'Drop':'Take')+'</div>':'';
 const list=chronicles9.map((a,n)=>'<option '+(n===i?'selected':'')+' value="'+n+'">'+(t.ruling[n]?'✓ ':bitCount9(t.mask[n])>=2?'★ ':t.focus===n?'✦ ':'')+regions23[n].name+'</option>').join('');
 const recent=t.last===i&&!won&&(t.focus===i||m)?'<small class="latest9">'+(t.gain?'Last trip · +'+bitCount9(t.gain)+(bitCount9(t.gain)===1?' clue':' clues'):bitCount9(m)<2?'Last trip · No new clue':'Your verdict is ready')+'</small>':'';
 const focus=t.focus===i;
 const choose=won?'':control('follow',i,focus?'✓ Map pin':'Map pin','aria-pressed="'+focus+'"');
 const benefit=won?linkedGifts9[won-1]:null;
 const resolution=won?'<p class="judged9">'+(i===0?badge15('mill'):'')+c[7][won-1]+' · +'+benefit[1]+icon(benefit[0])+' / '+regions23[paired].name+' win · '+settlements6[paired][won-1]+' charted</p>':'';
 return '<div class="traceStrip9">'+control('prev',i,'‹','aria-label="Previous region"')+'<select aria-label="Frontier case region">'+list+'</select>'+control('next',i,'›','aria-label="Next region"')+'</div>'+
  '<div class="traceHero9">'+traceHero9(i)+'<b>'+(i===0?badge15('mill'):'')+c[0]+(i===0?' · Cedar mill':'')+'</b></div><p>'+c[1]+'</p>'+
  (side?'<small class="partner9">From '+regions23[paired].name+' · '+chronicles9[paired][7][side-1]+'</small>':'')+
  '<div class="traceProgress9"><span>'+[0,1,2].map(k=>'<i class="'+(m&1<<k?'lit':'')+'"></i>').join('')+'</span><b>'+(won?'Resolved':bitCount9(m)>=2?'Choose once':'Any 2 clues')+'</b>'+choose+'</div>'+
  recent+resolution+
  (!won&&bitCount9(m)>=2?'<small>Permanent aid / '+regions23[paired].name+' win</small>':'')+
  '<ul>'+[0,1,2].map(proof).join('')+'</ul>'+
  (won?'':'<small>Return alive · Verdict +60 XP · +2 insight</small>')+route;
}
function bindTrace9(parent){
 const box=parent?.querySelector('.chronicles9');
 if(!box)return;
 const t=state.trace9,ready=n=>n>=0&&!t.ruling[n]&&bitCount9(t.mask[n])>=2;
 const pending=t?.mask.findIndex((_,n)=>ready(n))??-1;
 let i=t?.focus>=0?t.focus:ready(t?.last)?t.last:pending>=0?pending:freshRegion9(state);
 if(i<0)i=0;
 const title=parent.querySelector('header h2'),old=title?.textContent;
 const area=box.querySelector('section'),paint=()=>{area.innerHTML=traceLedger9(state,i)};
 box.addEventListener('toggle',()=>{if(!box.isConnected)return;if(title)title.textContent=box.open?'Frontier cases':old;if(box.open){paint();box.scrollIntoView({block:'start'})}});
 area.onchange=e=>{if(e.target.tagName==='SELECT'&&chronicles9[+e.target.value]){i=+e.target.value;paint()}};
 area.onclick=e=>{
  const b=e.target.closest('button[data-trace9]');
  if(!b?.isConnected||!box.open||state.journey)return;
  const [op,n]=b.dataset.trace9.split(':');
  if(op==='next'||op==='prev')i=(i+(op==='next'?1:19))%20;
  else{
   if(!traceCommand9(state,op,op==='rule'?i:+n,+n))return;
   save();soundCue(op==='rule'?'seal7':'tap');
   const t=state.trace9,pending=t.mask.filter((m,k)=>!t.ruling[k]&&bitCount9(m)>=2).length;
   box.querySelector('summary b').textContent=pending?pending+' ready':t.ruling.filter(Boolean).length+'/20';
   if(op==='rule'){screen();toast('Verdict · +60 XP · +2 insight')}
  }
  paint();
 };
}

// A verdict establishes a route to one specific post in the partner region.
// Its scout shares a small local chart, never the route or boss position.
function scoutPost9(s,j){
 if(s.journey!==j||!j.deep6||j.under43||j.road)return false;
 const i=j.expanse,slot=s.trace9?.ruling[chronicles9[i][3]];
 if(!slot)return false;
 const cell=j.deep6.sites[slot-1];
 for(const k of [cell,...adj23(cell)])if(j.grid[k])j.fog[k]=1;
 return true;
}
const witnesses9=[
 ['Mira','Miller','Where did the child go?'],['Linn','Chambermaid','Who sleeps upstairs?'],
 ['Sael','Sexton','Why the silence?'],['Anka','Apprentice','Who works the forge?'],
 ['Tolla','Well keeper','What rises at dusk?'],['Erne','Healer','Whose dream is this?'],
 ['Jaro','Pier clerk','Have they met before?'],['Wynn','Bookkeeper','Who takes the pay?'],
 ['Odo','Glazier','Whom did you recognize?'],['Sayra','Bath keeper','Who paid you?'],
 ['Elan','Fletcher','Can you trace an arrow?'],['Bren','Cantor','Why list the living?'],
 ['Ion','Gatekeeper','What does the lion hear?'],['Fera','Groom','Whose saddle is that?'],
 ['Tess','Reed cutter','Who calls your name?'],['Selka','Miller','What do you trade?'],
 ['Vit','Gardener','What did you bury?'],['Niri','Seamstress','Who stitched the oath?'],
 ['Ruf','Shepherd','Why did it move?'],['Lise','Moth keeper','What do they eat?']
];
function roomView9(i){
 const c=regions23[i],hex=n=>'#'+n.toString(16).padStart(6,'0');
 const coat=hex(c.accent),skin=['#ecb276','#975c43','#d88c5a','#834b35','#efc291'][i%5],hair=['#613321','#311e24','#a95c28','#d8cbb1'][i%4];
 const rack=[0,1,3,6,7,9,10,13,15,17].includes(i);
 const shelves=rack?'<path d="M0 25h65m-65 23h65m150 0h65m-65-23h65" stroke="#995e38" stroke-width="3"/>'+Array.from({length:10},(_,k)=>'<path fill="'+[coat,'#748668','#c88740'][k%3]+'" transform="translate('+(8+18*(k%3)+(k>5?215:0))+' '+(Math.floor(k/3)%2?47:24)+')" d="M0 0v-10l3-3v-5h4v5l3 3V0Z"/>').join(''):'';
 return '<svg class="witnessRoom9" viewBox="0 0 280 88" aria-hidden="true"><rect width="280" height="88" fill="#311f29"/><path d="M65 70V0h150v70Z" fill="#704432"/>'+shelves+
 '<path d="M77 67V35Q77 4 110 4t33 31v32Z" fill="'+hex(c.leaf)+'" stroke="#b08248" stroke-width="3"/><circle cx="98" cy="24" r="11" fill="#ffefa0"/><path d="M78 42l29-12 32 7v29H78Z" fill="'+hex(c.ground)+'"/><path d="M110 4v62M77 39h66" stroke="#3d2832" stroke-width="3"/>'+
 '<path d="M107 78Q114 49 153 48Q184 43 193 78Z" fill="'+coat+'"/><path d="M129 53l21 24 20-24-14-3-8 4-9-4Z" fill="#493139"/><path d="M134 48l2-28h27l1 28-16 13Z" fill="'+skin+'"/>'+
 '<path d="M130 51q-9-34 8-40 35-8 30 38l-7-17-11-11-14 10-2 15Z" fill="'+hair+'"/>'+
 (i%3===0?'<path d="M122 23l17-20 23 4 10 16Z" fill="#7f3244"/>':i%3===2?'<path d="M121 31q27-58 54 0l-14-12-22-2Z" fill="'+coat+'"/>':'')+
 '<path stroke="#31232a" stroke-width="3" d="M139 35h5m7 0h5m-12 11h8"/><rect y="71" width="280" height="17" fill="#593528"/><path d="M0 73h280" stroke="#ba7951" stroke-width="3"/>'+
 '<rect x="52" y="47" width="10" height="28" fill="#ffd190"/><path class="glow9" d="M57 47Q46 44 58 29Q60 33 62 39T57 47" fill="#fff19a"/><circle class="glow9" cx="56" cy="42" r="27" fill="#ffb45c" opacity=".23"/></svg>';
}

