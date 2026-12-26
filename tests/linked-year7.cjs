'use strict';
// Test the interactions of several systems over many saved wins. This is not a clock or an enjoyment model.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const result=await p.evaluate(([combined,nine])=>{
  const need=(x,label)=>{if(!x)throw Error(label)};
  const solution=(i,f)=>{
   const r=riverRule7(i,f),q=[[r.start,[]]],seen=new Set();
   for(const [a,path] of q){
    if(r.done(a))return path;
    for(let k=0;k<r.n;k++){
     const v=r.step(a,k);
     if(v===undefined||seen.has(String(v)))continue;
     seen.add(String(v));q.push([v,path.concat(k)]);
    }
   }
   throw Error('case '+i);
  };
  const strategies=[];
  for(let plan=0;plan<3;plan++){
   let s=fresh();Object.assign(s,{sound:false,chapter:10,gold:10000,food:10000,stone:10000,wood:10000,steel:100,outlands:Array(20).fill(0)});
   s.saga.books.slice(0,11).forEach(a=>Object.assign(a,{story:8,choice:0}));
   for(let i=0;i<3;i++){caseFiles(s)[i].mask=63;resolveCase(s,i,1+plan%2)}
   s.town.push({t:'forge',l:3,x:10,z:-8,at:Date.now()});
   const sign=(op,k=0,i=0)=>realmAction5(s,op,i,k,s.realms5?.seq||0);
   need(wardOrder7(s,0,'start',0),'start orchard');need(wardOrder7(s,0,'route'),'start shipments');
   need(sign('envoy'),'envoy');resolveLiving6(s);need(sign('chart7'),'charter');
   const territory=new Set(),later=new Set(),trade=new Set();
   let cases=0,orders=0,events=0,voyages=0,trainedAt=0,heirs=0;
   if(nine&&plan){
    s.districts=wards7.slice(1);
    for(let i=1;i<5;i++){
     const [,l,x,z]=districts[wards7[i]];
     s.town.push({t:'house',l:1,x,z,at:Date.now()},{t:trades7[i][2][0],l:1,x:x+3,z,at:Date.now()});
     need(wardOrder7(s,i,'start',i),'open trade '+i);
    }
   }
   for(let t=0;t<365;t++){
    const w=s.dominions7;
    if(t%13===0&&cases<24){
     const id=cases++;
     need(riverMove7(s,'begin',id,0),'case start '+id);
     const f=riverFork7(s.mysteries7,id);
     for(const k of solution(id,f))need(riverMove7(s,'play',id,k),'move');
     need(riverMove7(s,'settle',id,1+((plan+id)%2)),'vote');
     if(cases%3===0)need(riverCouncil7(s,cases/3-1,1+plan%2),'debate');
    }
    if(combined){
     need(takePath8(s,(plan+t)%4),'select');
     const p=s.paths8;
     if(t%3===0&&p.ready)need(ship8(s,p.freight%3),'cargo');
     if(s.mysteries7)for(let id=0;id<18;id++){
      if(!bondMove8(s,'take',id,0))continue;
      for(let step=0;step<65;step++){
       const {done,r,v}=bondReplay8(s.mysteries7);
       if(done)break;
       need(bondMove8(s,'move',id,bondHint8(r,v)),'solve letter '+id);
      }
      need(bondMove8(s,'decide',id,1+(id+plan)%2),'letter');
      break;
     }
    }
    if(!wardView7(s,0,0).supply)wardOrder7(s,0,'relief');
    const z=(t*7+plan)%20;
    if(nine){
     if(t%17===0&&!s.trace9?.ruling[z])need(traceCommand9(s,'follow',z),'follow');
     if(t%5===0&&s.trace9?.ruling.some(Boolean)&&s.trace9.relay<0)need(traceCommand9(s,'relay',freshRegion9(s,true)),'relay');
     if(plan)for(let i=1;i<5;i++)if(!wardView7(s,i,i).supply)wardOrder7(s,i,'relief');
     for(let a=0;a<3;a++){
      const c=(a+t)%3;
      if(s.wards7.colonies9?.[c].growth===12){need(inherit9(s,c,(t+plan)%2),'heir');heirs++}
      for(const item of orders9(s,c))if(commission9(s,c,item))voyages++;
     }
    }
    if(t%9===0){
     const failed=s.journey={expanse:z,hp:0,cleared:true};
     const old=JSON.stringify(s.wards7);
     need(!wardReturn7(s,failed,true)&&!dominionReturn7(s,failed,true)&&old===JSON.stringify(s.wards7),'reward on death');s.journey=null;
    }
    const j=s.journey={expanse:z,hp:100,cleared:true};
    if(combined){
     Object.assign(j,{kills:2,wild:'expanse',grid:[1,1,1,1],fog:[1,1,1,0]});
     if(nine){
      Object.assign(j,{tier:2+t%4,kills:3,hp:health(s),found:3,mission8:{step:3},deep6:{delivered:0,sites:[0,1,2]}});
      finishStyle9(s,j,false);
      need(!finishStyle9(s,j,false),'repeat training');
     }
     pathReturn8(s,j,false);need(!pathReturn8(s,j,false),'duplicate path');
    }
    s.outlands[z]++;companionJourney6(s,j,false);need(dominionReturn7(s,j,false)&&wardReturn7(s,j,false),'return');
    need(!dominionReturn7(s,j,false)&&!wardReturn7(s,j,false),'duplicate');
    s.journey=null;
    if(nine){
     const trace=s.trace9;
     if(!trace.ruling[z]&&bitCount9(trace.mask[z])>=2)need(traceCommand9(s,'rule',z,1+plan%2),'vote');
     if(rank9(s,heroWeapon(s))===5&&!trainedAt)trainedAt=t+1;
     if(rank9(s,heroWeapon(s))>0)need(pickStyle9(s,plan%2),'specialty');
    }
    resolveRealms5(s);resolveCompanions6(s);resolveLiving6(s);
    if(t===5||t===11){
     const k=+(t===11);need(masterSmith7(s,k),'smith');
     heroKit(s).wear[k?3:0]=masterId7(0,k);
    }
    const ready=w.path.length===taleAt7(w).count,list=candidates7(w);
    const mercy=plan===0||plan===2&&w.legacy.length%2===0;
    if(w.round<4){
     const k=ready?w.path.at(-1):list[(t+plan)%list.length];
     if(sign(ready?mercy?'mercy7':'iron7':mercy?'sail7':'march7',k))orders++;
    }else{
     const k=t%15,i=t%3;
     if(plan===0?(sign('peace7',(i+1)%3,i)||sign('envoy',0,i)||sign('trade',0,i)):plan===1?(sign('raid7',k)||sign('guard7',k)||sign('scout',0,i)):(sign('route7',k)||sign('guard7',k)))orders++;
    }
    resolveRealms5(s);resolveLiving6(s);
    if(s.living6.event)events++;
    const border=w.hold.join('');
    territory.add(border);if(t>=265)later.add(border);trade.add(w.income);
    if(!checkSave(s))throw Error('invalid combined save '+[plan,t]+' '+[validRealms5,validLiving6,validDominions7,validWards7,heroValid,validMysteries7,validCompanions6,validDomain,validCity42,validSeasons5,validExpeditions6].filter(f=>!f(s)).map(f=>f.name)+' '+JSON.stringify(s.wards7));
    if(t%7===0)s=JSON.parse(JSON.stringify(s));
   }
   need(s.wards7.day===365&&cases===24&&s.dominions7.legacy.length===6&&s.master7.length===2,'unfinished');
   if(combined)need(s.mysteries7.bonds8.choices.every(Boolean)&&s.paths8.freight===122&&s.paths8.points[2]===750,'combined finish');
   if(nine&&plan)need(heirs>0,'no heirs');
   if(nine)need(s.trace9.ruling.every(Boolean)&&trainedAt&&voyages>0,'new progress '+[s.trace9.ruling.filter(Boolean).length,trainedAt,voyages]);
   strategies.push({plan,combined,...nine?{trainedAt,voyages,heirs,rulings:s.trace9.ruling.filter(Boolean).length,couriers:s.trace9.turn}: {},cases,orders,events,territories:territory.size,last100:later.size,incomeBands:trade.size,laws:s.dominions7.legacy,bytes:JSON.stringify(s).length});
  }
  return strategies;
 },[process.argv.includes('--combined8')||process.argv.includes('--combined9'),process.argv.includes('--combined9')]);
 assert.deepEqual(errors,[]);assert.equal(new Set(result.map(x=>String(x.laws))).size,3);
 assert(result.every(x=>x.last100>1),'Stagnant late borders in linked strategies '+JSON.stringify(result));
 console.log('PASS three linked 365-win histories, weekly serialization, 72 cases, 123 deaths, 1095 save validations',JSON.stringify(result));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
