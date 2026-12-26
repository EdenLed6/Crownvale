'use strict';
const fs=require('node:fs'),sha=s=>require('node:crypto').createHash('sha256').update(s).digest('hex');
const acorn=require('internal/deps/acorn/acorn/dist/acorn');
const dir='qa/v8-26/',traces=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).flatMap(n=>JSON.parse(fs.readFileSync(dir+n)).map(e=>({...e,test:n})));
const prior=require('../qa/Audit-2.5.json').results;
const gaps=[],notes=[];
for(const [path,r] of Object.entries(prior)){
 if(!r.functions.length)continue;
 const file=path.slice(4,-3);
 if(process.argv[2]&&!new RegExp(process.argv[2]).test(file))continue;
 const s=fs.readFileSync(path,'utf8'),hash=sha(s),used=new Map();
 for(const e of traces.filter(e=>e.sha===hash)){
  for(const g of e.blocks)if(g[0][2]){
   const k=g[0].slice(0,2).join(',');
   if(!used.has(k))used.set(k,new Set());
   used.get(k).add(e.test.split('.cjs')[0]);
  }
 }
 const tree=acorn.parse(s,{ecmaVersion:'latest',locations:true});
 const missed=[],all=[];let index=0;
 function walk(n,p){
  if(!n?.type)return;
  if(/Function/.test(n.type)){
   const name=n.id?.name||p.id?.name||p.key?.name||'(callback)';
   const item={path,index:index++,name,line:n.loc.start.line,col:n.loc.start.column,ran:[...(used.get(n.start+','+n.end)||used.get(p.start+','+n.end)||[])]};
   all.push(item);
   if(!item.ran.length)missed.push(item);
  }
  for(const v of Object.values(n))if(Array.isArray(v))v.forEach(x=>walk(x,n));else if(v?.type)walk(v,n);
 }
 walk(tree);
 // The only new definition is writePrimary. Fail closed if the ordering changes.
 const historical=all.filter(x=>path!=='web/archive.js'||x.name!=='writePrimary');
 require('node:assert/strict').deepEqual(historical.map(x=>x.name),r.functions.map(row=>row[2]),path);
 // Match old and revised functions by order within each name.
 const seq={};
 for(const [i,row] of r.functions.entries()){
  const key=row[2];const item=all.filter(x=>x.name===key)[seq[key]||0];seq[key]=(seq[key]||0)+1;
  if(!row[3]){
   const gap={path,oldLine:row[0],oldIndex:i,...item};
   gaps.push(gap);
   if(!item?.ran.length)notes.push(file+':'+row[0]+' '+key+' -> '+item?.line+':'+item?.col);
  }
 }
 if(process.argv.includes('--all')&&missed.length)console.log(file,missed.map(x=>x.name+'@'+x.line+':'+x.col).join(' '));
}
console.log('2.5 gaps',gaps.length,'remaining',notes.length);console.log(notes.join('\n'));
if(!process.argv[2]){
 const lines=['# Crownvale 2.6 function retest','',
 'All '+gaps.length+' entries missed in 2.5. '+notes.length+' still missing. Function order and names are checked against the previous inventory. Columns are zero-based. Each test link is one witness. All matching traces are in [the full ledger](Gaps-2.6.json). Execution alone does not prove every outcome.','',
 '| Source | 2.5 line | 2.6 line and column | Function | Executed by |','|---|---:|---:|---|---|'];
 for(const g of gaps){
  const t=g.ran?.[0];
  lines.push('| '+g.path+' | '+g.oldLine+' | ['+g.line+':'+g.col+'](../'+g.path+'#L'+g.line+') | '+g.name+' | '+(t?'['+t+'](../tests/'+t+'.cjs)':'missing')+' |');
 }
 fs.writeFileSync('qa/Gaps-2.6.json',JSON.stringify(gaps,null,1));
 fs.writeFileSync('qa/Gaps-2.6.md',lines.join('\n')+'\n');
 if(gaps.length!==198||notes.length)process.exitCode=1;
}
