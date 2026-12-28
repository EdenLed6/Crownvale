'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(4500);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="front16:'+k+'"]:visible').first().tap();
  const shot=async k=>{if(process.env.GUARD_SHOTS)await p.screenshot({path:path.join(process.env.GUARD_SHOTS,'def25-'+k+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev(`state.sound=false;closePanel();
   state.trim=[-3,-2,-1,0,1,2,3].map(x=>({x,z:-7,t:'wall'}));
   refresh();animateWorld(1)`);
  await p.touchscreen.tap(...await ev('screenAt(2,1,-7)'));
  assert.equal(await p.locator('.wall250').count(),1,'Tap a wall in town to post its guard');
  assert.equal(await ev("modal.querySelector('.wall250').dataset.wall"),'5');
  assert(await ev("(()=>{const ring=modal.querySelector('.plan250 circle');return ring.cy.baseVal.value-ring.r.baseVal.value>=1})()"),'Show the full attack radius before posting');
  await p.locator('.plan250 rect').last().tap();
  assert.equal(await ev("modal.querySelector('.wall250').dataset.wall"),'6','Pick a different post directly on the map');
  const prev=p.locator('[data-do="front16:wall-prev"]');
  await prev.hover();await prev.focus();await p.keyboard.press('Enter');
  assert(await ev("document.activeElement.dataset.do==='front16:wall-prev'"),'Keyboard navigation retains focus');
  await p.keyboard.press('Tab');
  assert(await ev("document.activeElement.dataset.do==='front16:wall-next'"),'Next wall is one tab away');
  assert.match(await prev.getAttribute('aria-label'),/North wall 6 of 7/);
  await shot('choose');await tap('wall-post-0');await shot('placed');
  assert(await ev("checkSave(state)&&root3.getObjectByName('Wall sentries')&&wallPosts250(state)[0]===state.trim[5]"));
  await p.keyboard.press('Escape');
  assert(await ev("modal.hidden"),'Close returns to town');
  await ev("frontAction16('wall-recall-0')");
  assert(await ev("!!wallPosts250(state)[0]"),'Ignore stale button');
  await p.reload();
  assert(await ev("wallPosts250(state)[0]===state.trim[5]"));
  await ev("management(0)");await shot('keep');await tap('wall-open');
  await tap('wall-next');await tap('wall-post-1');
  assert(await ev("wallPosts250(state).filter(Boolean).length===2"));
  await tap('wall-next');await tap('wall-post-0');
  assert(await ev("wallPosts250(state)[0]===state.trim[0]"),'Move one guard without removing the other');
  for(const [width,height] of [[320,568],[568,320],[640,360],[412,915]]){
   await p.setViewportSize({width,height});
   assert(await ev(`[...modal.querySelectorAll('.wall250 button')].every(b=>{
    const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   })`),'Wall controls reachable at '+width);
   await shot('wall'+width);
  }
  await tap('wall-recall-0');
  assert(await ev("!wallPosts250(state)[0]&&wallPosts250(state)[1]===state.trim[6]"));
  await ev('gameBack();enterFront16(0)');
  assert(await ev(`(()=>{
   const compare=(on,destroyed=false,distance=2)=>{
    const s=structuredClone(state);delete s.front16;
    if(!on)s.wall250=[null,null];
    const r=createAssault16(s),wall=r.forts.find(n=>n.t==='wall'&&n.x===3);
    if(destroyed){wall.hp=0;wall.dead=true}
    orderAssault16(r,'start');r.eta=.05;
    r.next[0].x=3;r.next[0].z=-7-distance;tickAssault16(r,.05);
    if(!validAssault16(r))return -1;
    const u=r.enemies[0];return u.max-u.hp;
   };
   const c=structuredClone(state);
   c.wall250=[[2,-7],[2,-7]];if(checkSave(c))return false;
   c.wall250=[[1.1,-7],null];if(checkSave(c))return false;
   c.wall250=[null,null];c.front16.forts[0].pike250=1;
   return !checkSave(c)&&compare(true)===8&&compare(false)===0&&compare(true,true)===0&&compare(true,false,3)===0;
  })()`),'Posted guard damages a nearby raider, stale or duplicate saves rejected');
  await shot('range');
  await ev(`frontAction16('start');const r=state.front16;r.eta=.05;r.next[0].x=3;r.next[0].z=-9;tickAssault16(r,.05);updateFront16(r,true);animateWorld(1)`);
  await shot('strike');assert.equal(await p.locator('.hurt240').innerText(),'-8');
  await tap('pause');await p.reload();
  assert(await ev("checkSave(state)&&state.front16.forts.some(b=>b.pike250)"),'Resume defended wall');
  assert(await ev(`(()=>{
   const s=structuredClone(state);delete s.front16;delete s.wall250;
   s.trim[3].t='gate';
   if(!checkSave(s)||wallPosts250(s)[0]!==s.trim[2]||wallPosts250(s)[1]!==s.trim[4])return false;
   s.wall250=[[1,-7],[-1,-7]];s.trim[4].t='road';
   const r=createAssault16(s);
   return checkSave(s)&&r.forts.filter(n=>n.pike250).length===1&&r.forts.some(n=>n.x===-1&&n.pike250===2);
  })()`),'Legacy gates, removed wall leaves no phantom guard');
  await ev(`frontAction16('quit');state.trim=[{t:'wall',x:2,z:-7}];refresh();management(0)`);
  await tap('wall-open');
  assert.equal(await p.locator('.step250:disabled').count(),2,'No cycling a single wall');
  await ev("state.trim[0]={t:'wall',x:3,z:-7};frontAction16('wall-post-0')");
  assert(!await ev('wallPosts250(state)[0]'),'Do not post with a stale site reference');
  assert.deepEqual(errors,[]);
  console.log('PASS city wall tap, guard posting, transfer, recall, attack, touch sizing, save and pause');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
