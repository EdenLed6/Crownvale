'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
function fixtures(){
 window.riverFixture=(fork=0)=>{
  const s=fresh();s.chapter=10;s.sound=false;s.saga.books.slice(0,11).forEach(b=>Object.assign(b,{story:8,choice:0}));
  for(let i=0;i<3;i++){caseFiles(s)[i].mask=63;resolveCase(s,i,fork+1)}
  return s;
 };
 window.findSolution=function solveRiverTests7(id,fork){
 const r=riverRule7(id,fork),q=[[r.start,[]]],seen=new Set();
 const key=v=>typeof v==='number'?v:String(v);
 seen.add(key(r.start));
 for(let cursor=0;cursor<q.length;cursor++){
  const [v,path]=q[cursor];if(r.done(v))return path;
  for(let n=0;n<r.n;n++){
   const w=r.step(v,n);
   if(w===undefined||seen.has(key(w)))continue;
   seen.add(key(w));q.push([w,[...path,n]]);
  }
 }
 throw Error('Unreachable '+[id,fork,r.kind,q.length]);
};
}
function exercise(){
 const ok=(v,msg)=>{if(!v)throw Error(msg)};
 const paths=[];
 for(let id=0;id<24;id++)for(let fork=0;fork<2;fork++){
  const path=findSolution(id,fork);
  ok(path.length>=2&&path.length<64,'length '+id);
  paths.push(path);
 }
 const end=new Set(),legacy=fresh();
 ok(validMysteries7(legacy)&&!riverMove7(legacy,'begin',0,0)&&!riverMark7(legacy,0),'legacy');
 for(let mask=0;mask<8;mask++){
  const s=riverFixture(mask&1),prior=s.xp;
  ok(checkSave(s)&&!riverMove7(s,'begin',3),'initial gates');
  for(let act=0;act<8;act++){
   for(const i of [1,2,0]){
    const id=act*3+i,op=(name,k=0)=>riverMove7(s,name,id,k),pick=(mask>>i&1)+1;
    ok(op('begin')&&!op('begin')&&!op('settle',1)&&!op('play',-1),'enter '+id);
    const a=s.mysteries7,fork=riverFork7(a,id),path=paths[id*2+fork];
    const fake=structuredClone(s);fake.mysteries7.moves.push(20);
    ok(!checkSave(fake),'corrupt move');
    ok(op('play',path[0])&&op('undo')&&op('play',path[0])&&op('reset'),'restore');
    for(const n of path)ok(op('play',n)&&validMysteries7(s),'play '+[id,n]);
    ok(op('settle',pick)&&!op('settle',pick)&&checkSave(s),'award '+id);
   }
   ok(riverCouncil7(s,act,(mask&1)+1)&&!riverCouncil7(s,act,1)&&checkSave(s),'council');
  }
  ok(s.xp-prior===1920&&riverAct7(s.mysteries7)===8,'xp');
  const a=s.mysteries7;
  end.add(riverEnding7(a));
  const land=riverPlace7(a,0),trip=s.journey={expanse:land,hp:10,cleared:true};
  ok(riverMark7(s,land)&&!companionJourney6(s,trip,true).length&&a.returns[0]===1,'death');
  s.outlands=Array(20).fill(0);s.outlands[land]++;
  ok(companionJourney6(s,trip,false).length>0&&a.returns[0]===3,'meet');
  const paid=JSON.stringify(s);
  ok(!companionJourney6(s,trip,false).length&&paid===JSON.stringify(s),'double booking a return');
  s.journey=null;ok(checkSave(s),'return');
  for(let z=0;z<8;z++){
   const j=s.journey={hp:1,cleared:true};
   companionJourney6(s,j,false);s.journey=null;
  }
  ok(checkSave(s)&&a.returns.every(x=>x>=2),'travel');
  for(const bad of [q=>q.open=0,q=>q.moves.push(1),q=>q.court[0]=3,q=>q.answers[4]=0,q=>q.leaders[0]=0,q=>q.returns[0]=0,q=>q.origins=[]]){
   const copy=structuredClone(s);bad(copy.mysteries7);ok(!checkSave(copy),'unsafe '+bad);
  }
 }
 ok(end.size>1,'converging endings');
 return {paths,endings:end.size};
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.setDefaultTimeout(4500);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=(op,i,n=0)=>p.locator('[data-river="'+[op,i,n].join(':')+'"]').tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/mysteries7-'+name+'.png'})};
  await ev(fixtures);const {paths,endings}=await ev(exercise);
  console.log('PASS 48 solutions, 192 verdicts, 64 councils, '+endings+' distinct epilogues, journey credit and 248 corrupt saves');
  for(const [width,height,id] of [[320,568,0],[360,780,1],[390,844,2],[320,480,5],[740,360,14]]){
   await p.setViewportSize({width,height});
   await p.evaluate(id=>{
    closePanel();state=riverFixture();state.mysteries7=riverBlank7();
    for(let n=0;n<Math.floor(id/3)*3;n++){state.mysteries7.answers[n]=1;state.mysteries7.returns[n]=1}
    refresh();questPanel();
   },id);
   await p.locator('.river7>summary').tap();
   if(!id){await p.locator('.river7').evaluate(el=>el.scrollIntoView({block:'center'}));await shot('open')}
   await tap('begin',id);
   const path=paths[id*2];
   await tap('play',id,path[0]);await p.reload();await ev(fixtures);
   assert(await ev('state.mysteries7.moves.length===1&&checkSave(state)'));
   await ev('questPanel()');
   await p.locator('.board7').evaluate(el=>el.scrollIntoView({block:'center'}));await shot('board'+id);
   assert(await ev('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'));
   assert(await ev('[...modal.querySelectorAll(".board7 button")].every(b=>b.getBoundingClientRect().height>=44)'));
   for(const n of path.slice(1))await tap('play',id,n);
   await tap('settle',id,1);
   assert(await ev('state.mysteries7.answers['+id+']===1&&checkSave(state)'));
  }
  await p.setViewportSize({width:320,height:568});
  await ev('closePanel();state=riverFixture();state.mysteries7=riverBlank7();state.mysteries7.answers.fill(1,0,3);state.mysteries7.returns.fill(1,0,3);refresh();questPanel()');
  await p.locator('.river7>summary').tap();await p.locator('.conflict7>summary').tap();
  await p.locator('.conflict7').evaluate(el=>el.scrollIntoView({block:'center'}));await shot('dispute');
  await tap('council',0,2);await p.reload();
  assert(await ev('state.mysteries7.court[0]===2&&checkSave(state)'));
  await ev('worldAtlas("lands");atlasPreview("land:0")');
  assert.equal(await p.locator('.riverPin7:visible').count(),1);
  await shot('preview');
  assert.deepEqual(errors,[]);
  console.log('PASS five phone layouts, touch, resume and outcomes');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
