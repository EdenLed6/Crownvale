'use strict';
// Two optional calls per watch. Progress moves the wheel, never the device clock.
const duties13=[
 ['Survey',42,'Map 42% of the region','map'],
 ['Break the patrol',4,'Defeat four enemies','sword'],
 ['Draw their fire',2,'Dodge two attacks at impact','shield'],
 ['Royal hunt',1,'Defeat the region lord','crown'],
 ['Salvage',4,'Visit four cache sites, even empty ones','bag'],
 ['Relief',3,'Complete three local objectives','quest']
];
const trials13=[
 ['Mist','Sight rises and falls. Move when the mist lifts.'],
 ['Headwind','Attacks beyond 4 m lose 35%. Close attacks gain 20%.'],
 ['Red rain','Tonics heal half. A perfect dodge restores 12 HP.'],
 ['Rough ground','A missed dodge takes an extra second to recover.'],
 ['Ambush','Enemies hit 25% harder until the first local objective.']
];
const watchUnlocked13=s=>!!s.works13&&s.works13.levels.reduce((a,b)=>a+b,0)>=4;
function watchOffer13(turn,side){
 const cycle=Math.floor(turn/20),place=turn%20;
 const region=(place*7+cycle*4+10*side)%20;
 const duty=(region%10+cycle+2*side)%6,rule=(region*2+Math.floor(cycle/6)+side*3)%5;
 return {turn,side,region,duty,rule,tier:3+(turn+side)%3};
}
function watchSelected13(s){
 const w=s.watch13;
 return w&&w.side>=0?watchOffer13(w.turn,w.side):null;
}
function validWatch13(s){
 const w=s.watch13,j=s.journey,r=j?.watch13;
 if(w===undefined)return r===undefined;
 if(!w||!watchUnlocked13(s)||!Number.isSafeInteger(w.turn)||w.turn<0||w.turn>10000000||![-1,0,1].includes(w.side)||w.side>=0&&s.works13.focus>=0)return false;
 if(r===undefined)return true;
 const o=watchSelected13(s);
 return !!r&&!!o&&o.region===j.expanse&&o.tier<=j.tier&&!j.under43&&r.duty===o.duty&&r.rule===o.rule&&
  Number.isInteger(r.dodges)&&r.dodges>=0&&r.dodges<=2&&Number.isInteger(r.sites)&&r.sites>=0&&r.sites<64&&typeof r.done==='boolean'&&(r.value===undefined||Number.isInteger(r.value)&&r.value>=0&&r.value<=100)&&(r.beat===undefined||Number.isSafeInteger(r.beat)&&r.beat>=0)&&(!r.done||r.value>=duties13[r.duty][1]);
}
function watchList13(s){
 if(!watchUnlocked13(s))return '<small>Night watch · Build four ranks to unlock.</small>';
 const w=s.watch13||{turn:0,side:-1};
 const offers=[0,1].map(side=>{
  const o=watchOffer13(w.turn,side),[title,,desc,pic]=duties13[o.duty],[rule,how]=trials13[o.rule],selected=side===w.side;
  return '<button data-do="watch13:'+w.turn+'-'+side+'" aria-pressed="'+selected+'">'+glyph(pic)+'<span><b>'+regions23[o.region].name+' · ◆ Risk '+o.tier+'+</b><small>'+desc+'</small><small>'+rule+' · '+how+'</small></span><b>'+(selected?'✓':'Take watch')+'</b></button>';
 }).join('');
 return '<details class="watch13" '+(w.side>=0?'open':'')+'><summary>Night watch · '+w.turn+' won</summary><small>Pick one instead of a work plan. Return alive for 2 ingots and 60 XP. Your other plans are safe.</small>'+offers+'</details>';
}
function watchAction13(cmd){
 const approved=cmd.startsWith('accept-');if(approved)cmd=cmd.slice(7);
 const s=state;
 if(s.journey||!watchUnlocked13(s)||!/^\d{1,8}-[01]$/.test(cmd))return;
 const [turn,side]=cmd.split('-').map(Number);
 const w=s.watch13||{turn:0,side:-1};
 if(turn!==w.turn||turn>=10000000)return;
 const active=s.works13.focus,idx=Number(modal.querySelector('.guild13')?.dataset.work)||0;
 if(!approved&&(active>=0||w.side>=0&&w.side!==side))return replaceTrip15('.watch13','watch13:accept-'+cmd,active>=0?charters13[active][4]:'current watch',regions23[watchOffer13(turn,side).region].name);
 w.side=w.side===side?-1:side;
 s.works13.focus=-1;s.watch13=w;
 save();worksBoard13(idx);
 const d=modal.querySelector('.watch13');d.open=true;d.scrollIntoView({block:'nearest'});
}
function beginWatch13(s,j){
 const o=watchSelected13(s);
 if(!o||o.region!==j.expanse||o.tier>j.tier||j.under43)return;
 j.watch13={duty:o.duty,rule:o.rule,dodges:0,sites:0,done:false};
}
function watchValue13(j){
 const r=j.watch13;
 switch(r.duty){
  case 0:return exploration(j);
  case 1:return j.kills;
  case 2:return r.dodges;
  case 3:return +!!j.cleared;
  case 4:return r.sites.toString(2).split('1').length-1;
  case 5:return j.found;
 }
}
function watchHint13(j){
 const r=j.watch13,d=duties13[r.duty];
 if(r.done)return '✓ Watch · Return alive';
 return d[0]+' '+(r.value||0)+'/'+d[1];
}
function tickWatch13(j){
 const r=j.watch13;
 if(!r||r.done||j.road||j.hp<=0||j.deep6?.below)return;
 if(r.duty===4)for(const n of j.nodes)if(n.stash&&dist(j,n)<2.7&&bestiarySight(j,n))r.sites|=1<<n.homeCell;
 if(r.duty===0&&Math.floor(j.clock*3)===r.beat)return;
 r.beat=Math.floor(j.clock*3);
 r.value=watchValue13(j);
 if(r.value>=duties13[r.duty][1]){
  r.done=true;toast('Watch complete · Return alive');soundCue('gear');
 }
}
function watchDodge13(j,timely){
 const r=j.watch13;
 if(!r||j.deep6?.below)return;
 if(timely){
  r.dodges=Math.min(2,r.dodges+1);
  if(r.rule===2)j.hp=Math.min(health(state),j.hp+12);
 }else if(r.rule===3)j.roll+=1;
}
function watchCard13(s,j){
 const o=watchSelected13(s);
 if(!o||o.region!==j.expanse||j.under43)return '';
 const [title,,desc,pic]=duties13[o.duty],[rule,how]=trials13[o.rule];
 return '<div class="survey13">'+glyph(pic)+'<span>'+title+' · '+rule+'<small>'+(j.tier<o.tier?'Choose risk '+o.tier+' or higher':(j.watch13?.done?'✓ Return alive':desc)+' · '+how)+'</small></span></div>';
}
function settleWatch13(s,j){
 const o=watchSelected13(s);
 if(!o||o.region!==j.expanse||!j.watch13?.done||j.road||j.hp<=0||j.deep6?.below||!validWatch13(s))return '';
 s.watch13.turn++;s.watch13.side=-1;s.domain.bars+=2;s.xp+=60;
 recordDeed(s,regions23[o.region].name+' · '+duties13[o.duty][0]);
 return '<p>✓ Night watch · +2 ingots · +60 XP</p>';
}
