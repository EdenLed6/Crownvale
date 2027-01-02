'use strict';
const escapeVale=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function researchHall(branch=0,paid='',choice=-1){
 if(state.journey||!Number.isInteger(branch)||!colleges[branch])return;
 const d=state.domain,line=studies.slice(branch*20,branch*20+20),known=q=>d.known.includes(q.id);
 const academy=stationIndex('academy'),standalone=!!modal.querySelector('.researchOnly')||!modal.querySelector('.sitePanel')||academy<0;
 const previous=modal.querySelector('.researchMap'),camera=+previous?.dataset.school===branch?previous.camera:null;
 const focus=studies[choice]?.branch===branch?studies[choice]:line.find(q=>!studyBlock(state,q))||line.find(q=>!known(q))||line.at(-1);
 const tabs=colleges.map(([name,pic],i)=>btn('learn:'+i,icon(pic)+name,i===branch?'chosen':'',name+' · '+d.known.filter(id=>studies[id].branch===i).length+' of 20')).join('');
 const graph='<div class="scholar" style="--school:'+['#b2d884','#cbb4f5','#f5c96b','#ffad8a','#7dd5bc','#94bffe'][branch]+'">'+
  '<nav class="schools">'+tabs+'</nav><div class="researchBoard">'+
  '<div class="researchMap" data-school="'+branch+'">'+researchNetwork(line,focus)+'</div>'+
  '<div class="studyTools"><button type="button" class="fit15" aria-label="Fit fork">Fit</button>'+btn('studyZoom:1','+','','Zoom in')+btn('studyZoom:-1','−','','Zoom out')+btn('studyZoom:0',glyph('move'),'','Center selection')+'</div>'+
  '<div class="researchCount">'+line.filter(known).length+' / 20</div></div>'+studyCard(focus)+'</div>';
 if(standalone)panel('Research','quest','<section class="sitePanel researchOnly" data-mode="service" data-site="'+academy+'">'+graph+'</section>',false);
 else stationView('academy','service',graph,false);
 if(!standalone)modal.querySelector('.headrow h2').insertAdjacentHTML('afterend',btn('vaults',icon('gem')+'Vaults','studyVault'));
 const canvas=modal.querySelector('.researchMap');
 if(typeof bindArts179==='function')bindArts179(canvas,focus);
 const result=modal.querySelector('.effect239 em');
 if(result&&!known(focus)&&!quiet239())result.animate([{transform:'scale(.7)',opacity:.5},{transform:'scale(1.25)',opacity:1},{transform:'none'}],{duration:320});
 if([1,2].includes(focus.n%5))researchHeader15(canvas,branch);
 moveResearchMap(canvas,camera,choice===-1||!camera);
 modal.querySelector('.fit15').onclick=()=>canvas.fitFork15();
 if([1,2,3].includes(focus.n%5)&&(!camera||previous?.fitting15))canvas.fitFork15();
 if(paid)canvas.querySelector('.selected')?.classList.add('acquired15');
 if(standalone&&typeof researchMemory9!=='undefined'){
  const map=modal.querySelector('.researchMap');
  researchMemory9.set(state,{branch,id:focus.id,paint:map.camera});
 }
 if(paid)toast(paid+' discovered');
}
function researchPoint(q){
 const step=q.n%5;
 return {x:[152,82,222,152,152][step],y:44+Math.floor(q.n/5)*304+[0,75,75,150,226][step]};
}
function researchNetwork(line,focus){
 const done=id=>state.domain.known.includes(id);
 const trace=typeof traceParents9==='function'?traceParents9(focus):new Set();
 let threads='',nodes='';
 for(const q of line){
  const {x,y}=researchPoint(q),block=studyBlock(state,q),owned=done(q.id),recipe=q.n%5===4;
  for(const id of studyParents(q)){
   const p=researchPoint(studies[id]),mid=(p.y+y)/2;
   threads+='<path class="thread'+(trace.has(q.id)&&trace.has(id)?' trace9':'')+(done(id)?' lit':'')+'" d="M'+p.x+' '+p.y+' C'+p.x+' '+mid+' '+x+' '+mid+' '+x+' '+y+'"/>';
  }
  if(studyParents(q).length===2)threads+='<g class="either10" transform="translate('+x+' '+(y-38)+')"><rect x="-14" y="-7" width="28" height="14" rx="6" fill="#172d30"/><text y="4" text-anchor="middle" fill="#ffe7a9">OR</text></g>';
  const active=state.jobs16?.queue.some(j=>j.kind==='study'&&j.study===q.id);
  const stateClass=owned?'studied':block&&!active?'sealed':'open',status=owned?'check':active?'helm':block?'lock':'rise';
  const unlock=recipe?recipeBooks[q.branch]+' '+(q.n+1)/5:'';
  const label='<span>'+glyph(recipe&&[3,5].includes(q.branch)?'potion':recipe?'quest':q.kind)+'<b>'+q.name+'</b>'+glyph(status)+(recipe?'<small>'+unlock+'</small>':'')+'</span>';
  nodes+='<div style="left:'+x+'px;top:'+y+'px">'+btn('study:'+q.id,label,stateClass+(state.targetPlan==='r:'+q.id?' pinned15':'')+(focus===q?' selected':'')+(recipe?' recipeNode':''),q.name+(recipe?' · '+unlock:'')+' · '+(block||'Ready'))+'</div>';
 }
 return '<div class="researchPlane"><svg viewBox="0 0 304 1216" aria-hidden="true">'+threads+'</svg>'+nodes+'</div>';
}
function moveResearchMap(map,prev,center){
 const plane=map.firstChild,focus=plane.querySelector('.selected').parentElement;
 const w=()=>map.clientWidth,h=()=>map.clientHeight;
 const nodes=[...plane.querySelectorAll(':scope > div')].map(el=>({el,x:el.offsetLeft,y:el.offsetTop}));
 const anchor=nodes.find(n=>n.el===focus);
 const c=map.camera={x:0,y:0,k:prev?.k||Math.min(1,Math.max(.86,w()/304))};
 function paint(){
  const dx=Math.max(0,(304*c.k-w())/2);
  c.x=Math.min(dx,Math.max(-dx,c.x));
  c.y=Math.min(0,Math.max(h()-1216*c.k,c.y));
  plane.style.transform='translate('+(w()/2+c.x-152*c.k)+'px,'+c.y+'px) scale('+c.k+')';
  map.dataset.zoom=c.k;
  // Keep clipped controls out of the focus order as the player moves the graph.
  const width=w(),height=h();
  for(const {el,x,y} of nodes){
   const cy=c.y+y*c.k,cx=width/2+c.x+(x-152)*c.k;
   const outside=cy<1||cy>height-1||cx < -65*c.k||cx>width+65*c.k;
   if(el.hidden!==outside)el.hidden=outside;
  }
 }
 map.restore9=old=>{Object.assign(c,old);paint()};
 function home(){
  c.x=(152-anchor.x)*c.k;c.y=h()*.42-anchor.y*c.k;paint();
 }
 map.fitFork15=()=>{
  map.collapse15?.();
  const i=nodes.indexOf(anchor);
  const a=nodes[i-i%5+1];
  c.k=Math.max(.84,Math.min(1.15,(w()-8)/274,(h()-8)/138));
  c.x=0;
  // When there is room for the branch and its reward, keep the recipe within reach.
  const target=h()/2-(a.y+37.5)*c.k;
  c.y=h()>=214*c.k?Math.min(target,h()-(a.y+182)*c.k):target;
  map.fitting15=true;paint();
 };
 function zoom(k,x=w()/2,y=h()/2,tx=x,ty=y){
  map.fitting15=false;
  const next=Math.min(1.85,Math.max(.84,k)),ratio=next/c.k;
  c.x=tx-w()/2+(c.x-x+w()/2)*ratio;c.y=ty+(c.y-y)*ratio;c.k=next;paint();
 }
 map.scaleBy=sign=>{map.fitting15=false;return sign?zoom(c.k*1.2**sign):home()};
 if(center)home();
 else{
  c.x=prev.x;c.y=prev.y;paint();
  const r=focus.firstChild.getBoundingClientRect(),m=map.getBoundingClientRect();
  if(focus.hidden||r.left<m.left||r.right>m.right||r.top<m.top||r.bottom>m.bottom)home();
 }
 const fingers=new Map();
 let start,drag=false;
 function measure(){
  const [a,b=a]=fingers.values(),r=map.getBoundingClientRect();
  return {x:(a.x+b.x)/2-r.left,y:(a.y+b.y)/2-r.top,span:Math.hypot(a.x-b.x,a.y-b.y)};
 }
 map.onpointerdown=e=>{
  if(fingers.size===2||e.button!==0)return;
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});start=measure();drag=fingers.size>1;
  if(drag){for(const id of fingers.keys())map.setPointerCapture(id)}
  else (e.target.closest('button')||map).setPointerCapture(e.pointerId);
 };
 map.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const now=measure();
  if(!drag&&Math.hypot(now.x-start.x,now.y-start.y)<5)return;
  if(!drag)map.setPointerCapture(e.pointerId);
  drag=true;zoom(c.k*(start.span&&now.span?now.span/start.span:1),start.x,start.y,now.x,now.y);start=now;
 };
 map.onpointerup=map.onpointercancel=map.onlostpointercapture=e=>{
  if(e.type==='lostpointercapture'&&map.hasPointerCapture(e.pointerId))return;
  if(fingers.delete(e.pointerId)&&fingers.size)start=measure();
 };
 map.addEventListener('click',e=>{if(drag&&e.detail)e.stopPropagation()},true);
 // A fling may suppress the next synthetic click in WebView.
 map.parentElement.addEventListener('touchend',e=>{
  const b=e.target.closest('button'),end=e.changedTouches[0];
  if(!b||!end||e.touches.length||!e.cancelable||!/^study(Zoom)?:/.test(b.dataset.do))return;
  e.preventDefault();
  if((!map.contains(b)||!drag)&&b.contains(document.elementFromPoint(end.clientX,end.clientY)))openPane(b.dataset.do);
 },{passive:false});
 map.onwheel=e=>{
  e.preventDefault();
  if(e.ctrlKey){const r=map.getBoundingClientRect();zoom(c.k*Math.exp(-e.deltaY*.003),e.clientX-r.left,e.clientY-r.top)}
  else{c.x-=e.deltaX;c.y-=e.deltaY;paint()}
 };
}
if(typeof window!=='undefined')window.addEventListener('resize',()=>document.querySelector('.researchMap')?.scaleBy(0));
function studyCard(q){
 const block=studyBlock(state,q),known=block==='Discovered',recipe=q.n%5===4;
 const effect=bonusName[q.kind]+(['health','power'].includes(q.kind)?'':' per saga win');
 const unlock=recipe&&artisanRecipes(true).find(r=>r.i===q.id);
 const result=unlock&&Object.entries(unlock.out)[0];
 const perk=pickStudies.includes(q.id)?'Lockpicking · +2° tolerance · Less wear':unlock?
  '<span class="studyRecipe14">'+glyph(result[0])+(result[0]==='potion'?'Red tonic · ':'')+unlock.name+' · '+structures[unlock.site][0]+' → '+result[1]+' '+materialName10(result[0])+(result[0]==='potion'&&result[1]>1?'s':'')+'</span>':
  posts17.some(a=>a[3]===q.id)?'Work · Staff '+structures[q.site][0]+' for +1 '+q.kind+' per win':q.name==='Runes'?'Permanent health · No socket':'';
 const cost=(k,n,label)=>'<button type="button" data-material239="'+k+'" data-cost239="'+n+'" aria-expanded="false" class="'+(stockCount(k)<n?'deficit':'')+'">'+ledgerIcon(k)+label+' '+short(stockCount(k))+' / '+n+'</button>';
 const running=state.jobs16?.queue.find(j=>j.kind==='study'&&j.study===q.id);
 return '<section class="dvCard studySelection" data-study16="'+q.id+'"><div class="studyTitle"><strong>'+q.name+'</strong>'+(!known?pinButton('r',q.id):'<b class="gold">'+glyph('check')+'Discovered</b>')+'</div>'+
  impact239(q,known,effect)+(perk&&(!known||recipe||pickStudies.includes(q.id)||posts17.some(a=>a[3]===q.id))?'<small>'+perk+'</small>':'')+
  ([1,2].includes(q.n%5)?forkCompare15(q):typeof branchCard10==='function'?branchCard10(q):'')+
  (known?'':running?'<div class="studyNeed">'+glyph('helm')+'Research · <time data-clock16="'+running.id+'">'+etaJob16(running)+'</time></div>':'<div class="studyCost">'+cost('ink',q.ink,'Insight')+cost('gold',q.gold,'Coins')+'</div>'+
  (block?'<div class="studyNeed">'+(block==='Academy required'?'<button type="button" class="how229" data-guide229="academy" aria-expanded="false">'+glyph('lock')+block+' · Build › Lore <b>›</b></button>':glyph('lock')+block)+'</div>':cta('studyPay:'+q.id,state.jobs16&&!state.jobs16.classic?'Research · '+workText16(studyTime16(q)):'Discover')))+'</section>';
}
const recipeSites=['farm','quarry','market','alchemist','carpenter','alchemist'];
const recipeBooks=['Trail bread','Kiln packs','Trade wagons','Field medicine','Pioneer tools','Moon vials'];
const artisanRecipes=(all=false)=>(all?studies.map(q=>q.id):state.domain.known).filter(i=>i%5===4).map(i=>{
 const q=studies[i],n=(q.n+1)/5;
 const name=recipeBooks[q.branch];
 const inputs=[{wood:12*n},{food:14*n},{stone:22*n},{food:6*n,wood:3*n},{stone:12*n},{gold:6*n}];
 const outputs=[{food:11*n},{stone:12*n},{gold:7*n},{potion:n},{wood:12*n},{potion:n}];
 return {i,site:recipeSites[q.branch],name:name+' '+n,c:inputs[q.branch],out:outputs[q.branch]};
});
function works(){
 const s=state,d=s.domain;
 const crew=[['Foresters','wood','timber + stone / saga'],['Scribes','gem','insight / saga'],['Guards','shield','hero HP · +'+Math.min(30,3*service161(s,2))+' HP per defender']];
 stationView('council','service',workerTabs(false)+'<div class="tierLine">Workers<b>'+freeHands(s)+' idle of '+workforce(s)+' · '+capacity161(s)+' max</b></div>'+
 crew.map(([name,pic,gain],i)=>'<div class="dvCrew">'+icon(pic)+'<strong>'+name+'<small>+'+service161(s,i)*(i===2?3:1)+' '+gain+'<br>Each +'+(i===2?3:1)+(service161(s,i)<d.workers[i]?' · '+(d.workers[i]-service161(s,i))+' reserve':d.workers[i]?' · − to '+((d.workers[i]-1)*(i===2?3:1)):'')+(freeHands(s)&&d.workers[i]<30?' · + to '+((d.workers[i]+1)*(i===2?3:1)):'')+'</small></strong>'+btn('minusCrew:'+i,'−','','Remove '+name,!d.workers[i])+'<b>'+d.workers[i]+'</b>'+btn('plusCrew:'+i,'+','','Assign '+name,freeHands(s)<1||d.workers[i]>=30)+'</div>').join('')+
 '<small>Supplies on saga wins · Guards immediately</small>'+ 
 '<div class="policies">'+policies.map(([name,pic,info,ok],k)=>btn('policy:'+k,icon(pic)+'<b>'+name+'</b><small>'+(!ok(s)?(s.charters?.length||0)+'/'+[1,3,6,10][k]+' seals':info)+'</small>',s.policy===k?'chosen':'',name,!ok(s))).join('')+'</div>'+
 (typeof quarterBook189==='function'?quarterBook189(s):'')+
 '<details class="fold"><summary>Town · '+cityPulse(s).morale+'% morale</summary>'+pulsePanel()+'<small>'+roadNetwork(s)+' roads linked · +2 coins each per saga win</small></details>'+
 '<details class="fold"><summary>History</summary>'+d.log.slice(0,12).map(m=>'<p class="dvEntry">'+escapeVale(m)+'</p>').join('')+'</details>',false);
}
const rolePrice=20;
const buildingRoles={trade:['gold','Merchants','gold','per saga win'],guard:['heart','Sentries','HP','max health']};
function rankBook(i){
 const b=state.town[i];if(!b)return;
 const {school,l}=b,locked=l<4;
 const choices=Object.entries(buildingRoles).map(([key,[pic,name,unit,when]])=>{
  const active=school===key,blocked=school&&state.gold<rolePrice;
  const action=locked?glyph('lock')+'Level 4':active?glyph('check')+'Active':school?'Switch '+icon('gold')+rolePrice:'Choose';
  const amount=roleValue(key,Math.max(l,4));
  return btn('school:'+i+':'+key,icon(pic)+'<b>'+name+'</b><strong>+'+amount+' '+unit+'</strong><small>'+when+'</small><span>'+action+'</span>',
   'roleOption'+(active?' active':''),'',locked||active||blocked);
 }).join('');
 const track=[4,8,12].map(n=>'<div class="roleStep'+(l>=n?' reached':l>=n-4?' upcoming':'')+'"><b>Lv '+n+'</b>'+
  Object.entries(buildingRoles).map(([key,[pic]])=>'<span class="'+(school===key?'selected':'')+'">'+icon(pic)+'+'+roleValue(key,n)+'</span>').join('')+'</div>').join('');
 stationView(i,'ranks','<div class="roles"><div class="tierLine"><b>Level '+l+'</b>'+
  (locked?'Unlock at level 4':school?icon('gold')+' '+short(state.gold):'Choose one · Free')+'</div>'+
  '<small>'+structures[b.t][0]+' role · First free · Switch '+icon('gold')+rolePrice+'</small><div class="roleChoices">'+choices+'</div>'+
  (school?'<small class="roleSwap">'+(state.gold<rolePrice?'Need '+(rolePrice-state.gold)+' more gold. ':'')+'Switching replaces the active bonus.</small>':'')+
  '<h3>Bonus by building level</h3><div class="roleTrack">'+track+'</div></div>'+
  (i&&sumCount(state,b.t)>1?cta('raze:'+i,'Remove extra building','red'):''));
}
const serviceOwners={buy:'market',sell:'market',bulkBuy:'market',bulkSell:'market',train:'barracks',studyPay:'academy',plusCrew:'council',minusCrew:'council',policy:'council',sealCity:'keep',smelt:'forge'};
function activeService(){
 return state.town[modal.querySelector('.sitePanel[data-mode="service"]')?.dataset.site]?.t;
}
function domainAction(a){
 if(a.startsWith('r5:')&&typeof courtInput5==='function')return courtInput5(a);
 if(typeof portAction42==='function'&&portAction42(a))return true;
 const [op,index,choice]=a.split(':'),i=Number(index),s=state,b=s.town[i],d=s.domain;
 const owner=op==='craft'?(index==='potion'?'alchemist':'forge'):serviceOwners[op];
 if(owner&&activeService()!==owner)return true;
 if(op.startsWith('march')||op.startsWith('vault')){
  const road=op.startsWith('march'),owner=road?'council':'academy';
  if(!s.journey&&!lvl(s,owner))return true;
  return road?marchAction(a):vaultAction(a);
 }
 if(s.journey)return false;
 switch(op){
 case 'pinSite':case 'pinStudy':{
  const site=op==='pinSite',target=(site?'b:':'r:')+i;
  if((site&&(!b||b.l>=12))||(!site&&(!studies[i]||d.known.includes(i))))break;
  if(s.targetPlan===target)delete s.targetPlan;else s.targetPlan=target;
  save();screen();
  if(site)management(i);
  else researchHall(studies[i].branch,'',i);
  break;
 }
 case 'foundry15':modal.querySelector('#foundry15')?.scrollIntoView({block:'center'});break;
 case 'station':stationSelect(index);break;
 case 'viewSites':upgrades(index);break;
 case 'studyZoom':if([-1,0,1].includes(i))modal.querySelector('.researchMap')?.scaleBy(i);break;
 case 'learn':if(a==='learn'&&typeof openResearch9==='function')openResearch9();else researchHall(i||0);break;
 case 'study':if(studies[i])researchHall(studies[i].branch,'',i);break;
 case 'studyPay':if(s.jobs16&&!s.jobs16.classic){
  const job=queueJob16(s,{kind:'study',study:i});
  if(!job){toast(studyBlock(s,studies[i])||jobBlocked16(s));break}
  save();screen();researchHall(studies[i].branch,'',i);toast(studies[i].name+' · '+etaJob16(job));break;
 }if(research(s,i)){save();screen();researchHall(studies[i].branch,studies[i].name,i)}break;
 case 'work':works();break;
 case 'plusCrew':case 'minusCrew':if(assignHands(s,i,op==='plusCrew'?1:-1)){save();screen();works()}break;
 case 'smelt':if(Number.isSafeInteger(s.domain.bars+i)&&refine(s,i)){finishProject10(s,'ingot',i);recordDeed(s,'Refined '+i+' ingots');save();screen();smithy();toast('+'+i+' ingots')}break;
 case 'convert':{
  const r=artisanRecipes().find(x=>x.i===i);
  if(r&&stationMake10(s,'r'+r.i)){save();screen();stationSelect('service');toast(r.name+' made')}break;
 }
 case 'ranks':rankBook(i);break;
 case 'school':
  if(!b||b.l<4||!Object.hasOwn(buildingRoles,choice)||choice===b.school||!modal.querySelector('.sitePanel[data-mode="ranks"][data-site="'+i+'"]'))break;
  if(b.school&&!pay(s,{gold:rolePrice})){toast('Need '+rolePrice+' coins to switch');break}
  b.school=choice;save();rebuild();screen();rankBook(i);break;
 case 'raze':
  if(i&&b&&sumCount(s,b.t)>1)stationView(i,'remove','<h3>Remove '+structures[b.t][0]+'?</h3>'+loss15(i)+'<p>Level '+b.l+' · No materials returned</p>'+cta('station:ranks','Keep building')+cta('removeSite:'+i,'Confirm removal','red'));
  break;
 case 'removeSite':
  if(i>0&&b&&sumCount(s,b.t)>1){
   if(s.jobs16&&jobsHere16(s,b)){toast('Upgrade in progress');break}
   if(removalBlocked161(s,b)){toast('Reassign workers first');break}
   if(s.targetPlan?.startsWith('b:')){
    const pin=Number(s.targetPlan.slice(2));
    if(pin===i)delete s.targetPlan;else if(pin>i)s.targetPlan='b:'+(pin-1);
   }
   s.town.splice(i,1);refresh();
  }break;
 case 'category':catalog(index);break;
 case 'bulkBuy':case 'bulkSell':{
  const buy=op==='bulkBuy';
  if(lvl(s,'market')&&goods.slice(0,3).includes(index)&&pay(s,buy?{gold:25}:{[index]:50})){give(s,buy?{[index]:50}:{gold:15});save();screen();market()}else toast('Insufficient supplies');break;
 }
 default:return false;
 }
 return true;
}

const paneHistory=[];
const canNavigate=a=>isPage(a)&&!(modal.querySelector('.cvChart')&&/^(brief|wildBrief):/.test(a))&&(!modal.querySelector('.sitePanel')||a.startsWith('inspect:'));
const isPage=a=>/^siege14:open-\d+$/.test(a)&&paneHistory.at(-1)?.page!=='siege14'||/^(works13|bonds13|council13):open$/.test(a)||/^(?:cityMap|quest|build|category|bag|hero|hr:companions|vale:(?:open|brief)|regional270:start|sagas|saga(?:List|Book|Show|Atlas|Crew)|charters|brief|travel|training|learn|smith|market|settings|help|records|study|work|vaults|ranks|inspect|steel|realm|districts|outdoors|wildBrief|privacy|licenses|reset|oaths|levels270|oathBrief|previewTrial15|trials|tales|wake42|tales189:(?:board|read-\d+)|inquiry|plan|legend|nine)(?::|$)/.test(a);
function installPaneBack(){
 const head=modal.querySelector('.headrow');
 if(head&&!head.querySelector('.dvBack'))head.insertAdjacentHTML('afterbegin',btn('goBack','‹','dvBack','Go back'));
}
function openPane(a,back=false){
 if(a?.startsWith('hr:call:'))return modal.querySelector('.calling5[open]')?.pickCalling(a.slice(8));
 if(a==='goBack'){
  if(worldReturn&&(paneHistory.at(-2)===worldReturn.entry||paneHistory.length<=2))return returnToWorld();
  const local=modal.querySelector('.sitePanel')?.dataset.returnTo;
  if(local)return openPane(local);
  if(modal.querySelector('.sitePanel[data-mode="remove"]'))return stationSelect('ranks');
  paneHistory.pop();const prev=paneHistory.at(-1);
  if(prev)openPane(prev.a,true);else closePanel();return;
 }
 const prior=paneHistory.at(-1),visible=!modal.hidden;
 const pos=visible?modal.firstChild.scrollTop:0;
 const folds=visible?[...modal.querySelectorAll('.fold')].map(f=>f.open):[];
 if(!back&&prior&&visible){
  Object.assign(prior,{top:pos,folds});
  if(modal.querySelector('.buildingList9'))prior.hall14=readHall14(modal);
 }
 action(a);
 if(modal.hidden||state.journey){paneHistory.length=0;return}
 const page=a.startsWith('viewSites:')?'realm':a.split(':')[0];
 const same=prior&&['learn','realm','category'].includes(page)&&prior.page===page;
 if(!back&&(canNavigate(a)||page==='realm')&&prior?.a!==a){
  if(same)paneHistory.pop();
  const exist=paneHistory.findIndex((p,i)=>p.a===a&&(!worldReturn||i>paneHistory.indexOf(worldReturn.entry)));
  if(exist!==-1)paneHistory.length=exist;
  paneHistory.push({a,top:0,page});if(paneHistory.length>10)paneHistory.shift();
 }
 if(paneHistory.length>1)installPaneBack();
 if(back||/^(marchCell|marchClaim|marchCamp|marchScout|vaultStep|vaultUndo|vaultHint|vaultReset|craft|bulkBuy|buy|sell|bulkSell|train|forgePick|pinSite|pinStudy|plusCrew|minusCrew|school|smelt|convert|policy|sealCity|get|audio|graphics|up)(:|$)/.test(a)){
  const stored=back?paneHistory.at(-1):{top:pos,folds};
  modal.querySelectorAll('.fold').forEach((f,i)=>f.open=!!stored.folds?.[i]);
  if(back&&stored.hall14&&modal.querySelector('.buildingList9'))restoreHall14(modal,stored.hall14);
  const started=!back&&a.startsWith('up:')&&modal.querySelector('.sitePanel .active229');
  modal.firstChild.scrollTop=started?0:stored.top;
 }
}
function pulsePanel(){
 const {homes,meals,protectedSites,care,morale}=cityPulse(state);
 return '<div class="dvPulse"><strong>Morale · '+morale+'%</strong>'+meter(morale,100)+
 [['farm','Meals',meals,homes],['infirmary','Care',care,homes],['tower','Guarded',protectedSites,state.town.length]].map(([t,label,n,max])=>'<div class="morale15">'+modelTile(t)+'<b>'+label+' '+n+'/'+max+'</b><small>'+structures[t][0]+(t==='tower'?' · 7 tiles':'')+'</small></div>').join('')+
 '<small>+'+Math.floor(morale/10)+' provisions on saga wins.</small></div>';
}
function newEraStep(s){
 if(s.chapter<10)return '';
 const a=sagaNext(s);return '<div class="dvPulse"><small>Frontier · '+a.chapter+'/96</small><strong>'+a.text+'</strong>'+meter(a.chapter,96)+'</div>';
}
function vaultPanel(title,pic,body){
 if(state.journey)return panel(title,pic,body,false);
 stationView('academy','service',collegeTabs(true)+'<h3>'+escapeVale(title)+'</h3>'+body,body.includes('data-do="vaultStep:')?'vaults':'');
}
function marchPanel(title,pic,body,back=''){
 stationView('council','service',workerTabs(true)+'<h3>'+escapeVale(title)+'</h3>'+body,back);
}
function collegeTabs(vault){
 return '<div class="stationTabs minor">'+btn('learn',icon('quest')+'Study',!vault?'current':'')+btn('vaults',icon('gem')+'Vaults',vault?'current':'')+'</div>';
}
function workerTabs(march){
 return '<div class="stationTabs minor">'+btn('work',icon('helm')+'Assign',!march?'current':'')+btn('marchList',icon('map')+'Saga routes',march?'current':'')+'</div>';
}

