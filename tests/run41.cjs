'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.0/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/v41-'+tag+'.png'})};
 const start='state=fresh();state.chapter=10;state.sound=false;depart(state,0);refresh()';
 await ev(start);
 assert.equal(await p.locator('[data-do=autoRun41]').count(),1);
 const faults=await ev(`(()=>{
   const bad=[];
   state.hero.skills.push(0,1);heroKit(state).bar=[0,1];screen();
   toast('Fresh tracks · +5 damage this hunt');
   const r=$('toast').getBoundingClientRect();
   for(const b of hud.querySelectorAll('button')){
    const s=b.getBoundingClientRect();
    if(s.left<r.right&&s.right>r.left&&s.top<r.bottom&&s.bottom>r.top)bad.push(b.dataset.do);
   }
   const s=fresh();s.chapter=3;s.jobs41={pins:[],done:['job0-0-0']};
   if(jobsBoard41(s,0).includes('1 seals'))bad.push('plural');
   return bad;
 })()`);
 assert.deepEqual(faults,[]);
 await ev(start);
 await photo('before-run');await tap('autoRun41');
 const simulate='for(let n=0;n<3000&&autoGather;n++)tick(.05);';
 const report='[!!autoGather,j.room,visited(j),j.turns,j.hp,j.rune,j.tracked,j.kills,j.loot.gold,Object.values(j.rooms).flatMap(r=>r.nodes).filter(n=>!n.done).map(n=>n.t)]';
 const run=await ev('(()=>{const j=state.journey;'+simulate+'return '+report+'})()');
 console.log('First auto run',run);
 assert.equal(run[0],false);assert.equal(run[1],'lair');assert.equal(run[2],7);
 assert.ok(run[4]>0&&run[5]&&run[6]&&run[7]===2&&run[8]>=6);
 assert.deepEqual(run[9].sort(),['camp','trap','trap','wolf']);
 await ev('redrawScene()');await photo('handoff');
 const ready=await ev("!modal.hidden&&!!modal.querySelector('.rivalReady41')");
 const good=await ev("!victoryKind(state.journey)");
 if(ready)assert.equal(await ev('state.journey.hp'),run[4]);
 if(ready)await p.locator('.rivalReady41 .cta.primary').tap();
 assert(good);
 await photo('boss');
 assert.match(await p.locator('#hud .area').innerText(),/Pack leader/i);
 assert(await ev('!victoryKind(state.journey)'));
 // Exercise the actual kill and homecoming handlers, isolating timing in boss41.
 await ev('hitEnemy(state,threat(state.journey),9999);save();fieldHUD()');
 assert.equal(await p.locator('.ready41').count(),1);
 assert.match(await p.locator('#banner41').innerText(),/Pack leader/i);
 assert(await ev('checkSave(JSON.parse(JSON.stringify(state)))'));
 await photo('cleared');await tap('leave');
 assert(await ev('!state.journey'));
 await ev('dismissEnding();closePanel();'+start);
 await tap('autoRun41');await tap('autoRun41');
 assert(!await ev('!!autoGather'));
 await tap('autoRun41');await p.keyboard.press('a');
 assert(!await ev('!!autoGather'));
 await tap('autoRun41');await p.locator('#hud .area').tap();
 assert(await ev('!autoGather&&!modal.hidden'));
 await photo('route');await ev('closePanel()');
 const edge=await ev('(()=>{'+start+';const j=state.journey,chest=j.rooms.cache.nodes.find(n=>n.t==="chest");chest.pins={angle:0,target:4,wear:1,reinforced:false};toggleRun41();'+simulate+';closePanel();hitEnemy(state,threat(j),9999);save();fieldHUD();return [!!chest.done,chest.pins.wear,sweep41(j).remaining,sweep41(j).ready,!!victoryKind(j),!!victoryKind({...j,trial:1})]})()');
 assert.deepEqual(edge,[false,1,1,false,true,false]);
 for(let scenario=0;scenario<32;scenario++){
  const id=scenario>>3,seed=scenario%8;
  const check=await ev('(()=>{closePanel();state=fresh();state.chapter=10;state.sound=false;state.visits='+seed+';depart(state,'+id+');refresh();const j=state.journey;toggleRun41();'+simulate+'return '+report+'})()');
  assert(!check[0]&&check[1]===(id?'vault':'lair')&&check[4]>0&&check[5]&&check[7]===(id?1:2),'id '+id+' seed '+seed+' '+JSON.stringify(check));
  assert.equal(await ev('!!modal.querySelector(".rivalReady41")'),true);
  if(id){
   const phase=await ev('(()=>{closePanel();const j=state.journey;hitEnemy(state,threat(j),9999);fieldHUD();toggleRun41();'+simulate+'return '+report+'})()');
   assert(!phase[0]&&phase[1]==='lair'&&phase[2]===7&&phase[4]>0&&phase[7]===2,'second stage '+id+'-'+seed+': '+JSON.stringify(phase));
   assert(!phase[9].some(t=>['chest','food','wood','stone'].includes(t)));
  }
 }
 await ev('closePanel();state.journey.hp=0;homecoming(true)');
 assert.match(await p.locator('#modal').innerText(),/defeat/i);
 const bad=await ev("modal.innerText.includes('✓ Defeat')");
 assert.deepEqual({ready,bad},{ready:true,bad:false});
 console.log('PASS Auto Run across 32 layouts, reserved chest, stop, map, manual bosses, trial victory and Return Home'); assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
