'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Android',viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4200);
  const ev=x=>p.evaluate(x),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev('state.sound=false;worldAtlas()');await tap('quests175');await tap('tales');
  assert.equal(await p.locator('[data-do="tales189:board"]').count(),1,'Missing illustrated series');
  await tap('tales189:board');
  await tap('tales189:read-0');
  assert.match(await p.locator('#modal').innerText(),/heir/i);
  await tap('tales189:pick-0-1');
  await tap('tales189:solve-0-1-0');
  assert(await ev('state.cases189.files[0].miss'));
  await tap('tales189:solve-0-1-1');
  assert(await ev('state.cases189.files[0].route===1&&checkSave(state)'));
  await p.reload();
  assert(await ev('state.cases189.files[0].route===1&&checkSave(state)'));
  const summary=await p.evaluate(()=>{
   const check=(cond,msg)=>{if(!cond)throw Error(msg)};
   const sequences=sagaBooks.map((book,r)=>book.titles.map((_,i)=>sagaJob(state,r,'story',i).objective).join(','));
   check(new Set(sequences).size===12,'Story patterns repeat between books');
   check(cases189.length===24,'Case count');
   const labels=new Set(),seen=new Set(),zones=new Set();
   let paths=0;
   for(const route of [1,2])for(const side of [1,2]){
    const s=fresh();s.chapter=10;s.sound=false;
    check(!file189(s,3),'out-of-order skipped');
    for(let i=0;i<24;i++){
     const file=file189(s,i),held=cases189[i][route+1],answer=held[4];
     check(file,'new lead '+i);
     labels.add(held[2]);zones.add(held[0]);
     seen.add(witness189(i,route-1).n);seen.add(witness189(i,side+1).n);
     check(!payCase189(s,i,side),'premature verdict');
     check(!reason189(s,i,route,(answer+1)%3),'wrong clue');
     check(reason189(s,i,route,answer),'correct clue');
     check(!reason189(s,i,route,answer),'double selection');
     const h=test189(s,file);
     check(startExpanse(s,h.i,h.risk),'launch '+i);
     const j=s.journey;
     check(!test189(s,file,j).met,'unearned '+i);
     check(typeof witnessHint189==='function'&&witnessHint189(s,j)?.startsWith('Case '),'missing live clue '+i);
     j.fog.fill(1);j.found=3;j.kills=4;j.cleared=true;
     check(test189(s,file,j).met,'missed '+i+' '+h.title);
     check(witnessHint189(s,j)==='Evidence · Return alive'&&!witnessHint189(s,{...j,under43:true}),'missing return '+i);
     for(const alt of [{hp:0},{expanse:(h.i+1)%20},{tier:0},{under43:true},{road:{}}])returnTales189(s,{...j,...alt},false);
     returnTales189(s,j,true);check(!file.proof,'wrong route or death');
     returnTales189(s,j,false);check(file.proof,'lost proof '+i);
     s.journey=null;
     if(i%4===3){
      check(!payCase189(s,i,side),'Court must hear evidence first');
      const order=hearings189[i>>2][3];
      check(!present189(s,i,order[1]),'Out of order exhibits');
      for(const n of order){
       check(present189(s,i,n),'Evidence '+i+' '+n);
       check(validTales189(unpackVale(JSON.stringify(s))),'Court import');
      }
     }
     const xp=s.xp,prev=sagaSeals(s,i>>1);
     check(payCase189(s,i,side)&&s.xp>xp&&!payCase189(s,i,side),'double verdict');
     check(sagaSeals(s,i>>1)===prev+1,'missing Saga seal');
     check(checkSave(s),'invalid case save '+i);
     const restored=unpackVale(JSON.stringify(s));
     check(archive189(restored,i).verdict===side,'failed import');
     paths++;
    }
    check(circles189.every((_,d)=>circleEnding189(s,d))&&taleEnding189(s).includes('6/6'),'missing epilogue');
    check(!taleGuide189(s),'completed cases remain active');
    const bad=JSON.parse(JSON.stringify(s));
    bad.cases189.files[0].proof=false;check(!checkSave(bad),'verdict without proof');
    bad.cases189.files[0].proof=true;bad.cases189.files[0].id=2;check(!checkSave(bad),'duplicate case accepted');
   }
   check(seen.size===30&&labels.size===48&&zones.size===20,'people or clues or destinations');
   return {paths,people:seen.size,clues:labels.size,regions:zones.size};
  });
  console.log('PASS',summary);
  const board=()=>ev("closePanel();worldAtlas();action('tales');action('tales189:board')");
  await board();
  await tap('tales189:read-0');assert.match(await p.locator('.dossier189').innerText(),/Alderfall/);
  await ev("closePanel();worldAtlas('lands');atlasPreview('land:0')");
  assert.match(await p.locator('.hint189').innerText(),/No credit/);
  await tap('risk:2');assert.match(await p.locator('.hint189').innerText(),/Chart 25%/);
  await ev("closePanel();archive189(state,0).proof=true;viewTale189(0)");
  await tap('tales189:judge-0-1');await tap('tales189:read-0');assert.equal(await ev('state.cases189.files[0].verdict'),0);
  await tap('tales189:judge-0-1');await tap('tales189:verdict-0-1');
  assert.equal(await ev('state.cases189.files[0].verdict'),1);
  await tap('tales189:read-1');
  assert.match(await p.locator('.memory189').innerText(),/Hide the child/);
  await ev(`for(let i=1;i<=3;i++){const f=file189(state,i);f.route=1;f.proof=true;if(i<3)payCase189(state,i,2)};viewTale189(3)`);
  await tap('tales189:hear-3-1');assert.match(await p.locator('.paper189').innerText(),/Out of order/);
  for(const n of [2,3,0,1])await tap('tales189:hear-3-'+n);
  await tap('tales189:judge-3-2');await tap('tales189:verdict-3-2');
  assert.match(await p.locator('.paper189').innerText(),/royal court returns/);
  for(const [width,height] of [[320,480],[360,780],[568,320],[393,852]]){
   await p.setViewportSize({width,height});
   await board();
   await tap('tales189:read-4');
   const issues=await ev(`(()=>{
    const bad=[];
    for(let i=0;i<24;i++){
     state.cases189={files:[{id:i,route:0,proof:false,miss:false,verdict:0}],focus:i};
     for(let k=0;k<3;k++){
      viewTale189(i,k);
      const panel=modal.querySelector('.dossier189');
      if(panel.scrollWidth>panel.clientWidth+1)bad.push(i+' scroll');
      for(const el of panel.querySelectorAll('button')){
       const r=el.getBoundingClientRect();
       if(Math.min(r.width,r.height)<43.95||r.left<0||r.right>innerWidth+.2)bad.push(i+' '+el.dataset.do);
      }
     }
    }
    return bad;
   })()`);
   assert.deepEqual(issues,[],width+' '+JSON.stringify(issues.slice(0,4)));
   await ev('state=fresh();state.sound=false;refresh()');
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
