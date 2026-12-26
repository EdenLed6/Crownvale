'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path');
const read=f=>fs.readFileSync(f,'utf8').trim(),data=f=>JSON.parse(read('qa/release14/'+f));
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').toUpperCase();
const stage=process.argv[2];
const apk=hash('Crownvale.apk');
for(const name of ['release/android/Crownvale.apk',path.join(stage,'packaged.apk'),path.join(stage,'../device-final.apk')])assert.equal(hash(name),apk,name);
assert.equal(apk,read('qa/installed14.log'));
for(const line of read('qa/delivery14.log').split(/\r?\n/)){
 const [,digest,file]=line.match(/^([0-9A-F]{64}) (.+)$/);assert.equal(hash(file),digest,file);
 if(file.endsWith('.apk'))assert.equal(digest,apk);
}
const inventory=data('rights14-inventory.json');
assert.deepEqual(inventory.unmatchedTracks,['seasonair.mp3']);
assert.equal(hash('web/seasonair.mp3'),'B47301314F828794DD36970F23AF28085B046E6A2FDD7F9783E8620450C2E3E0');
assert.equal(inventory.counts.likelyMatches,15);
assert.equal(inventory.inventory.length,184);
assert.deepEqual(inventory.inventory.map(x=>x.file).sort(),fs.readdirSync('web').sort());
for(const x of inventory.inventory){
 for(const dir of ['web',path.join(stage,'web')])assert.equal(hash(path.join(dir,x.file)),x.sha256.toUpperCase(),x.file);
}
const runs=read('qa/checks14.csv').split(/\r?\n/).slice(1).map(s=>s.split(','));
const expected=[...new Set([...read('verify.ps1').matchAll(/'tests\/([\w-]+)\.cjs'/g)].map(x=>x[1]))];
assert.equal(expected.length,209);
assert.deepEqual(expected.sort(),runs.map(r=>r[0]).sort());
for(const [name,status,file] of runs){
 assert.equal(status,'PASS',name);
 assert(read('qa/release14/'+file).includes('PASS '+name+' '),name);
 assert.equal(hash('tests/'+name+'.cjs'),hash(path.join(stage,'tests',name+'.cjs')),name);
}
const soak=JSON.parse(read('qa/release14/soak14.log').split('\n').at(-1));
assert.equal(soak.rounds,180);assert.deepEqual(soak.errors,[]);assert.deepEqual(soak.first,soak.last);
assert.equal(data('audio14.log').loaded,16);
assert(read('qa/release14/isolated14.log').includes('PASS mobile rendering budget'));
console.log('PASS 209 test bodies and results, 184 assets, APK, device, ZIP digest, audio and 180 render cycles');
console.log('APK',apk);
