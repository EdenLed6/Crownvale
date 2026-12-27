'use strict';
// Run at the repository root to reconcile the published 17.4 playtest evidence.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const folder='qa/evidence/17.4/';
function matrix(name){
 const [header,...rows]=read(name).trimEnd().split(/\r?\n/);
 assert.equal(header,'"Test","Result","Log"');
 const map=new Map();
 for(const row of rows){
  const [,id,result,file]=row.match(/^"([\w-]+)","(PASS|FAIL)","(evidence\/17\.4\/[abcd]-(?:run|retry)91-[0-4]\.log\.txt)"$/);
  assert(!map.has(id),id);
  const log=read('qa/'+file);
  assert(log.includes('BEGIN '+id+' 2026-'),id);
  assert(log.includes('\n'+result+' '+id+' 2026-'),id);
  map.set(id,row);
 }
 return map;
}
const pilot=matrix(folder+'a.csv'),full=matrix(folder+'b.csv'),targeted=matrix(folder+'c.csv'),final=matrix(folder+'d.csv'),published=matrix('qa/checks174.csv');
assert.equal(pilot.size,16);
assert.equal(full.size,240);
assert.equal(targeted.size,32);
assert.equal(final.size,240);
assert.deepEqual([...full.keys()].filter(id=>full.get(id).includes('"FAIL"')),['ride29']);
const corrected=new Map([...full,...targeted]);
assert.deepEqual(new Set(corrected.keys()),new Set(published.keys()));
for(const row of corrected.values())assert(row.includes('"PASS"'),row);
assert.deepEqual(final,published);
assert.equal(published.size,240);
for(const line of [...pilot.values(),...published.values()])assert(line.includes('"PASS"'),line);
for(const [,file] of read('qa/Review-17.4.md').matchAll(/\]\((evidence\/[^)#]+)\b/g))assert(fs.existsSync('qa/'+file),file);
const apk='Crownvale-17.4.apk',zip='Crownvale-17.4-Android.zip';
for(const name of [apk,zip]){
 const digest=crypto.createHash('sha256').update(fs.readFileSync(name)).digest('hex');
 assert(read('qa/checksums174.txt').includes(digest.toUpperCase()+'  '+name),name);
 if(name===apk){
  assert(read(folder+'installed.txt').includes('Direct 17.0 update Android installed digest '+digest));
  assert(read(folder+'release.txt').includes('APK '+digest.toUpperCase()));
 }
}
console.log('PASS 16 pilot, 240 full, 32 affected, 240 passing final results, evidence paths, APK, ZIP and installed digest');
