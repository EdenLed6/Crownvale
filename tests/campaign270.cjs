'use strict';
// Model check after the royal chapters. Real controls have separate coverage in regional270.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage();
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const solver=require('./orderpaths270.cjs').toString();
  const result=await p.evaluate(`(()=>{
   const assert=(v,msg)=>{if(!v)throw Error(msg||'Bad move')};
   const solve=${solver}
   const s=fresh();s.chapter=10;s.town[0].l=12;
   const history=[],choices=[];
   for(let r=0;r<12;r++){
    const b=s.saga.books[r];
    while(b.story<8){
     const m=sagaRecommend(s,r,false);
     assert(m&&history.length<180,'Stopped at '+r+' / '+b.story);
     const choice=m.kind==='story'&&m.index===7?r%2:-1;
     const o=order270(s,r,m.kind,m.index,choice);
     assert(o&&!history.slice(-5).includes(o.type),'Wrong rotation or lock at '+r);
     s.routes270??={recent:[],active:null};s.routes270.active=o;
     const moves=solve(o);
     for(const n of moves){
      assert(validRegional270(JSON.parse(JSON.stringify(s))),'Rejected checkpoint '+r);
      o.moves.push(n);
     }
     assert(awardOrder270(s,o),'Award blocked');
     assert(sagaDone(s,r,m.kind,m.index),'Missing completion');
     const before=JSON.stringify(s);
     assert(!awardOrder270(s,o)&&before===JSON.stringify(s),'Second payment');
     assert(checkSave(JSON.parse(before)),'Invalid save after '+r+' '+m.kind+' '+m.index);
     history.push(o.type);
    }
    choices.push(b.choice);
   }
   return {history,choices,ending:s.saga.ending,episodes:s.saga.books.reduce((n,b)=>n+b.story,0)};
  })()`);
  assert.equal(result.episodes,96);assert.equal(result.history.length,180);
  assert.equal(new Set(result.history).size,15);
  assert.deepEqual(result.choices,Array.from({length:12},(_,i)=>i%2));
  assert(result.ending>=0&&result.ending<=3);
  console.log('PASS 96 episodes, 84 seal quests, 15 mechanics, 12 policy decisions, checkpoint round trips and payment guards');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
