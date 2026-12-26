'use strict';
const fs=require('fs'),hash=s=>require('crypto').createHash('sha256').update(s).digest('hex');
const a=require('../qa/Audit-2.6.json').results,dir='qa/v8-27/';
const traces=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).flatMap(n=>JSON.parse(fs.readFileSync(dir+n)).map(e=>({...e,test:n.split('.cjs')[0]})));
const rows=[];
for(const [file,r] of Object.entries(a)){
 if(!r.statements.length||process.argv[2]&&!process.argv[2].split(',').includes(file.slice(4,-3)))continue;
 const s=fs.readFileSync(file,'utf8'),lines=s.split('\n'),old=fs.readFileSync('backup-v2.6/'+file,'utf8').split('\n'),sha=hash(s);
 const offsets=[0];for(const l of lines)offsets.push(offsets.at(-1)+l.length+1);
 const marks=[];
 for(const e of traces.filter(t=>t.sha===sha)){
  const m=new Uint8Array(s.length);
  for(const [a,b,n] of e.blocks.flat().sort((a,b)=>a[0]-b[0]||b[1]-a[1]))m.fill(n,a,b);
  marks.push([e.test,m]);
 }
 for(const [l,c,hit] of r.statements){
  if(hit)continue;
  const snippet=old[l-1].slice(c).trimEnd();
  const source=old[l-1].trimEnd();
  const mapped=file==='web/hero.js'&&l===284?source.replace('j.immune>0','protectedAtImpact'):
   file==='web/game.js'&&l===284?"  case 'build':return;":source;
  let line=0,col=c;
  const matches=lines.map((v,i)=>v.trimEnd()===mapped?i+1:0).filter(Boolean);
  if(matches.length===1)line=matches[0];
  else if(matches.length){
   const distance=i=>{
    let score=0;
    for(let d=-6;d<=6;d++)if(old[l-1+d]!==lines[i-1+d])score+=8-Math.abs(d);
    return score+Math.abs(i-l)*.01;
   };
   line=matches.sort((x,y)=>distance(x)-distance(y))[0];
  }
  if(!line){
   const prefix={'web/civic.js:107':"for(const n of [p,q])if(n.t==='gate'",'web/game.js:7':'catch(err){readFailed=', 'web/realm.js:127':'for(const n of [(x+1)', 'web/sagas.js:912':'if(e.id!==3||!e.used'}[file+':'+l];
   if(prefix){
    line=lines.findIndex(v=>v.trimStart().startsWith(prefix))+1;
    col=lines[line-1]?.indexOf(snippet);
    if(!(col>=0))line=0;
   }
  }
  if(file==='web/hero.js'&&l===284&&c!==1)col=mapped.indexOf(snippet);
  const ran=line?[...new Set(marks.filter(([t,m])=>m[offsets[line-1]+col]).map(([t])=>t))]:[];
  rows.push({file,l,c,line,col,ran,snippet});
  if(!ran.length)console.log(file.slice(4,-3),l+':'+c,line?'':'CHANGED',snippet.slice(0,70));
 }
}
console.log(rows.length,'positions,',rows.filter(r=>!r.ran.length).length,'unobserved');
if(!process.argv[2])fs.writeFileSync('qa/Retest-2.7.json',JSON.stringify(rows,null,1));
if(!process.argv[2]){
 const now=require('../qa/Audit-2.7.json').results,distinct=new Set();
 const table=['# Crownvale 2.7 retest','','Original 2.6 gap positions in first-party JavaScript. Columns are zero based. Each row links to the current statement. The obsolete Build command at game.js line 284 was replaced with a guard. A positive range records execution, not an assertion for every possible input.','','| Source | 2.6 | 2.7 | Positive traces |','|---|---:|---:|---|'];
 for(const {file,l,c,line,col,ran} of rows){
  const key=[file,line,col].join(':');
  if(distinct.has(key)||!ran.length||!now[file].statements.some(([i,j,t])=>i===line&&j===col&&t))throw Error(key);
  if(hash(fs.readFileSync(file))!==now[file].sha)throw Error('Refresh audit for '+file);
  distinct.add(key);
  table.push('| '+file+' | '+l+':'+c+' | ['+line+':'+col+'](../'+file+'#L'+line+') | '+ran.sort().join(', ')+' |');
 }
 if(distinct.size!==670)throw Error('Expected 670 distinct parsed statement starts');
 fs.writeFileSync('qa/Retest-2.7.md',table.join('\n')+'\n');
}
