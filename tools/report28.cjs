'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const sessions=process.argv.slice(2);
if(!sessions.length)sessions.push('opening28','firstSaga28','lateSaga28','thorn28','field28-play');
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const q=(a,v)=>a.slice().sort((x,y)=>x-y)[Math.ceil(v*a.length)-1];
const lines=['# Crownvale | Touch session measurements','',
'These are separate offline Chrome runs on a mobile viewport with software graphics. Some overlap in wall time. Do not add them together. The tests use game state to plan moves and actual controls to act. The player has perfect map knowledge and uses puzzle hints. Elapsed times include travel. Only complete meter intervals were included. See [sampling](../tests/realtime28.cjs#L16) and [route driver](../tests/journey28.cjs#L20).',''];
for(const tag of sessions){
 assert(/^[a-z0-9-]+$/i.test(tag));
 const log=fs.readFileSync('qa/'+tag+'.log','utf8').split(/\r?\n/);
 const data=fs.readFileSync('qa/'+tag+'.jsonl','utf8').trim().split('\n').map(s=>JSON.parse(s));
 const wins=log.filter(s=>s.startsWith('WIN ')).map(s=>JSON.parse(s.slice(4)));
 const result=log.find(s=>s.startsWith('PASS {'));
 const complete=!!result||log.some(s=>/^PASS (active|\[)/.test(s));
 const stats=result&&JSON.parse(result.slice(5));
 const kb=data.map(v=>v.heap/1048576);
 const p=Object.fromEntries([...new Set(data.flatMap(v=>Object.keys(v.scenes)))].map(k=>[k,data.flatMap(v=>v.scenes[k]?[v.scenes[k]]:[])]));
 const elapsed=sum(data,x=>x.duration)/1000;
 lines.push('## ['+tag+']('+tag+'.log)','','[Raw samples]('+tag+'.jsonl) · '+(complete?'Passed':'Partial run')+' · '+elapsed.toFixed(1)+' sampled seconds · '+sum(data,x=>x.input)+' recorded pointer starts · '+data.filter(x=>!x.storageOK).length+' storage warnings. JS heap samples '+Math.min(...kb).toFixed(1)+' to '+Math.max(...kb).toFixed(1)+' MiB.','');
 if(wins.length)lines.push(wins.length+' wins · '+sum(wins,x=>x.floors)+' stages · '+sum(wins,x=>x.rooms)+' door crossings · '+log.filter(s=>s.startsWith('Defeat')).length+' losses · '+log.filter(s=>s.startsWith('RESTORED')).length+' verified reloads. Median expedition '+q(wins.map(x=>x.seconds),.5)+' s, longest '+Math.max(...wins.map(x=>x.seconds))+' s.'+(stats?' Wall time '+stats.elapsed+' s, '+stats.battles+' engagements, '+stats.dodges+' dodges, '+stats.puzzles+' gates, '+stats.upgrades+' upgrades.':''),'');
 lines.push('| Scene | Frame gaps | Typical p50 ms | Typical p95 ms | Worst p95 ms | Over 100 ms | Audio signal / sampled | Peak |','|---|---:|---:|---:|---:|---:|---:|---:|');
 for(const [k,v] of Object.entries(p)){
  const substantial=v.filter(x=>x.n>=30);
  const metric=(name,f)=>substantial.length?q(substantial.map(x=>x[name]),f):'n/a';
  const hits=sum(v,x=>x.heard);
  lines.push('| '+[k,sum(v,x=>x.n),metric('p50',.5),metric('p95',.5),metric('p95',1),sum(v,x=>x.stalls),hits+' / '+(hits+sum(v,x=>x.quiet)),Math.max(...v.map(x=>x.peak)).toFixed(3)].join(' | ')+' |');
 }
 lines.push('');
}
lines.push('Each typical value is the median of that percentile across scene samples with at least 30 recorded frame intervals. The worst column is the maximum p95 from those samples. Counts include short samples. A frame gap counts only when the renderer reports a new frame. Scene transitions reset timing. A quiet sample is a peak below 0.0001 at the master analyser. Samples require a running context. These measurements cannot establish speaker quality, absence of frame drops, thermal performance or enjoyment.','');
fs.writeFileSync('qa/Touch-2.8.md',lines.join('\n'));
console.log('Wrote touch report for '+sessions.join(', '));
