'use strict';
// Run at the repository root after staging both APK runs and the Android evidence.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const folder='qa/evidence/26.0/';
const expected=new Set([...read('verify.ps1').matchAll(/'tests\/([\w-]+)\.cjs'/g)].map(m=>m[1]));
assert.equal(expected.size,290);
for(const run of ['a','b']){
 const [header,...rows]=read(folder+run+'.csv').trimEnd().split(/\r?\n/);
 assert.equal(header,'Test,Result,Log');
 const listed=new Set();
 for(const row of rows){
  const [test,result,log]=row.split(',');
  assert(!listed.has(test),test);listed.add(test);
  assert.equal(result,run==='a'&&['hall21','kingdom9'].includes(test)?'FAIL':'PASS',test);
  assert.match(log,new RegExp('^evidence/26[.]0/'+run+'-run91-[0-4][.]log[.]txt$'));
  const transcript=read('qa/'+log);
  assert(transcript.includes('BEGIN '+test+' ')&&transcript.includes(result+' '+test+' '),test);
 }
 assert.deepEqual(listed,expected);
}
assert.equal(read(folder+'b.csv'),read('qa/checks260.csv'));
const hashes=new Map();
for(const row of read('qa/checksums260.txt').trimEnd().split(/\r?\n/)){
 const [hash,name]=row.split('  ');
 const file=name.endsWith('.aab')?'release/android/'+name:name;
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase(),hash);
 hashes.set(name,hash);
}
assert.equal(hashes.size,4);
const apk='Crownvale-26.0.apk';
for(const name of ['Crownvale.apk','release/android/Crownvale.apk'])assert(fs.readFileSync(name).equals(fs.readFileSync(apk)));
assert(read(folder+'installed.txt').includes(hashes.get(apk).toLowerCase()));
assert(read(folder+'package.txt').includes('standalone HTML rebuilt and identical. APK '+hashes.get(apk)));
assert.match(read(folder+'startup.txt'),/Work visible True\. New ANRs including post-ready tap 0/);
for(const [,file] of read('qa/Review-26.0.md').matchAll(/\]\((evidence\/26\.0\/[\w.-]+)\)/g))assert(fs.statSync('qa/'+file).size>0,file);
console.log('PASS both 290-test reports, individual logs, download hashes, installed APK, startup and linked evidence');
