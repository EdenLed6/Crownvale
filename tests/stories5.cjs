'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 page.setDefaultTimeout(5000);
 const errors=[],ev=s=>page.evaluate(s),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const photo=async name=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/stories5-'+name+'.png'})};
 const paths=await page.evaluate(()=>{
  const test=(v,m)=>{if(!v)throw Error(m)};
  function solve(c){
   const r=rules5(c),queue=[[r.start,[]]],seen=new Set();
   for(const [v,path] of queue){
    if(r.done(v))return path;
    const k=JSON.stringify(v);if(seen.has(k))continue;seen.add(k);
    for(let i=0;i<r.n;i++){
     const w=r.step(v,i);if(w!==undefined)queue.push([w,[...path,i]]);
    }
   }
   throw Error('No solution '+[c.i,c.k,c.prior,c.type]);
  }
  const paths=[];
  for(let i=0;i<3;i++)for(let k=0;k<7;k++)for(let prior=1;prior<=2;prior++){
   const s=fresh();s.chapter=10;s.saga.books.forEach(b=>b.story=8);
   caseFiles(s)[i].mask=63;resolveCase(s,i,prior);s.stories5=emptyStories5();
   const record=history5(s.stories5,i);while(record.length<k)record.push(prior);
   test(storyMove5(s,'begin',i,k,0),'begin');const c=scene5(s),path=solve(c);
   test(!storyMove5(s,'vote',i,k,prior),'early vote');
   const alt=structuredClone(s);
   alt.domain.ink=3;test(!storyMove5(alt,'deal',i,k,1),'unearned deal');
   setCalling5(alt,'path',[7,4,1,3,0,2,6][c.type]);
   test(storyMove5(alt,'deal',i,k,1)&&alt.domain.ink===1&&validStories5(alt),'deal');
   for(const m of path)test(storyMove5(s,'move',i,k,m)&&validStories5(s),'move');
   const before=crownVotes5(s),xp=s.xp;
   test(storyMove5(s,'vote',i,k,prior)&&validStories5(s),'vote');
   const seat=c.party[prior-1];test(crownVotes5(s)[seat]-before[seat]===(k===6?12:4),'votes');
   test(!storyMove5(s,'vote',i,k,prior)&&s.xp-xp===35+10*k,'repeated vote');
   if(k===6)test(finale5(s),'epilogue');
   paths.push(path);
  }
  return paths;
 });
 assert.equal(paths.length,42);
 await ev('state=fresh();state.chapter=2;state.sound=false;caseFiles(state)[0].mask=63;resolveCase(state,0,1);refresh();questPanel()');
 const press=async id=>{
  if(!id.startsWith('move:'))return page.locator('[data-leaf="'+id+'"]').tap();
  const [from,to]=[[0,1],[1,0],[0,2],[2,0],[1,2],[2,1]][Number(id.split(':')[3])];
  const before=await ev('state.stories5.moves.length');
  await page.locator('[data-peg15="'+from+'"]').tap();
  assert.equal(await ev('state.stories5.moves.length'),before);
  assert(await page.locator('[data-peg15="'+to+'"].allowed15').count());
  await page.locator('[data-peg15="'+to+'"]').tap();
 };
 await page.locator('.book5>summary').tap();await press('begin:0:0:0');await photo('story');
 await press('move:0:0:'+paths[0][0]);await page.reload();
 assert(await ev('state.stories5.moves.length===1&&checkSave(state)'));
 await ev('questPanel()');await press('undo:0:0:0');
 for(const m of paths[0])await press('move:0:0:'+m);
 await photo('verdict');await press('vote:0:0:2');await page.reload();
 assert(await ev('legacy5(state)===2&&checkSave(state)&&!storyMove5(state,"begin",0,1,0)'));
 assert(!await ev('state.stories5.moves=[99];checkSave(state)'));
 assert.deepEqual(errors,[]);
 console.log('PASS 42 prior-outcome puzzles, votes, epilogues, 42 calling alternatives, touch, interrupted play and reload');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
