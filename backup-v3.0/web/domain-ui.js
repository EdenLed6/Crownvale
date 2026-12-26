'use strict';
const escapeVale=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function researchHall(branch=0,paid='',choice=-1){
 const d=state.domain,line=studies.filter(q=>q.branch===branch),count=line.filter(q=>d.known.includes(q.id)).length;
 const tabs=colleges.map(([name,pic],n)=>btn('learn:'+n,icon(pic)+name,n===branch?'chosen':'')).join('');
 stationView('academy','service',collegeTabs(false)+'<div class="dvTabs">'+tabs+'</div>'+
 (paid?'<div class="receipt">'+glyph('check')+paid+'</div>':'')+
 '<div class="tierLine">'+colleges[branch][0]+'<b>'+count+' / 20</b></div>'+meter(count,20)+
 (studies[choice]?.branch===branch?studyCard(studies[choice]):count<20?studyCard(line[count]):'<p class="gold">Mastered</p>')+
 '<details class="fold"><summary>All discoveries · '+d.known.length+'/120</summary><div class="studyGrid">'+line.map(q=>btn('study:'+q.id,'<span>'+(q.n+1)+'</span>'+icon(q.pic)+'<small>'+q.name+'</small>',d.known.includes(q.id)?'owned':q.n===count?'focus':'')).join('')+'</div></details>',false);
}
function studyCard(q){
 const block=studyBlock(state,q),known=block==='Discovered';
 const effect=bonusName[q.kind]+(['health','power'].includes(q.kind)?'':' / saga');
 return '<section class="dvCard"><div class="studyTitle"><strong>'+q.name+'</strong>'+(!known?pinButton('r',q.id):'')+'</div><div class="benefit">'+glyph(q.kind)+'<b>+'+studyValue(q)+' '+effect+'</b></div>'+
 (q.n%5===4?'<small>Recipe · '+structures[recipeSites[q.branch]][0]+'</small>':'')+
 (known?'<b class="gold">Discovered</b>':materials({ink:q.ink,gold:q.gold})+(block?'<div class="blocker">'+glyph('lock')+block+'</div>':'')+cta('studyPay:'+q.id,'Discover','primary',!!block))+'</section>';
}
const recipeSites=['farm','quarry','market','alchemist','carpenter','alchemist'];
const recipeBooks=['Trail bread','Kiln packs','Trade wagons','Field medicine','Pioneer tools','Moon vials'];
const artisanRecipes=()=>state.domain.known.filter(i=>i%5===4).map(i=>{
 const q=studies[i],n=(q.n+1)/5;
 const name=recipeBooks[q.branch];
 const inputs=[{wood:12*n},{food:14*n},{stone:22*n},{food:6*n,wood:3*n},{stone:12*n},{gold:6*n}];
 const outputs=[{food:11*n},{stone:12*n},{gold:7*n},{potion:n},{wood:12*n},{potion:n}];
 return {i,site:recipeSites[q.branch],name:name+' '+n,c:inputs[q.branch],out:outputs[q.branch]};
});
function works(){
 const s=state,d=s.domain;
 const crew=[['Foresters','wood','+1 wood & stone'],['Scribes','gem','+1 insight'],['Guards','shield','+3 health']];
 stationView('council','service',workerTabs(false)+'<div class="tierLine">Available<b>'+freeHands(s)+' / '+workforce(s)+'</b></div>'+
 crew.map(([name,pic,gain],i)=>'<div class="dvCrew">'+icon(pic)+'<strong>'+name+'<small>'+gain+'</small></strong>'+btn('minusCrew:'+i,'−','','Remove '+name,!d.workers[i])+'<b>'+d.workers[i]+'</b>'+btn('plusCrew:'+i,'+','','Assign '+name,freeHands(s)<1||d.workers[i]>=30)+'</div>').join('')+
 '<small>Supplies arrive after saga wins.</small>'+
 '<div class="policies">'+policies.map(([name,pic,info,ok],k)=>btn('policy:'+k,icon(pic)+'<b>'+name+'</b><small>'+(!ok(s)?[1,3,6,10][k]+' seals':info)+'</small>',s.policy===k?'chosen':'',name,!ok(s))).join('')+'</div>'+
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
  '<div class="roleChoices">'+choices+'</div>'+
  (school?'<small class="roleSwap">'+(state.gold<rolePrice?'Need '+(rolePrice-state.gold)+' more gold. ':'')+'Switching replaces the active bonus.</small>':'')+
  '<h3>Bonus by building level</h3><div class="roleTrack">'+track+'</div></div>'+
  (i&&sumCount(state,b.t)>1?cta('raze:'+i,'Remove extra building','red'):''));
}
const serviceOwners={buy:'market',sell:'market',bulkBuy:'market',bulkSell:'market',train:'barracks',studyPay:'academy',plusCrew:'council',minusCrew:'council',policy:'council',sealCity:'keep',smelt:'forge'};
function activeService(){
 return state.town[modal.querySelector('.sitePanel[data-mode="service"]')?.dataset.site]?.t;
}
function domainAction(a){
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
 case 'station':stationSelect(index);break;
 case 'viewSites':upgrades(index);break;
 case 'learn':researchHall(i||0);break;
 case 'study':if(studies[i])researchHall(studies[i].branch,'',i);break;
 case 'studyPay':if(research(s,i)){save();screen();researchHall(studies[i].branch,studies[i].name)}break;
 case 'work':works();break;
 case 'plusCrew':case 'minusCrew':if(assignHands(s,i,op==='plusCrew'?1:-1)){save();screen();works()}break;
 case 'smelt':if(refine(s,i)){recordDeed(s,'Refined '+i+' ingots');save();screen();smithy();toast('+'+i+' ingots')}break;
 case 'convert':{
  const r=artisanRecipes().find(x=>x.i===i);
  if(r&&lvl(s,r.site)&&activeService()===r.site&&pay(s,r.c)){give(s,r.out);s.potion+=r.out.potion||0;save();screen();stationSelect('service');toast(r.name+' made')}break;
 }
 case 'ranks':rankBook(i);break;
 case 'school':
  if(!b||b.l<4||!Object.hasOwn(buildingRoles,choice)||choice===b.school||!modal.querySelector('.sitePanel[data-mode="ranks"][data-site="'+i+'"]'))break;
  if(b.school&&!pay(s,{gold:rolePrice})){toast('Need '+rolePrice+' coins to switch');break}
  b.school=choice;save();rebuild();screen();rankBook(i);break;
 case 'raze':
  if(i&&b&&sumCount(s,b.t)>1)stationView(i,'remove','<h3>Remove '+structures[b.t][0]+'?</h3><p>Level '+b.l+' · No materials returned</p>'+cta('station:ranks','Keep building')+cta('removeSite:'+i,'Confirm removal','red'));
  break;
 case 'removeSite':
  if(i>0&&b&&sumCount(s,b.t)>1){
   if(freeHands(s)<(b.t==='house'?2:b.t==='manor'?3:0)*b.l){toast('Reassign workers first');break}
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
const isPage=a=>/^(?:cityMap|quest|build|category|bag|hero|sagas|saga(?:List|Book|Show|Atlas|Crew)|charters|brief|travel|training|learn|smith|market|settings|help|records|study|work|vaults|ranks|inspect|steel|realm|districts|outdoors|wildBrief|privacy|licenses|reset|oaths|oathBrief|trials|tales|plan|legend|nine)(?::|$)/.test(a);
function openPane(a,back=false){
 if(a==='goBack'){
  const local=modal.querySelector('.sitePanel')?.dataset.returnTo;
  if(local)return openPane(local);
  if(modal.querySelector('.sitePanel[data-mode="remove"]'))return stationSelect('ranks');
  paneHistory.pop();const prev=paneHistory.at(-1);
  if(prev)openPane(prev.a,true);else closePanel();return;
 }
 const prior=paneHistory.at(-1),visible=!modal.hidden;
 const pos=visible?modal.firstChild.scrollTop:0;
 const folds=visible?[...modal.querySelectorAll('.fold')].map(f=>f.open):[];
 if(!back&&prior&&visible)Object.assign(prior,{top:pos,folds});
 action(a);
 if(modal.hidden||state.journey){paneHistory.length=0;return}
 const page=a.startsWith('viewSites:')?'realm':a.split(':')[0];
 const same=prior&&['learn','realm','category'].includes(page)&&prior.page===page;
 if(!back&&(canNavigate(a)||page==='realm')&&prior?.a!==a){
  if(same)paneHistory.pop();
  const exist=paneHistory.findIndex(p=>p.a===a);
  if(exist!==-1)paneHistory.length=exist;
  paneHistory.push({a,top:0,page});if(paneHistory.length>10)paneHistory.shift();
 }
 if(paneHistory.length>1){
  const head=modal.querySelector('.headrow');
  if(head&&!head.querySelector('.dvBack'))head.insertAdjacentHTML('afterbegin',btn('goBack','‹','dvBack','Go back'));
 }
 if(back||/^(marchCell|marchClaim|marchCamp|marchScout|vaultStep|vaultUndo|vaultHint|vaultReset|craft|bulkBuy|buy|sell|bulkSell|train|pinSite|pinStudy|plusCrew|minusCrew|school|smelt|convert|policy|sealCity|get|audio|graphics|up)(:|$)/.test(a)){
  const stored=back?paneHistory.at(-1):{top:pos,folds};
  modal.querySelectorAll('.fold').forEach((f,i)=>f.open=!!stored.folds?.[i]);
  modal.firstChild.scrollTop=stored.top;
 }
}
function pulsePanel(){
 const {homes,meals,protectedSites,care,morale}=cityPulse(state);
 return '<div class="dvPulse"><strong>Morale · '+morale+'%</strong>'+meter(morale,100)+
 '<small>Food '+meals+'/'+homes+' · Care '+care+'/'+homes+' · Guarded '+protectedSites+'/'+state.town.length+'</small>'+
 '<small>+ '+Math.floor(morale/10)+' provisions on saga wins. Windmills feed, infirmaries heal. Towers protect sites within 7 steps.</small></div>';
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
 return '<div class="stationTabs minor">'+btn('work',icon('helm')+'Workers',!march?'current':'')+btn('marchList',icon('map')+'Roads',march?'current':'')+'</div>';
}

