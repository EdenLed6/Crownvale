'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');

function checkTrails(){
 const check=(condition,name)=>{if(!condition)throw Error(name)};
 const draws=new Set();
 const legacy=fresh();delete legacy.bonds13;
 check(validBonds13(legacy)&&bondsInit13(legacy)&&bondsInit13(legacy),'legacy');
 for(const entry of [null,{}, {lead:3,folk:[]}]){
  check(!bondsInit13({bonds13:entry}),'bad legacy');
 }
 const malformed=structuredClone(legacy);
 malformed.bonds13.folk[0]={step:1,ready:true,path:[11],votes:[0]};
 check(!validBonds13(malformed)&&!checkSave(malformed),'premature destination');
 for(let i=0;i<3;i++)for(let fork=0;fork<8;fork++){
  const s=fresh(),b=s.bonds13,p=b.folk[i],places=new Set();
  b.lead=i;
  for(let step=0;step<6;step++){
   const task=nextBond13(i,p),[kind,n]=task.key.split(':');
   check(!places.has(task.key),'repeated route '+task.key);places.add(task.key);
   s.chapter=3;
   check(kind==='land'?startExpanse(s,+n,1):startWild(s,n),'start '+task.key);
   const j=s.journey;
   check(!bondsReturn13(s,j,false),'no credit on departure');
   if(kind==='land'){
    check(j.nodes.filter(v=>v.site!=null).length>=task.count,'site count '+n);
    j.found=task.count;
   }else if(n==='peaks'&&task.count===55)j.fog.forEach(r=>r.fill(1));
   else if(n==='dunes'&&task.count===4)j.reading=[0,1,2,3];
   else if(frontierKeys.includes(n)){
    const nodes=j.nodes.filter(v=>v.stage!=null);
    check(nodes.length>=task.count,'route length');
    nodes.slice(0,task.count).forEach(v=>v.done=true);
   }else if(task.count===1)j.cleared=true;
   else j.found=task.count;
   check(!bondsReturn13(s,j,false,true),'failed return');
   check(!bondsReturn13(s,{...j},true),'stale journey');
   check(bondsReturn13(s,j,!!j.cleared),'proof '+i+' '+step);
   check(!bondsReturn13(s,j,true),'duplicate proof');s.journey=null;
   const before=s.xp;
   if(step%2){
    const board=bondPuzzle13(i,p);
    draws.add(i+':'+board.cells.join(','));
    check(!bondResolve13(s,i,step,board.end),'skip board');
    for(const k of board.cells.slice(1)){
     check(bondResolve13(s,i,step,k),'move '+i+' '+step+' '+k);
     check(validBonds13(JSON.parse(JSON.stringify(s))),'save move');
    }
   }else check(bondResolve13(s,i,step,(fork>>(step/2))&1),'promise');
   check(!bondResolve13(s,i,step,0)&&s.xp===before+bondXp13(step),'duplicate or missing XP');
   check(p.step===step+1&&validBonds13(s),'progress');
  }
  const ally=bondAlly13(b,i);
  check(ally!==i&&ally>=0&&bondPower13(s,ally)>0,'alliance');
  check(bondPower13(s,i)===(i===1?15:3),'rank');
  check(!nextBond13(i,p)&&s.xp===300,'complete');
 }
 check(draws.size===18,'challenge variants');
 state=fresh();
 const b=state.bonds13;
 b.folk.forEach(p=>Object.assign(p,{step:3,votes:[0,0]}));
 startExpanse(state,2,1);
 const j=state.journey,base=fieldVision(j);
 b.lead=2;
 check(Math.abs(fieldVision(j)-base-2)<.001,'lookout');
 b.lead=1;j.hp=1;
 check(tonic(state)&&j.hp===56,'remedy');
 b.lead=0;j.loot=cost(20,16,8,4);
 const lost=lostSupplies(state,j);
 check(lost.wood===3&&lost.stone===2&&lost.gold===0&&lost.food===0,'dry pack');
 return '24 histories, 144 milestones, 18 challenge variants, save validation, shared skills, all three powers';
}

(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4200);
  const ev=x=>p.evaluate(x),tap=cmd=>p.locator('[data-do="'+cmd+'"]:visible').last().tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/bonds13-'+name+'.png'})};
  await p.goto(pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');console.log('PASS',await ev(checkTrails));
  await ev('state=fresh();state.sound=false;refresh()');
  const open=async()=>{await tap('realm');await tap('bonds13:open')};
  await open();
  for(const [width,height] of [[262,534],[320,568],[568,320],[360,780]]){
   await p.setViewportSize({width,height});await tap('bonds13:view-2');
   assert(await ev("modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1"));
   assert(await ev("modal.querySelector('h2').getBoundingClientRect().height<=32"),'Companions heading wraps');
   await shot('view-'+width);
  }
  await tap('bonds13:view-0');await tap('bonds13:lead-0');await tap('close');
  await ev(`(()=>{
   startWild(state,'wood');const j=state.journey;
   for(const w of j.nodes.filter(v=>v.t==='wisp')){j.x=w.x;j.z=w.z;wildUse(state,w)}
   refresh();wildMap()
  })()`);
  assert.match(await p.locator('.bondField13').innerText(),/Return alive/);
  assert(await p.locator('.bondField13').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight),'objective below fold');
  await shot('map');
  await ev('homecoming(false)');
  assert.match(await p.locator('#modal').innerText(),/Kit/);
  await tap('close');await open();
  await tap('bonds13:pick-0-0-0');await shot('choice');
  await tap('bonds13:move-0-0-0');
  assert.equal(await ev('state.bonds13.folk[0].step'),1);
  await tap('close');
  await ev(`(()=>{
   startWild(state,'coast');const j=state.journey;
   for(const w of j.nodes.filter(v=>v.t==='beacon').slice(0,2)){j.x=w.x;j.z=w.z;wildUse(state,w)}
   homecoming()
  })()`);
  await tap('close');await open();
  await tap('bonds13:move-0-1-1');await tap('bonds13:undo-0-1');
  await tap('bonds13:move-0-1-1');await shot('board');
  await p.reload();await open();
  assert.deepEqual(await ev('state.bonds13.folk[0].path'),[1]);
  for(const k of [2,6,5,9,10,11])await tap('bonds13:move-0-1-'+k);
  assert.equal(await ev('state.bonds13.folk[0].step'),2);
  assert.equal(await ev('checkSave(state)'),true);
  await shot('receipt');
  await tap('bonds13:rest-0');assert.equal(await ev('bondPower13(state,0)'),0);
  assert.deepEqual(errors,[]);
  console.log('PASS Kingdom, 4 layouts, Wild lands, map hint, two partial returns, pact, undo, mid-board reload, finish, rest');
 }finally{await b.close()}
})()
