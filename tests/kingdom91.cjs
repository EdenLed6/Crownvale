'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const host=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[],issues=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const ev=v=>p.evaluate(v),tap=v=>p.locator(v+':visible').last().tap(),act=v=>tap('[data-do="'+v+'"]');
  const shot=async n=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/kingdom91-'+n+'.png'})};
  await p.goto('http://127.0.0.1:'+host.address().port);
  await ev("state.sound=false");
  await act('realm');await tap('.paths8 summary');await tap('[data-path8="1"]');
  if(!(await p.locator('[data-ship8]').isEnabled()))issues.push('Shipping blocked until seal choice');
  await shot('merchant');
  await act('close');
  await ev('state.chapter=6;state.town[0].l=2;state.wood=price(state.town[1].t,1).wood;state.stone=state.gold=state.food=300;state.steel=50;takePath8(state,1);refresh()');
  await act('realm');await tap('.paths8 summary');await tap('[data-ship8="0"]');
  await tap('.buildTab9');
  const stale=await ev(`[...modal.querySelectorAll('.sites .ready')].map(n=>+n.dataset.do.split(':')[1]).filter(i=>!canPay(state,price(state.town[i].t,state.town[i].l)))`);
  if(stale.length)issues.push('Stale upgrade cards '+stale);
  await act('inspect:1');await shot('station');
  if(!/20 timber/i.test(await p.locator('.station .blocker').innerText()))issues.push('Missing upgrade amount');
  if(await ev("!!modal.querySelector('.stationArt .preview9')"))issues.push('Field preview selector also styles upgrade models');
  await act('close');await ev('state=fresh();state.sound=false;refresh()');
  await act('bag');await shot('hero');
  if(!/dungeon/i.test(await p.locator('.hrHint').innerText()))issues.push('First gear reward source');
  if(/choose a calling|all gear · 0/i.test(await p.locator('.hrBook').innerText()))issues.push('Empty inventory distraction');
  await act('hr:slot:0');
  if(await p.locator('#hrFilter:visible').count())issues.push('Search and rarity offered for empty slot');
  await act('hr:back');
  if(await p.locator('[data-do="hr:kit:1"]:visible').count())issues.push('New player offered identical empty kits');
  await act('close');
  const x=await ev(()=>{
   const s=fresh(),stock=s.wood,gold=s.gold;
   if(ship8(s,1)||s.paths8)return 'wrong order mutates';
   if(!ship8(s,0)||s.paths8.active!==-1||s.paths8.points[1]!==4||s.wood!==stock-20||s.gold!==gold+8||ship8(s,1)||!checkSave(s))return 'first unsupported shipment';
   return '';
  });if(x)issues.push(x);
  await ev("state.hero.marks=1;state.hero.dust=25;state.town.push({t:'forge',l:1,x:8,z:6,at:Date.now()});state.steel=10;state.wood=0;state.gold=300;refresh()");
  await act('catalog');await act('catalog:pick-g0');
  if(!/6 timber/i.test(await p.locator('#craftDetail').innerText()))issues.push('Missing forge amount');
  await shot('craft');await act('close');
  await ev("state.wood=300;save();refresh()");await act('catalog');await act('catalog:pick-g0');await act('catalog:make-g0');await act('close');await act('bag');await act('hr:quick:0');await act('hr:equip:0');await act('close');
  await p.reload();assert(await ev("heroKit(state).wear[0]===0&&state.hero.dust===23&&checkSave(state)"));
  for(const [width,height] of [[320,480],[360,740],[740,360]]){
   await p.setViewportSize({width,height});
   await act('realm');await tap('.wards7 summary');
   const snag=await ev(()=>{
    const rows=Array.from(modal.querySelectorAll('.districtPad9 button')).map(b=>b.getBoundingClientRect());
    return rows.length!==9||rows.some((r,i)=>r.width<44||r.height<44||rows.slice(i+1).some(q=>Math.min(q.bottom,r.bottom)>Math.max(q.top,r.top)+.01&&Math.min(q.right,r.right)>Math.max(q.left,r.left)+.01));
   });
   if(snag)issues.push('District touch targets '+width);
   if(width===320)await shot('district');
   await act('close');
  }
  assert.deepEqual(issues,[]);assert.deepEqual(errors,[]);
  console.log('PASS uncommitted merchant, receipt, stale cards, building preview and starter hero');
 }finally{await b.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
