'use strict';
// Run with node --expose-internals tools/audit27.cjs using the shipped Node parser.
const fs=require('node:fs'),crypto=require('node:crypto'),acorn=require('internal/deps/acorn/acorn/dist/acorn');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const current=process.env.CROWNVALE_AUDIT==='28',version=current?'2.8':'2.7';
const dir=current?'qa/v8-28/':'qa/v8-27/',traces=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).flatMap(n=>JSON.parse(fs.readFileSync(dir+n)).map(e=>({...e,test:n})));
const files=['web','android','tools','tests'].flatMap(d=>fs.readdirSync(d,{recursive:true}).map(p=>d+'/'+p.replaceAll('\\','/'))).filter(p=>!p.includes('/.build/')&&/\.(?:c?js|css|html|java|xml|ps1|webmanifest)$/.test(p));
files.push('verify.ps1','Play-on-phone.cmd');
const issues=[],results={},allNames=new Map(),allCalls=new Map(),conflicts=[];
const out=['# Crownvale '+version+' source inventory','','Each line range links to first-party source. The JSON holds individual line signatures, static findings, function ranges, contributing V8 traces and exact statement positions. A hit means the start of a statement fell inside a positive V8 range. It does not prove each branch, gesture or result. Only matching source hashes are included. Browser traces include source-backed scripts and the verified embedded audio module. Service worker events ran against a Node harness. Android play and other Node simulations are outside these counts.','',
'| File | Lines | Function bodies seen / parsed | Statement starts seen / parsed |','|---|---:|---:|---:|'];
let game=0,total=0,functions=0,seen=0,statements=0,hit=0;
for(const file of files.sort()){
 const s=fs.readFileSync(file,'utf8'),sha=hash(s),lines=s.split(/\r?\n/);
 if(lines.at(-1)==='')lines.pop();
 const vendor=file.endsWith('three.min.js'),first=!vendor&&/^(web\/|android\/(?:res\/|RealmActivity|AndroidManifest))/.test(file);
 const records=lines.map((line,i)=>{
  if(/^(?:<{7}|>{7}|={7})/.test(line)||line.includes('\u0000')||line.includes('\ufffd'))issues.push([file,i+1,'invalid text']);
  return hash(line).slice(0,10);
 });
 if(first)game+=lines.length;
 total+=lines.length;
 const r=results[file]={sha,lines:records,functions:[],statements:[],traces:[]};
 if(file.endsWith('.webmanifest'))JSON.parse(s);
 if(/\.c?js$/.test(file)){
  const ast=acorn.parse(s,{ecmaVersion:'latest',locations:true,allowHashBang:true,allowReturnOutsideFunction:!first});
  if(!first)continue;
  const executed=new Uint8Array(s.length),calls=new Set();
  for(const e of traces.filter(e=>e.sha===sha)){
   const marks=new Uint8Array(s.length);
   r.traces.push(e.test);
   for(const group of e.blocks)if(group[0][2])calls.add(group[0][0]+','+group[0][1]);
   for(const [a,b,n] of e.blocks.flat().sort((a,b)=>a[0]-b[0]||b[1]-a[1]))marks.fill(n,a,b);
   for(let i=0;i<marks.length;i++)executed[i]|=marks[i];
  }
  function walk(n,parent){
   if(!n?.type)return;
   const line=n.loc.start.line;
   if(/Function/.test(n.type)){
    const name=n.id?.name||parent.id?.name||parent.key?.name||'(callback)';
    const ran=calls.has(n.start+','+n.end)||!!executed[n.body.start]&&calls.has(parent.start+','+n.end);
    r.functions.push([line,n.loc.end.line,name,ran]);
   }
   if((/Statement$/.test(n.type)&&!['BlockStatement','EmptyStatement'].includes(n.type))||n.type==='VariableDeclaration')r.statements.push([line,n.loc.start.column,!!executed[n.start]]);
   if(n.type==='ObjectExpression'){
    const used=new Set();
    for(const p of n.properties)if(!p.computed&&p.kind==='init'&&p.key){
     const k=p.key.name??p.key.value;
     if(used.has(k))conflicts.push([file,line,k]);used.add(k);
    }
   }
   if(n.type==='CallExpression'&&n.callee.type==='Identifier')allCalls.set(n.callee.name,[file,line]);
   if(parent?.type==='Program'&&n.id?.name){
    if(allNames.has(n.id.name))issues.push([file,line,'duplicate global',n.id.name]);
    allNames.set(n.id.name,[file,line]);
   }
   for(const value of Object.values(n))if(Array.isArray(value)){for(const child of value)walk(child,n)}else if(value?.type)walk(value,n);
  }
  walk(ast,null);
 }
 const f=r.functions.length,t=r.statements.length,a=r.functions.filter(row=>row.at(-1)).length,b=r.statements.filter(row=>row.at(-1)).length;
 if(first){functions+=f;seen+=a;statements+=t;hit+=b;
 out.push('| ['+file+'](../'+file+'#L1) | 1-'+lines.length+' | '+(f?a+' / '+f:'')+' | '+(t?b+' / '+t:'')+' |')}
}
const report={game,total,functions,seen,statements,hit,issues,conflicts};
out.splice(4,0,game+' game source lines inventoried. '+seen+' / '+functions+' JavaScript functions and '+hit+' / '+statements+' statement starts observed. The broader inventory covers '+total+' lines across '+files.length+' files including dependencies, tests and build scripts.','');
fs.writeFileSync('qa/Audit-'+version+'.json',JSON.stringify({report,results}));
fs.writeFileSync('qa/Audit-'+version+'.md',out.join('\n')+'\n');
console.log(report);
if(issues.length||conflicts.length)process.exitCode=1;


