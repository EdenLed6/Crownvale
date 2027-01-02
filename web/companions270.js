'use strict';
// Bond records and the two existing seats are the sole source of assignment state.
const companionGoods270=['wood','stone','food','gold'];
function travelling270(s){
 const seats=s.saga?.followers;
 return seats?Number(seats[0]>=0)+Number(seats[1]>=0):0;
}
function companionInsight270(s){return 5*travelling270(s)}
function companionReturn270(s){
 const amounts=[0,0,0,0],a=s.saga;
 if(!a)return [];
 for(const [r,b] of a.books.entries()){
  if(!a.followers.includes(r))amounts[r%4]+=Math.floor(b.bond.length/2);
 }
 const gains=[];
 amounts.forEach((n,i)=>{
  if(!n)return;
  const k=companionGoods270[i];
  s[k]+=n;gains.push(icon(k)+'+'+n);
 });
 return gains;
}
function companionDoor270(s){
 if(s.journey||!s.saga)return '';
 const seats=s.saga.followers.filter(r=>r>=0);
 return btn('hr:companions',(seats.length?seats.map(sagaPortrait15).join(''):icon('helm'))+
  '<b>Companions</b><span>'+seats.length+'/2</span>›','crewDoor270');
}
function companionAction270(a){
 if(a!=='hr:companions')return false;
 if(!state.journey)companionsPanel270();
 return true;
}
function companionsPanel270(compare=-1){
 const a=state.saga,seats=a.followers,count=travelling270(state);
 const hero=!!modal.querySelector('.hrBook,.fromHero270'),atlas=!!modal.querySelector('.cvChart,.mapParty10');
 const show=body=>hero?heroBook('Companions','helm','home','<div class="sagaSheet">'+body+'</div>','companions'):sagaSheet('Companions','helm',body);
 const heading=r=>sagaPortrait15(r)+'<span><b>'+sagaBooks[r].friend+'</b> · '+sagaRoles15[r%4][0]+'</span>';
 const work=r=>icon(companionGoods270[r%4])+' +'+Math.max(1,Math.floor(a.books[r].bond.length/2))+' per win';
 let h='<section class="companionPanel270'+(hero?' fromHero270':atlas?' mapParty10':'')+'">';
 if(count===2&&a.books[compare]?.bond.length>=2&&!seats.includes(compare)){
  h+='<h3>Take '+sagaBooks[compare].friend+' instead of whom?</h3>';
  for(const i of seats)h+=btn('sagaSwap:'+compare+':'+i,heading(i)+'<small>Home · '+work(i)+'</small>','crewSwap270');
  h+=btn('sagaCrew','Cancel','crewCancel270');
  return show(h+'</section>');
 }
 h+='<h3>Travelling with you · '+count+'/2</h3>';
 h+='<div class="partySeats">'+seats.map(r=>'<span>'+(r<0?'○ Empty':sagaPortrait15(r)+'<b>'+sagaBooks[r].friend+'</b>')+'</span>').join('')+'</div>';
 if(count)h+='<div class="crewPerks270">'+[['sword',count,'Damage'],['map',count*.75,'Sight'],['quest',5*count,'Case XP']].map(([pic,num,label])=>
  '<span>'+icon(pic)+' +'+num+'<small>'+label+'</small></span>').join('')+'</div>';
 const unlocked=sagaRegion(state);
 const people=a.books.map((b,i)=>i).filter(r=>r<=unlocked||a.books[r].bond.length>=2);
 const group=r=>seats.includes(r)?0:a.books[r].bond.length>=2?1:2;
 people.sort((r,q)=>group(r)-group(q));
 let last=0;
 for(const r of people){
  const b=a.books[r],n=b.bond.length,level=Math.max(1,Math.floor(n/2)),gate=sagaGate15(state,r);
  const bonus=['+'+level*4+' timber','-'+level+' enemy damage','-'+level*2+' trap damage','+'+level*4+' coins'][r%4];
  const place=group(r),name=sagaBooks[r].friend;
  if(place!==last)h+='<h3>'+(place===1?'Working in town':'Recruit companions')+'</h3>';
  last=place;
  h+='<article class="crewMember270"><div class="crewName270">'+heading(r)+'</div>';
  if(typeof allyCard280==='function')h+='<div class="'+(place===0?'active270':'preview270')+'">'+(place===0?'':'<small>When travelling</small>')+allyCard280(state,r)+'</div>';
  if(place===2){
   h+='<div>'+sagaBooks[r].name+' · '+n+'/2 errands to recruit</div>';
  }else{
   h+='<div>'+(place===0?'Regional trips · '+bonus:'In town · '+work(r))+'</div>';
   const action=place===0?'Send home':count===2?'Swap':'Take along';
   h+='<small>'+(place===0?'If sent home · '+work(r):'If travelling · '+bonus)+'</small>';
   h+='<div class="crewButtons270">'+btn((place===1&&count===2?'sagaCompare:':'sagaJoin:')+r,action,'crewPlace270',action+' · '+name);
  }
  if(gate)h+='<small>'+(state.chapter<2?'Finish chapter 2':gate)+'</small>';
  else if(n<sagaCounts.bond)h+=btn('sagaList:'+r+':bond',place===2?'View errands':'Errands '+n+'/'+sagaCounts.bond,'crewErrand270',name+' errands');
  h+=(place===2?'':'</div>')+'</article>';
 }
 const governor=typeof governor6==='function'&&governor6(state);
 if(governor)h+='<p>Governor · '+governor.name+' · Trust '+governor.loyalty+'/5</p>';
 h+=sagaNote('Court votes',sagaCourt15(state)+(a.ending>=0?'<div>Final verdict · '+sagaFactions[a.ending]+'</div>':'')+sagaFame(state).map((v,i)=>'<div class="sagaFavor">'+sagaFactions[i]+'<b>'+v+'</b></div>').join(''));
 if(!hero&&!atlas)h+=cta('sagas','Region','');
 show(h+'</section>');
}

// Followers share scene lifetime with other actors and never enter the target list.
const companionModels270=[];
function resetCompanions270(){companionModels270.length=0}
function mountCompanions270(s){
 if(!s.journey||!travelling270(s))return;
 const still=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 for(const [slot,r] of s.saga.followers.entries()){
  if(r<0)continue;
  const model=new T.Group(),body=new T.Group(),legs=[];
  const tint=[0x61aa94,0x6889b4,0xcb8461,0xa474a2][r%4],skin=[0xffd3ab,0xa86545,0xdd945b][r%3];
  post(body,tint,0,.49,0,.198,.46);
  post(body,0x49333b,0,.45,0,.207,.071);
  box3(body,0xdca248,0,.45,.201,.09,.068,.033);
  blob(body,tint,0,.881,-.042,.271,.306,.26);
  blob(body,0x372d32,0,.849,.076,.224,.234,.206);
  blob(body,skin,0,.848,.133,.19,.188,.168);
  for(const d of [-1,1]){
   box3(body,0x281c23,.065*d,.865,.285,.033,.039,.025);
   box3(body,tint,.221*d,.581,0,.133,.273,.156);
   blob(body,skin,.222*d,.419,.031,.068);
   legs.push(box3(model,0x48302e,.091*d,.153,0,.121,.302,.168));
  }
  box3(body,0x7e4d30,0,.58,-.2,.305,.392,.175);
  box3(body,0xebbd66,0,.63,-.302,.205,.055,.033);
  if(r%4===1){
   blob(body,0xf8cf82,.259,.49,.13,.183,.224,.065);
   blob(body,0x344971,.259,.49,.156,.159,.199,.061);
  }else{
   post(body,0x9a6233,.296,.573,.041,.03,1.116);
   blob(body,0xf0bb58,.296,1.14,.041,.064);
  }
  if(r%4===2){
   box3(body,0xf9eed4,-.09,.61,.19,.144,.043,.019);
   box3(body,0xf9eed4,-.09,.61,.19,.043,.154,.019);
  }else if(r%4===3){
   for(const x of [-.18,-.105])box3(body,0xeec587,x,.39,.154,.034,.14,.032);
  }else if(r%4===0){
   box3(body,0xe4f6ac,.145,1.15,.071,.055,.205,.062).rotation.z=-.59;
  }
  model.add(bake(body,false));model.visible=false;root3.add(model);
  const aid=typeof ally280==='function'?ally280(s,r):null;
  companionModels270.push({model,legs,sign:slot?1:-1,still,r,aid,journey:s.journey,reported:new WeakSet(),watch:0,point:{x:0,z:0}});
 }
}
function siteForCompanion270(j,p){
 if(j.rooms){
  clipChamber(j,p);
 }else if(j.grid){
  const ground=j.deep6?.below?caves6(j).grid:j.grid;
  if(!ground[fieldCell(p.x,p.z)])return false;
 }else if(Math.max(Math.abs(p.x),Math.abs(p.z))>16)return false;
 return Math.hypot(j.x-p.x,j.z-p.z)>.76;
}
function animateCompanions270(t){
 const j=state.journey;
 if(!j||!companionModels270.length)return;
 let previous=null;
 for(const entry of companionModels270){
  const {model,legs,sign,still,point:p}=entry;
  if(model.visible&&j.hp>0&&!j.road&&entry.settled&&entry.x===j.x&&entry.z===j.z&&entry.face===j.face){
   entry.time=t;previous=p;continue;
  }
  let clear=false;
  if(!j.road&&j.hp>0){
   for(let k=0;k<8;k++){
    const yaw=(j.face||0)+sign*(2.34+k*.7854);
    p.x=j.x+1.32*Math.sin(yaw);p.z=j.z+1.32*Math.cos(yaw);
    if(!siteForCompanion270(j,p))continue;
    if(previous&&Math.hypot(previous.x-p.x,previous.z-p.z)<.69)continue;
    clear=true;break;
   }
  }
  if(!clear){model.visible=false;continue}
  const {position:v}=model,dx=p.x-v.x,dz=p.z-v.z,dist=Math.hypot(dx,dz);
  if(!still&&model.visible&&dist<2.37&&dist>.02){
   const blend=1-Math.exp(-Math.max(.001,t-entry.time)*13);
   const x=p.x,z=p.z;
   p.x=v.x+dx*blend;p.z=v.z+dz*blend;
   if(!siteForCompanion270(j,p)||previous&&Math.hypot(previous.x-p.x,previous.z-p.z)<.69){p.x=x;p.z=z}
  }
  const y=j.rooms?hallRise(j,p):typeof landRise42==='function'?landRise42(j,p):0;
  const step=!still&&dist>.055?Math.sin(t*13+sign):0;
  model.position.set(p.x,y+.027*Math.abs(step),p.z);
  model.rotation.y=entry.signal?Math.atan2(entry.signal.x-p.x,entry.signal.z-p.z):j.face||0;
  legs[0].rotation.x=step*.59;legs[1].rotation.x=-step*.59;
  entry.x=j.x;entry.z=j.z;entry.face=j.face;entry.settled=dist<.02;
  model.visible=true;entry.time=t;previous=p;
 }
}
