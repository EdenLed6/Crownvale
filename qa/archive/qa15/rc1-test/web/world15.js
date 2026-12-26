'use strict';
// Preview is computed from the same admission rules and enemy profile used on arrival.
function dangerSheet15(s,i,tier,under){
 const foe=bestiaryFoe(i,0,tier,0,0,(s.outlands?.[i]||0)%2);
 const need=stakes14(s,{expanse:i,tier:1,under43:false}).filter(x=>!x.eligible&&x.reason.startsWith('Risk '));
 const min=need.length?Math.max(...need.map(v=>Number(v.reason.match(/\d+/)[0]))):0;
 const places=['Calm','Guarded','Hostile','Severe','Deadly'];
 return '<div class="danger15">'+icon('sword')+'Danger '+tier+' · '+places[tier-1]+' · '+foe.damage+' boss attack</div>'+
  '<div class="riskLevels" role="group" aria-label="Choose danger">'+
  [1,2,3,4,5].map(n=>'<button type="button" aria-label="Danger '+n+' · '+n+' ore'+(n===min?' · minimum for tasks':'')+'" aria-pressed="'+(tier===n)+'" data-do="risk:'+n+'" class="'+(n===min?'minimum15 ':'')+(n===tier?'chosen':'')+'"><b>'+n+'</b>'+ledgerIcon('ore')+'+'+n+'</button>').join('')+'</div>'+
  (under?'<small>Underground · Switch back for surface credit</small>':'');
}
function planReason15(s,g,on,first,lamp){
 if(on)return 'Tracked';
 if(first)return first.kind==='watch'?'Night watch':first.kind==='plan'?'Great works':first.kind==='friend'?'Companion':first.kind==='courier'?'Courier':'Town charter';
 if(lamp)return 'Lantern road';
 if(g.j.expanse!=null&&(s.trace9?.focus===g.j.expanse||s.trace9?.relay===g.j.expanse))return 'Map pin';
 if(projectHint10(s,g.j))return 'Pinned project';
 return g.known?'Alternate route':'New path';
}
function goalReceipt15(s,j){
 const name=j.legend?'Pale King':j.trial?'Bell trial '+j.trial:j.oath?oaths[j.id][0]:j.saga?sagaLabels[j.saga.kind]||'Saga':j.hunt?'Hunt':j.expanse!=null?(j.under43?'Underpass':'Field'):j.wild?'Explore':['Pack Leader','Four seals','Braziers','Orrek'][j.id];
 return name||'Journey';
}
function netLamp15(s,i){
 const [w,r,name]=lanterns11[i],before={...s,lamps11:(s.lamps11||0)&~(1<<i)},after={...s,lamps11:(s.lamps11||0)|(1<<i)};
 const road=k=>{
  const places=[...new Set([...(s.routes||[]),k])],a=routeInfo(k,{...before,routes:places}),b=routeInfo(k,{...after,routes:places});
  return a.name+' '+a.fast+'s → '+b.fast+'s';
 };
 return '<div class="lamp15">'+icon('fire')+(lampLit11(s,'wild:'+w)?'✓ ':'')+name+'<small>'+road('wild:'+w)+' · '+road('land:'+r)+'</small></div>';
}
function orderNotice15(s,j){
 const matching=matchingGoals41(s,j).filter(g=>g.order);
 const wrong=j.legend&&guides41(s).some(q=>q.order&&q.areas.includes('zone:0'));
 if(wrong)return '<div class="warning15">× Orders · Regular run only</div>';
 if(!matching.length)return '';
 return '<small class="thisTrip15">✓ This trip only · '+matching.map(g=>escapeVale(g.title)).join(' · ')+'</small>';
}
