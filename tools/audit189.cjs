'use strict';
// Check the packaged map playtest evidence from the repository root.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const folder='qa/evidence/18.9/';
function verifyList(file,round){
 const [header,...rows]=read(file).trimEnd().split(/\r?\n/);
 assert.equal(header,'"Test","Result","Log"');
 const tests=new Set();
 for(const line of rows){
  const [,name,result,log]=line.match(/^"([\w-]+)","(PASS|FAIL)","(evidence\/18\.9\/[abc]-(?:run|retry)91-[0-4]\.log\.txt)"$/);
  const expected=({a:['hero189'],b:['sound21','world91'],c:[]})[round].includes(name)?'FAIL':'PASS';
  assert.equal(result,expected,name);
  assert(log.startsWith('evidence/18.9/'+round+'-'));
  const text=read('qa/'+log);
  assert(text.includes('BEGIN '+name+' 20')&&text.includes('\n'+result+' '+name+' 20'),name);
  assert(!tests.has(name),name);
  tests.add(name);
 }
 assert(tests.has('atlas175'));
 return tests;
}
const pilot=verifyList(folder+'a.csv','a'),full=verifyList(folder+'b.csv','b');
const retest=verifyList(folder+'c.csv','c');
assert.equal(retest.size,26);
for(const key of retest)assert(full.has(key),key);
const published=read('qa/checks189.csv').trimEnd().split(/\r?\n/).slice(1);
const merged=new Map();
for(const file of ['b.csv','c.csv'])for(const line of read(folder+file).trimEnd().split(/\r?\n/).slice(1)){
 merged.set(line.split(',')[0],line);
}
assert.deepEqual(published.sort(),[...merged.values()].sort());
assert(published.every(line=>line.includes('"PASS"')));
assert.equal(pilot.size,25);assert.equal(full.size,251);
assert.deepEqual(full,new Set([...read('verify.ps1').matchAll(/'tests\/([\w-]+)\.cjs'/g)].map(m=>m[1])));
for(const t of ['world91','sound21','vale189','sound189','hero189','tales189','realm189','atlas179','mobile'])assert(retest.has(t),t);
assert(read(folder+'landmarks.txt').includes('PASS 80 landmark touch positions'));
assert(read(folder+'listen.txt').includes('PASS two complete natural tracks'));
assert(read(folder+'meter.txt').includes('Audio failures []'));
assert(read(folder+'walk.txt').includes('PASS Touch walk, safe return'));
assert(read(folder+'diversity-final.txt').includes('PASS 240 optional recommendations'));
assert(!fs.existsSync('web/timber.mp3'));
assert(read(folder+'linked.txt').includes('1095 save validations'));
assert(read(folder+'timed.txt').includes('PASS offline timed sawmill'));
for(const key of pilot)assert(full.has(key),key);
assert(read(folder+'route-matrix.txt').includes('PASS 164 real route fixtures'));
for(const [,file] of read('qa/Review-18.9.md').matchAll(/\]\((evidence\/[^)#]+)\b/g))assert(fs.existsSync('qa/'+file),file);
for(const file of ['Crownvale-18.9.apk','Crownvale-18.9-Android.zip','Crownvale.html','release/android/Crownvale-unsigned.aab']){
 const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 assert(read('qa/checksums189.txt').includes(hash.toUpperCase()+'  '+require('node:path').basename(file)),file);
 if(file.endsWith('.apk')){
  assert(read(folder+'installed.txt').includes('installed digest '+hash));
  assert(read(folder+'package.txt').includes('APK '+hash.toUpperCase()));
 }
}
console.log('PASS 25 pilot records, 251 registered tests after recheck, 164 map placements, 80 landmark positions, APK, ZIP, AAB, HTML, evidence and Android installation');
