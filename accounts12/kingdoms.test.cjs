'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const path=require('node:path');
const fs=require('node:fs');
const os=require('node:os');
const {openKingdoms}=require('./kingdoms.cjs');

const a=Symbol(),b=Symbol(),other=Symbol(),stale=Symbol(),revoked=Symbol();
const identity=key=>[a,b,stale].includes(key)?{subject:'A',recent:key!==stale}:key===other?{subject:'B',recent:true}:null;
const snapshot=n=>JSON.stringify({chapter:n});
const valid=text=>[0,1,2,3,4,5].some(i=>snapshot(i)===text);
const push=(s,slot,request,base,n,key=a)=>s.push(key,{slot,request,base,data:snapshot(n)});
function setup(t,options={}){
 const s=openKingdoms({identity,acceptsSave:valid,...options});
 if(t.databases)t.databases.push(s);
 else t.after(()=>s.close());
 const slot=s.enroll(a,true);
 return {s,slot};
}
function temporary(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cv-sync-'));
 t.databases=[];
 t.after(()=>{
  for(const s of t.databases)s.close();
  fs.unlinkSync(path.join(dir,'pilot.db'));
  fs.rmdirSync(dir);
 });
 return path.join(dir,'pilot.db');
}

test('Opt-in enrollment, duplicate setup and two distinct guest kingdoms',async t=>{
 const {s,slot}=setup(t);
 assert.throws(()=>s.enroll(other,false),/Consent/);
 assert.throws(()=>s.enroll(stale,true),/Reauthenticate/);
 assert.equal(s.enroll(b,true),slot);
 assert.equal(s.read(a,slot).version,null);
 assert.equal((await push(s,slot,'device1',0,0)).head,1);
 assert.equal((await push(s,slot,'same',0,0,b)).status,'unchanged');
 assert.equal((await push(s,slot,'device2',0,1,b)).status,'conflict');
 const {versions}=JSON.parse(s.exportData(a,slot));
 assert.deepEqual(versions.map(v=>v.data),[snapshot(0),snapshot(1)]);
 assert.equal(s.read(b,slot).head,1);
});

test('Parallel devices, one head, explicit compare again, both retained, replayed decisions and restoration',async t=>{
 const {s,slot}=setup(t);
 await push(s,slot,'guest',0,0);
 const results=await Promise.all([push(s,slot,'one',1,1),push(s,slot,'two',1,2,b)]);
 assert.deepEqual(results.map(r=>r.status).sort(),['conflict','published']);
 const loser=s.read(a,slot,3).version.data;
 const winner=s.read(a,slot).version.data;
 assert.notEqual(loser,winner);
 assert.deepEqual(s.read(a,slot).pending,[3]);
 await assert.rejects(push(s,slot,'pending',3,3),/Resolve pending/);
 await push(s,slot,'third',2,3);
 const choice={slot,request:'decision',head:2,target:3,choice:'keep-candidate'};
 await assert.rejects(s.choose(b,choice),/Cloud changed/);
 choice.head=4;
 assert.equal((await s.choose(b,choice)).head,5);
 assert.equal((await s.choose(b,choice)).replayed,true);
 assert.equal(s.read(a,slot).version.data,loser);
 assert.deepEqual(s.read(b,slot).pending,[]);
 await assert.rejects(s.choose(a,{...choice,request:'other',head:5}),/already resolved/);
 await s.choose(a,{slot,request:'undo',head:5,target:2,choice:'restore'});
 assert.equal(s.read(b,slot).version.data,winner);
 assert.equal(s.read(a,slot,4).version.data,snapshot(3));
 assert.equal(s.read(a,slot,5).version.data,loser);
});

test('Choose the cloud, keep the archived fork, reject stale restore and stale decision after approval',async t=>{
 const {s,slot}=setup(t);
 await push(s,slot,'old',0,1);
 await push(s,slot,'new',0,2,b);
 const request={slot,request:'choice',head:1,target:2,choice:'keep-cloud'};
 await assert.rejects(s.choose(stale,request),/Reauthenticate/);
 await assert.rejects(s.choose(b,{...request,choice:'restore'}),/archived/);
 assert.equal((await s.choose(b,request)).status,'retained');
 assert.deepEqual(s.read(a,slot).pending,[]);
 assert.equal(s.read(a,slot).version.data,snapshot(1));
 await push(s,slot,'updated',1,3);
 await assert.rejects(s.choose(a,{...request,request:'restore',choice:'restore'}),/Cloud changed/);
 assert.equal(s.read(a,slot,2).version.data,snapshot(2));
});

test('Lost acknowledgement followed by another commit and process restart',async t=>{
 const filename=temporary(t);
 const first=openKingdoms({filename,identity,acceptsSave:valid});
 const slot=first.enroll(a,true);
 try{
  await push(first,slot,'repeat',0,1);
  await push(first,slot,'later',1,2,b);
 }finally{first.close()}
 const {s}=setup(t,{filename});
 assert.equal((await push(s,slot,'repeat',0,1)).replayed,true);
 assert.equal(s.read(a,slot).head,2);
 await assert.rejects(push(s,slot,'repeat',0,2),/Request ID reused/);
 assert.equal(JSON.parse(s.exportData(b,slot)).versions.length,2);
});

test('Account isolation, stale authorization, export, deletion, and delayed writes after new enrollment',async t=>{
 const filename=temporary(t);
 const {s,slot}=setup(t,{filename});
 const second=s.enroll(other,true);
 await push(s,slot,'known',0,1);
 await push(s,second,'known',0,2,other);
 assert.throws(()=>s.read(other,slot),/unavailable/);
 assert.throws(()=>s.read({subject:'A'},slot),/Sign in/);
 assert.throws(()=>s.read(revoked,slot),/Sign in/);
 await assert.rejects(push(s,slot,'try',1,3,other),/unavailable/);
 await assert.rejects(s.choose(other,{slot,request:'try',head:1,target:1,choice:'restore'}),/unavailable/);
 assert.throws(()=>s.exportData(other,slot),/unavailable/);
 assert.throws(()=>s.exportData(stale,slot),/Reauthenticate/);
 assert.throws(()=>s.erase(a,{slot,confirmed:false}),/Confirm/);
 assert.throws(()=>s.erase(stale,{slot,confirmed:true}),/Reauthenticate/);
 assert.equal(s.erase(other,{slot,confirmed:true}).removed,false);
 const exported=JSON.parse(s.exportData(b,slot));
 assert.deepEqual(exported.versions.map(v=>v.data),[snapshot(1)]);
 assert.equal(s.erase(a,{slot,confirmed:true}).removed,true);
 assert.equal(s.erase(a,{slot,confirmed:true}).removed,false);
 const db=new DatabaseSync(filename,{readOnly:true});
 try{
  for(const table of ['accounts','versions','receipts']){
   assert.equal(db.prepare('SELECT count(*) AS n FROM '+table+' WHERE slot=?').get(slot).n,0);
  }
 }finally{db.close()}
 assert.notEqual(s.enroll(b,true),slot);
 await assert.rejects(push(s,slot,'delayed',0,3),/unavailable/);
 assert.equal(s.read(other,second).version.data,snapshot(2));
});

test('Two connections race while the client validates a snapshot',async t=>{
 const filename=temporary(t);
 let release;
 const gate=new Promise(resolve=>{release=resolve});
 const {s,slot}=setup(t,{filename,acceptsSave:async data=>{await gate;return valid(data)}});
 const {s:another}=setup(t,{filename});
 const waiting=push(s,slot,'waiting',0,0);
 await push(another,slot,'other',0,1,b);
 release();
 assert.equal((await waiting).status,'conflict');
 assert.equal(s.read(a,slot).version.data,snapshot(1));
 assert.equal(s.read(a,slot,2).version.data,snapshot(0));
});

test('Deleting the account while preflight is pending prevents re-creation',async t=>{
 let release;
 const gate=new Promise(resolve=>{release=resolve});
 const {s,slot}=setup(t,{acceptsSave:()=>gate});
 const waiting=push(s,slot,'waiting',0,0);
 s.erase(a,{slot,confirmed:true});
 release(true);
 await assert.rejects(waiting,/unavailable/);
});

test('Reject malformed data, unsupported bodies, invalid bases and invalid request IDs',async t=>{
 const {s,slot}=setup(t);
 for(const data of [null,'','x'.repeat(1800001),'\u0000','\ud800']){
  await assert.rejects(s.push(a,{slot,request:'invalid',base:0,data}),/Invalid save envelope/);
 }
 await assert.rejects(s.push(a,{slot,request:'bad',base:0,data:'{}'}),/Unsupported kingdom/);
 await assert.rejects(push(s,slot,'bad',-1,2),/Invalid base/);
 await assert.rejects(push(s,slot,'bad',23,2),/unavailable/);
 await assert.rejects(push(s,slot,'',0,1),/Invalid request/);
 assert.deepEqual(JSON.parse(s.exportData(a,slot)).versions,[]);
});

test('A receipt write failure also rolls back the revision and account pointer',async t=>{
 const filename=temporary(t);
 const {s,slot}=setup(t,{filename});
 const db=new DatabaseSync(filename);
 try{
  db.exec("CREATE TRIGGER fail_receipt BEFORE INSERT ON receipts BEGIN SELECT RAISE(ABORT,'QA failure'); END");
  await assert.rejects(push(s,slot,'retry',0,1),/QA failure/);
  assert.equal(s.read(a,slot).head,0);
  assert.equal(JSON.parse(s.exportData(a,slot)).versions.length,0);
  db.exec('DROP TRIGGER fail_receipt');
 }finally{db.close()}
 assert.equal((await push(s,slot,'retry',0,1)).head,1);
});

test('A revoked session cannot commit a delayed upload after preflight',async t=>{
 let active=true,release;
 const gate=new Promise(resolve=>{release=resolve});
 const {s,slot}=setup(t,{identity:key=>active?identity(key):null,acceptsSave:()=>gate});
 const waiting=push(s,slot,'waiting',0,0);
 active=false;
 release(true);
 await assert.rejects(waiting,/Sign in/);
 active=true;
 assert.equal(s.read(a,slot).version,null);
});

test('Equal save text from a stale device creates no extra reward or conflict',async t=>{
 const {s,slot}=setup(t);
 await push(s,slot,'one',0,0);
 await push(s,slot,'two',1,1);
 assert.equal((await push(s,slot,'three',1,1,b)).status,'unchanged');
 assert.equal(JSON.parse(s.exportData(a,slot)).versions.length,2);
 assert.deepEqual(s.read(a,slot).pending,[]);
});

test('Envelope can carry a well-formed multilingual string at the game size ceiling',async t=>{
 const text=JSON.stringify({x:'א'.repeat(1800000-8)});
 assert.equal(text.length,1800000);
 assert(Buffer.byteLength(text)>1048576);
 const {s,slot}=setup(t,{acceptsSave:data=>data===text});
 await s.push(a,{slot,request:'max',base:0,data:text});
 assert.equal(s.read(a,slot).version.data,text);
 await assert.rejects(s.push(a,{slot,request:'over',base:1,data:text+' '}),/Invalid save envelope/);
});
