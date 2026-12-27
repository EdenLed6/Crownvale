'use strict';
// Predict admissions using the same departure rules as a real trip, without changing the save.
// A regional win, returning with a plan, and returning with a story are separate outcomes.
function stakes14(s,j){
 const rows=[],key=trailKey(j),v=s.works13,o=watchSelected13(s);
 const sample={expanse:j.expanse,tier:j.tier,under43:!!j.under43};
 const entry=(kind,pic,title,detail,returnRule,reason='')=>rows.push({kind,pic,title,detail,returnRule,reason,eligible:!reason});
 if(sample.expanse!=null){
  embarkWorks13(s,sample);
  const barrier=tier=>sample.under43?'Surface only':'Risk '+tier+'+ required';
  if(sample.pact172){
   const p=pacts172[sample.pact172.i];
   if(v.pacts172[p.i>>1]<0)entry('pact',regions23[p.region].pic,p.name,p.task+' · Stand by the gold flag','Return alive · +45 XP');
  }else if(sample.under43&&typeof districtPact172==='function'){
   const deal=districtPact172(s,sample.expanse);
   if(deal&&!deal.sealed)entry('pact','lock',deal.p.name,'','','Surface only');
  }
  if(v?.focus>=0){
   const p=workSpec13(s,v.focus);
   if(p.region===sample.expanse){
    const step=p.mode===3?'Chart '+p.cover+'%, then climb to the marker.':instructions13[p.mode];
    entry('plan','build',p.title,step,'Return alive · Plan'+(p.mode===9?'':' · Boss optional'),
     sample.survey13?'':v.proof&(1<<p.i)?'Plan already held':barrier(p.tier));
   }
  }
  if(o&&o.region===sample.expanse){
   const [title,,task,pic]=duties13[o.duty];
   entry('watch',pic,title,task,'Return alive · 2 ingots + 60 XP',sample.watch13?'':barrier(o.tier));
  }
 }
 const b=s.bonds13,i=b?.lead,person=b?.folk[i];
 if(person&&!person.ready&&person.step<6){
  const task=nextBond13(i,person);
  if(task.key===key)entry('friend',fellowship13[i].icon,bondNames13(i),task.hint,'Return alive · '+(person.step%2?'Story puzzle':'Story choice'),j.hunt?'Explore only':'');
 }
 const t=s.trace9;
 if(j.expanse!=null&&t?.relay===j.expanse&&t.turn<1e7){
  const k=traceTask9(t,j.expanse);
  const blocked=j.under43?'Surface only':k===6&&j.tier<2?'Risk 2+ required':'';
  entry('courier',traces9[k][0],'Courier',traces9[k][1],'Win · '+(8+2*j.tier)+' gold + 25 XP',blocked);
 }
 const c=s.council13;
 if(c&&c.turn<1e8){
  const index=c.path.findIndex((p,k)=>p&&!c.proofs[k]&&marchProof13[k][p-1]===key);
  if(index>=0)entry('march','crown',border13[index][0],'Win here','Seal the charter');
 }
 return rows;
}
function goalRows14(s,rows){
 return rows.map(r=>{
  const warning=!r.eligible;
  const constraint=r.kind==='watch'&&!warning?trials13[watchSelected13(s).rule]:null;
  const text=warning?'No credit · '+r.reason:r.detail;
  const cond=constraint?'<details><summary>'+constraint[0]+'</summary>'+constraint[1]+'</details>':'';
  return '<div class="stake14'+(warning?' blocked14':'')+'" data-stake="'+r.kind+'">'+glyph(r.pic)+'<div><strong>'+escapeVale(r.title)+'</strong><span>'+escapeVale(text)+'</span>'+
   (warning?'':'<small>'+escapeVale(r.returnRule)+'</small>')+cond+'</div></div>';
 }).join('');
}
function roadLead14(s,j){
 if(j.road179)return routes179[j.road179.kind][0]+' · Follow ◆ and tap map';
 const row=stakes14(s,j).find(r=>r.eligible);
 return row?row.title+' · '+row.detail:'';
}
function stampDestinations14(s,places,tracked){
 let focus=null;
 for(const [index,[key]] of places.entries()){
  if(!key.startsWith('land:')&&!key.startsWith('wild:'))continue;
  const g=tripSpec11(s,key,5);
  if(s.chapter<g.gate)continue;
  const rows=stakes14(s,g.j).filter(r=>r.eligible);
  if(!rows.length)continue;
  const pin=modal.querySelector('.cvPin[data-index="'+index+'"]');
  if(!pin)continue;
  if(!focus||['plan','watch'].includes(rows[0].kind))focus={g,row:rows[0]};
  pin.classList.add('pledged14');
  pin.setAttribute('aria-label',pin.getAttribute('aria-label')+', '+rows.map(r=>r.title).join(', '));
  const sigil=pin.querySelector('.sigil11');
  if(sigil)sigil.innerHTML=glyph(rows[0].pic);
 }
 const mode=atlas23.mode;
 if(!focus||tracked.some(g=>g.areas?.some(k=>atlasMode(k)===mode))||
    (mode==='lands'&&(s.trace9?.focus>=0||s.trace9?.relay>=0)))return;
 const {g,row}=focus;
 const min=['plan','watch'].includes(row.kind)?' · Risk '+suggestedTier13(s,g.j.expanse,g.risk)+'+':'';
 modal.querySelector('.atlasTask').innerHTML='<strong>✦ '+escapeVale(row.title)+'</strong><small>'+escapeVale(g.name)+min+'</small>';
}
function routeStatus14(s,g){
 const latest=s.log11?.find(r=>r.key===g.key);
 if(!latest)return g.known?'Charted':'New';
 return ['Fell','Scouted','Won','Case solved'][latest.result];
}
function riskChoice14(n,active){
 const label=['Scout','Hunt','Veteran','Elite','Legend'][n-1];
 return '<button type="button" aria-pressed="'+active+'" data-do="risk:'+n+'" class="'+(active?'chosen':'')+'"><b>'+n+'</b>'+label+'</button>';
}
function orderPay14(goals){
 const orders=goals.filter(g=>g.order);
 if(!orders.length)return '';
 return '<small class="orderPay14">Orders · +'+orders.reduce((n,g)=>n+g.xp,0)+' XP · '+orders.length+' seal'+(orders.length===1?'':'s')+'</small>';
}
// Keep every incident and show a range of mechanics before repeating a rule.
function storyOrder14(s,choices){
 const land=choices.filter(g=>g.j.expanse!=null),out=[];
 for(const done of [false,true]){
  const groups=Array.from(rule11,()=>[]);
  for(const g of land){
   const i=g.j.expanse;
   if(!!s.tales11?.[i]===done)groups[tales11[i][1]].push(g);
  }
  const last=s.log11?.[0]?.style;
  if(last?.startsWith('tale/')){
   const k=Number(last.slice(5));
   if(groups[k])groups.push(...groups.splice(k,1));
  }
  while(groups.some(row=>row.length))for(const row of groups)if(row.length)out.push(row.shift());
 }
 return out;
}
// Project the fixed goods at the boss, including any relic first obtained on that clear.
function clearGoods14(s,region,tier,under=false){
 const bonus=2+tier+region%3;
 const newGold=Number(!s.outlands?.[region]&&relicKinds[region]==='gold');
 const award=cost(0,0,0,bonus+2*(relicBonus(s,'gold')+newGold));
 award[goods[region%4]]+=bonus*2;
 const weather=under?-1:season5(s);
 if(weather===0)award.food+=2;
 if(weather===2)award.wood+=4;
 return award;
}
function cargo14(s,j){
 const goodsAtBoss=clearGoods14(s,j.expanse,j.tier,j.under43);
 const row=(label,bundle,range=false)=>'<div class="cargo14"><b>'+label+'</b>'+Object.entries(bundle).filter(([,amount])=>amount).map(([key,amount])=>
  '<span>'+glyph(key)+'+'+amount+(range&&key==='gold'?' to '+(amount+6):'')+' '+ledger4[key][0]+'</span>').join('')+'</div>';
 const works=Object.fromEntries(['food','stone','wood','gold','ink'].map((key,i)=>[key,countWorks13(s,i)]));
 return row(j.under43?'Underpass clear':'Clear · Season included',goodsAtBoss,true)+(!j.under43&&Object.values(works).some(Boolean)?row('Great works · Win and return alive',works):'');
}
