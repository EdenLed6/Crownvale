'use strict';
// A chapter pairs an expedition with a promise. Its resolution changes the next destination.
const fellowship13=[
 {name:'Kit',role:'Cooper',hue:'#75e4c5',icon:'bag',skill:'Dry pack',power:n=>'Keep up to '+n+' of each lost good on defeat',
  title:'The fireboat',close:['The ferry now carries a barrel of fresh water for every family.','Each rooftop keeps a red barrel. Three knocks bring the whole street.'],
  scenes:[
   ['A charred hoop','A cask sealed with my stamp washed up in the roots. I never sold it.','wood','Call the lost lights',3,
    ['Follow the cargo','coast','Light the signal fires',2,'The ferry log shows a second cooper using my mark.'],
    ['Scout the ridge','peaks','Read the wind vanes',3,'The wind carried ash uphill from a hidden workshop.']],
   ['The second brand','My apprentice is alive. Someone locked her in a traveling kiln.','frost','Light all three pass fires',3,
    ['Float a key','marsh','Light a way for the ferryman',3,'She etched a warning on the key. The kiln is a weapon.'],
    ['Break the axle','hollow','Charge both sockets',4,'The kiln tipped over. Underneath it, we found a pitch tank.']],
   ['Borrowed sparks','She built the tank to heat shelters. The watch wants it for a siege.','3','Seal the vents',3,
    ['Warm the caravans','2','Reach the shelters',3,'We riveted the tank shut. The caravan children painted it blue.'],
    ['Train a fire watch','9','Escort the royal mason home',3,'The mason fitted a pump. My apprentice taught everyone to use it.']]
  ]},
 {name:'Ona',role:'Ferry pilot',hue:'#8fd2ff',icon:'potion',skill:'Reed remedy',power:n=>'Tonics heal +'+5*n+' HP',
  title:'The empty seat',close:['We raise a white sail for anyone without papers. Nobody pays to cross.','The fever ward floats from bank to bank. The old toll bell calls the healer.'],
  scenes:[
   ['A child’s fare','Three bells for a passenger. Tonight I counted four, but one seat was empty.','coast','Rescue the fisher and return to shore',1,
    ['Read the toll stones','dunes','Read all four pillars',4,'A fever barge still pays a toll for each child taken downstream.'],
    ['Search the wheel','hollow','Start the sleeping wheel',5,'The wheel runs a hidden lift. A cot hangs over the water.']],
   ['Blue mouths','The children still breathe. The spring above the ward has turned blue.','5','Cleanse the springs',3,
    ['Trace the ore','7','Mine three seams',3,'Metal filings stain the ore. Someone is forging fever tokens.'],
    ['Find the manifest','isles','Recover both wreck logs',4,'A clerk lists the sick as dead. The barge captain draws their pay.']],
   ['Toll of the dead','The captain fled. His ship is ours, but a night crossing could sink us.','14','Drain the locks',3,
    ['Free every berth','6','Bring the pilot to shore',3,'One child held a lantern high until the very last passenger crossed.'],
    ['Build a floating ward','11','Unseal the burial relics',3,'The children sleep above the tide. The bell no longer counts the dead.']]
  ]},
 {name:'Tern',role:'Falconer',hue:'#ffc481',icon:'bow',skill:'High lookout',power:n=>'+'+n+' m sight on open frontiers',
  title:'The false sky',close:['Now the apprentices fly with a signal kite. No child carries a secret alone.','We buried the code with the captain. Hawks carry letters for the villages.'],
  scenes:[
   ['A split feather','My hawk came home with two messages. Each calls the other a forgery.','dunes','Unearth the chart shards',3,
    ['Trace the courier','0','Read three tracks',3,'The courier limped. I know those uneven prints.'],
    ['Call his echo','wood','Lead the stag to the heart tree',1,'The stag answers a whistle only my old captain knew.']],
   ['Under strange stars','The captain whistles from a tower burnt flat ten winters ago.','1','Kindle the three fires',3,
    ['Listen above the pass','peaks','Map at least 55% of the peaks',55,'The tower is gone. Its bell hangs under a moving cloud.'],
    ['Study the mirrors','8','Aim the sun prisms',3,'The tower is a reflection. Someone is signaling from the eastern pass.']],
   ['The last flight','An apprentice borrowed my captain’s code to guide refugees past the watch.','4','Read the desert stars',3,
    ['Publish the signal','15','Chart the sky beacons',3,'Every scout sent the signal. No one could tell who started it.'],
    ['Hide the flight path','13','Track the running herd',3,'The herd covered the tracks. The apprentice asked to join our rookery.']]
  ]}
];
const bondPuzzles13=[
 {title:'Lay one fire hose',hint:'Visit each joint once. Move one step straight.',glyph:'◉',routes:[[0,1,2,6,5,9,10,11],[0,4,8,12,13,9,5,6,10,14,15],[0,1,5,4,8,12,13,9,10,6,2,3,7,11,15]]},
 {title:'Ferry the patients',hint:'Jump the number shown, straight. Visit each dock once.',glyph:'⚓',routes:[[0,2,10,9,5,7,15],[12,4,6,14,13,1,3,11,8],[0,3,11,9,1,13,15,7,4,6,14,12]]},
 {title:'Trace the hawk',hint:'Touch each star once. Fly in an L, two then one.',glyph:'✦',routes:[[12,5,3,10,1,7],[0,9,15,6,8,14,7,1,10],[12,5,3,10,1,7,14,8,6,15,9,0]]}
];
const bondNames13=i=>fellowship13[i].name;
const bondPartner13=(i,n)=>(i+1+n)%3;
const bondXp13=n=>[20,30,40,55,65,90][n];
const bondRank13=n=>n>=6?3:n>=3?2:n?1:0;
function nextBond13(i,p){
 const n=p.step,scene=fellowship13[i].scenes[n>>1];
 if(!scene)return;
 const branch=n%2?scene[5+p.votes.at(-1)]:null;
 const [destination,hint,count]=branch?branch.slice(1):scene.slice(2);
 const key=/^\d+$/.test(destination)?'land:'+destination:'wild:'+destination;
 return {key,hint,count,branch,scene,place:key.startsWith('land:')?regions23[+destination].name:wildRegions[destination].name};
}
function bondPuzzle13(i,p){
 const {routes,...meta}=bondPuzzles13[i],base=routes[p.step>>1],mirror=p.votes.at(-1);
 const cells=base.map(k=>mirror?(k^3):k),jumps=Array(16).fill(0);
 cells.slice(0,-1).forEach((k,n)=>{const d=Math.abs(k-cells[n+1]);jumps[k]=d>=4?d/4:d});
 const start=cells[0],end=cells.at(-1);
 return {...meta,cells,jumps,start,end};
}
function bondMove13(i,board,path,k){
 const {cells,jumps,start,end}=board,a=path.at(-1)??start;
 if(!cells.includes(k)||k===start||path.includes(k)||k===end&&path.length!==cells.length-2)return false;
 const dx=Math.abs((a%4)-(k%4)),dz=Math.abs((a>>2)-(k>>2));
 return i===2?dx*dz===2:dx*dz===0&&dx+dz===(i===1?jumps[a]:1);
}
function validBonds13(s){
 const b=s?.bonds13;
 if(b===undefined)return true;
 if(!b||![0,1,2,-1].includes(b.lead)||!Array.isArray(b.folk)||b.folk.length!==3)return false;
 for(let i=0;i<3;i++){
  const p=b.folk[i];
  if(!p||!Number.isInteger(p.step)||p.step<0||p.step>6||!Array.isArray(p.votes)||p.votes.length!==Math.ceil(p.step/2)||
   p.votes.some(x=>x!==0&&x!==1)||typeof p.ready!=='boolean'||p.step===6&&p.ready||!Array.isArray(p.path)||p.path.length>14)return false;
  if(p.path.length){
   if(!p.ready||!(p.step%2))return false;
   const puzzle=bondPuzzle13(i,p),path=[];
   for(const k of p.path){
    if(k===puzzle.end||!bondMove13(i,puzzle,path,k))return false;
    path.push(k);
   }
  }
 }
 return true;
}
function bondsInit13(s){
 if(!validBonds13(s))return false;
 s.bonds13??={lead:-1,folk:fellowship13.map(()=>({step:0,ready:false,votes:[],path:[]}))};
 return true;
}
function bondAlly13(b,i){
 const votes=b.folk[i].votes;
 if(votes.length<2)return -1;
 const n=votes.filter(v=>v===0).length;
 return n>=2?bondPartner13(i,0):votes.length-n>=2?bondPartner13(i,1):-1;
}
function bondPower13(s,i){
 const b=s?.bonds13;
 if(!b||b.lead<0)return 0;
 const n=b.lead===i?bondRank13(b.folk[i].step):bondAlly13(b,b.lead)===i?1:0;
 return i===1?5*n:n;
}
function bondProgress13(task,j){
 if(trailKey(j)!==task.key||j.hunt||j.deep6?.below)return 0;
 if(task.key==='wild:peaks'&&task.count===55)return exploration(j);
 if(task.key==='wild:dunes'&&task.count===4)return j.reading.length;
 if(task.key==='wild:wood'&&task.count===1||task.key==='wild:coast'&&task.count===1)return Number(!!j.cleared);
 if(j.expanse==null&&frontierKeys.includes(j.wild))return j.nodes.filter(n=>n.stage!=null&&(n.done||n.t==='lit')).length;
 return j.found||0;
}
function bondsField13(s,j){
 const b=s.bonds13,i=b?.lead,p=b?.folk[i];
 if(!p||p.ready||p.step>=6)return '';
 const task=nextBond13(i,p),n=bondProgress13(task,j);
 if(trailKey(j)!==task.key||j.hunt||j.deep6?.below)return '';
 return '<div class="bondField13"><i>'+bondBust13(i)+'</i>'+'<span><strong>'+bondNames13(i)+' · '+task.place+'</strong><small>'+
  (n>=task.count?'✓ Return alive to resolve':task.hint+' · '+n+'/'+task.count)+'</small></span></div>';
}
function bondsReturn13(s,j,win,fell=false){
 const b=s.bonds13,i=b?.lead,p=b?.folk[i];
 if(!p||p.ready||p.step>=6||!j||j!==s.journey||j.road||fell||!(j.hp>0))return '';
 const task=nextBond13(i,p);
 if(bondProgress13(task,j)<task.count)return '';
 p.ready=true;
 return '<p>✓ '+bondNames13(i)+' · '+task.scene[0]+' · Kingdom › Companions</p>';
}
function bondResolve13(s,i,step,choice){
 const b=s.bonds13,p=b?.folk[i];
 if(s.journey||!p?.ready||p.step!==step||p.step>=6)return false;
 const puzzle=step%2,task=nextBond13(i,p);
 if(puzzle){
  const board=bondPuzzle13(i,p);
  if(!bondMove13(i,board,p.path,choice))return false;
  if(choice!==board.end){p.path.push(choice);return 'move'}
 }else{
  if(choice!==0&&choice!==1)return false;
  p.votes.push(choice);
 }
 p.path=[];p.ready=false;p.step++;
 const gain=bondXp13(step);s.xp+=gain;
 const ally=s.companions6?.folk[i];
 const raised=ally?.vow&&puzzle&&tiltHouse6(ally,1);
 const phrase=puzzle?task.branch[4]:task.scene[5+choice][0];
 if(s.domain)recordDeed(s,bondNames13(i)+' · '+phrase+' · +'+gain+' XP');
 return phrase+' · +'+gain+' XP'+(raised?' · +1 loyalty':'');
}
function bondsEntry13(s){
 const ready=s.bonds13?.folk.some(p=>p.ready);
 return btn('bonds13:open',icon('heart')+'Companions'+(ready?' ✓':''));
}
function bondBust13(i){
 const shirt=fellowship13[i].hue,skin=['#ab6445','#e49d68','#774730'][i];
 const cap=[
  '<path fill="#923c25" d="M11 29Q4 13 20 10Q27 5 42 9L49 4Q61 15 52 29L43 22L38 27L32 20L28 25L22 22Z"/><path fill="#dd7934" d="M10 22Q25 8 49 13L43 18Q23 15 10 22ZM14 34L21 42L32 45L46 37L50 32L48 47L33 56L19 50Z"/><path fill="#ffca73" d="M12 23L5 12L22 17ZM40 14L49 4L47 15Z"/>',
  '<path fill="#294871" fill-rule="evenodd" d="M6 55L8 25Q18 4 32 4Q51 4 57 26L61 58L50 53L43 47L32 52L21 47L16 52ZM16 30L31 15L49 29L46 40L33 48L19 39Z"/><path fill="#91e6ec" d="M11 32L17 20L32 11L47 20L54 33L31 17Z"/><path fill="#fff6be" d="M32 8L35 15L32 19L29 15Z"/>',
  '<path fill="#2f2337" d="M9 40L8 19L23 7L33 10L41 7L56 18L55 42L48 38L44 22L31 24L24 21L16 28L14 39Z"/><path fill="#944722" d="M10 26L14 16L40 12L55 22L47 24L35 20L20 25Z"/><path fill="#eed499" d="M42 16L52 2L59 3L54 15L52 11L49 18Z"/><path d="M18 34L43 28L46 34" fill="none" stroke="#dca459" stroke-width="2"/>'
 ][i];
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="'+shirt+'" d="M3 64L8 53L24 45L22 37H43L42 46L56 52L61 64Z"/><path fill="#253443" d="M10 52L31 57L55 51L50 64H14Z"/><path fill="'+skin+'" d="M10 28L16 25L18 13L44 12L49 27L54 28L51 36L47 37L44 44L32 51L19 43L16 36L12 36Z"/><path fill="#f5b17c" opacity=".37" d="M19 17H34L31 33L36 36L25 37L19 31Z"/>'+cap+'<path fill="#211627" d="M21 29L28 30L27 34H22ZM37 30L44 29L42 34H38Z"/><path stroke="#592e2b" stroke-width="2" d="M29 40H36"/><path fill="#ffce73" d="M32 55L36 59L32 63L28 59Z"/></svg>';
}
function bondGrid13(i,p){
 const board=bondPuzzle13(i,p),{start,end,title,hint,glyph,jumps,cells}=board;
 const from=p.path.at(-1)??start,path=[start,...p.path],can=k=>bondMove13(i,board,p.path,k);
 const dots=Array.from({length:16},(_,k)=>{
  if(!cells.includes(k))return '<i></i>';
  const on=path.includes(k),finish=k===end,cls=(on?'on ':'')+(from===k?'cursor ':'')+(finish?'finish ':'');
  const val=finish?'⚑':on&&k!==from?'✓':i===1?jumps[k]:glyph;
  const label=(finish?'Red flag':from===k?'Current':on?'Visited':'Move')+' row '+(1+(k>>2))+' column '+(1+k%4)+(i===1&&!finish?', jumps '+jumps[k]:'');
  return btn('bonds13:move-'+i+'-'+p.step+'-'+k,val,cls,label,!can(k));
 }).join('');
 const points=path.map(k=>[12.5+25*(k%4),12.5+25*(k>>2)].join(',')).join(' ');
 return '<div class="bondPuzzle13"><b>'+title+'</b>'+turns229(0,16,from!==end&&!cells.some(can))+'<small>'+hint+' Finish on ⚑ · '+(cells.length-path.length)+' left.</small>'+
  '<section>'+dots+'<svg viewBox="0 0 100 100">'+(i===0&&!p.path.length?cells.filter(can).map(k=>'<line class="bondSample15" x1="'+(12.5+start%4*25)+'" y1="'+(12.5+(start>>2)*25)+'" x2="'+(12.5+k%4*25)+'" y2="'+(12.5+(k>>2)*25)+'" stroke="#ffe4a1" stroke-width="2"/>').join(''):'')+'<polyline points="'+points+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></section>'+
  '<div class="bondReset13">'+btn('bonds13:undo-'+i+'-'+p.step,'↶ Undo','','',!p.path.length)+'<b>'+(cells.some(can)?path.length+'/'+cells.length:'Blocked')+'</b>'+
  btn('bonds13:reset-'+i+'-'+p.step,'Reset','','',!p.path.length)+'</div></div>';
}
function bondPage13(b,i,receipt='',offer=-1){
 const p=b.folk[i],meta=fellowship13[i],step=p.step,ally=bondAlly13(b,i),rank=bondRank13(step),leading=b.lead===i;
 const names=fellowship13.map((h,k)=>btn('bonds13:view-'+k,bondBust13(k)+'<span>'+h.name+(b.folk[k].ready?' ✓':'')+'</span><small>'+(b.lead===k?'Leading':b.folk[k].step+'/6')+'</small>',(k===i?'chosen ':''),h.name+' '+h.role)).join('');
 let body='';
 const task=nextBond13(i,p);
 if(!task){
  body='<h3>'+meta.title+' ✓</h3><p>'+meta.close[p.votes.at(-1)]+'</p>';
 }else{
  const {scene,branch,place,hint,key}=task;
  const title=branch?branch[0]:scene[0],stage=[1,2,3,4,5,6].map(k=>'<i title="'+(k%2?'Outing':'Promise')+' '+Math.ceil(k/2)+'" class="'+(k<=step?'done':k===step+1?'next':'')+'"></i>').join('');
  body='<small>'+ (step%2?'Promise':'Outing')+' · '+(1+(step>>1))+'/3</small><div class="bondPath13">'+stage+'</div><h3>'+title+' <small>+'+bondXp13(step)+' XP</small></h3>';
  if(!p.ready){
   const lock=key.startsWith('wild:')&&frontierKeys.includes(key.slice(5))&&state.chapter<2;
   body+='<div class="bondField13">'+icon('map')+'<span><strong>'+place+'</strong><small>'+hint+'</small></span></div>'+
    '<small>'+(lock?'Finish Tracks in the Pines first':key.startsWith('wild:')?'World · Wild lands · Return alive':'World · Frontiers · Return alive')+'</small><details class="tale240"><summary>Story · '+meta.name+'</summary><p>'+(branch?scene[0]+' · '+meta.title:scene[1])+'</p></details>';
  }else if(branch)body+=bondGrid13(i,p);
  else{
   body+='<p>'+scene[1]+'</p><small>Choose a partner. Back the same friend twice to share their first skill.</small>';
   for(const k of [0,1]){
    const partner=bondPartner13(i,k),v=scene[5+k];
    const backing=p.votes.filter(x=>x===k).length;
    const reward=backing===1?'<small class="strong13">+ '+fellowship13[partner].power(1)+'</small>':'';
    body+=btn('bonds13:pick-'+i+'-'+step+'-'+k,bondBust13(partner)+'<span>'+v[0]+'<small>'+bondNames13(partner)+' · '+nextBond13(i,{step:step+1,votes:[k]}).place+'</small>'+reward+'</span>'+(offer===k?'✓':'›'),'bondChoice13 '+(offer===k?'chosen':''));
   }
   if(offer>=0)body+=cta('bonds13:move-'+i+'-'+step+'-'+offer,meta.name+' travels · '+bondNames13(bondPartner13(i,offer))+' assists · Commit');
  }
 }
 const skill='<div class="bondAbility13"><div>'+icon(meta.icon)+'<b>'+meta.skill+' · '+rank+'/3</b></div><small>'+(rank?'':'First promise · ')+meta.power(rank||1)+'</small>'+
  (ally>=0?'<small>+ '+bondNames13(ally)+' · '+fellowship13[ally].power(1)+'</small>':'')+'</div>';
 const log=p.votes.map((k,m)=>'<p>'+bondNames13(bondPartner13(i,k))+' · '+meta.scenes[m][5+k][0]+'<small>'+(step>=2*m+2?meta.scenes[m][5+k][4]:'Promise made')+'</small></p>').join('');
 return '<section class="bondPage13" style="--bond:'+meta.hue+'"><div class="bondTabs13">'+names+'</div>'+
  (receipt?'<div class="bondReceipt13" role="status">'+receipt+'</div>':'')+
  '<div class="bondStory13">'+body+'</div>'+
  (leading&&!p.ready?cta('bonds13:rest-'+i,'Rest in town · '+meta.name,''):'')+
  (!p.ready&&!leading?cta('bonds13:lead-'+i,'Travel with '+meta.name+(b.lead>=0?'<small>Replace '+bondNames13(b.lead)+'</small>':'')):'')+skill+
  (log?'<details><summary>Shared memories · '+p.votes.length+'</summary>'+log+'</details>':'')+'</section>';
}
function bonds13(i,receipt='',offer=-1){
 if(state.journey||!bondsInit13(state))return;
 const b=state.bonds13;
 if(!b.folk[i])i=b.lead<0?Math.max(0,b.folk.findIndex(p=>p.ready)):b.lead;
 panel('Companions','heart',(typeof campDoor219==='function'?campDoor219():'')+bondPage13(b,i,receipt,offer),false);
 modal.firstElementChild.classList.add('bondCard13');
 modal.firstElementChild.dataset.person=i;
 modal.firstElementChild.dataset.pick=offer;
}
function bondsAction13(cmd){
 if(state.journey||!bondsInit13(state))return;
 if(cmd==='open')return bonds13();
 const el=modal.querySelector('.bondCard13');
 if(!el||modal.hidden||!/^(view|lead|rest|pick|move|reset|undo)-[0-2](-[0-5](-\d{1,2})?)?$/.test(cmd))return;
 const [op,idx,n,k]=cmd.split('-'),i=+idx,step=+n,choice=+k,b=state.bonds13,p=b.folk[i];
 if(op==='view')return bonds13(i);
 if(el.dataset.person!==idx)return;
 let receipt='',stay=false;
 if(op==='lead'||op==='rest'){
  if(p.ready||op==='rest'&&b.lead!==i)return;
  b.lead=op==='lead'?i:-1;
 }else{
  if(step!==p.step||!p.ready)return;
  if(op==='pick'){
   if(step%2||![0,1].includes(choice))return;
   return bonds13(i,'',choice);
  }
  if(op==='undo'||op==='reset'){
   if(!p.path.length)return;
   p.path.length=op==='reset'?0:p.path.length-1;stay=true;
  }else if(op==='move'){
   if(!(step%2)&&el.dataset.pick!==k)return;
   const result=bondResolve13(state,i,step,choice);
   if(!result)return;
   stay=result==='move';if(!stay)receipt=result;
  }
 }
 save();
 if(receipt)screen();
 if(stay){
  const puzzle=el.querySelector('.bondPuzzle13');
  if(puzzle)puzzle.outerHTML=bondGrid13(i,p);
 }else bonds13(i,receipt);
}

