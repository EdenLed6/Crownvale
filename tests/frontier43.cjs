'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(6000);
 const ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.2/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');
 await ev("state=fresh();state.chapter=10;state.sound=false;startExpanse(state,0,1);refresh();fieldMap(state.journey)");
 await p.locator('.trailSettings42 summary').tap();
 const scout=p.locator('[data-do="policy42:scout"]');
 assert.equal(await scout.count(),1,'No opt-in frontier scouting control');
 assert.equal(await scout.getAttribute('aria-pressed'),'false');
 await scout.tap();
 assert.equal(await scout.getAttribute('aria-pressed'),'true');
 if(process.argv.includes('--shots'))await p.screenshot({path:'qa/frontier43-map.png'});
 await p.reload();assert(await ev('state.path42.scout&&!!state.journey.front43'));
 assert(await ev(`(()=>{
  const s=fresh();s.depleted={'land:0':['cache-2']};
  startExpanse(s,0,1);
  const stashes=s.journey.nodes.filter(n=>n.stash);
  return stashes.filter(n=>n.done&&n.spentBefore&&n.homeCell===2).length===1&&stashes.filter(n=>!n.done&&!n.spentBefore).length===5&&checkSave(s);
 })()`),'previously emptied caches must be marked before new orders are tracked');

 const routing=await ev(`(()=>{
 const ok=(x,m)=>{if(!x)throw Error(m)};
 closePanel();const orig=Math.random;
 let tiles=0,walks=0,runs=0;
 try{
  for(let i=0;i<23;i++){
   const s=state=fresh();s.chapter=10;s.sound=false;
   Math.random=roll23(i*3901+312);
   if(i>=20)startWild(s,['wood','coast','dunes'][i-20]);
   else startExpanse(s,i,1);
   const j=s.journey;
   j.nodes=[];const start={x:j.x,z:j.z};
   toggleRun41();gatherTick(j,.05);
   ok(!autoGather&&dist(j,start)===0,'Opt-in required');
   s.path42={first:'near',locks:false,caution:false,scout:true};
   ok(!validPath42({...s,path42:{...s.path42,scout:1}}),'invalid scout');
   const safe=j.grid?.slice();
   if(safe)for(const k of j.hazards)safe[k]=0;
   const expected=safe?fieldFlood(safe,fieldCell(j.x,j.z)).list:null;
   toggleRun41();
   const dyn=autoGather;
   ok(dyn,'start scout '+[i,modal.hidden,!!j.road,j.hp,!!stick,stickId,buttonHeld,keys.size]);
   for(let n=0;n<20000&&autoGather;n++){
    const before={x:j.x,z:j.z};
    gatherTick(j,.12);walks++;
    ok(dist(before,j)<=.63,'teleport');
    if(safe){
     ok(safe[fieldCell(j.x,j.z)],'unsafe movement in '+i);
     surveyField(j);
    }else survey(j);
   }
   ok(!autoGather,'scouting never stopped '+i);
   const count=safe?expected.filter(k=>j.fog[k]).length:j.fog.flat().filter(Boolean).length;
   ok(count===(safe?expected.length:1089),'unexplored '+i+' '+count+' / '+(safe?expected.length:1089)+' '+$('toast').textContent);
   tiles+=count;runs++;
   j.nodes=[{t:'boss',role:'lord',x:j.x,z:j.z}];j.found=3;
   toggleRun41();gatherTick(j,.05);
   ok(!autoGather&&!j.nodes[0].done,'guarded boss left to player '+i);
  }
 }finally{Math.random=orig;stopGather()}
 return {tiles,walks,runs};
 })()`);
 console.log('PASS continuous scout movement, walls, hazards and handoff',routing);
 const side=await ev(`(()=>{
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const orig=Math.random,modes=[0,0,0,0];let total=0,challenged=0;
 try{
  for(let i=0;i<20;i++)for(let t=0;t<50;t++){
   Math.random=roll23(7846+i*317+t*831);
   const s=state=fresh();s.chapter=10;s.sound=false;s.outlands=Array(20).fill(t);
   startExpanse(s,i,t%5+1);
   const j=s.journey,f=j.front43;
   ok(f&&validFront43(j),'missing task '+i+'/'+t);
   const grid=j.grid.slice();
   if(f.mode===0)for(const k of j.hazards)grid[k]=0;
   const d=fieldFlood(grid,fieldCell(j.x,j.z)).dist;
   ok(f.sites.every(k=>d[k]>0),'unreachable station '+i+'/'+t);
   const first=f.mode===1?bellOrder43(j)[0]:0;
   ok(dist(j,fieldPoint(f.sites[first]))>1.85&&!useFront43(j),'remote activation');
   total++;modes[f.mode]++;
   if(t>=4)continue;
   ok(checkSave(s),'invalid initial save');
   const copy=structuredClone(j);delete copy.front43;ok(validFront43(copy),'legacy');
   for(const bad of [{done:true},{step:-1},{step:.3},{sites:[]},{sites:[f.sites[0],f.sites[0]]},{mode:9},{paid:true},{spent:true}]){
    ok(!validFront43({...j,front43:{...f,...bad}}),'corrupt save accepted '+JSON.stringify(bad));
   }
   const go=n=>Object.assign(j,fieldPoint(f.sites[n]));
   go(first);j.clock=0;
   if(f.mode===3){useFront43(j);ok(f.step===0,'early signal');j.clock=.5/(.33+.018*j.tier)}
   if(f.mode===1){go(bellOrder43(j)[1]);useFront43(j);ok(f.step===0,'wrong chime');go(first)}
   ok(useFront43(j)&&f.step===1&&!f.done,'first action '+i+'/'+t);
   if(f.mode===0){
    Object.assign(j,fieldPoint(j.hazards[0]));frontTick43(j);ok(f.step===0,'lost flame');
    go(first);useFront43(j);
   }
   ok(checkSave(s)&&unpackVale(JSON.stringify(s)).journey.front43.step===1,'mid save '+i);
   const ink=s.domain.ink;
   for(let u=1;u<f.sites.length;u++){
    go(f.mode===1?bellOrder43(j)[u]:u);if(f.mode===3)j.clock=1/(.33+.018*j.tier);
    ok(useFront43(j)&&f.step===u+1,'station '+u);
   }
   ok(checkSave(s)&&f.done&&!f.paid&&!payFront43(s,j)&&ink===s.domain.ink,'paid on retreat');
   ok(!useFront43(j),'duplicate challenge');
   j.cleared=true;
   const xp=s.xp;
   ok(payFront43(s,j)&&!payFront43(s,j)&&validFront43(j)&&s.domain.ink===ink+1&&s.xp===xp+10+5*j.tier,'payout');
   challenged++;
  }
 }finally{Math.random=orig}
 state=fresh();state.sound=false;refresh();return {modes,total,challenged};
 })()`);
 assert.deepEqual(side.modes,[250,250,250,250]);
 console.log('PASS frontier objectives, manual steps, persistence and once-only payout',side);
 assert(await ev(`(()=>{
  for(const early of [false,true]){
   const s=state=fresh();s.sound=false;s.chapter=10;startExpanse(s,0,1);
   const j=s.journey,f=j.front43;refresh();
   const complete=()=>{for(const k of f.sites){
    Object.assign(j,fieldPoint(k));surveyField(j);interact(null);
   }};
   if(early)complete();
   for(let step=0;step<3;step++){
    const n=j.nodes.find(n=>n.site===step);
    Object.assign(j,{x:n.x,z:n.z});surveyField(j);useField(j,n);
   }
   const lord=j.nodes.find(n=>n.role==='lord');
   Object.assign(j,{x:lord.x,z:lord.z});
   const base=s.domain.ink;
   for(let t=0;t<9&&!lord.done;t++)hitEnemy(s,lord,lord.max*5);
   updateField(j,.01);
   if(!j.cleared||s.domain.ink!==base+3+Number(early))throw Error(JSON.stringify([early,f,j.found,j.cleared,lord.hp,base,s.domain.ink]));
   if(!early)complete();
   updateField(j,.01);
   if(!f.done||!f.paid||j.insight!==4||s.domain.ink!==base+4||!checkSave(s))throw Error(JSON.stringify([early,f,j.insight,base,s.domain.ink,checkSave(s)]));
   const reload=unpackVale(JSON.stringify(s));
   if(payFront43(reload,reload.journey))return false;
  }
  return true;
 })()`),'manual objective before and after warden victory and reload');
 for(let i=0;i<4;i++){
  await ev(`(()=>{
    state=fresh();state.sound=false;state.chapter=10;closePanel();const orig=Math.random;Math.random=roll23(52105);
    try{startExpanse(state,${i},1)}finally{Math.random=orig}
    const j=state.journey,f=j.front43;
    const v=fieldPoint(f.sites[f.mode===1?bellOrder43(j)[0]:0]);
    Object.assign(j,v);j.z+=1.11;surveyField(j);refresh();fieldHUD();animateWorld(1);$('toast').className='';
   })()`);
  if(i===3)await p.waitForFunction(()=>lens43(state.journey));
  if(process.argv.includes('--shots'))await p.screenshot({path:'qa/frontier43-station'+i+'.png'});
  if(i===3){
   await p.waitForFunction(()=>!lens43(state.journey));
   await p.waitForFunction(()=>lens43(state.journey));
  }
  await p.locator('button.strike').tap();
  assert.equal(await ev('state.journey.front43.step'),1,'manual tap '+i);
  assert(await ev('checkSave(state)&&renderer.getContext().getError()===0'));
  await ev(`(()=>{
   const j=state.journey,f=j.front43;
   while(!f.done){
    const step=f.mode===1?bellOrder43(j)[f.step]:f.step;
    Object.assign(j,fieldPoint(f.sites[step]));if(f.mode===3)j.clock=1/(.33+.018*j.tier);
    surveyField(j);
    if(!useFront43(j)||!f.done&&f.mode!==1)throw Error('tap rejected');
   }
   j.hp=30;fieldMap(j);$('toast').className='';
  })()`);
  assert(await ev('!tradeFront43(state.journey)'),'spend without confirmation');
  await p.locator('.fieldOptions15>summary').tap();
  assert(await ev('!tradeFront43(state.journey)&&!state.journey.front43.spent'),'opening local trails cannot exchange a reward');
  await p.locator('.favor43 summary').tap();
  if(process.argv.includes('--shots')&&i===0)await p.screenshot({path:'qa/frontier43-trade.png'});
  await p.locator('[data-do="policy42:spend43"]').tap();
  assert(await ev(`(()=>{
   const j=state.journey,f=j.front43;
   if(!modal.hidden||!f.spent||tradeFront43(j)||!checkSave(state)||!unpackVale(JSON.stringify(state)).journey.front43.spent)return false;
   if(f.mode===0&&j.hazards.length)return false;
   if(f.mode===1&&j.hp!==70)return false;
   if(f.mode===3&&sight(j)!==11.4)return false;
   if(f.mode===2){
    const n=j.nodes.find(n=>n.stash&&!n.done);
    const qty=state[n.t];Object.assign(j,{x:n.x,z:n.z});useField(j,n);
    if(state[n.t]!==qty+4+j.tier+(j.seed+n.homeCell)%3)return false;
   }
   const ink=state.domain.ink;j.cleared=true;
   return payFront43(state,j)&&state.domain.ink===ink&&!payFront43(state,j);
  })()`),'trade '+i);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 4 touch station interactions, 4 field trades, no graphics or runtime errors');
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
