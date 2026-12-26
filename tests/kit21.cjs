'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const files=['rules','legends','progress','dungeon','wild','hunt','hero'];
function duelTests(){
 const s=fresh();heroInit(s);s.chapter=2;
 assert(depart(s,0));const j=s.journey;
 j.room='hunt';j.nodes=current(j).nodes;
 const n=threat(j);heroEnemy(s,n,0);
 j.x=n.x;j.z=n.z+1;
 n.heroType=0;n.range=2;n.rest=0;n.cycle=1;
 advance(s,.05);assert.equal(n.tactic,'pounce');
 assert(n.wind>0);n.wind=.25;
 assert(heroCast(s,0));advance(s,.3);
 assert(n.open>0,'Parrying reveals a weak point');
 const hp=n.hp,dmg=attack(s,n);
 assert.equal(hp-n.hp,dmg);assert(dmg>power(s)*1.25);
 const runner={...n,x:j.x+1,z:j.z,rest:.5,wind:0,heroType:5,slow:0,follow:false};
 const oldZ=runner.z;heroPursue(j,runner,1,.05);
 assert.notEqual(runner.z,oldZ,'Thieves circle during recovery');
 const enemy2={...runner,rest:0,wind:0,heroType:2};
 j.nodes.push(enemy2);
 n.wind=.9;n.chain=true;
 heroPursue(j,enemy2,1,.01);
 assert(!enemy2.wind,'Stacked warnings must leave a defensive window');
 n.wind=0;n.chain=false;
 for(let style=0;style<6;style++){
  enemy2.heroType=style;
  const signatures=new Set();
  for(let k=0;k<6;k++){enemy2.cycle=k;windUp(j,enemy2);signatures.add(enemy2.moveName)}
  assert(signatures.size>=2,'Enemy should alternate intentions for style '+style);
 }
 console.log('PASS tactical mix, parry, flank and warning spacing');
}
async function kit(){
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(5000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=async name=>{if(process.argv.includes('--captures'))await p.screenshot({path:'qa/v21-'+name+'.png'})};
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await p.evaluate(()=>document.fonts.ready);
  await tap('bag');assert.deepEqual(errors,[]);
  assert.equal(await p.locator('.hrSlot').count(),8);
  assert(await ev('document.querySelector(".hrSlots").getBoundingClientRect().height<215'),'Fit all 8 gear slots in two compact rows');
  assert(await p.locator('.hrHint').isVisible());await shot('hero-start');
  await tap('close');
  await ev('Object.assign(state.hero,{lands:12,dust:99,wins:30,marks:1,bag:[0,10,14,3,4,5,6,7,8,9,141].map(id=>({id,gem:-1,enchant:-1}))});heroKit(state).wear=[0,3,4,5,6,7,8,9];state.town.push({t:"forge",l:2,x:5.9,z:-2.7,at:Date.now()},{t:"barracks",x:10,z:5,l:1,at:1});refresh()');
  await tap('bag');await shot('hero-kit');
  await tap('hr:catalog');
  await p.locator('#hrFilter').fill('Gull');await tap('hr:item:10');
  assert(await p.locator('.hrCompare').isVisible());await shot('hero-compare');
  await tap('hr:back');assert.equal(await p.locator('#hrFilter').inputValue(),'Gull');
  assert.equal(await p.locator('.hrPattern:visible').count(),1);
  await tap('hr:item:10');assert(await ev('window.gameBack()'));
  assert.equal(await ev('document.querySelector("#hrFilter")?.value'),'Gull','Android Back must preserve the query');
  assert.equal(await p.locator('.dvBack').count(),1,'Use one return control');
  await tap('hr:item:10');await tap('hr:equip:10');assert.equal(await ev('heroWeapon(state)'),3);
  assert(await p.locator('.hrCompare').isVisible(),'An equipment action should keep the item open');
  await tap('hr:back');assert.equal(await p.locator('#hrFilter').inputValue(),'Gull');
  await tap('close');await tap('realm');await tap('inspect:6');await tap('station:service');await tap('hr:tree');await tap('hr:tree:1');await tap('hr:tree:1:15');await tap('hr:learn:15');
  assert(await ev('state.hero.skills.includes(15)'));
  assert(await p.locator('[data-do="hr:tree:1:15"].hrOn').isVisible(),'Learning should retain the selected node');
  await tap('hr:bar');await tap('hr:tree');assert(await p.locator('[data-do="hr:tree:1:15"].hrOn').isVisible());
  await shot('hero-skills');
  for(const [width,height] of [[320,568],[375,812],[844,390]]){
   await p.setViewportSize({width,height});
   await tap('close');await tap('bag');assert.equal(await ev('modal.querySelector("h2").textContent'), 'Hero');assert(await ev('document.querySelector(".card").scrollWidth<=document.querySelector(".card").clientWidth'));for(const action of ['hr:slot:0','hr:item:10','hr:tree','hr:bar']){
    if(action==='hr:tree'){await tap('close');await tap('realm');await tap('inspect:6');await tap('station:service');}
    await tap(action);assert(await ev('document.querySelector(".card").scrollWidth<=document.querySelector(".card").clientWidth'));
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS compact slots, selection and query restoration, compare, equip, talent focus and narrow layouts');
 }finally{await browser.close()}
}
(async()=>{
 if(!process.argv.includes('--combat'))await kit();
 if(!process.argv.includes('--ui'))eval(files.map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n')+'\n('+duelTests.toString()+')()');
})().catch(e=>{console.error(e);process.exitCode=1});
