'use strict';
// External, offline review of one person's continuous campaign. No game telemetry.
const fs=require('node:fs'),assert=require('node:assert/strict');
function count14(rows){
 const unique=new Set(['discovery','decision','mastery','creation']);
 const kinds=[...unique,'familiar','grind','retry','navigation','travel','idle','uncertain'];
 const sums=Object.fromEntries(kinds.map(k=>[k,0]));
 const text=x=>typeof x==='string'&&x.trim().length>0;
 let route,last=0,distinct=0;
 const seen=new Set();
 for(const r of rows){
  assert(text(r.route),'Single anonymous route ID required');
  route??=r.route;assert.equal(r.route,route,'Never pool players or alternate saves');
  assert(Number.isSafeInteger(r.start)&&Number.isSafeInteger(r.end)&&r.start>=last&&r.end>r.start,'Overlapping, invalid or unordered seconds');
  last=r.end;
  assert(kinds.includes(r.kind),'Unknown category');
  const seconds=r.end-r.start;
  let category=r.kind;
  if(unique.has(category)){
   assert(text(r.event)&&text(r.change)&&text(r.evidence),'Explain changed behavior and cite the observation');
   if(r.reviewed!==true||r.source!=='human')category='uncertain';
   else{
    const id=r.event.trim().toLowerCase();
    assert(!seen.has(id),'Repeated novelty claim. Consolidate the event or classify as familiar.');
    seen.add(id);distinct+=seconds;
   }
  }
  sums[category]+=seconds;
 }
 return {route:route||null,observations:rows.length,seconds:sums,reviewedUniqueSeconds:distinct,remainingToTargetSeconds:Math.max(0,720000-distinct)};
}
module.exports=count14;
if(require.main===module){
 if(process.argv.includes('--test')){
  const u={route:'fixture',start:10,end:100,kind:'decision',change:'Alternative route',event:'event-1',evidence:'fixture',source:'human',reviewed:true};
  const n={...u,start:100,end:200};
  for(const v of [{...n,start:99,event:'event-2'},{...n,route:'other'},n,{...n,kind:'any'},{...n,event:''}])assert.throws(()=>count14([u,v]));
  assert.equal(count14([u,{...n,kind:'familiar'}]).reviewedUniqueSeconds,90);
  assert.equal(count14([{...u,source:'script'},{...n,reviewed:false}]).seconds.uncertain,190);
  assert.equal(count14([]).reviewedUniqueSeconds,0);
  console.log('PASS one route, overlap, duplicate, evidence, human review, replay and empty log');
 }else{
  const file=process.argv[2];assert(file,'Supply a JSON array of reviewed observations');
  const rows=JSON.parse(fs.readFileSync(file,'utf8'));assert(Array.isArray(rows));
  console.log(JSON.stringify(count14(rows),null,2));
 }
}
