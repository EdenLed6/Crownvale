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
function badge15(kind,owned=false){
 const marks={
  wood:'<path d="M5 25L12 18Q2 4 28 3Q29 27 14 21ZM11 22L22 11M17 16L16 10"/>',
  coast:'<path d="M16 2Q35 29 16 29Q-3 29 16 2ZM10 20Q10 24 15 25"/>',
  dunes:'<circle cx="16" cy="16" r="8"/><path d="M16 2V5M16 27V30M2 16H5M27 16H30M6 6L8 8M24 24L26 26M26 6L24 8M8 24L6 26"/>',
  mill:'<circle cx="16" cy="16" r="12" fill="#653823"/><path d="M4 16H28M16 4V28M8 8L24 24M24 8L8 24"/><circle cx="16" cy="16" r="3"/><path stroke="#74e4ec" d="M2 29Q7 25 12 29T22 29T30 29"/>',
  inn:'<path d="M3 29V3H30M11 3V9M24 3V9"/><rect x="7" y="9" width="22" height="19" rx="3" fill="#ab332c"/><path d="M13 27V19Q18 10 23 19V27" fill="#5e3022"/>',
  pennant:'<path d="M6 30V3H28L20 10L28 17H6" fill="#d5efff"/><path d="M13 6L16 10L13 14L10 10Z" fill="#34465f" stroke="none"/>',
  quilt:'<path d="M2 27V5M30 27V12M2 23H30V14H2Z" fill="#b23b48"/><rect x="3" y="8" width="9" height="6" rx="3" fill="#fff4e2"/><path d="M13 14L17 18L13 22L9 18ZM23 14L27 18L23 22L19 18Z" fill="#71aaa6"/>'
 };
 const hue={wood:'#96e5ab',coast:'#8ddff5',dunes:'#ffcc64'}[kind];
 return '<i aria-hidden="true" class="badge15 '+kind+'15'+(hue?' relic15':'')+(owned?' owned':'')+'"><svg viewBox="0 0 32 32" fill="'+(owned?hue:'none')+'" stroke="'+(hue||'#ffcf83')+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+marks[kind]+'</svg></i>';
}

