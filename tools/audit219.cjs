'use strict';
// Check the packaged Lantern Road playtest evidence from the repository root.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const folder='qa/evidence/21.9/';
function verifyList(file,round){
 const [header,...rows]=read(file).trimEnd().split(/\r?\n/);
 assert.equal(header,'"Test","Result","Log"');
 const tests=new Set();
 for(const line of rows){
  const [,name,result,log]=line.match(/^"([\w-]+)","(PASS|FAIL)","(evidence\/21\.9\/[abc]-(?:run|retry)91-[0-4]\.log\.txt)"$/);
  const expected=({a:['menus25','arms209','perf174','world23'],b:['city151'],c:[]})[round].includes(name)?'FAIL':'PASS';
  assert.equal(result,expected,name);
  assert(log.startsWith('evidence/21.9/'+round+'-'));
  const text=read('qa/'+log);
  assert(text.includes('BEGIN '+name+' 20')&&text.includes('\n'+result+' '+name+' 20'),name);
  assert(!tests.has(name),name);
  tests.add(name);
 }
 assert(tests.has('atlas175'));
 return tests;
}
const pilot=verifyList(folder+'a.csv','a'),full=verifyList(folder+'b.csv','b'),fixed=verifyList(folder+'c.csv','c');
const published=read('qa/checks219.csv').trimEnd().split(/\r?\n/).slice(1);
const merged=new Map();
for(const file of ['b.csv','c.csv'])for(const line of read(folder+file).trimEnd().split(/\r?\n/).slice(1)){
 merged.set(line.split(',')[0],line);
}
assert.deepEqual(published.sort(),[...merged.values()].sort());
assert(published.every(line=>line.includes('"PASS"')));
for(const key of ['legend219','guild219','places219','court219','score219','menus25','arms209','perf174','world23'])assert(pilot.has(key),key);
assert.deepEqual(fixed,new Set('city151 places219 court219 score219 guild219 legend219 atlas175 atlas179 trips17 journal161 hall21 kingdom9 menus25 world23 arms209 perf174 crown209 voyages209 city209 sound189 hud28 return21 combat190 chronicle190 citizens190 vale189 vale190 life179 town179 field151 combat151 mobile'.split(' ')));
for(const key of fixed)assert(full.has(key),key);
assert.equal(pilot.size,19);assert.equal(full.size,270);
assert.deepEqual(full,new Set([...read('verify.ps1').matchAll(/'tests\/([\w-]+)\.cjs'/g)].map(m=>m[1])));
for(const t of ['render1810','continuity1810','probe1810','defense1810','relief1810','mobile','vale190','combat190','citizens190','chronicle190'])assert(full.has(t),t);
assert(read(folder+'landmarks.txt').includes('PASS 80 landmark touch positions'));
assert(read(folder+'listen.txt').includes('PASS two complete natural tracks'));
assert(read(folder+'meter.txt').includes('Audio failures []'));
assert(read(folder+'walk.txt').includes('PASS Touch walk, safe return'));
assert(read(folder+'diversity.txt').includes('PASS 240 optional recommendations'));
assert(!fs.existsSync('web/timber.mp3'));
assert(fs.statSync('art/audio/Saltwind.wav').size>1000000);
assert(fs.statSync('web/saltwind.mp3').size>100000);
for(const [file,token] of Object.entries({'accounts':'pass 12','roundtrip':'restored original','ios':'PASS iOS source assets','apple':'PASS Swift grammar','installed':'Matching crash buffer lines 0'}))assert(read(folder+file+'.txt').includes(token),file);
for(const part of ['court','places','guild','legend'])for(const ext of ['css','js']){
 const name=part+'219.'+ext;
 assert.equal(read('web/'+name).trim(),read('ios/GameWeb/'+name).trim(),name);
}
assert(read(folder+'final-siege.txt').includes('PASS 36 level 12 Expert simulations'));
assert(read(folder+'package.txt').includes('253 APK assets'));
assert(read(folder+'installed.txt').includes('Final Android installed digest '+read('qa/checksums219.txt').slice(0,64).toLowerCase()));
assert(read(folder+'linked.txt').includes('1095 save validations'));
assert(read(folder+'timed.txt').includes('PASS offline timed sawmill'));
for(const key of pilot)assert(full.has(key),key);
assert(read(folder+'route-matrix.txt').includes('PASS 164 real route fixtures'));
for(const [,file] of ['Review-21.9','places219','legend219','guild219'].map(name=>read('qa/'+name+'.md')).join('\n').matchAll(/\]\((evidence\/[^)#]+)\b/g))assert(fs.existsSync('qa/'+file),file);
for(const file of ['Crownvale-21.9.apk','Crownvale-21.9-Android.zip','Crownvale.html','release/android/Crownvale-unsigned.aab']){
 const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 assert(read('qa/checksums219.txt').includes(hash.toUpperCase()+'  '+require('node:path').basename(file)),file);
 if(file.endsWith('.apk')){
  assert(read(folder+'installed.txt').includes('installed digest '+hash));
  assert(read(folder+'package.txt').includes('APK '+hash.toUpperCase()));
 }
}
console.log('PASS 19 pilot records, 270 combined results including 32 final retests, 164 map placements, 80 landmark positions, APK, ZIP, AAB, HTML, evidence and Android installation');
