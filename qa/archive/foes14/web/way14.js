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
  if(task.key===key)entry('friend',fellowship13[i].icon,bondNames13(i),task.hint,'Return alive · Story choice',j.hunt?'Explore only':'');
 }
 const c=s.council13;
 if(c&&c.turn<1e8){
  const index=c.path.findIndex((p,k)=>p&&!c.proofs[k]&&marchProof13[k][p-1]===key);
  if(index>=0)entry('march','crown',border13[index][0],'Win here','Seal the charter');
 }
 return rows;
}
function goalRows14(s,j,rows){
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
 modal.querySelector('.atlasTask').innerHTML='<strong>✦ '+escapeVale(row.title)+'</strong><small>'+escapeVale(g.name)+' · '+escapeVale(row.detail)+'</small>';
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
