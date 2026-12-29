'use strict';
let endingScene=null;
function lostSupplies(s,j){
 if(j.cleared||j.trophy)return null;
 const key=trailKey(j),lost=cost();
 if(!Object.hasOwn(trailTable,key))return null;
 for(const k of goods)lost[k]=Math.min(s[k],Math.max(0,Math.floor(j.loot[k]/4)-(typeof bondPower13==='function'?bondPower13(s,0):0)));
 if(!goods.some(k=>lost[k]))return null;
 const packs=s.lostPacks??={};
 const prior=packs[key]||cost();
 for(const k of goods){s[k]-=lost[k];j.loot[k]-=lost[k]}
 give(prior,lost);packs[key]=prior;return lost;
}
function packReceipt(amounts){
 const receipt=document.createElement('div');
 receipt.className='packReceipt';receipt.setAttribute('role','status');
 receipt.innerHTML='<strong>Supplies recovered</strong>'+prices(amounts);
 hud.append(receipt);setTimeout(()=>receipt.remove(),4200);
}
function victoryKind(j){
 if(j?.stepWon270)return 'triumph';
 if(!j||j.trial&&!j.medal||!(j.cleared||j.trophy||j.medal))return '';
 return j.trophy||j.id===3&&!j.wild||j.expanse!=null||j.medal||j.saga?.kind==='story'?'coronation':'triumph';
}
function fallSummary(j,lost){
 const blow=j.lastBlow;
 const cause=blow?'<div class="lastBlow">'+icon(blow.icon)+'<strong>'+escapeVale(blow.name)+(blow.attack?' · '+escapeVale(blow.attack):'')+'</strong><b>'+icon('heart')+'−'+blow.damage+'</b></div>':'';
 return cause+(lost?'<div class="recoverBag"><strong>'+icon('bag')+routeInfo(trailKey(j)).name+'</strong><small>Found → Kept → Recover here</small>'+goods.filter(k=>lost[k]).map(k=>'<p>'+icon(k)+(j.loot[k]+lost[k])+' → '+j.loot[k]+' → '+lost[k]+'</p>').join('')+'<small>Return here to recover your pack</small></div>':'<p>Nothing lost</p>');
}
function returnGroup151(pic,title,content){
 return content?'<section class="return151"><h3>'+icon(pic)+title+'</h3>'+content+'</section>':'';
}
function banked151(j){
 const extras={ore:(j.ore||0)+Number(j.branch10?.choice===0&&!!j.branch10.paid),ink:j.insight,bars:Number(!!j.vaultBar43)};
 const totals={...j.loot,steel:j.steelEarned,...extras};
 const shown=Object.entries(totals).filter(([k,n])=>Object.hasOwn(ledger4,k)&&Number.isSafeInteger(n)&&n>0).map(([k,n])=>'<span aria-label="'+(ledger4[k]?.[0]||k)+' '+n+'">'+ledgerIcon(k)+n+'</span>').join('');
 return shown?'<div class="secured"><small>Delivered to Crownvale</small><div class="prices">'+shown+'</div></div>':'';
}
function endingBenefits(j){
 const current=level(state),start=j.startLevel||level({...state,xp:Math.max(0,state.xp-j.xp)});
 const xp=state.xp-xpNeed(current),target=xpNeed(current+1)-xpNeed(current);

 const discovery=j.expanse!=null&&j.cleared&&!j.run?regions23[j.expanse].gift+' · '+relicEffect(j.expanse):'';
 return '<div class="endStats"><span>'+(j.kills?icon('sword')+j.kills:'')+'</span><b>Level '+(current>start?start+' → ':'')+current+'</b><span>'+(j.xp?'+'+j.xp+' XP':'')+'</span></div>'+
  '<div class="earnBar" aria-label="'+xp+' of '+target+' XP">'+meter(xp,target)+'</div>'+
  banked151(j)+
  (current>start?'<div class="levelBonus">'+icon('sword')+'+'+(current-start)*2+icon('heart')+'+'+(current-start)*5+'</div>':'')+
  (j.saga?sagaRecap(j):'')+
  (j.commission?.awarded?'<p>'+sagaFactions[j.commission.index%4]+' · Contract secured</p>':'')+
  (j.detour43?'<p>✓ Detour · +1 steel · +20 XP</p>':'')+
  (j.vaultBar43?'<p>✓ '+halls43[j.expanse][0]+' · +1 bar · +55 XP</p>':'')+
  (j.heroReward?'<div class="relicGain">'+icon('chest')+escapeVale(j.heroReward)+'</div>':'')+
  (j.trophy?'<div class="relicGain">'+icon('wolf')+(state.hunts>1?'Hunts won · '+state.hunts:'Pale Fang · +4 attack')+'</div>':'')+
  (discovery?'<div class="relicGain">'+icon('crown')+discovery+'</div>':'')+
  (j.oath?'<p>'+(j.oathReward?'Oath fulfilled · bonus included':'Oath incomplete')+'</p>':'')+
  (j.convoy?'<p>Convoy secured · bonus included</p>':'')+
  (j.medal?'<p>'+zones[j.id][0]+' · '+medals(state)[j.id]+' of 3 stars</p>':'')+
  (typeof projectReceipt10==='function'?projectReceipt10(state,j):'');
}
function chapterCelebration(n,bell=false,restored=false){
 const seal=document.createElement('div'),final=bell?n===12:n===10;
 seal.className='chapterSeal'+(final?' crowned':'');
 seal.setAttribute('role','status');
 const title=bell?sagaBooks[n-1].name:story[n-1][0];
 seal.innerHTML=icon(final?'crown':bell?'keep':'quest')+'<div><strong>'+title+'</strong><small>'+(bell?'Bell '+n+' of 12':final?'The crown restored · +45 XP':'Chapter '+n+' complete · +45 XP')+'</small></div>';
 modal.firstElementChild.querySelector('header').after(seal);
 if(!bell){
  const paid={...story[n-1][5]},claim=state.lastClaim151;
  if(n===10&&claim?.chapter===n&&claim.grant&&goods.every(k=>Number.isSafeInteger(claim.grant[k])&&claim.grant[k]>=0))give(paid,claim.grant);
  const desc=seal.querySelector('div');
  desc.insertAdjacentHTML('beforeend',prices(paid));
  const dismiss=document.createElement('button');
  dismiss.type='button';dismiss.className='dismiss151';dismiss.textContent='×';dismiss.setAttribute('aria-label','Dismiss chapter receipt');
  dismiss.onclick=e=>{
   e.stopPropagation();seal.remove();
   if(claim&&state.lastClaim151===claim){delete state.lastClaim151;save()}
  };
  seal.append(dismiss);
 }
 if(restored)return;
 soundtrack.result(final||bell?'coronation':'triumph');
}
function endScene(title,body,cue,j){
 panel(title,cue==='lament'?'heart':cue?'crown':'bag',body+cta('close',complete()?'Back to town · Reward ready':'Back to town'),false);
 if(!cue)return;
 const fallen=cue==='lament',grand=cue==='coronation';
 modal.classList.add('epilogue',fallen?'fallen':grand?'royalWin':'homeWin');
 const stage=new T.Scene(),eye=new T.PerspectiveCamera(34,1,.05,100);
 stage.background=new T.Color(fallen?0x201e32:0x152638);
 stage.fog=new T.Fog(stage.background,6,15);
 const sun=new T.DirectionalLight(fallen?0xc7ccff:0xffde98,2.1);
 sun.position.set(-3,5,4);
 stage.add(sun,new T.HemisphereLight(0xffeccb,0xb696c0,1.3));
 const set=new T.Group(),rig={},knight=new T.Group(),motes=[];
 const model=pawn('hero',0xb82432,null,rig);
 knight.add(model,rig.arm);stage.add(knight);
 for(let i=0;i<4;i++)post(set,[0x302637,0x95704f,0x423746,0x5e5360][i],0,-.27+i*.08,0,1.85-i*.17,.085);
 for(const side of [-1,1]){
  const x=side*1.52,tint=fallen?0x50324a:grand?0xb62243:0x267679;
  post(set,0x967243,x,.95,-.76,.039,2.64);
  cone(set,0xffc85c,x,2.36,-.76,.105,.31);
  const bx=x-side*.29;
  box3(set,tint,bx,1.58,-.76,.59,1.18,.063);
  box3(set,0xeac06c,bx,1.02,-.76,.6,.058,.065);
  box3(set,0xf8ce79,bx,1.67,-.715,.22,.22,.045).rotation.z=PI/4;
  for(let i=0;i<5;i++)box3(set,0x392e42,side*(1.6+i*.7),-.9,-2.4-i*.32,.7,3.8-i*.32,.9);
 }
 stage.add(bake(set,false));
 if(!fallen){
  const diadem=new T.Group();
  post(diadem,0xffb538,0,0,0,.24,.12);
  for(let i=0;i<6;i++)cone(diadem,0xffd05d,.2*Math.cos(i*PI/3),.12,.2*Math.sin(i*PI/3),.088,.27);
  rig.crown=bake(diadem,false);stage.add(rig.crown);
 }
 for(let i=0;i<(grand?34:19);i++)motes.push(box3(stage,fallen?0xcdbabe:i%2?0xffd985:0xff774d,0,0,0,.024,.047,.017));
 endingScene={stage,eye,knight,rig,motes,fallen,grand,elapsed:0,prev:0,finished:false};
 soundtrack.result(cue,j);
 drawEnding(performance.now(),true);
}
function drawEnding(t,force=false){
 const e=endingScene;
 if(!e||graphicsLost||document.hidden)return;
 const {eye,stage,knight,rig,motes,fallen,grand}=e;
 const rect=modal.firstElementChild.getBoundingClientRect(),wide=matchMedia('(min-aspect-ratio:5/4)').matches;
 const w=wide?rect.left:innerWidth,h=wide?innerHeight:rect.top;
 const size=[innerWidth,innerHeight,w,h].join();
 if(!force&&e.finished&&size===e.size)return;
 e.size=size;
 if(e.prev)e.elapsed+=clamp((t-e.prev)*.001,0,.08);
 e.prev=t;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const u=reduced?1:clamp(e.elapsed/(grand?2.8:2.1),0,1),ease=1-(1-u)**3;
 const fall=clamp(u*1.65,0,1),lift=clamp((u-.08)*2,0,1);
 knight.rotation.y=fallen?.68:.65*(1-ease);
 knight.rotation.z=fallen?1.52*fall*fall:Math.sin(u*PI)*-.085;
 knight.position.set(fallen?.54*fall:0,fallen?.35*fall*fall:.16*Math.sin(lift*PI),0);
 rig.arm.position.y=.67+(fallen?0:.36*lift);
 rig.arm.rotation.z=fallen?.5-fall*.75:.53*lift;
 rig.arm.rotation.x=fallen?-.64*fall:.57*(1-lift);
 if(rig.crown){
  rig.crown.position.set(0,1.66+.64*(1-ease),0);rig.crown.rotation.y=u*3;
  rig.crown.scale.setScalar(.01+ease*(grand?1.18:.88));
 }
 for(let i=0;i<motes.length;i++){
  const m=motes[i],p=(i*.618+u*.93)%1;
  m.position.set(1.92*Math.sin(i*4+u*.5),fallen?2.65*(1-p):2.66*p,Math.cos(i*7)*1.27);
  m.rotation.z=i+u*7;m.scale.set(.024,.047,.017).multiplyScalar(Math.sin(PI*p)*1.33);
 }
 const angle=fallen?.43-u*.54:-.72+.83*ease,r=5.8-1.7*ease;
 eye.position.set(Math.sin(angle)*r,fallen?2.2:1.66,Math.cos(angle)*r);
 eye.lookAt(0,fallen?.89-.44*fall:1,0);
 eye.zoom=Math.max(.12,Math.min(h/innerHeight,w/innerHeight*.66));
 eye.setViewOffset(innerWidth,innerHeight,(innerWidth-w)/2,(innerHeight-h)/2,innerWidth,innerHeight);
 renderer.render(stage,eye);
 e.finished=u===1;
}
function dismissEnding(){
 if(!endingScene)return;
 endingScene.stage.traverse(o=>{if(o.userData.batched)o.geometry.dispose()});
 endingScene=null;modal.classList.remove('epilogue','fallen','royalWin','homeWin');
 if(!graphicsLost)redrawScene();
}
