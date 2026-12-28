'use strict';

// Keep the route to a missing workshop next to the selected item, without opening Build.
const groups229={Homes:'house manor tavern baths infirmary garden abbey',Trade:'market harbor caravan treasury guild embassy court council',Industry:'quarry mill farm forge mine carpenter tannery alchemist granary',Defense:'tower barracks stable armory range siege fortress',Lore:'academy archive cartographer lodge'};
function guideButton229(t){
 if(!structures[t]||lvl(state,t))return '';
 return '<button type="button" class="where229" data-guide229="'+t+'" aria-label="How to build '+structures[t][0]+'" aria-expanded="false">'+modelTile(t)+'<span>'+structures[t][0]+'</span><b>›</b></button>';
}
function closeGuide229(restore=true){
 const el=modal.querySelector('.route229');
 if(!el)return false;
 const origin=el.source;
 if(el.originCard)el.originCard.inert=false;
 el.remove();
 if(origin?.isConnected){
  origin.setAttribute('aria-expanded','false');
  if(restore)origin.focus({preventScroll:true});
 }
 return true;
}
function guide229(b){
 const t=b.dataset.guide229;
 if(!structures[t]||lvl(state,t)||state.journey)return;
 const active=b.getAttribute('aria-expanded')==='true';
 closeGuide229();
 if(active)return;
 const wrap=b.closest('.card');
 if(!wrap)return;
 const panel=document.createElement('aside');
 panel.className='route229';panel.source=b;
 panel.setAttribute('role','dialog');panel.setAttribute('aria-label',structures[t][0]);
 const category=Object.keys(groups229).find(k=>groups229[k].split(' ').includes(t))||'All',delay=jobHint16(state,t,1);
 const items=Object.entries(price(t,0)).filter(([,n])=>n>0).map(([k,n])=>{
  const have=stockCount(k),missing=Math.max(0,n-have);
  return '<div class="'+(missing?'need229':'')+'">'+glyph(k)+'<span>'+materialName10(k)+'<small>'+(missing?(ledger4[k]?.[1]||materialSource11(k)||''):'')+'</small></span><b>'+short(have)+' / '+n+'</b></div>';
 }).join('');
 const lock=lockReason(state,t,0),name=structures[t][0];
 const booked=booked16(state,t);
 const place=booked?'Work · Under construction':lock||(!canPay(state,price(t,0))?'Gather missing supplies':'Choose an empty plot');
 panel.innerHTML='<header>'+modelTile(t)+'<div><strong>'+name+'</strong><small>Build › '+category+'</small></div><button aria-label="Close building preview" class="round" type="button">×</button></header>'+
 '<div class="planCost229"><small>In store / Cost'+(delay?' · '+delay+' solo':'')+'</small>'+items+'</div><div class="foot229">'+glyph(lock?'lock':'map')+' '+place+'</div>';
 wrap.inert=true;panel.originCard=wrap;modal.append(panel);b.setAttribute('aria-expanded','true');
 panel.querySelector('button').onclick=()=>closeGuide229();
 panel.querySelector('button').focus({preventScroll:true});
}
function crewIcon229(){
 return '<svg class="crew229" viewBox="0 0 44 44" aria-hidden="true"><path fill="#22636a" stroke="#f8cf79" stroke-width="2" d="M3 40Q4 26 22 26T41 40Z"/><path fill="#ffdc81" d="M15 27L23 33L29 27L25 41H20Z"/><path fill="#9f5127" d="M9 12H35V27L26 29H12Z"/><path fill="#f8bf87" d="M12 16H32V21Q30 29 22 29T12 21Z"/><path fill="#efaf41" stroke="#502f20" stroke-width="2" d="M9 14Q14 3 22 3T35 14Q49 20 22 19T9 14Z"/><path d="M12 12Q22 15 32 12" stroke="#864528" fill="none" stroke-width="3"/><path d="M18 21V23M26 21V23" stroke="#441f20" stroke-width="2.6" stroke-linecap="round"/></svg>';
}
function cityBar229(){
 const work=hud.querySelector('.cityServices [data-do="jobs16"]');
 if(!work)return;
 work.querySelector('i,svg')?.remove();
 work.insertAdjacentHTML('afterbegin',crewIcon229());
 const free=freeHands(state);
 work.title=free+' free workers · Tap a Windmill, Sawmill or Quarry to assign';
 const tools=hud.querySelector('.tools');
 if(typeof offerGuard229==='function'&&offerGuard229(state)){
  tools.insertAdjacentHTML('beforeend',btn('front16:watch',icon('shield')+'<small>Defend</small>','round drill229','Defend Highkeep'));
 }
 const ready=tools.querySelector('[data-do=all]');
 if(ready)ready.title='Collect ready stores';
 for(const el of hud.querySelectorAll('.nav button,.cityServices button'))el.setAttribute('aria-current',el.classList.contains('guide17')?'step':'false');
}
function heroRole229(){
 const item=activeArm189(state);
 const role=item?.name||'Starter blade';
 const mark=heroKit(state)?.wear[0];
 const own=heroInit(state).bag.length;
 return '<div class="role229">'+icon('sword')+'<strong>'+escapeVale(mark>=0?role:gearBase(state,0)?.name||role)+'</strong><span>'+(own?'Tap a slot to compare':'Tap a gear slot')+'</span></div>';
}
let trip229=null;
function clearCrew229(){
 if(!trip229)return;
 trip229.label?.remove();
 trip229.body.removeFromParent();
 trip229=null;
}
// Walk only between reachable doorsteps, using the city's gate and bridge rules.
function workerTrip229(index,delta,id=0,site=null,origin=null){
 clearCrew229();
 if(state.motion6||!delta||!(site||state.town[index])||state.journey||state.front16||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const {tile}=townRoutes(),keep=state.town[0],b=site||state.town[index];
 const from=delta>0?origin||keep:b,to=delta>0?b:keep;
 function doors(site){
  const list=[],r=site.t==='keep'?3:2;
  for(let i=0;i<4;i++){
   const a=((site.turn||0)+i)*PI/2,n=tile(Math.round(site.x+r*Math.sin(a)),Math.round(site.z+r*Math.cos(a)));
   if(n)list.push(n);
  }
  return list;
 }
 const targets=doors(to);
 if(!targets.length)return;
 let path=[];
 for(const first of doors(from)){
  const prev=new Map([[first,null]]),q=[first];
  for(let i=0;i<q.length&&i<1800;i++){
   const n=q[i];
   if(n!==first&&targets.includes(n)){
    const line=[];
    for(let v=n;v;v=prev.get(v))line.unshift(v);
    if(!path.length||line.length<path.length)path=line;
    break;
   }
   for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
    if(Math.abs(n.x+dx)>42||Math.abs(n.z+dz)>42)continue;
    const v=tile(n.x+dx,n.z+dz);
    if(v&&!prev.has(v)&&roadLinked(n,v)){prev.set(v,n);q.push(v)}
   }
  }
 }
 if(!path.length)return;
 const body=townsfolkModel(id%4),feet=[];
 for(const side of [-1,1])feet.push(box3(body,0x452421,side*.105,.125,0,.135,.235,.18));
 cone(body,0xffcc48,0,1.65,0,.19,.29).rotation.x=PI;
 body.name=typeof name239==='function'?name239(id):'Assigned worker';body.scale.setScalar(1.21);body.visible=false;
 trip229={body,path,feet,b,keep,id,delta,start:null};
}
function animateCrew229(t,editing){
 const w=trip229;
 if(!w)return;
 if(editing||state.journey||state.front16||state.town[0]!==w.keep||!(state.town.includes(w.b)||state.jobs16?.queue.includes(w.b)))return clearCrew229();
 if(w.start===null&&!modal.hidden)return;
 if(w.start===null){w.start=t;root3.add(w.body);w.body.visible=true}
 const s=(t-w.start)*Math.max(1.65,(w.path.length-1)/4),k=Math.floor(s),a=w.path[k],b=w.path[k+1];
 if(!b)return clearCrew229();
 const f=s-k;
 w.body.position.set(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f+.04*Math.abs(Math.sin(s*5)),a.z+(b.z-a.z)*f);
 w.body.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
 if(typeof badge240==='function')badge240(w);
 w.feet.forEach((foot,i)=>foot.position.z=(i?-1:1)*.12*Math.sin(s*5));
}

function firstWork229(){
 if(state.chapter>1||state.posts17||!freeHands(state)||state.front16)return;
 const i=state.town.findIndex(b=>b.t==='farm');
 if(i<0||ready(state.town[i]))return;
 const n=state.town[i],el=document.createElement('button');
 el.type='button';el.className='startWork229';el.dataset.do='baker229:'+i;
 el.setAttribute('aria-label','Assign a baker at the Windmill');
 el.innerHTML=crewIcon229()+'<b>+ Baker</b>';
 pins.append(el);pinList.push({el,n,y:-1.35,banner:true,work229:true});
}
function roomForJob229(x,y){
 if(Math.abs(cityYaw)>.01||Math.abs(zoom-1)>.01||innerWidth<330||innerHeight<595||y<185||y>innerHeight-185||x<51||x>innerWidth-60)return false;
 for(const b of state.town){
  if(b.t==='farm')continue;
  const [u,v]=screenAt(b.x,1,b.z);
  if(Math.abs(u-x)<69&&Math.abs(v-y)<45)return false;
 }
 for(const pin of pinList){
  if(pin.work229||pin.el.hidden)continue;
  if(Math.abs(x-pin.el._px42)<(pin.banner?124:73)&&Math.abs(y-pin.el._py42)<49)return false;
 }
 return true;
}
