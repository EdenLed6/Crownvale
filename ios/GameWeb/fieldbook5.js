'use strict';
// A compact, optional collection. Old saves get credit for existing witness and personal verdicts.
const fieldNames5=()=>[...fronts43.map(a=>a[0]),...visits5.map(a=>a[0])];
const craftsHere5=(i,run)=>[(i+run)%4,4+visitKind5(i,run)];
const shelf5=()=>({stars:Array(8).fill(0),last:[]});
function validShelf5(s){
 const f=s?.fieldbook5;
 return f===undefined||!!f&&Array.isArray(f.stars)&&f.stars.length===8&&
  f.stars.every(v=>Number.isInteger(v)&&v>=0&&v<=3)&&Array.isArray(f.last)&&f.last.length<=16&&
  f.last.every(v=>Number.isInteger(v)&&v>=0&&v<20)&&f.last.length>0&&Array.isArray(s.outlands)&&
  f.stars.filter(Boolean).length<=2*s.outlands.reduce((n,x)=>n+(Number.isSafeInteger(x)?x:0),0);
}
function guildCount5(s){
 const witness=new Set();
 for(const code of s.echo43?.record||[]){
  const id=code>>1,r=Math.floor(id/3),a=id%3;
  if(a!==1)witness.add((5*r+(a===2?3:0))%6);
 }
 const tale=new Set();
 if(s.stories5)for(let i=0;i<3;i++)history5(s.stories5,i).forEach((_,k)=>tale.add(episodes5[i][k]));
 return [witness.size,tale.size,(s.fieldbook5?.stars||[]).filter(Boolean).length];
}
function grade5(s,j,fell){
 if(fell||!j.cleared||j.hp<=0||j.expanse==null||j.under43||s.journey!==j)return '';
 const a=s.fieldbook5??=shelf5(),earned=[];
 a.last.push(j.expanse);if(a.last.length>16)a.last.shift();
 const names=fieldNames5();
 const stamp=k=>{
  const grade=j.tier===5&&j.season5?.paid&&j.front43?.paid?3:j.tier>=3?2:1;
  if(grade<=a.stars[k])return;
  const xp=15*(grade-a.stars[k]);s.xp+=xp;j.xp=(j.xp||0)+xp;
  a.stars[k]=grade;earned.push(names[k]+' '+'★'.repeat(grade)+' · +'+xp+' XP');
 };
 if(j.front43?.paid)stamp(j.front43.mode);
 if(j.season5?.paid)stamp(4+j.season5.kind);
 return earned.map(x=>'<p>'+x+'</p>').join('');
}
function fieldbook5(s){
 if(s.chapter<2||s.journey)return '';
 const a=s.fieldbook5||shelf5(),[w,t,f]=guildCount5(s),total=w+t+f;
 const next=regions23.map((_,i)=>craftsHere5(i,s.outlands?.[i]||0));
 const rows=fieldNames5().map((name,k)=>{
  const sites=regions23.map((_,i)=>i).filter(i=>next[i].includes(k));
  const score=i=>a.last.lastIndexOf(i)*10000+(s.outlands?.[i]||0);
  sites.sort((i,j)=>score(i)-score(j));
  const place=sites.length?regions23[sites[0]].name:'Rotates on a win';
  return '<div><span>'+name+'<small>↻ '+place+'</small></span><b aria-label="'+a.stars[k]+' stars">'+'★'.repeat(a.stars[k])+'☆'.repeat(3-a.stars[k])+'</b></div>';
 }).join('');
 return '<details class="fieldbook5"><summary>'+icon('map')+'Activities · Surface '+f+'/8</summary>'+
  '<p>Witness puzzles '+w+'/6 · Stories '+t+'/7</p><p>World › Frontiers · Surface '+f+'/8</p>'+
  '<p>★ Win with the task<br>★★ Risk 3+<br>★★★ Risk 5 · finish both tasks</p><small>Each new star · +15 XP</small>'+rows+
  (a.last.length?'<p>Last '+a.last.length+' surface wins · '+new Set(a.last).size+' places</p>':'')+'</details>';
}
// Favor varied activities but let neglected regions eventually outrank them. A different modifier alone is insufficient.
function pickOffers5(s,sorted,rank,turn){
 const offers=[],seen=new Set(),credited=s.journey?.cleared?s.journey.expanse:-1;
 const activities=i=>craftsHere5(i,(s.outlands?.[i]||0)-Number(i===credited));
 const cost=i=>rank(i)*8+activities(i).reduce((n,k)=>n+Number(seen.has(k))*46+(s.fieldbook5?.stars[k]||0),0);
 while(offers.length<3){
  const allowed=sorted.filter(i=>!offers.some(g=>regions23[g.land].job===regions23[i].job));
  if(!allowed.length)break;
  const land=allowed.reduce((a,b)=>cost(b)<cost(a)?b:a);
  for(const k of activities(land))seen.add(k);
  offers.push({land,kind:(turn+3*offers.length)%8});
 }
 return offers;
}
