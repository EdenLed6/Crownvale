'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const apk=hash('Crownvale-13.0.apk'),stage=process.argv[2];
assert.equal(apk,fs.readFileSync('qa/installed13.log','utf8').trim().split(/\s/)[0]);
assert.equal(apk,hash('release/android/Crownvale.apk'));
const assets=JSON.parse(fs.readFileSync('qa/rights13-inventory.json','utf8'));
assert.deepEqual(assets.unmatchedTracks,['seasonair.mp3']);
assert.equal(assets.counts.likelyMatches,15);
assert.equal(assets.inventory.length,174);
for(const x of assets.inventory){
 assert.equal(hash('web/'+x.file),x.sha256,x.file);
 assert.equal(hash(stage+'/'+x.file),x.sha256,x.file);
}
const bed=hash('web/seasonair.mp3');
assert.equal(bed,'b47301314f828794dd36970f23af28085b046e6a2fdd7f9783e8620450c2e3e0');
const checks=fs.readFileSync('qa/checks13.csv','utf8').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
assert.equal(checks.length,200);assert.equal(new Set(checks.map(r=>r[0])).size,200);
for(const [name,status,log] of checks){
 assert.equal(status,'PASS',name);assert(fs.readFileSync('qa/'+log,'utf8').includes('PASS '+name+' '),name);
}
const rows=fs.readFileSync('qa/walk13.jsonl','utf8').trim().split(/\r?\n/).map(JSON.parse);
assert(rows.length&&rows.every(s=>s.storageOK));
const stats={};
for(const r of rows)for(const [area,s] of Object.entries(r.scenes)){
 const v=stats[area]??={gaps:0,over100ms:0,peak:0,audible:0};
 v.gaps+=s.n;v.over100ms+=s.stalls;v.peak=Math.max(v.peak,s.peak);v.audible+=s.heard;
}
console.log('PASS',checks.length,'checks and logs, device and package match, 174 web assets, weather source digest');
console.log('Scripted samples',rows.length,'seconds',Math.round(rows.reduce((a,r)=>a+r.duration,0)/1000),'inputs',rows.reduce((a,r)=>a+r.input,0),stats);
