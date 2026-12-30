'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780},userAgent:'Android'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  const ev=x=>p.evaluate(x),tap=op=>p.locator('.cvChart [data-do="'+op+'"]:visible').first().tap();
  const shot=async name=>{if(process.env.SHOTS175)await p.screenshot({path:path.join(process.env.SHOTS175,name+'.png'),animations:'disabled'})};
  const setup=async x=>{await ev('closePanel();state=fresh();state.sound=false;'+x+';screen()');await p.locator('.nav [data-do=travel]').tap()};
  const mode=()=>ev('atlas23.mode'),lead=()=>ev('modal.querySelector(".cvPin[data-rank175=primary]")?.dataset.do');
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);await ev('document.fonts.ready');
  await setup("state.chapter=2;state.trackedQuest='job0-1-0';state.jobs41={done:[],pins:[]}");
  assert.equal(await mode(),'wild','World must open at the tracked survey');
  assert.equal(await lead(),'wildBrief:wood');await shot('survey');
  await tap('travel');assert.equal(await mode(),'royal','deliberate map changes must stick');
  await tap('outdoors');assert.equal(await lead(),'wildBrief:wood');
  await setup("state.chapter=2;state.trackedQuest='pale';state.jobs41={done:[],pins:['job0-0-0','job0-1-0']}");
  assert.equal(await lead(),'brief:0');
  assert.match(await p.locator('.lead175').innerText(),/Pale King/);
  await shot('wolf');await tap('brief:0');
  assert.equal(await p.locator('[data-do="wolf11"]').count(),1);
  assert.equal(await p.locator('[data-do="zone:0"]').count(),1);
  assert.equal(await p.locator('[data-matches161="pale"]').count(),0);
  assert(!await p.locator('.lead175').isVisible(),'Caption must yield to the open trip');
  await shot('two-trips');await tap('dismissWorld');
  assert(await p.locator('.lead175').isVisible(),'Closing preview restores the map caption');
  await tap('quests175');await shot('active');
  assert.match(await p.locator('.book175').innerText(),/Chart 25%/);
  await tap('show175:job0-1-0');assert.equal(await mode(),'wild');
  assert.equal(await ev('state.trackedQuest'),'pale');
  assert.equal(await ev('modal.querySelector(".focus175").dataset.do'),'wildBrief:wood');
  await tap('quests175');await tap('filter175:available');await shot('available');
  assert.equal(await p.locator('.questRows175 [data-id175="pale"]').count(),0);
  assert.equal(await p.locator('.questArea,.questRoute').count(),0,'Active highlights must not leak into Available');
  await tap('filter175:completed');await shot('completed');await tap('dismissWorld');
  assert.equal(await p.locator('.cvChart').count(),1);assert.equal(await ev('atlas23.filter175'),'completed');
  await setup("state.chapter=2;state.trackedQuest='job0-0-1';state.jobs41={done:['job0-0-0'],pins:[]}");
  assert.equal(await mode(),'lands');assert.equal(await lead(),'country:3');await shot('frontier');
  await setup('state.chapter=1;state.alpha=true');
  assert.equal(await ev('modal.querySelector("[data-rank175=ready]").dataset.do'),'brief:0');
  await shot('claim');
  await setup('state.chapter=2;state.houses174=[1,0,0]');
  assert.equal(await ev('modal.querySelector("[data-do=\\"brief:1\\"]").dataset.rank175'),'secondary');
  await setup("state.chapter=2;state.trackedQuest='case0'");
  assert.match(await p.locator('.atlasTask').innerText(),/Tales/);
  assert.equal(await lead(),'inquiry:0','Investigation must display its landmark');
  await shot('hearth');await tap('inquiry:0');
  assert.match(await p.locator('.dossier').innerText(),/Hearth Inn/);
  await ev('gameBack()');assert.equal(await lead(),'inquiry:0','Back restores the landmark');
  await tap('quests175');await tap('filter175:available');await tap('show175:case1');
  await tap('inquiry:1');assert.match(await p.locator('.dossier').innerText(),/Ferry house/);
  await ev('gameBack()');assert.equal(await ev('atlas23.filter175'),'available');
  assert.equal(await ev('state.trackedQuest'),'case0');
  await setup("state.chapter=2;state.trackedQuest='job0-0-0';state.hunts=0;state.jobs41={done:[],pins:[]}");
  await tap('quests175');await tap('filter175:available');await tap('show175:pale');
  await tap('brief:0');assert.equal(await p.locator('[data-do="wolf11"]').count(),1);
  assert.doesNotMatch(await p.locator('.hunt17').innerText(),/also tracked/i);
  await setup("state.chapter=10;state.trackedQuest='bells'");
  assert.equal(await ev("modal.querySelector('[data-do=trials]').dataset.rank175"),'primary');
  assert.equal(await p.locator('.cvPin[data-rank175=primary]').count(),0,'Trial stars must not send players into an ordinary dungeon');
  await setup("state.chapter=2;state.trackedQuest='guard12'");
  assert(!await lead());await tap('quests175');assert.match(await p.locator('.book175').innerText(),/Border towns/);
  await setup("state.chapter=2;state.trackedQuest='job0-3-0';state.jobs41={done:[],pins:[]}");
  await tap('quests175');assert.match(await p.locator('.book175').innerText(),/Send 12 wood/);
  await setup("state.chapter=2;state.trackedQuest='pale';state.jobs41={done:[],pins:['job0-0-0']}");
  await tap('quests175');await tap('show175:job0-0-0');await tap('brief:0');
  assert.equal(await p.locator('.pair17 button').first().getAttribute('data-do'),'zone:0','focus the selected trip without switching tracking');
  assert.equal(await ev('state.trackedQuest'),'pale');
  await setup('');
  assert(!await lead());await shot('town');
  await tap('quests175');await tap('filter175:completed');assert.match(await p.locator('.book175').innerText(),/No completed/i);
  for(const [width,height] of [[320,480],[360,780],[568,320],[393,852]]){
   await p.setViewportSize({width,height});
   for(const [scene,code] of [['wolf',"state.trackedQuest='pale'"],['field',"state.trackedQuest='job0-0-1'"],['survey',"state.trackedQuest='job0-1-0'"]]){
    await setup("state.chapter=2;"+code);
    const problem=await ev(`(()=>{
     const r=n=>n.getBoundingClientRect(),field=modal.querySelector('.cvTerrain'),lead=field.querySelector('.lead175');
     if(!lead||!r(lead).width)return 'missing caption';
     const a=r(lead),b=r(field);
     if(a.left<b.left||a.right>b.right||a.top<b.top||a.bottom>b.bottom)return 'caption clipped';
     for(const ribbon of field.querySelectorAll('.cvRibbon')){
      const v=r(ribbon);if(a.left<v.right&&a.right>v.left&&a.top<v.bottom&&a.bottom>v.top)return 'overlap '+ribbon.innerText;
     }
     const dock=modal.querySelector('.atlasTask'),d=r(dock);
     if(!dock.contains(document.elementFromPoint(d.x+d.width/2,d.y+d.height/2)))return 'filter covered';
     return '';
    })()`);
    assert.equal(problem,'',scene+' '+width+' '+problem);
    if(width===320||width===568)await shot(scene+width);
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS map opening, paired missions, marker accuracy, independent filters and town, case and reward states');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
