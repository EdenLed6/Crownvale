'use strict';
// Check the packaged usability playtest evidence from the repository root.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const folder='qa/evidence/25.0/';
function verifyList(file,round){
 const [header,...rows]=read(file).trimEnd().split(/\r?\n/);
 assert.equal(header,'"Test","Result","Log"');
 const tests=new Set();
 for(const line of rows){
  const [,name,result,log]=line.match(/^"([\w-]+)","(PASS|FAIL)","(evidence\/25\.0\/(?:[abc]|trial)-(?:run|retry)91-[0-4]\.log\.txt)"$/);
  const expected=round==='a'&&['kingdom9','menus25','hall21'].includes(name)?'FAIL':'PASS';
  assert.equal(result,expected,name);
  assert(log.startsWith('evidence/25.0/'+round+'-'));
  const text=read('qa/'+log);
  assert(text.includes('BEGIN '+name+' 20')&&text.includes('\n'+result+' '+name+' 20'),name);
  assert(!tests.has(name),name);
  tests.add(name);
 }
 assert(tests.has(round==='trial'?'menus25':'atlas175'));
 return tests;
}
const pilot=verifyList(folder+'a.csv','a'),preliminary=verifyList(folder+'b.csv','b'),full=verifyList(folder+'c.csv','c');
assert.deepEqual(preliminary,full);
const published=read('qa/checks250.csv').trimEnd().split(/\r?\n/).slice(1);
const merged=new Map();
for(const file of ['c.csv'])for(const line of read(folder+file).trimEnd().split(/\r?\n/).slice(1)){
 merged.set(line.split(',')[0],line);
}
assert.deepEqual(published.sort(),[...merged.values()].sort());
assert(published.every(line=>line.includes('"PASS"')));
const trial=verifyList(folder+'trial.csv','trial');
assert.deepEqual(trial,new Set('hall21 kingdom9 menus25 city250 work250 crown209 hall14 town239 work240'.split(' ')));
assert.deepEqual(pilot,new Set('city250 guard250 field250 work250 work240 work229 work239 town239 kingdom91 crown209 craft31 hero15-ui hall14 hall21 city240 architecture kingdom9 world91 economy10 realm-ui roundtrip10 atlas175 work11-ui access43 guard240 guard239 combat42 perf174 town229 regalia13 menus25 city27 opening17 guild219 court219 workforce161'.split(' ')));
assert.equal(pilot.size,36);assert.equal(full.size,286);
assert(read(folder+'capital.txt').includes('PASS 108 buildings'));
assert(read(folder+'installed.txt').includes('ANR count 1'));
assert(read(folder+'bench.txt').includes('PASS mobile rendering budget'));
assert(read(folder+'input.txt').includes('PASS keyboard'));
assert(read(folder+'clarity.txt').includes('PASS pinned late-game layouts'));
assert.deepEqual(full,new Set([...read('verify.ps1').matchAll(/'tests\/([\w-]+)\.cjs'/g)].map(m=>m[1])));
for(const t of ['render1810','continuity1810','probe1810','defense1810','relief1810','mobile','vale190','combat190','citizens190','chronicle190'])assert(full.has(t),t);
assert(read(folder+'landmarks.txt').includes('PASS 80 landmark touch positions'));
assert(read(folder+'listen.txt').includes('PASS two complete natural tracks'));
assert(read(folder+'meter.txt').includes('Audio failures []'));
assert(read(folder+'walk.txt').includes('PASS Touch walk, safe return'));
assert(read(folder+'diversity.txt').includes('PASS 240 optional recommendations'));
assert(read(folder+'fieldwork.txt').includes('PASS Baker, sawyer and mason'));
assert(!fs.existsSync('web/timber.mp3'));
assert(read(folder+'defense.txt').includes('PASS 48 siege replays'));
assert(fs.statSync('web/saltwind.mp3').size>100000);
for(const [file,token] of Object.entries({'accounts':'pass 12','roundtrip':'restored original','ios':'PASS iOS source assets','apple':'PASS Swift grammar','installed':'Matching crash buffer lines 0'}))assert(read(folder+file+'.txt').includes(token),file);
for(const part of ['work','guard','city','field'])for(const ext of ['css','js']){
 const name=part+'250.'+ext;
 assert.equal(read('web/'+name).trim(),read('ios/GameWeb/'+name).trim(),name);
}
assert(read(folder+'siege.txt').includes('PASS 36 level 12 Expert simulations'));
assert(read(folder+'package.txt').includes('285 APK assets'));
assert(read(folder+'installed.txt').includes('Final Android installed digest '+read('qa/checksums250.txt').slice(0,64).toLowerCase()));
assert(read(folder+'linked.txt').includes('1095 save validations'));
assert(read(folder+'timed.txt').includes('PASS offline timed sawmill'));
for(const key of pilot)assert(full.has(key),key);
assert(read(folder+'route-matrix.txt').includes('PASS 164 real route fixtures'));
for(const [,file] of ['Review-25.0','work250','guard250','field250'].map(name=>read('qa/'+name+'.md')).join('\n').matchAll(/\]\((evidence\/[^)#]+)\b/g))assert(fs.existsSync('qa/'+file),file);
for(const file of ['Crownvale-25.0.apk','Crownvale-25.0-Android.zip','Crownvale.html','release/android/Crownvale-unsigned.aab']){
 const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 assert(read('qa/checksums250.txt').includes(hash.toUpperCase()+'  '+require('node:path').basename(file)),file);
 if(file.endsWith('.apk')){
  for(const path of ['Crownvale.apk','release/android/Crownvale.apk']){
   assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex'),hash,path);
  }
  assert(read(folder+'installed.txt').includes('installed digest '+hash));
  assert(read(folder+'package.txt').includes('APK '+hash.toUpperCase()));
 }
}
console.log('PASS 36 pilot records, 9 focused retests, 286 preliminary checks, 286 final APK checks, 164 map placements, 80 landmark positions, APK, ZIP, AAB, HTML, evidence and Android installation');
