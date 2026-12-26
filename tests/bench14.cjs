'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  const tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap(),ev=source=>p.evaluate(source);
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/bench14-'+name+'.png'})};
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');await ev('state=fresh();state.sound=false;refresh()');
  await tap('catalog');const search=p.locator('#craftSearch');
  await search.fill('Field medicine 1');await tap('catalog:pick-r64');await shot('craft');
  const detail=()=>p.locator('#craftDetail').innerText();
  assert.match(await detail(),/Field tents/,'Missing workshop must not hide the study requirement');
  assert.match(await detail(),/Build .*Industry/);
  assert.equal(await p.locator('[data-do="catalog:make-r64"]').isDisabled(),true);
  await search.fill('medicine warcraft');assert.equal(await p.locator('.craftTile').count(),4);
  await search.fill('potion');assert.equal(await p.locator('.craftTile').count(),9);
  await search.fill('iron ingot');assert.equal(await p.locator('[data-do="catalog:pick-ingot"]').count(),1);
  await tap('close');await tap('learn');await tap('learn:3');
  const node=p.locator('[data-do="study:64"]');
  assert.match(await node.innerText(),/Field medicine/);
  await tap('study:64');await shot('recipe');
  assert.match(await p.locator('.studySelection').innerText(),/1 Tonic/);
  assert.match(await p.locator('.studySelection').innerText(),/Academy required/);
  await tap('close');
  await ev(`state=fresh();state.sound=false;state.chapter=10;state.domain.known=[60,61,63];state.town[0].l=5;
  state.town.push({t:'academy',l:3,x:8,z:6,at:1},{t:'forge',l:3,x:-8,z:6,at:1},{t:'alchemist',l:1,x:9,z:-6,at:1});
  state.gold=90;state.domain.ink=90;refresh()`);
  await tap('learn');await tap('learn:3');await tap('study:64');await tap('studyPay:64');
  assert(await ev('state.domain.known.includes(64)'));await tap('close');await tap('catalog');
  await search.fill('field tents');assert.equal(await p.locator('.craftTile').count(),1,'Discovered recipes must remain searchable by study');
  const before=await ev('state.potion');await tap('catalog:make-r64');assert.equal(await ev('state.potion'),before+1);
  await tap('close');await tap('learn');
  const n=await ev(`(()=>{let count=0;
   const recipes=workshopRecipes();
   for(const r of recipes.filter(r=>/^r[0-9]+$/.test(r.id))){
    const q=studies[+r.id.slice(1)],card=studyCard(q),[k,v]=Object.entries(r.output)[0];
    if(!card.includes(r.name)||!card.includes(r.station)||!card.includes(v+' '+materialName10(k)))throw Error('recipe mismatch '+q.id);
    if(k==='potion'&&v>1&&!card.includes(v+' Tonics'))throw Error('Incorrect count label '+q.id);
    count++;
   }return count;
  })()`);assert.equal(n,24);
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
   await p.setViewportSize({width,height});
   const bad=await ev(`(()=>{const bad=[];for(const q of studies.filter(q=>q.n%5===4)){
    researchHall(q.branch,'',q.id);
    const card=modal.querySelector('.studySelection'),board=modal.querySelector('.researchMap'),node=board.querySelector('.selected');
    if(card.scrollWidth>card.clientWidth+1||node.scrollWidth>node.clientWidth+1||board.clientHeight<134||modal.firstChild.scrollWidth>modal.firstChild.clientWidth+1)bad.push(q.id);
   }return bad;})()`);
   assert.deepEqual(bad,[],width+' '+JSON.stringify(bad));await shot('layout-'+width);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS missing workshop and study, multi-term search, research to craft touch purchase, 24 matched recipes, 96 mobile recipe layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
