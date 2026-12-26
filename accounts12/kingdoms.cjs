'use strict';
// Local model of the trusted service. The host supplies identity and schema checks.
const {DatabaseSync}=require('node:sqlite');
const {randomUUID,createHash}=require('node:crypto');

function requireThat(ok,message){
 if(!ok)throw new Error(message);
}
const positive=n=>Number.isSafeInteger(n)&&n>0;
const label=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,128}$/.test(s);
function openKingdoms({filename=':memory:',identity,acceptsSave}){
 requireThat(typeof identity==='function'&&typeof acceptsSave==='function','Adapters required');
 const db=new DatabaseSync(filename);
 db.exec(`
  PRAGMA foreign_keys=ON;
  PRAGMA secure_delete=ON;
  CREATE TABLE IF NOT EXISTS accounts(
   subject TEXT PRIMARY KEY, slot TEXT UNIQUE NOT NULL,
   head INTEGER NOT NULL DEFAULT 0, newest INTEGER NOT NULL DEFAULT 0
  ) STRICT;
  CREATE TABLE IF NOT EXISTS versions(
   slot TEXT NOT NULL REFERENCES accounts(slot) ON DELETE CASCADE,
   id INTEGER NOT NULL, parent INTEGER NOT NULL, source INTEGER,
   pending INTEGER NOT NULL, data TEXT NOT NULL, PRIMARY KEY(slot,id)
  ) STRICT;
  CREATE TABLE IF NOT EXISTS receipts(
   slot TEXT NOT NULL REFERENCES accounts(slot) ON DELETE CASCADE,
   request TEXT NOT NULL, fingerprint TEXT NOT NULL, reply TEXT NOT NULL,
   PRIMARY KEY(slot,request)
  ) STRICT;
 `);
 const one=(sql,...args)=>db.prepare(sql).get(...args);
 const run=(sql,...args)=>db.prepare(sql).run(...args);
 function atomic(work){
  db.exec('BEGIN IMMEDIATE');
  try{
   const result=work();
   db.exec('COMMIT');
   return result;
  }catch(err){
   if(db.isTransaction)db.exec('ROLLBACK');
   throw err;
  }
 }
 function owner(session,sensitive=false){
  const principal=identity(session);
  requireThat(label(principal?.subject),'Sign in required');
  if(sensitive)requireThat(principal.recent===true,'Reauthenticate');
  return principal.subject;
 }
 function account(session,slot,sensitive=false){
  const a=one('SELECT * FROM accounts WHERE subject=?',owner(session,sensitive));
  requireThat(a&&a.slot===slot,'Account unavailable');
  return a;
 }
 function version(a,id){
  requireThat(positive(id),'Invalid revision');
  const row=one('SELECT id,parent,source,pending,data FROM versions WHERE slot=? AND id=?',a.slot,id);
  requireThat(row,'Revision unavailable');
  return {...row};
 }
 function append(a,parent,data,pending,source=null){
  const id=a.newest+1,head=pending?a.head:id;
  run('INSERT INTO versions VALUES(?,?,?,?,?,?)',a.slot,id,parent,source,Number(pending),data);
  run('UPDATE accounts SET head=?, newest=? WHERE slot=?',head,id,a.slot);
  return {head,revision:id,status:pending?'conflict':'published'};
 }
 function once(a,request,fields,apply){
  requireThat(label(request),'Invalid request');
  const fingerprint=createHash('sha256').update(JSON.stringify(fields)).digest('hex');
  const prior=one('SELECT * FROM receipts WHERE slot=? AND request=?',a.slot,request);
  if(prior){
   requireThat(prior.fingerprint===fingerprint,'Request ID reused');
   return {...JSON.parse(prior.reply),replayed:true};
  }
  const result=apply();
  run('INSERT INTO receipts VALUES(?,?,?,?)',a.slot,request,fingerprint,JSON.stringify(result));
  return result;
 }
 async function validate(data){
  requireThat(typeof data==='string'&&data.length>0&&data.length<=1800000&&data.isWellFormed()&&!data.includes('\0'),'Invalid save envelope');
  requireThat(await acceptsSave(data)===true,'Unsupported kingdom');
 }
 return {
  close:()=>db.close(),
  enroll(session,consent){
   return atomic(()=>{
    const subject=owner(session,true);
    requireThat(consent===true,'Consent required');
    run('INSERT INTO accounts(subject,slot) VALUES(?,?) ON CONFLICT(subject) DO NOTHING',subject,randomUUID());
    return one('SELECT slot FROM accounts WHERE subject=?',subject).slot;
   });
  },
  read(session,slot,id){
   return atomic(()=>{
    const a=account(session,slot);
    const pending=db.prepare('SELECT id FROM versions WHERE slot=? AND pending=1 ORDER BY id').all(slot).map(r=>r.id);
    const selected=id===undefined?a.head:id;
    return {head:a.head,pending,version:id===undefined&&!a.head?null:version(a,selected)};
   });
  },
  async push(session,{slot,request,base,data}){
   account(session,slot);
   requireThat(base===0||positive(base),'Invalid base');
   await validate(data);
   return atomic(()=>{
    const a=account(session,slot);
    return once(a,request,['push',base,data],()=>{
     if(base)requireThat(!version(a,base).pending,'Resolve pending save first');
     if(a.head&&version(a,a.head).data===data)return {status:'unchanged',head:a.head};
     return append(a,base,data,a.head!==base);
    });
   });
  },
  async choose(session,{slot,request,head,target,choice}){
   requireThat(positive(head)&&['keep-cloud','keep-candidate','restore'].includes(choice),'Invalid choice');
   const original=version(account(session,slot,true),target);
   if(choice!=='keep-cloud')await validate(original.data);
   return atomic(()=>{
    const a=account(session,slot,true);
    return once(a,request,['choose',head,target,choice],()=>{
     requireThat(a.head===head,'Cloud changed. Compare again');
     const row=version(a,target);
     if(choice==='restore')requireThat(!row.pending&&target!==head,'Choose an archived version');
     else{
      requireThat(row.pending,'Conflict already resolved');
      run('UPDATE versions SET pending=0 WHERE slot=? AND id=?',slot,target);
      if(choice==='keep-cloud')return {status:'retained',head};
     }
     return append(a,head,row.data,false,target);
    });
   });
  },
  exportData(session,slot){
   return atomic(()=>{
    const a=account(session,slot,true);
    const versions=db.prepare('SELECT id,parent,source,pending,data FROM versions WHERE slot=? ORDER BY id').all(slot);
    return JSON.stringify({format:1,head:a.head,versions});
   });
  },
  erase(session,{slot,confirmed}){
   return atomic(()=>{
    const subject=owner(session,true);
    requireThat(confirmed===true,'Confirm deletion');
    return {removed:run('DELETE FROM accounts WHERE slot=? AND subject=?',slot,subject).changes===1};
   });
  }
 };
}
module.exports={openKingdoms};
