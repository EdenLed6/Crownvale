'use strict';
// Title, field rule, incident, two pieces of evidence, dilemma, two local legacies.
const tales11=[
 ['The empty crib',0,'The innkeeper swears a wolf took Nell.','A boot cut the rose hedge.','A tiny shoe lies beside a ferry rope.','Nell fled a cruel master. Who will keep her safe?','Inn sanctuary','River watch'],
 ['Ash choir',1,'The lights across the bog answer a voice.','Catch the pale flame','Lower the bell into silence','The dead call for a path home.','Hearth shrine','Lantern path'],
 ['Last warm coal',2,'The avalanche buried a team of miners.','Lift a hot coal','Warm the buried air shaft','Their fire will not last winter.','Miners lodge','Ridge patrol'],
 ['The furnace oath',3,'A thief carries the guild stamp into battle.','Mark the false ingot','Bring a foe’s seal','The thief was feeding a debtor family.','Debt hospice','Guild inspectors'],
 ['Night caravan',4,'A child carved the missing route into three sandstones.','Sun','Moon','The caravan bears medicine for two camps.','Dune clinic','Camel couriers'],
 ['The mute surgeon',0,'The plague doctor locked her doors.','Fresh reeds block the intake.','The well tastes of salt, not rot.','The tide poisoned the well.','Clean spring','Water scouts'],
 ['The drowned bride',1,'A bell rings below the wreck at ebb tide.','Haul the bell','Answer the distant ship','Two lovers have survived in hiding.','Sailors shelter','Harbor pilots'],
 ['Glass lungs',2,'A trapped canary is still singing.','Lift the air bladder','Pump the mine shaft','The miners found a second gallery.','Breathing room','Tunnel surveyors'],
 ['The missing color',4,'Blind glassworkers left their rhythm on the kiln.','Ruby','Sapphire','The stolen lens can see through flesh or stone.','Lens surgeons','Crystal scouts'],
 ['A mason’s ransom',0,'The city paid twice for the same roof.','The first stones hide a sickroom.','The second receipt bears a royal seal.','A forgery sheltered refugees.','Hidden ward','Rooftop network'],
 ['False truce',3,'White feathers mark an ambush.','Raise a decoy','Show a captured badge','An enemy medic wants to defect.','Neutral tent','Outriders'],
 ['The hollow saint',4,'An epitaph sounds different when sung.','Bone','Bronze','A living voice answers the old hymn.','Pilgrim rest','Crypt lanterns'],
 ['A borrowed crown',3,'The prince trades uniforms with the guard.','Set the royal lure','Recover a guard token','The prince wants to serve without a title.','Field surgeons','Watchtower'],
 ['The orphan foal',2,'The mare circles the old firebreak.','Lift the foal','Return it to its mother','The herd needs a safer wintering ground.','Warm stables','Mounted guides'],
 ['The second flood',1,'A grandmother taps on the wall below the dam.','Float the lifeline','Drain the tunnel','The rescued keeper knows a forgotten canal.','Bath house','Lock keepers'],
 ['The wind atlas',4,'Twin chimes remember the route above the storm.','Cloud','Star','The map reveals two drifting villages.','Cloud refuge','Sky runners'],
 ['The thorn queen',0,'The gardener stands accused of witchcraft.','The roots grow toward buried chains.','Each blossom hides a numbered tag.','The hedge marks lost prisoners.','Healing garden','Search parties'],
 ['A stolen armistice',2,'A last treaty lies under the fallen banner.','Seal the treaty','Deliver the wax intact','The rival captain agrees to one demand.','Truce hospital','Border beacons'],
 ['The sleeping giant',1,'A stone child wakes to her father’s heartbeat.','Answer the pulse','Quiet the stone drum','The child asks for a useful trade.','Hot springs','Hill sentries'],
 ['The final witness',3,'The king’s executioner wears a borrowed face.','Plant a false confession','Bring a fallen mask','The witness names the old court.','Witness refuge','Crown agents']
];
const rule11=['Inspect both leads','Match two pulses','Avoid damage in transit','Defeat a foe after marking','Echo the four signs'];
const art11=['search','fire','food','sword','gem'];
function taleTitle11(s,i){return tales11[i]?.[0]||''}
function benefit11(n){return n===1?'Rest · +20 HP':'Scout · reveal crossings'}
function talePreview11(s,i){
 const a=tales11[i],n=s.tales11?.[i];
 if(!a)return '';
 return '<div class="talePeek11">'+icon(n?n===1?'heart':'map':art11[a[1]])+'<span>'+(n?a[5+n]:a[0])+'<small>'+(n?benefit11(n):rule11[a[1]]+' · +30 XP')+'</small></span></div>';
}
function taleTask11(s,j,k){
 const i=j.expanse,row=tales11[i],m=row[1],a=j.tale11,side=s.tales11?.[i];
 if(side)return benefit11(side);
 if(k===0)return 'Silver pennant · '+row[0];
 if(k===3)return 'Choose a legacy · +30 XP';
 if(m===0)return 'Inspect '+(k===1?'the amber lock':'the blue lock');
 if(m===2&&k===1&&a.step===2)return 'Restore the load';
 if(m===3&&k===2&&a.kills>=j.kills&&!j.cleared)return 'Defeat one foe first';
 if(m===4)return row[k+2]+' · '+a.step+'/4';
 return row[k+2];
}
function taleNearby11(s,j){
 if(!talePresent11(j))return null;
 const i=j.expanse,m=tales11[i][1],a=j.tale11,side=s.tales11?.[i];
 const allowed=taleNext11(j);
 for(const k of allowed){
  const p=fieldPoint(a.cells[k]);
  if(dist(j,p)>2.05||!bestiarySight(j,p))continue;
  if(j.front43&&frontPrompt43(j)?.label||j.deep6&&deepDoor6(j)>=0||seasonHint5(j)?.label||nearSecret42(j))return null;
  const reason=taleBlock11(j,k);
  const label=side?(side===1?'Rest':'Scout'):!k?'Tale':k===3?'Decide':reason?m===3?'Hunt':'Wait':
   m===0?k===1?'Amber':'Blue':m===1?k===1?'Raise':'Lower':m===4?k===1?'Gold':'Blue':m===3?k===1?'Mark':'Prove':k===1?'Lift':'Deliver';
  return {key:'story11',k,label,pic:side?side===1?'heart':'map':k===3?'crown':art11[m],hint:reason||taleTask11(s,j,k)};
 }
 return null;
}
function taleMap11(s,j){
 if(!talePresent11(j))return '';
 const a=j.tale11,m=tales11[j.expanse][1],row=tales11[j.expanse],side=s.tales11?.[j.expanse];
 const signs=m===4&&a.step>0&&a.step<5?'<div class="signs11">'+taleOrder11(j).map((k,i)=>'<b class="'+(i<a.step-1?'done':i===a.step-1?'now':'')+'">'+(k===1?'◆':'●')+' '+row[k+2]+'</b>').join('')+'</div>':'';
 const evidence=m===0&&a.step>1?'<small>'+[1,2].filter(k=>a.step===4||a.step===1+k).map(k=>row[2+k]).join(' ')+'</small>':'';
 return '<div class="taleHint11"><strong>'+icon(side?'crown':art11[m])+(side?row[5+side]:row[0])+'</strong>'+
  taleNext11(j).map(k=>{
   const p=fieldPoint(a.cells[k]),distance=dist(j,p),task=taleTask11(s,j,k);
   const mark=k===1?'◆':k===2?'●':'⚑';
   return '<div>'+mark+' '+(!k&&!side?'Start at silver pennant':task)+' <b>'+(distance<=2?'Here':heading(j,p)+' '+Math.ceil(distance)+' m')+'</b></div>';
  }).join('')+signs+evidence+'</div>';
}
function useTale11(s,j,k){
 const i=j.expanse,a=j.tale11,row=tales11[i],m=row[1],side=s.tales11?.[i];
 const blocked=taleBlock11(j,k);
 if(blocked){toast(blocked);return true}
 const commit=choice=>{
  if(state!==s||s.journey!==j||j.tale11!==a||!taleAct11(s,k,choice))return false;
  goal=null;
  closePanel();save();fieldHUD();
  soundCue(choice?'charter7':'gear');
  if(choice){toast(row[5+choice]+' · +30 XP');return true}
  if(side){toast(side===1?'Rested at '+row[6]:'Crossings revealed');return true}
  const next=taleNext11(j)[0],headingText=heading(j,fieldPoint(a.cells[next]));
  toast((m===0&&k?row[2+k]:taleTask11(s,j,next))+' · '+headingText);
  return true;
 };
 if(side||k===1||k===2){
  if(!commit(0))toast('Already at full health');
  return true;
 }
 const start=k===0,detail=start?row[2]:row[5];
 const choice=n=>'<button data-tale11="'+n+'">'+icon(n===1?'heart':'map')+'<span>'+row[n+5]+'<small>'+benefit11(n)+' per visit</small></span></button>';
 const evidence=!start&&!m?'<small>'+row[3]+' '+row[4]+'</small>':'';
 panel(row[0],art11[m],'<div class="talePrompt11">'+evidence+'<p>'+detail+'</p>'+
  (start?'<div>'+icon(art11[m])+rule11[m]+' · +30 XP</div><small>Optional · Finish this visit. The field map shows your next lead.</small><button data-tale11="0">'+icon('quest')+'Take case</button>':
   '<small>Lasting choice · +30 XP</small>'+choice(1)+choice(2))+'</div>',false);
 const card=modal.querySelector('.talePrompt11');
 for(const b of card.querySelectorAll('button'))b.onclick=()=>{
  if(card.isConnected&&!modal.hidden)commit(+b.dataset.tale11);
 };
 return true;
}
let lanterns11=null;
function taleModel11(k,side){
 const body=new T.Group(),c=k===1?0xffbc42:k===2?0x5ad2ef:0xf1edcf,brown=0x79462c;
 if(!k||k===3){
  post(body,brown,0,.89,0,.074,1.78);
  cone(body,0xf9c95e,0,1.9,0,.145,.33);
  box3(body,c,.37,1.38,0,.72,.52,.062);
  box3(body,side===1?0xb74447:0x20535e,.36,1.4,.051,.09,.37,.032);
  box3(body,side===1?0xb74447:0x20535e,.36,1.39,.065,side===1?.32:.24,.09,.028).rotation.z=side===1?0:.8;
  if(side===1){
   box3(body,0xf2de92,-.49,.23,0,.69,.43,.72);
   box3(body,0xb44644,-.49,.45,0,.24,.04,.72);
  }else if(side===2){
   for(const x of [-.75,-.28])post(body,brown,x,.54,.04,.044,1.1);
   box3(body,0x2a758f,-.51,.79,.08,.68,.54,.06);
   box3(body,0xf3e2a4,-.51,.78,.12,.47,.064,.03).rotation.z=.52;
  }
  if(k===3)for(const x of [-.59,.59])post(body,0xb28357,x,.37,.04,.23,.74);
 }else{
  box3(body,brown,0,.29,0,.87,.56,.67);
  for(const x of [-.31,.31])box3(body,0x443338,x,.3,0,.11,.62,.73);
  box3(body,c,0,.58,0,.88,.1,.69);
  post(body,c,0,.36,.36,.093,.19);
 }
 return bake(body,false);
}
function mountTale11(s){
 lanterns11=null;
 const j=s.journey;
 if(!j?.tale11||j.deep6?.below)return;
 const group=new T.Group(),side=s.tales11?.[j.expanse];
 const pieces=j.tale11.cells.map((id,k)=>{
  const p=fieldPoint(id),node=new T.Group(),color=k===1?0xffbd35:k===2?0x6ce6ff:0xfff2b3;
  node.add(taleModel11(k,side));
  node.position.set(p.x,landRise42(j,p)+.045,p.z);
  const gem=k===2?blob(node,color,0,1,0,.2,.2,.2):box3(node,color,0,1,0,.3,.3,.3);
  if(k!==2)gem.rotation.z=Math.PI*.25;
  group.add(node);
  return {node,p,id,gem,k};
 });
 group.name='Frontier tale';root3.add(group);
 lanterns11={j,group,pieces,quiet:s.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches};
 animateTale11(0);
}
function animateTale11(t){
 const scene=lanterns11;
 if(!scene)return;
 const {j,group,pieces}=scene;
 group.visible=state.journey===j&&!j.deep6?.below;
 if(!group.visible)return;
 const a=j.tale11,side=state.tales11?.[j.expanse],vision=sight(j)+.8;
 const targets=taleNext11(j);
 for(const {node,id,k,p,gem} of pieces){
  node.visible=!!j.fog[id]&&dist(j,p)<vision&&(!k||!side&&targets.includes(k));
  if(!node.visible)continue;
  gem.visible=!a.used&&targets.includes(k);
  const phase=scene.quiet?0:t;
  gem.position.y=(k===1||k===2?.98:2.35)+.14*Math.sin(phase*3);
  gem.rotation.y=phase*2;
  if(gem.visible&&k>0&&k<3&&tales11[j.expanse][1]===1)gem.scale.setScalar(taleBlock11(j,k)?.12:.41);
 }
}
function taleJournal11(s){
 const items=tales11.map((a,i)=>{
  const n=s.tales11?.[i];
  if(!n&&!s.outlands?.[i])return '';
  return '<div class="taleLine11"><b>'+regions23[i].name+'</b>'+talePreview11(s,i)+'</div>';
 }).join('');
 return items?'<details class="taleArchive11"><summary>'+icon('quest')+'Frontier tales · '+(s.tales11?.filter(Boolean).length||0)+'/20</summary><small>Seek a silver pennant on arrival. Choose one lasting service per place.</small>'+items+'</details>':'';
}
// Reserve empty, connected ground. No forced route or terrain edit.
function installTale11(s,j){
 if(j.under43||!j.land42)return;
 const entry=fieldCell(j.x,j.z),{list,dist:depth}=fieldFlood(j.grid,entry);
 const occupied=new Set([entry,j.land42.cache,...j.hazards,...j.nodes.map(n=>fieldCell(n.x,n.z)),
  ...terrain42(j).gates.map(g=>g.cell),...j.front43?.sites||[],...j.season5?.sites||[],...j.deep6?.sites||[]]);
 if(j.well10)for(const p of Object.values(wellSites10(j)))if(Number.isFinite(p.x))occupied.add(fieldCell(p.x,p.z));
 const cells=[],pool=list.filter(k=>!occupied.has(k)&&j.grid[k]===1);
 const sign=j.expanse%2?1:-1;
 for(const [x,z] of [[0,11],[sign*5,8],[-sign*6,5],[sign*4,-6]]){
  const target=fieldPoint(fieldId(x,z));
  let best=-1,score=Infinity;
  for(const k of pool){
   if(cells.includes(k))continue;
   const p=fieldPoint(k),cost=dist(target,p)+(cells.length?cells.some(c=>dist(fieldPoint(c),p)<6)?100:0:depth[k]*5);
   if(cost<score){score=cost;best=k}
  }
  if(best<0)return;
  cells.push(best);
 }
 j.tale11={cells,step:0,hp:0,kills:0,used:false};
}
function validTale11(s){
 const v=s.tales11,j=s.journey,a=j?.tale11;
 if(v!==undefined&&(!Array.isArray(v)||v.length!==20||!v.every(k=>[0,1,2].includes(k))))return false;
 if(a===undefined)return true;
 if(!a||!j.land42||j.under43||!Number.isInteger(j.expanse)||!tales11[j.expanse]||!j.grid||!Array.isArray(a.cells)||a.cells.length!==4||
   new Set(a.cells).size!==4||!a.cells.every(k=>Number.isInteger(k)&&k>=0&&k<841&&j.grid[k]===1))return false;
 const mode=tales11[j.expanse][1],side=v?.[j.expanse];
 return Number.isInteger(a.step)&&a.step>=0&&a.step<=(mode===4?5:mode===0?4:3)&&
  Number.isSafeInteger(a.hp)&&a.hp>=0&&Number.isSafeInteger(a.kills)&&a.kills>=0&&typeof a.used==='boolean'&&
  (!side?!a.used:a.step===0);
}
function taleOrder11(j){return [[1,2,1,1],[2,1,2,2],[1,1,2,1],[2,2,1,2]][(j.seed+j.expanse)%4]}
function taleReady11(j){
 const step=j.tale11.step,mode=tales11[j.expanse][1];
 return step===(mode===4?5:mode===0?4:3);
}
function taleNext11(j){
 const {step,hp}=j.tale11,m=tales11[j.expanse][1];
 if(!step)return [0];
 if(taleReady11(j))return [3];
 if(!m)return step===1?[1,2]:[step===2?2:1];
 if(m===4)return [taleOrder11(j)[step-1]];
 if(m===2&&step===2&&j.hp<hp)return [1];
 return [step];
}
function talePresent11(j){
 return j?.tale11&&!j.tale11.used&&!j.road&&!j.deep6?.below&&!j.trial9&&!j.mission8?.fuse&&j.hp>0;
}
function taleBlock11(j,k){
 const a=j.tale11,m=tales11[j.expanse][1];
 if(!taleNext11(j).includes(k))return 'Check the field map';
 if(m===1&&(k===1||k===2)&&((j.clock%8>=4)!==(k===1)))return 'Wait · '+Math.ceil(4-j.clock%4)+'s';
 if(m===3&&k===2&&j.kills<=a.kills)return 'Defeat one foe first';
 return '';
}
function taleAct11(s,k,side=0){
 const j=s.journey;
 if(!talePresent11(j)||![0,1,2,3].includes(k)||taleBlock11(j,k))return false;
 const i=j.expanse,m=tales11[i][1],a=j.tale11,p=fieldPoint(a.cells[k]),solved=s.tales11?.[i];
 if(dist(j,p)>2.05||!bestiarySight(j,p))return false;
 if(solved){
  if(k!==0||side)return false;
  if(solved===1){
   if(j.hp>=health(s))return false;
   j.hp=Math.min(health(s),j.hp+20);
  }else for(const g of terrain42(j).gates){
   for(const c of [g.cell,...adj23(g.cell)])j.fog[c]=1;
  }
  a.used=true;return true;
 }
 if(k===3){
  if(side!==1&&side!==2)return false;
  (s.tales11??=Array(20).fill(0))[i]=side;
  a.step=0;a.used=true;s.xp+=30;
  recordDeed(s,tales11[i][0]+' · '+tales11[i][5+side]+' · +30 XP');
  return true;
 }
 if(side)return false;
 if(k===1&&m===2)a.hp=j.hp;
 if(k===1&&m===3)a.kills=j.kills;
 if(m===0&&k)a.step=a.step===1?1+k:4;
 else if(m===2&&k===1)a.step=2;
 else a.step++;
 return true;
}

