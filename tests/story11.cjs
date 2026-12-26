'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const result=await p.evaluate(()=>{
  const need=(v,m)=>{if(!v)throw Error(m)};
  const random=Math.random;let count=0;
  try{
   need(typeof taleAct11==='function','missing investigations');
   const regions=new Set(chronicles9.map(a=>a[0]));
   need(!tales11.some(a=>regions.has(a[0])),'repeated story name');
   need(new Set(tales11.flatMap((a,i)=>[benefit11(1,i),benefit11(2,i)])).size>=8,'regional services repeat');
   for(let i=0;i<20;i++)for(let tier=1;tier<=5;tier++)for(let seed=1;seed<=3;seed++){
    const side=seed%2+1;
    Math.random=()=>seed*.171+tier*.02;
    const s=fresh();s.chapter=10;s.sound=false;
    startExpanse(s,i,tier);
    const j=s.journey,a=j.tale11,m=tales11[i][1],id=[i,tier,seed].join('/');
    const verify=()=>need(checkSave(JSON.parse(JSON.stringify(s))),id+' invalid save '+JSON.stringify(a));
    need(a&&a.cells.length===4,id+' missing placements');
    const d=fieldFlood(j.grid,fieldCell(j.x,j.z)).dist;
    need(a.cells.every(k=>d[k]>=0&&!j.hazards.includes(k)),id+' inaccessible');
    need(d[a.cells[0]]<=5,id+' start too far '+d[a.cells[0]]);
    const at=k=>{
     const target=a.cells[k];
     if(seed!==1||tier!==1)return Object.assign(j,fieldPoint(target));
     const distances=fieldFlood(j.grid,target).dist;
     let here=fieldCell(j.x,j.z);
     while(here!==target){
      const next=adj23(here).find(n=>distances[n]===distances[here]-1);
      need(next!=null,'missing walk path');
      const p=fieldPoint(next);
      const previous=state;state=s;
      try{
       for(let tick=0;tick<15&&dist(j,p)>.01;tick++)expanseMove(j,p.x-j.x,p.z-j.z,.225);
      }finally{state=previous}
      need(dist(j,p)<.01,id+' collision on way to '+k);
      here=next;
     }
    };
    const act=k=>{
     at(k);
     need(taleNearby11(s,j)?.k===k,id+' hidden interaction '+k);
     need(taleAct11(s,k),id+' failed '+k+' '+JSON.stringify(a));verify();
    };
    verify();
    const old=structuredClone(s);delete old.journey.tale11;
    need(checkSave(old),'legacy save');
    old.journey.tale11={...a,cells:[-1,1,2,3]};
    need(!checkSave(old),'malformed site');
    need(!taleAct11(s,2),'premature evidence');
    act(0);
    need(!taleAct11(s,0),'double accept');
    at(1);j.road={};need(!taleAct11(s,1),'road interaction');delete j.road;
    if(m===0){act(seed===1?2:1);act(seed===1?1:2)}
    if(m===1){
     at(1);j.clock=0;need(!taleAct11(s,1),'wrong beat');
     j.clock=4;act(1);j.clock=0;act(2);
    }
    if(m===2){
     act(1);j.hp--;at(2);need(!taleAct11(s,2),'damaged cargo');
     act(1);act(2);
    }
    if(m===3){
     act(1);at(2);need(!taleAct11(s,2),'no kill');j.kills++;act(2);
    }
    if(m===4){
     const order=taleOrder11(j);
     at(3-order[0]);need(!taleAct11(s,3-order[0]),'wrong rune advanced');
     for(const k of order)act(k);
    }
    const xp=s.xp;
    at(3);need(!taleAct11(s,3),'implicit verdict');
    need(taleAct11(s,3,side)&&s.xp===xp+30,'verdict');
    need(!taleAct11(s,3,3-side)&&s.xp===xp+30,'duplicate reward');
    verify();
    s.journey=null;startExpanse(s,i,tier);
    const v=s.journey;Object.assign(v,fieldPoint(v.tale11.cells[0]));
    v.hp-=24;const hp=v.hp,fog=v.fog.reduce((a,b)=>a+b,0);
    need(taleAct11(s,0),'missing support');
    if(side===1)need(v.hp===hp+20,'healing');
    if(side===1&&service11[i]===1){
     need(v.guard===5&&s.hero,'missing guard');
     heroAdvance(s,5);need(v.guard===0,'guard never expires');
    }
    if(side===2)need(v.fog.reduce((a,b)=>a+b,0)>fog,'scouting did nothing');
    need(!taleAct11(s,0)&&s.xp===xp+30&&checkSave(s),'repeated support');
    count++;
   }
   return count;
  }finally{Math.random=random}
 });
 assert.equal(result,300);assert.deepEqual(errors,[]);
 console.log('PASS',result,'investigation routes, five mechanics, two lasting verdicts, save safety, malformed data and duplicate protection');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

