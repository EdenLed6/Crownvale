'use strict';
// Check the packaged map playtest evidence from the repository root.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const folder='qa/evidence/19.0/';
function verifyList(file,round){
 const [header,...rows]=read(file).trimEnd().split(/\r?\n/);
 assert.equal(header,'"Test","Result","Log"');
 const tests=new Set();
 for(const line of rows){
  const [,name,result,log]=line.match(/^"([\w-]+)","(PASS|FAIL)","(evidence\/19\.0\/[abc]-(?:run|retry)91-[0-4]\.log\.txt)"$/);
  const expected=({a:[],b:['trips17'],c:[]})[round].includes(name)?'FAIL':'PASS';
  assert.equal(result,expected,name);
  assert(log.startsWith('evidence/19.0/'+round+'-'));
  const text=read('qa/'+log);
  assert(text.includes('BEGIN '+name+' 20')&&text.includes('\n'+result+' '+name+' 20'),name);
  assert(!tests.has(name),name);
  tests.add(name);
 }
 assert(tests.has('atlas175'));
 return tests;
}
const pilot=verifyList(folder+'a.csv','a'),full=verifyList(folder+'b.csv','b'),fixed=verifyList(folder+'c.csv','c');
const published=read('qa/checks190.csv').trimEnd().split(/\r?\n/).slice(1);
const merged=new Map();
for(const file of ['b.csv','c.csv'])for(const line of read(folder+file).trimEnd().split(/\r?\n/).slice(1)){
 merged.set(line.split(',')[0],line);
}
assert.deepEqual(published.sort(),[...merged.values()].sort());
assert(published.every(line=>line.includes('"PASS"')));
assert.equal(fixed.size,16);assert(fixed.has('trips17'));
for(const key of fixed)assert(full.has(key),key);
assert.equal(pilot.size,19);assert.equal(full.size,260);
assert.deepEqual(full,new Set([...read('verify.ps1').matchAll(/'tests\/([\w-]+)\.cjs'/g)].map(m=>m[1])));
for(const t of ['render1810','continuity1810','probe1810','defense1810','relief1810','mobile','vale190','combat190','citizens190','chronicle190'])assert(full.has(t),t);
assert(read(folder+'landmarks.txt').includes('PASS 80 landmark touch positions'));
assert(read(folder+'listen.txt').includes('PASS two complete natural tracks'));
assert(read(folder+'meter.txt').includes('Audio failures []'));
assert(read(folder+'walk.txt').includes('PASS Touch walk, safe return'));
assert(read(folder+'diversity.txt').includes('PASS 240 optional recommendations'));
assert(!fs.existsSync('web/timber.mp3'));
for(const [file,token] of Object.entries({'accounts':'pass 12','roundtrip':'restored original','ios':'PASS iOS source assets','apple':'PASS Swift grammar','installed':'Matching crash buffer lines 0'}))assert(read(folder+file+'.txt').includes(token),file);
for(const part of ['vale','chronicle','combat','citizens'])for(const ext of ['css','js']){
 const name=part+'190.'+ext;
 assert.equal(read('web/'+name).trim(),read('ios/GameWeb/'+name).trim(),name);
}
assert(read(folder+'linked.txt').includes('1095 save validations'));
assert(read(folder+'timed.txt').includes('PASS offline timed sawmill'));
for(const key of pilot)assert(full.has(key),key);
assert(read(folder+'route-matrix.txt').includes('PASS 164 real route fixtures'));
for(const [,file] of read('qa/Review-19.0.md').matchAll(/\]\((evidence\/[^)#]+)\b/g))assert(fs.existsSync('qa/'+file),file);
for(const file of ['Crownvale-19.0.apk','Crownvale-19.0-Android.zip','Crownvale.html','release/android/Crownvale-unsigned.aab']){
 const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 assert(read('qa/checksums190.txt').includes(hash.toUpperCase()+'  '+require('node:path').basename(file)),file);
 if(file.endsWith('.apk')){
  assert(read(folder+'installed.txt').includes('installed digest '+hash));
  assert(read(folder+'package.txt').includes('APK '+hash.toUpperCase()));
 }
}
console.log('PASS 19 pilot records, 260 combined results including 16 final retests, 164 map placements, 80 landmark positions, APK, ZIP, AAB, HTML, evidence and Android installation');
