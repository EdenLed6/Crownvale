'use strict';
// The first vow changes the expedition. The second changes the ending and one relationship.
const legends219=[
 ['Eryn','Exiled knight','shield','#ffd18d','Guard · -3% damage taken','My captain sold the bridge. My brother signed the order.',
  ['Save the ferrymen',0,1,'They call my brother a traitor. Only their youngest saw the seal change hands.','Call the witness','The boy testifies. Our bridge opens to all.','Spare the child','We pay the toll in secret. My brother keeps his disgrace.'],
  ['Find the captain',4,2,'He is nursing wounded scouts with the stolen silver.','Arrest him','The camp empties. I wear my old colors again.','Take the debt','I lead his watch under a borrowed name.']],
 ['Tova','Cloth merchant','gold','#8ad5c9','Broker · +1 gold on victory','The last bolt of sailcloth could carry a family or pay my creditors.',
  ['Launch a raft',1,3,'Wet children bring me a purse of stolen gold.','Return the purse','The owners grant us a winter berth.','Feed the crew','Our raft grows into a floating kitchen.'],
  ['Meet the lender',5,0,'A list of hungry debtors lies beside my bond.','Burn the list','The guild bans me. The market keeps my stall warm.','Buy the bonds','I set a price no collector can raise.']],
 ['Senn','Runaway scholar','codex','#eab8ff','Study · +5 XP on victory','Our atlas marks a spring that killed an entire watch.',
  ['Test the source',2,2,'A mineral vein taints the lower pool. Someone erased a warning.','Mark the vein','Miners pay for a new well above the ridge.','Close the trail','A blank patch on my map saves a summer of grief.'],
  ['Trace the ink',6,1,'My own master copied the lie to shield a hidden refuge.','Print his name','The refuge moves and I inherit a library.','Draw a detour','My master and I publish rival maps.']],
 ['Una','Pathfinder','bow','#a6dda5','Ambush · +9% opening damage','I found my sister’s arrow. The feathers are tied backwards.',
  ['Follow the fletching',3,0,'She leads a band of deserters who hunt for widows.','Join the hunt','Two green fletchings now cross our threshold.','Send her home','She takes my post and I take the long road.'],
  ['Follow the blood',7,1,'Her quarry is a wounded messenger carrying a royal pardon.','Share the pardon','The border patrol drops its spears.','Hide the runner','She draws her bow for us at the next full moon.']],
 ['Bran','Field surgeon','heart','#f3a9a7','Medic · +2 HP per kill','There is one vial left. My ward and the prison both need it.',
  ['Visit the ward',8,3,'My apprentice has split the dose and saved two patients.','Train her','A blue lamp marks our school of medicine.','Send her abroad','Six winters of letters fill my case.'],
  ['Treat the prisoner',12,2,'He knows where our captives went but asks for safe passage.','Grant passage','His skiff takes our missing soldiers home.','Keep watch','I stay beside him until the last captive returns.']],
 ['Jori','Bell founder','anvil','#e9b480','Smith · +4% boss damage','The bronze in my furnace came from the rebels’ last bell.',
  ['Recast the bell',9,1,'The new bell sounds exactly like the warning before the siege.','Hang it high','Our children learn a new alarm.','Sink it','A garden grows above the bell pit.'],
  ['Forge a plough',13,0,'The old foundry demands its metal back before harvest.','Offer grain','My field buys the town a winter of peace.','Refuse tribute','Three families guard the forge with me.']],
 ['Linn','Locksmith','lock','#a5cff9','Escape · +3 stamina per kill','One key fits both the granary and the city gate.',
  ['Open the store',10,0,'There are names beneath the floorboards. One is mine.','Publish the ledger','I answer for my debts before the bakers.','Return the grain','The empty sacks become flags over the square.'],
  ['Open the gate',14,3,'My old crew arrives with wagons of confiscated bread.','Inspect the wagons','The false floor yields the missing charter.','Welcome the crew','A midnight market feeds the lower ward.']],
 ['Orra','Tide caller','map','#b2b2fd','Tide · +13% counter damage','The sea gives back the dead fleet’s lanterns every spring.',
  ['Light the headland',16,1,'An answering light appears where the flagship went down.','Send divers','My mother’s captain returns his borrowed crown.','Raise a beacon','Sailors chart a passage through the lights.'],
  ['Recover a lantern',19,2,'Under the soot is a map carved in my mother’s hand.','Follow it','I bring the missing fleet to a quiet harbor.','Give it away','Every fishing boat carries a copy of our stars.']]
];
const goals219=['Defeat the warden','Complete 3 objectives','Survey 55%','Win above half health'];
function legendFolk219(s){return s.legend219||{lead:-1,paths:Array(8).fill('')}}
function validLegend219(s){
 const v=s.legend219;
 if(v===undefined)return true;
 return !!v&&Number.isInteger(v.lead)&&v.lead>=0&&v.lead<8&&Array.isArray(v.paths)&&v.paths.length===8&&
  Array.from(v.paths).every(p=>typeof p==='string'&&/^(?:[ab](?:!(?:[01])?)?)?$/.test(p))&&(v.lead<0||!!v.paths[v.lead]);
}
function partner219(i,p){return (i+(p[0]==='a'?1:7))%8}
function tale219(i,p){return legends219[i][p[0]==='a'?6:7]}
function legendGuide219(s){
 const {lead:i,paths}=legendFolk219(s);
 if(i<0||paths[i].length===3)return null;
 const p=paths[i],task=tale219(i,p);
 return {title:legends219[i][0]+' · '+task[0],clue:p.length===2?'Hear the ending':goals219[task[2]]+' · Return alive',
  where:p.length===2?'Companions · Campfire':'Frontiers · '+regions23[task[1]].name,progress:p.length+'/3'};
}
function legendPreview219(s,j){
 const g=legendGuide219(s);
 if(!g||j?.under43||j?.deep6?.below||j?.expanse==null||g.where!=='Frontiers · '+regions23[j.expanse]?.name)return '';
 const v=s.legend219,k=tale219(v.lead,v.paths[v.lead])[2];
 const status=[j.cleared?'✓':'',j.found+'/3',exploration(j)+'%',Math.ceil(100*j.hp/health(s))+'% HP'][k];
 return '<div class="bondField13">'+icon('heart')+'<span>'+g.title+'<small>'+goals219[k]+' · '+(status?status+' · ':'')+'Return alive</small></span></div>';
}
function rankLegend219(s,i){
 const v=s.legend219;if(v?.lead!==i)return 0;
 const p=v.paths[i];if(!p)return 0;
 return p.length<3?1:2+Number(p[2]==='1'&&v.paths[partner219(i,p)].length===3);
}
function legendReturn219(s,j,won){
 const v=s.legend219,i=v?.lead;
 if(!(i>=0)||j?.road||j?.under43||j?.deep6?.below||j?.hp<=0||j?.wild!=='expanse'||!Number.isInteger(j.expanse)||j.paid219)return '';
 const p=v.paths[i],task=tale219(i,p),name=legends219[i][0];
 let msg='';
 if(p.length===1&&task[1]===j.expanse&&[()=>won&&j.cleared,()=>j.found===3,()=>exploration(j)>=55,()=>won&&j.cleared&&j.hp*2>health(s)][task[2]]()){
  v.paths[i]+='!';msg=' · Companions › Campfire';s.xp+=30;msg+=' · +30 XP';
 }
 if(won&&j.cleared){
  const rank=rankLegend219(s,i);
  if(i===1){s.gold+=rank;msg+=' · +'+rank+' gold'}
  if(i===2){s.xp+=5*rank;msg+=' · +'+(5*rank)+' XP'}
 }
 if(!msg)return '';
 j.paid219=true;
 return '<p>'+icon('heart')+name+msg+'</p>';
}
function vow219(s,i,op){
 if(s.journey||!Number.isInteger(i)||i<0||i>7)return false;
 const v=legendFolk219(s),p=v.paths[i];
 if((op==='a'||op==='b')&&!p)v.paths[i]=op;
 else if((op==='0'||op==='1')&&p.length===2){
  v.paths[i]+=op;s.xp+=45;
  if(op==='0')s.steel+=2;
 }else if(op!=='lead'||!p||v.lead===i)return false;
 v.lead=i;s.legend219=v;return true;
}
function portraitLegend219(i){
 const c=legends219[i][3],skin=['#ad6546','#e1a06a','#884a35','#b17851','#c8916d','#813e30','#e4bc8f','#9d6551'][i];
 const hair=['#252f36','#642b1c','#c9ae8c','#aa5129','#473631','#161c2b','#423952','#e0d1a3'][i];
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#122538" stroke="'+c+'" stroke-width="2"/>'+
 '<path fill="'+c+'" d="M10 51Q32 24 54 51Q33 71 10 51"/><path fill="'+hair+'" d="M13 42V28C10 1 54 0 51 29V42L42 47H22Z"/>'+
 '<path fill="'+skin+'" d="M18 22H46V35Q32 57 18 35Z"/><path fill="'+hair+'" d="'+(i%2?'M16 31Q11 7 36 9L48 17V29L37 19Q33 25 16 31':'M16 28Q10 8 32 9Q52 8 48 25L37 18L29 24L24 20Z')+'"/>'+
 (i===4||i===5?'<path fill="'+hair+'" d="M18 31L32 41L46 31Q43 48 32 50Q19 45 18 31"/>':'')+
 '<path stroke="#291b1c" stroke-width="3" stroke-linecap="round" d="M25 29v3M38 29v3"/><path stroke="#713226" fill="none" d="M28 37q4 3 8 0"/>'+
 (i%3===0?'<path fill="'+c+'" d="M12 25Q14 3 33 5Q51 6 52 25L32 18Z"/><circle cx="32" cy="16" r="4" fill="#7c3828"/>':i%3===1?'<path stroke="'+c+'" stroke-width="4" d="M15 19Q29 12 49 19" fill="none"/><circle cx="16" cy="38" r="3" fill="#ffd16b"/>':'<path fill="'+c+'" d="M41 18l7-10 5 12-8 3Z"/>')+'</svg>';
}
function campDoor219(){
 const v=legendFolk219(state),ready=v.paths.filter(x=>x.length===2).length;
 return btn('legend219:camp-'+Math.max(0,v.lead),icon('fire')+'Campfire · '+(ready?ready+' ready':v.lead<0?'8 stories':legends219[v.lead][0])+' ›','campDoor219');
}
function camp219(i){
 const {lead,paths}=legendFolk219(state),p=paths[i],meta=legends219[i],partner=legends219[partner219(i,p)],row=tale219(i,p);
 const choose=(op,label,desc)=>btn('legend219:'+op+'-'+i,'<b>'+label+'</b><small>'+desc+'</small>','promise219');
 const faces=legends219.map(([name],k)=>btn('legend219:camp-'+k,portraitLegend219(k)+'<span>'+(paths[k].length===2?'! ':lead===k?'⚑ ':'')+name+'</span>',k===i?'chosen':'',name)).join('');
 const left=meta[6],right=meta[7],preview=x=>regions23[x[1]].name+' · '+goals219[x[2]];
 const story=!p?'<p>'+meta[5]+'</p><div class="paths219">'+choose('a',left[0],preview(left))+choose('b',right[0],preview(right))+'</div>':
  p.length===1?'<p>'+meta[5]+'</p><b>'+row[0]+'</b><small>Frontiers · '+preview(row)+' · Return alive · +30 XP</small>':
  p.length===2?'<p>'+row[3]+'</p><div class="paths219">'+choose('0',row[4],'+2 steel · +45 XP')+choose('1',row[6],partner[0]+' bond for rank 3 · +45 XP')+'</div>':
  '<b>✓ '+row[4+2*Number(p[2])]+'</b><p>'+row[5+2*Number(p[2])]+'</p><small>'+(p[2]==='0'?'Received 2 steel':partner[0]+(paths[partner219(i,p)].length===3?' · Bond active':' · Finish their story for rank 3'))+'</small>';
 const body='<article class="camp219" style="--glow:'+meta[3]+'"><nav>'+faces+'</nav><section><div class="who219">'+icon(meta[2])+'<strong>'+meta[0]+' · '+meta[1]+'</strong><b>'+p.length+'/3</b></div>'+story+
 '<div class="skill219">'+meta[4]+' per rank<small>'+(lead===i?'Traveling · Rank '+rankLegend219(state,i):p?'Resting':'Choose a path to travel')+'</small></div>'+
 (p&&lead!==i&&p.length!==2?choose('lead','Travel with '+meta[0],'Other stories stay saved'):'')+
 '</section>'+btn('bonds13:open','‹ Companions','campDoor219')+'</article>';
 panel('Campfire','fire',body,false);
}
function legendAction219(arg){
 if(state.journey||modal.hidden||!/^(camp|lead|a|b|0|1)-[0-7]$/.test(arg)||!modal.querySelector('[data-do="legend219:'+arg+'"]'))return;
 const [op,k]=arg.split('-'),i=+k;
 if(op!=='camp'){
  if(!vow219(state,i,op))return;
  screen();save();soundCue('gear');
 }
 camp219(i);
}

// Regional bosses wear one of six crests. Each challenge runs once in the first phase.
// Missed openings use ordinary attacks, preserving dodge, damage, guard and auto rules.
const lords219=[
 ['Blind Huntsman','V',0xdd9a4f],['Glass Queen','A',0x78f4ff],['Hollow Knight','C',0xad9bf5],
 ['Mire Mother','E',0x9bd053],['Bell Keeper','O',0xffd472],['Siege Architect','Q',0xd57358]
];
const archetype219=b=>(b.region+3*b.boss)%6;
function crest219(b,mask,horn,spike){
 const k=archetype219(b),color=lords219[k][2];
 if(k===0)box3(mask,color,0,.035,.248,.39,.09,.045);
 if(k===1)for(const d of [-1,0,1])spike(mask,color,d*.105,.403,.18,d?.274:.45,-d*.33);
 if(k===2)box3(mask,color,0,.079,.26,.061,.34,.041);
 if(k===3)for(const d of [-1,1])horn(mask,color,d*.22,.196,.123,.091,.403,d*.88);
 if(k===4)for(const d of [-1,1])blob(mask,color,d*.21,-.08,.136,.107,.141,.107);
 if(k===5)for(const d of [-1,0,1])box3(mask,color,d*.135,.265,.206,.087,.142,.092);
}
function validOmen219(n){
 const b=n.beast,o=b.omen219;
 if(o===undefined)return true;
 if(b.tier<3||b.boss<0||n.role!=='lord'||n.done)return false;
 if(o===0)return true;
 if(!o||n.wind||b.phase!==1||b.turn||!(o.left>0&&o.left<=6)||!Number.isFinite(o.left)||!Number.isInteger(o.step))return false;
 return Number.isFinite(o.quiet)&&o.quiet>=0&&o.quiet<1.6&&o.step>=0&&o.step<=[0,0,0,0,0,2][archetype219(b)];
}
function omenBlock219(b,force){
 const k=archetype219(b);
 if(k===1||k===2)return 1;
 if(k===5)return force*(.25+.25*b.omen219.step);
 return force;
}
function settleOmen219(j,n,success,move){
 const b=n.beast;
 b.omen219=0;b.sense=3.2;
 if(success){
  n.rest=1.65;n.open=2.55;
  if(state.journey===j){soundCue('gear');toast('Guard broken · Strike now')}
 }else bestiaryWind(j,n,move||lords219[archetype219(b)][1]);
}
function tickOmen219(s,n,dt,visible,d){
 const j=s.journey,b=n.beast;
 if(b.tier<3||b.omen219===0||b.phase!==1||b.turn||n.role!=='lord'||j.wild!=='expanse'||j.under43||j.deep6?.below||j.found!==3||n.wind||n.done)return false;
 if(!visible){if(b.omen219)b.omen219=0;return false}
 if(!b.omen219){
  if(d>=4.6||n.rest||n.slow||b.lunge||j.formation7?.volley)return false;
  b.omen219={left:6,step:0,quiet:0};
 }
 const o=b.omen219,k=archetype219(b);
 o.left-=dt;
 if(k===0)o.quiet=j.walk||j.swing>0||j.cast>0?0:o.quiet+dt;
 if(k===3)o.quiet=d<1.68?o.quiet+dt:0;
 if(o.quiet>=1.6)settleOmen219(j,n,true);
 else if(o.left<=0)settleOmen219(j,n,false);
 return true;
}
function mark219(j,n){return ((j.seed>>>0)+n.beast.region+n.beast.variant)%3}
function answerOmen219(j,n,a){
 const b=n.beast,o=b.omen219,k=archetype219(b);
 if(!o||n.done||j.hp<=0||!Number.isInteger(a)||a<0||a>2)return false;
 if(k===1)settleOmen219(j,n,mark219(j,n)===a);
 else if(k===2&&a===0)settleOmen219(j,n,o.left<=2.5);
 else if(k===4&&a<2){
  // Silence the attack you cannot dodge. The other bell strikes immediately.
  settleOmen219(j,n,false,a===0?'M':'V');
 }else if(k===5&&a===(o.step===2?1:o.step===1?2:0)){
  if(o.step===2)settleOmen219(j,n,true);
  else o.step++;
 }else return false;
 return true;
}
function omenHUD219(s){
 const j=s.journey,n=j?.found===3&&j.tier>=3?j.nodes?.find(q=>q.beast?.omen219&&!q.done):null,o=n?.beast?.omen219;
 let el=$('omen219');
 if(!o||j.hp<=0||j.under43||j.deep6?.below){el?.remove();return}
 const k=archetype219(n.beast),ready=o.left<=2.5;
 if(!el){
  el=document.createElement('section');el.id='omen219';$('hud').append(el);
  el.innerHTML='<strong></strong><progress max="6"></progress><span></span><div></div>';
  el.onclick=e=>{
   e.stopPropagation();
   const key=e.target.closest('button');
   if(!key||key.disabled||!modal.hidden||state.journey!==j||n.beast.omen219!==o||!inSight(j,n))return;
   if(answerOmen219(j,n,+key.value)){omenHUD219(s);save()}
  };
  el.omen=o;
 }
 if(el.omen!==o){el.remove();return omenHUD219(s)}
 const [title,bar,hint,row]=el.children;
 bar.value=o.left;
 if(k===0||k===3)hint.textContent=(k===0?'Stand still · No attacks':'Close to 1.6 m · '+dist(j,n).toFixed(1)+' m')+' · '+(1.6-o.quiet).toFixed(1)+'s';
 const stamp=k+':'+o.step+':'+(k===2&&ready);
 if(el.dataset.stamp===stamp)return;
 el.dataset.stamp=stamp;title.textContent=lords219[k][0]+' rite';
 const key=(i,label,off=false)=>'<button type="button" value="'+i+'"'+(off?' disabled':'')+'>'+label+'</button>';
 if(k===1){
  hint.textContent='Tap the crown with a shadow';
  row.innerHTML=[0,1,2].map(i=>key(i,'<svg viewBox="0 0 40 40" role="img" aria-label="'+(i===mark219(j,n)?'Shadow':'Reflection')+'">'+(i===mark219(j,n)?'<ellipse cx="20" cy="35" rx="18" ry="4" fill="#090d17"/>':'')+'<path fill="#f7d676" d="M5 8L13 16L20 3L27 16L35 8L30 28H10Z"/><circle cx="20" cy="20" r="4" fill="#933a37"/></svg>')).join('');
 }
 if(k===2){hint.textContent=ready?'The visor opens!':'Wait for the visor to open';row.innerHTML=key(0,ready?'Disarm':'Armored',!ready)}
 if(k===4){
  hint.textContent='Mute one bell · Dodge the other';
  row.innerHTML=key(0,'Mute bolt')+key(1,'Mute maul');
 }
 if(k===5){
  hint.textContent='Pull the braces · Then break the ram';
  row.innerHTML=key(0,o.step?'✓':'Brace',!!o.step)+key(1,'Ram',o.step!==2)+key(2,o.step===2?'✓':'Brace',o.step!==1);
 }
}
