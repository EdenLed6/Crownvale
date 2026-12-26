'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
function fixtures(){
 window.bondFixture=()=>{
  const s=fresh();s.chapter=10;s.sound=false;s.saga.books.slice(0,11).forEach(b=>Object.assign(b,{story:8,choice:0}));
  s.mysteries7=riverBlank7();s.mysteries7.answers.fill(1);s.mysteries7.returns.fill(1);return s;
 };
 window.route8=(id,fork)=>{
  const r=bondRule8(id,fork),q=[[r.start,[]]],seen=new Set([String(r.start)]);
  for(const [v,path] of q){
   if(r.done(v))return path;
   for(let k=0;k<(r.getCount?.(v)??r.n);k++){
    const w=r.step(v,k);
    if(w===undefined||seen.has(String(w)))continue;
    seen.add(String(w));q.push([w,path.concat(k)]);
   }
  }
  throw Error('unsolved '+[id,fork]);
 };
}
function exercise(){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 ok(riverGlyph7('anchor').includes('<path'),'visible dock marker');
 const paths=Array.from({length:18},(_,id)=>[0,1].map(f=>route8(id,f)));
 ok(paths.every(p=>p.every(a=>a.length>=2&&a.length<=64)),'solution length');
 paths.forEach((pair,id)=>pair.forEach((path,f)=>{
  const rule=bondRule8(id,f);
  ok(bondHint8(rule,rule.start)===path[0],'hint '+id);
  ok(rule.kind!==bondRule8(id,1-f).kind,'same mechanic '+id);
 }));
 const wager=bondRule8(5,0);
 ok(bondHint8(wager,[0,0,0,-2,1,1])===undefined,'lost wager');
 ok(!bondMove8(fresh(),'take',0,0),'chapter gate');
 let rounds=0;
 for(let fork=0;fork<2;fork++){
  const s=bondFixture(),a=s.mysteries7,xp=s.xp;
  a.answers.fill(fork+1);
  ok(checkSave(s)&&!bondMove8(s,'take',1,0),'legacy');
  for(let step=0;step<6;step++)for(let i=0;i<3;i++){
   const id=6*i+step,move=(op,k=0)=>bondMove8(s,op,id,k),path=paths[id][fork];
   ok(move('take')&&!move('take')&&!move('decide',1)&&!move('move',-1),'gate '+id);
   const b=a.bonds8;
   ok(move('move',path[0])&&move('undo')&&move('move',path[0])&&move('clear'),'reset');
   const bad=structuredClone(s);bad.mysteries7.bonds8.moves=[99];ok(!checkSave(bad),'bad input');
   for(const k of path)ok(move('move',k)&&checkSave(s),'move '+[id,k]);
   ok(!move('move',0)&&move('decide',fork+1)&&!move('decide',1)&&!move('take')&&checkSave(s),'settle '+id);
   const paid=s.xp;
   ok(move('echo')&&!move('decide',2),'practice');
   for(const k of paths[id][1-fork])ok(move('move',k)&&checkSave(s),'echo '+[id,k]);
   ok(!move('decide',1)&&move('leave')&&s.xp===paid&&b.choices[id]===fork+1,'no farming');
   rounds++;
  }
  ok(s.xp-xp===18*35+45*10,'XP');
  for(const edit of [b=>b.choices[0]=0,b=>b.choices[3]=4,b=>b.moves=[0],b=>b.open=19,b=>b.practice=true,b=>b.guide=8,b=>b.favors=8]){
   const bad=structuredClone(s);edit(bad.mysteries7.bonds8);ok(!checkSave(bad),'bad save '+edit);
  }
  if(fork)ok(riverStanding7(a,0)===2&&!bondMove8(s,'guide',0,0)&&riverCouncil7(s,0,1),'rival route needs trust');
  const was=riverBuff7(s,0);ok(bondMove8(s,'guide',0,0)&&riverBuff7(s,0)===was+1,'guide');
  if(fork)ok(riverCouncil7(s,1,1)&&riverBuff7(s,0)===was&&checkSave(s),'dormant guide');
  s.journey={};ok(!bondMove8(s,'guide',1,0),'journey gate');
  s.journey=null;
  // Isolate the new rewards from reunion payouts that target the same lands.
  s.outlands=Array(20).fill(1);
  a.returns.fill(3);a.leaders=a.leaders.map((_,k)=>k%3+1);
  const landmarks=[0,Object.keys(halls43).map(Number)[0],1,2,3,4];
  for(let i=0;i<3;i++){
   const k=2*i+fork;
   const copy=structuredClone(s),b=copy.mysteries7.bonds8;
   startExpanse(copy,landmarks[k],k===4?4:3,k===1);
   const j=copy.journey;
   ok(checkSave(copy),'field save '+k);
   const ink=copy.domain.ink;
   j.cleared=true;j.hp=k===5?health(copy):1;
   if(!k)j.fog.fill(1);
   if(k===2)j.deep6.paid=true;
   if(k===3)j.front43.paid=true;
   ok(!companionJourney6(copy,j,true).length&&!b.favors,'no death favor');
   const notices=companionJourney6(copy,j,false);
   const evidence=copy.trace9?.gain?1:0;
   ok(notices.filter(text=>text.endsWith('/3 clues · Journal')).length===evidence&&
    (k!==0||evidence===1),'earned clues counted once');
   ok(notices.length===1+evidence&&notices.filter(text=>text.endsWith('Trust secured')).length===1&&copy.domain.ink===ink+2&&b.favors===1<<i,'award favor '+[k,JSON.stringify(notices),b.favors]);
   copy.journey=structuredClone(j);
   ok(!companionJourney6(copy,copy.journey,false).length&&copy.domain.ink===ink+2,'no repeated favor '+k);
   copy.journey=null;ok(checkSave(copy)&&riverStanding7(copy.mysteries7,i)>=3,'trust after favor '+k);
  }
 }
 const s=bondFixture(),a=s.mysteries7;
 a.answers.fill(0);a.returns.fill(0);
 ok(!bondMove8(s,'take',0,0),'river gate');
 a.answers[0]=1;a.returns[0]=1;
 ok(bondMove8(s,'take',0,0)&&!riverMove7(s,'begin',1,0)&&!bondMove8(s,'guide',0,0),'exclusive');
 const early=structuredClone(s);early.mysteries7.bonds8.favors=1;ok(!checkSave(early),'unearned floor');
 ok(bondMove8(s,'leave',0,0)&&riverMove7(s,'begin',1,0)&&!bondMove8(s,'take',0,0),'river exclusive');
 return {rounds,lengths:paths.flat().map(p=>p.length)};
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true}),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  await p.evaluate(fixtures);
  const r=await p.evaluate(exercise);console.log('PASS',r.rounds,'settlements and divergent rehearsals, paths',r.lengths.join(','));
  const tap=(op,id,n=0)=>p.locator('[data-bond="'+[op,id,n].join(':')+'"]').tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/bonds8-'+name+'.png'})};
  const fits=async()=>{
   const problems=await p.evaluate(()=>{
    const el=modal.firstElementChild;
    const small=[...el.querySelectorAll('[data-bond]')].filter(b=>b.offsetWidth>0&&(b.offsetWidth<44||b.offsetHeight<44)).map(b=>b.dataset.bond);
    return [el.scrollWidth-el.clientWidth,small];
   });
   assert.deepEqual(problems,[0,[]]);
  };
  for(const [id,width,height] of [[0,320,568],[1,360,720],[2,740,360],[3,320,480],[4,390,844],[5,320,568]]){
   await p.setViewportSize({width,height});
   const path=await p.evaluate(id=>{
    closePanel();state=bondFixture();const a=state.mysteries7;
    a.bonds8={choices:Array(18).fill(0),open:-1,moves:[],guide:-1,favors:0,practice:false};
    a.bonds8.choices.fill(1,0,id);
    refresh();questPanel();
    return route8(id,0);
   },id);
   await p.locator('.river7>summary').tap();
   await p.locator('.bonds8>summary').tap();
   await tap('tab',0);await fits();
   if(!id){await p.locator('.bonds8').evaluate(el=>el.scrollIntoView({block:'center'}));await shot('tab')}
   if(id===2){await tap('guide',0);assert.equal(await p.evaluate('state.mysteries7.bonds8.guide'),0)}
   await tap('take',id);
   await fits();await shot('case'+id);
   if(height>=480)assert(await p.evaluate(()=>modal.querySelector('.portrait8').getBoundingClientRect().top>=74),'visible title and hint '+id);
   if(height>=480)assert(await p.evaluate(()=>modal.querySelector('[data-bond^="leave:"]').getBoundingClientRect().bottom<=modal.firstElementChild.getBoundingClientRect().bottom),'visible tools '+id);
   await tap('hint',id);
   assert.equal(await p.locator('.suggest8').getAttribute('data-bond'),'move:'+id+':'+path[0]);
   assert(await p.evaluate('!state.mysteries7.bonds8.moves.length'));
   await tap('move',id,path[0]);
   await p.reload();await p.evaluate(fixtures);
   assert(await p.evaluate('state.mysteries7.bonds8.moves.length===1&&checkSave(state)'));
   await p.evaluate('questPanel()');
   for(const k of path.slice(1))await tap('move',id,k);
   await tap('decide',id,1);
   await fits();
   assert(await p.evaluate(id=>state.mysteries7.bonds8.choices[id]===1&&checkSave(state),id));
   if(id===5){
    await shot('ending');
    await p.locator('.past8>summary').tap();
    await tap('echo',id);
    for(const k of await p.evaluate('route8(5,1)'))await tap('move',id,k);
    await tap('leave',id);
    assert(await p.evaluate('state.mysteries7.bonds8.choices[5]===1&&checkSave(state)'));
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS six puzzle interfaces, five mobile layouts, 44px controls, saved moves and practice');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
