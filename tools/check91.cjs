'use strict';
// Run from a staged APK with NODE_PATH pointing at the Playwright installation.
const fs=require('node:fs'),{spawn}=require('node:child_process');
const all=[...fs.readFileSync('verify.ps1','utf8').matchAll(/'tests\/([\w-]+)\.cjs'/g)].map(m=>m[1]);
const list=[...new Set(all)].reverse();
const only=process.argv.slice(2);
const tasks=only.length?only:list;
if(tasks.some(n=>!list.includes(n))||new Set(tasks).size!==tasks.length)throw Error('Bad subset');
const results=[],tag=only.length?'retry91':'run91';
const log=tag+'.csv';
fs.writeFileSync(log,'Test,Result,Log\n');
function worker(id){
 const next=tasks.shift();
 if(!next)return;
 const name=tag+'-'+id+'.log',fd=fs.openSync(name,'a');
 fs.writeSync(fd,'\nBEGIN '+next+' '+new Date().toISOString()+'\n');
 const cp=spawn(process.execPath,['tests/'+next+'.cjs',...next==='variety'?['--touch']:[]],{stdio:['ignore',fd,fd],windowsHide:true});
 cp.on('exit',(code,signal)=>{
  const status=code===0?'PASS':'FAIL';
  fs.writeSync(fd,'\n'+status+' '+next+' '+new Date().toISOString()+'\n');fs.closeSync(fd);
  fs.appendFileSync(log,[next,status,name].join(',')+'\n');
  results.push(next);
  if(code!==0){process.exitCode=1;console.error('FAIL',next,signal||code)}
  worker(id);
 });
}
console.log('Testing',tasks.length,'entries');
for(let id=0;id<5;id++)worker(id);
process.on('exit',()=>console.log(results.length,'finished'));
