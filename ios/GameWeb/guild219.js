'use strict';
// Batches reserve space at packing time. Only a win advances a paid batch.
const trades219=[
 ['Wheat','Flour','Bread','farm','farm','food',3,1,'Lune','sister','First loaf for the night shelter','Hearth school','Ferry bakery'],
 ['Timber','Planks','Furniture','mill','carpenter','wood',4,3,'Hale','cousin','A bed for every guest','Joinery school','Oak inn'],
 ['Ore','Ingots','Weapons','mine','forge','ore',2,4,'Aris','brother','A blade for the border watch','Guard school','Raven forge'],
 ['Herbs','Extracts','Medicine','garden','alchemist','food',5,5,'Fenn','niece','Fever medicine for the marsh','Field school','Healing tent'],
 ['Wool','Cloth','Clothing','farm','tannery','food',4,2,'Mira','cousin','A winter coat for the ferryman','Loom school','Silk stall'],
 ['Clay','Tiles','Bricks','quarry','guild','stone',4,6,'Elm','son','A kiln for rebuilding homes','Masonry school','River kiln']
].map(([raw,mid,good,source,finish,input,units,mentor,name,kin,aim,school,shop])=>({raw,mid,good,source,finish,input,units,mentor,name,kin,aim,school,shop}));
function bare219(){return {raw:0,mid:0,stock:0,career:0,sold:0,helped:0,last:0}}
function validGuild219(s){
 const d=s.guild219;if(d===undefined)return true;
 const int=(x,m)=>Number.isSafeInteger(x)&&x>=0&&x<=m;
 return !!d&&int(d.turn,999999)&&int(d.pick,5)&&Array.isArray(d.rows)&&d.rows.length===6&&d.rows.every(r=>r&&
  [r.raw,r.mid,r.stock].every(x=>int(x,7))&&r.raw+r.mid+r.stock<=7&&int(r.sold,3)&&int(r.career,3)&&int(r.helped,999999)&&int(r.last,4)&&
  (!r.career||r.helped>=Math.min(2,r.career)));
}
function guildStock219(s,i){return s.guild219?.rows[i]?.stock||0}
function guildAid219(s,i){
 if(!Number.isInteger(i)||!guildStock219(s,i))return false;
 const r=s.guild219.rows[i];
 r.stock--;r.last=4;r.helped=Math.min(999999,r.helped+1);return true;
}
function capacity219(s){
 return Math.min(7,2+Math.floor(lvl(s,'market')/3)+Number(lvl(s,'granary')>0)+Number(lvl(s,'caravan')>0));
}
function prices219(s,i){
 const def=trades219[i],r=s.guild219?.rows[i]||bare219(),turn=s.guild219?.turn||0;
 const market=!!lvl(s,'market'),source=!!lvl(s,def.source),finish=!!lvl(s,def.finish);
 const total=r.raw+r.mid+r.stock,cap=capacity219(s),space=total<cap;
 const wanted=Math.floor(turn/3)%6===i;
 const roads=roadNetwork(s)>=2,discount=(typeof tariff219==='function'?tariff219(s,i):0)||0;
 const ask=Math.max(1,def.units+5+discount-Number(roads)-Number(lvl(s,'caravan')>0));
 const sale=Math.max(1,def.units+Number(wanted)*3+Number(roads)+Number(r.career===3)*2-r.sold);
 const balance=def.input==='ore'?s.domain.ore:s[def.input];
 return {market,source,finish,total,cap,space,wanted,roads,ask,sale,balance,
  send:source&&finish&&space&&balance>=def.units,buy:market&&finish&&space&&s.gold>=ask,sell:market&&r.stock>0,
  teach:lvl(s,people190[def.mentor].site)>0&&finish&&r.stock>0};
}
function trade219(s,i,op){
 if(!Number.isInteger(i)||!trades219[i]||s.journey)return false;
 const p=prices219(s,i),def=trades219[i],career=s.guild219?.rows[i]?.career||0;
 if(!(op==='send'&&p.send||op==='buy'&&p.buy||op==='sell'&&p.sell||p.teach&&
   (op==='train'&&career===0||['school','shop'].includes(op)&&career===1)))return false;
 const d=s.guild219??={rows:trades219.map(bare219),pick:i,turn:0};
 d.pick=i;
 const r=d.rows[i];
 if(op==='send'){
  if(def.input==='ore')s.domain.ore-=def.units;else s[def.input]-=def.units;
  r.raw++;
 }else if(op==='buy'){
  s.gold-=p.ask;r.mid++;
 }else if(op==='sell'){
  s.gold+=p.sale;r.stock--;r.sold=Math.min(3,r.sold+1);r.last=1;
 }else{
  r.stock--;r.helped=Math.min(999999,r.helped+1);
  r.career=op==='train'?1:op==='shop'?3:2;r.last=r.career===1?2:3;
  s.xp+=r.career===1?10:25;
 }
 return true;
}
function shiftGuild219(s,j,won){
 const d=s.guild219;
 if(!d||!j||!won||j.guildDone219||j.road||!(j.hp>0)||!(j.cleared||j.trophy))return '';
 j.guildDone219=true;d.turn=(d.turn+1)%1000000;
 const finished=[],made=[];
 d.rows.forEach((r,i)=>{
  const def=trades219[i];
  if(r.sold)r.sold--;
  const stage=r.raw&&lvl(s,def.source)>0,pack=lvl(s,def.finish)>0;
  if(stage){r.raw--;r.mid++}
  if(pack&&r.mid&&(!stage||r.mid>1||r.career===2)){
   r.mid--;r.stock++;finished.push(def.good);
  }else if(stage)made.push(def.mid);
 });
 if(!finished.length&&!made.length)return '';
 return '<small class="guildPay219">'+icon('chest')+' '+(finished.length?finished.join(' · ')+' ✓':'')+
 (made.length?' '+made.join(' · ')+' → 1 win':'')+'</small>';
}
function guildMemory219(s,i){
 const slot=trades219.findIndex(t=>t.mentor===i),d=s.guild219,r=d?.rows[slot];
 if(!r?.last)return '';
 const t=trades219[slot],history=['','I remember our last sale.','My '+t.kin+' '+t.name+' made a first gift.','We opened '+(r.career===2?t.school:t.shop)+'.','Our '+t.good.toLowerCase()+' reached the frontier.'];
 const title=r.career===0?'':r.career===1?t.name+' · Apprentice':t.name+' · '+(r.career===2?t.school:t.shop);
 return '<small class="memory219">'+icon('heart')+'<span>'+(title?'<b>'+title+'</b>':'')+history[r.last]+'</span></small>';
}

// Woodcut illustrations remain readable at 28 px in the workshop switcher.
function goodsArt219(i,k){
 const fill=['#efb84e','#b77546','#8fb2ca','#62b990','#8e78c7','#d68359'][i],hi='#fff2b6';
 const path=(d,c=fill)=>'<path d="'+d+'" fill="'+c+'"/>';
 const art=[
  [path('M21 44L12 16H7Q4 24 14 25L9 30Q12 35 18 35ZM21 44L33 13Q41 18 31 24L37 26Q32 33 26 32Z')+path('M23 40L19 24Q11 23 13 16L20 17Q15 10 24 4Q31 10 25 17L33 15Q34 22 26 25L25 39Z',hi),
  path('M15 5L23 9L31 5L28 15Q47 38 33 42H12Q3 35 18 15Z','#f7e4b7')+path('M16 14H30V18H16ZM23 23L27 28L23 35L19 28Z'),
  path('M5 29Q4 19 22 12Q43 3 44 22Q43 31 21 39Q2 44 5 29Z')+path('M12 20L19 27M20 15L28 22M29 11L36 17','none')],
  [path('M7 27L27 8Q44 5 43 23L22 41Q5 41 7 27Z')+path('M7 27Q15 21 22 30L22 41Q6 41 7 27Z',hi),
  path('M4 22L29 9L44 16V24L19 39L4 31Z')+path('M4 22L19 30L44 16M19 30V39','none'),
  path('M8 9Q24 1 37 9V32H8ZM11 34V43H15V34ZM33 34V43H37V34Z')+path('M6 25H41V34H6Z',hi)+path('M16 12V25M29 12V25','none')],
  [path('M6 29L14 17L23 19L29 7L40 16L42 37L19 41Z')+path('M11 30L21 22L32 34L23 38Z',hi),
  path('M4 24L25 11L40 14L45 25L20 38L5 32Z')+path('M4 24L17 27L41 15M17 27L20 38','none'),
  path('M10 36L32 8L42 5L40 16L14 39Z')+path('M6 24L24 38L20 42L4 28ZM7 40L14 32L17 36L11 44Z',hi)],
  [path('M22 42L23 28Q3 30 5 9Q23 11 23 21Q23 7 41 5Q41 25 26 27V32Q35 22 43 23Q44 38 26 38V42Z'),
  path('M24 5Q49 35 28 41Q6 44 11 25Z')+path('M18 26Q15 33 23 34','none'),
  path('M17 10H31V20Q48 34 33 42H15Q0 34 17 20Z')+path('M16 5H32V12H16ZM21 23H27V28H32V34H27V39H21V34H16V28H21Z',hi)],
  [path('M23 8Q34 2 36 14Q48 15 40 27Q47 38 31 37Q25 45 17 38Q1 39 7 26Q0 14 14 14Q14 5 23 8Z',hi)+path('M19 17Q32 11 32 25Q32 34 20 31Q14 31 15 23Q17 19 24 22','none'),
  path('M5 24L20 9L42 15V26L26 39L5 34Z')+path('M5 24L26 29L42 15M26 29V39','none'),
  path('M15 6L24 12L32 6L44 16L39 25L33 22V41H14V22L8 25L4 16Z')+path('M20 12V28H27V12M14 34H33V38H14Z',hi)],
  [path('M6 26L16 12L29 11L42 26L38 36L22 40L8 36Z')+path('M14 29Q16 19 27 20L34 29Z','#f7b96f'),
  path('M4 30L26 9L42 16L22 38ZM6 36L22 43L44 21','none')+path('M3 28L26 8L44 16L22 36Z'),
  path('M4 17H27V28H4ZM27 17H43V28H27ZM5 28H18V40H5ZM18 28H42V40H18ZM12 6H34V17H12Z')]
 ];
 return '<svg aria-hidden="true" viewBox="0 0 48 48" stroke="#311e2a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+art[i][k]+'</svg>';
}
function guildCard219(s,i,msg=''){
 const def=trades219[i],p=prices219(s,i),r=s.guild219?.rows[i]||bare219(),mentor=people190[def.mentor],partner=lvl(s,mentor.site)>0;
 const tabs=trades219.map((t,k)=>{
  const stock=guildStock219(s,k);
  return btn('citizen190:g-'+k+'-tab',goodsArt219(k,2)+(stock?'<b>'+stock+'</b>':''),k===i?'lit':'',t.good+(stock?', '+stock+' in store':''));
 }).join('');
 const names={send:'Pack '+def.raw+' · '+def.units+' '+materialName10(def.input),buy:'Import '+def.mid+' · '+p.ask+' gold',sell:'Sell '+def.good+' · +'+p.sale+' gold'};
 const button=(key,label,active=true,cls='')=>btn('citizen190:g-'+i+'-'+key,label,cls,names[key]||'',!active);
 const flow=['raw','mid','stock'].map((key,k)=>'<span class="'+(r[key]?'loaded':'')+'">'+goodsArt219(i,k)+'<b>'+[def.raw,def.mid,def.good][k]+'</b>×'+r[key]+'</span>').join('<em>›</em>');
 const status=!p.finish?'Build '+structures[def.finish][0]:!p.space?'Storage full':!p.source?'Import or build '+structures[def.source][0]:
  !p.market?'Build Bazaar for trade':r.career===2?'School · 1 win per batch':'One step per win';
 const need=p.finish&&p.source&&p.balance<def.units?'Short '+(def.units-p.balance):'Pack';
 const train=r.career===0?button('train',portrait190(s,mentor.site)+'Train '+def.name,p.teach):'';
 const future=r.career===1?'<span class="future219"><small>'+def.name+' · Choose a career · 1 '+def.good+'</small><span>'+
  button('school',def.school+'<small>1 win / batch</small>',p.teach)+button('shop',def.shop+'<small>Export +2 '+icon('gold')+'</small>',p.teach)+'</span></span>':'';
 return '<summary>'+icon('chest')+'Guild orders <b>'+p.total+'/'+p.cap+'</b><span aria-hidden="true">'+iconLine('<path d="M6 11l10 10 10-10"/>')+'</span></summary>'+
  '<section class="work219"><div class="tabs219">'+tabs+'</div>'+
  '<div class="flow219">'+flow+'</div>'+
  '<small class="status219" role="status">'+(msg||status)+'</small>'+
  '<div class="deals219">'+button('send','<strong>'+need+'</strong>'+glyph(def.input)+' '+def.units,p.send)+
   button('buy','<strong>Import</strong>'+icon('gold')+' '+p.ask,p.buy)+
   button('sell','<strong>Sell</strong>'+icon('gold')+' +'+p.sale,p.sell,'sell219')+'</div>'+
  forecast240(s,i,r,p)+'<small>'+(p.wanted?'In demand · +3 gold':p.roads?'Roads · +1 trade':'Link 2 buildings · +1 trade')+'</small>'+
  '<div class="pupil219">'+(r.career>=2?portrait190(s,mentor.site)+def.name+' · '+(r.career===2?def.school+' · 1 win / batch':def.shop+' · +2 gold'):
   !partner?'Mentor needs '+structures[mentor.site][0]:
   !r.career?'<small class="guildNeed239">'+goodsArt219(i,2)+def.aim+' · '+r.stock+'/1 '+def.good+'</small>'+train:future)+'</div></section>';
}
function guildDoor219(s,t){
 const i=['market','caravan'].includes(t)?s.guild219?.pick||0:trades219.findIndex(g=>g.finish===t||g.source===t);
 return i===-1?'':'<details class="guild219" data-trade="'+i+'">'+guildCard219(s,i)+'</details>';
}
function guildAction219(arg){
 if(state.journey||modal.hidden||!/^g-[0-5]-(send|buy|sell|tab|train|school|shop)$/.test(arg))return;
 const panel=modal.querySelector('.guild219[open]'),button=panel?.querySelector('[data-do="citizen190:'+arg+'"]');
 if(!button||button.disabled)return;
 const [,id,op]=arg.split('-'),i=+id;
 let msg='';
 if(op!=='tab'){
  const p=prices219(state,i);
  if(+panel.dataset.trade!==i||!trade219(state,i,op))return;
  const fast=state.guild219.rows[i].career===2;
  msg=({send:fast?'Packed · 1 win':'Packed · 2 wins',sell:'Sold · +'+p.sale+' gold',buy:'Imported · 1 win',train:'Apprentice · +10 XP',school:'School · +25 XP',shop:'Shop · +25 XP'})[op];
  save();rebuild();screen();soundCue('gear');
 }
 panel.dataset.trade=id;panel.innerHTML=guildCard219(state,i,msg);
 const active=panel.querySelector('[data-do="citizen190:'+arg+'"]:enabled')||panel.querySelector('.tabs219 .lit');
 active.focus({preventScroll:true});
 panel.scrollIntoView({block:'nearest'});
}
document.addEventListener('toggle',e=>{
 const p=e.target;if(p.open&&p.classList.contains('guild219')&&p.isConnected)p.scrollIntoView({block:'nearest'});
},true);

// Reuse the fair's walkable cells. Construction can temporarily block a delivery.
function guildLife219(s,tile){
 const d=s.guild219;if(!d||typeof fairPath209!=='function')return null;
 const walkers=[],market=s.town.find(b=>b.t==='market');
 if(!market)return null;
 const starts=new Set();
 for(let n=0;n<6&&walkers.length<(s.quality?3:1);n++){
  const i=(d.pick+n)%6,r=d.rows[i],def=trades219[i];
  if(!r.career&&!r.raw&&!r.mid&&!r.stock)continue;
  const b=s.town.find(b=>b.t===def.finish);
  if(!b||starts.has(b))continue;
  const path=fairPath209(tile,b,market);
  if(!path)continue;
  starts.add(b);
  const actor=new T.Group(),body=new T.Group(),cart=new T.Group();
  const color=[0xebbc4f,0x95532b,0x8cbcd0,0x4f995b,0x9b5bd6,0xbf4827][i];
  const skin=[0xd19669,0xffce92,0x8c5333,0x975938,0x823b34,0xecd9ad][i];
  const legs=[];
  {
   box3(body,0x492d27,0,.48,0,.32,.3,.32);
   box3(body,color,0,.65,0,.4,.28,.32);
   box3(body,skin,0,.96,0,.37,.35,.34);
   box3(body,r.career===2?0x275b69:r.career===3?0x8c302b:0x6b4c35,0,1.15,0,.44,.15,.39);
   if(r.career>1)box3(body,0xffd05c,0,1.1,.2,.14,.11,.05);
   for(const dir of [-1,1]){
    const thigh=new T.Group();
    box3(thigh,0x382329,0,-.16,0,.13,.35,.15);
    box3(thigh,0x251e1b,0,-.313,.03,.14,.105,.18);
    const boot=bake(thigh,false);boot.position.set(dir*.113,.37,0);legs.push(boot);actor.add(boot);
    box3(body,skin,dir*.195,.64,.13,.12,.12,.42);
   }
   actor.add(bake(body,false));
  }
  box3(cart,0x72412c,0,.31,0,.56,.19,.62);
  for(const dir of [-1,1]){
   box3(cart,0x943e27,dir*.19,.42,-.49,.073,.068,.46);
   post(cart,0x432e2b,dir*.312,.22,0,.184,.088).rotation.z=Math.PI/2;
   post(cart,0xd39548,dir*.355,.22,0,.075,.029).rotation.z=Math.PI/2;
  }
  for(const dir of [-1,1])box3(cart,color,dir*.12,.52,0,.22,.26,.44);
  box3(cart,0xffec9d,0,.53,0,.49,.28,.056);
  const load=bake(cart,false);load.position.z=.79;actor.add(load);
  actor.scale.setScalar(.76);
  actor.name=r.career?'Apprentice219':'GuildCart219';actor.userData.trade=def.good;actor.userData.worker=r.career?def.name:'Delivery';
  root3.add(actor);cityScenery.push(actor);
  walkers.push({actor,load,path,i,legs});
 }
 const media=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
 return t=>{
  const time=s.motion6||media?.matches?0:t;
  for(const {actor,load,path,i,legs} of walkers){
   const n=path.length-1,phase=(time*1.26+.4*i)%(2*n+3),back=phase>=n+1.5;
   const travel=Math.min(n,back?phase-n-1.5:phase),u=back?n-travel:travel,k=Math.min(n-1,Math.floor(u)),a=path[k],b=path[k+1];
   actor.position.set(a.x+(b.x-a.x)*(u-k),a.y+(b.y-a.y)*(u-k),a.z+(b.z-a.z)*(u-k));
   actor.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)+(back?Math.PI:0);
   actor.translateX(.16);
   actor.translateZ(-.28);
   legs[0].rotation.x=travel===n?0:.43*Math.sin(12*travel);legs[1].rotation.x=-legs[0].rotation.x;
   load.position.y=.02*Math.sin(12*travel);
   const r=d.rows[i];load.visible=!back&&!!(r.raw||r.mid||r.stock);
   actor.userData.shift=travel===n?(back?'Pack':'Unload'):back?'Return':'Supply';
  }
 };
}
