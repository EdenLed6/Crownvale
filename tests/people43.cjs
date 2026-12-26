'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  page.setDefaultTimeout(5000);page.on('pageerror',e=>errors.push(e.stack));
  const tap=a=>page.locator('[data-do="'+a+'"]:visible').last().tap(),ev=script=>page.evaluate(script);
  await page.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.2/web/index.html':'web/index.html')).href);
  const photo=async tag=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/people43-'+tag+'.png'})};
  await ev('document.fonts.ready');await ev('state.sound=false;state.chapter=2;state.victories=9;refresh();management(0)');
  await tap('station:service');
  assert.equal(await page.locator('.crew43 summary').count(),1,'Highkeep is missing Town pairs');
  await page.locator('.crew43 summary').tap();
  await tap('hire43:0');
  assert.deepEqual(await ev('[state.people43.bond[0],state.food,checkSave(state)]'),[0,24,true]);
  await photo('assigned');
  await ev('state.victories++;save();save()');
  assert.deepEqual(await ev('[state.people43.bond[0],state.food,checkSave(state)]'),[1,27,true]);
  await page.reload();await ev("state.explorations={wood:1};save();state.victories++;save();management(0);action('station:service')");
  await page.locator('.crew43 summary').tap();
  await photo('choice');await tap('craft43:0:1');
  assert(await ev("modal.querySelector('.cargoHouse42').textContent.includes('Pair +1')"),'stale cargo after picking partnership');
  assert(await ev("Array.from(modal.querySelectorAll('.roster43 button span')).every(x=>x.clientWidth>=95)"),'collapsed roster');
  assert.deepEqual(await ev('[state.people43.bond[0],loadPlan42(state,0).n,checkSave(state)]'),[5,6,true]);
  await page.reload();await ev('closePanel();refresh()');
  assert.deepEqual(await ev('[loadPlan42(state,0).n,folk.filter(p=>p.userData.resident43).length]'),[6,2]);
  await photo('walk');
  const street=await ev(`(()=>{
   const shop=root3.getObjectByName('crewLantern43'),res=folk.filter(o=>o.userData.resident43);
   if(!shop)return false;
   const y=shop.rotation.z,signs=new Set();
   for(let k=0;k<120;k++){
    walkCity(k*.11);
    const [a,b]=res;
    if(a.position.distanceTo(b.position)<.45||a.userData.route!==b.userData.route)return false;
    signs.add(shop.rotation.z);
   }
   return signs.size>80&&y!==shop.rotation.z&&cityScenery.includes(shop);
  })()`);
  assert(street,'Animated work sign and partners missing');
  const stats=await page.evaluate(()=>{
   const ok=(v,msg)=>{if(!v)throw Error(msg)};
   const base=()=>{const s=fresh();s.chapter=2;s.victories=13;return s};
   const s=base();ok(!hire43(s,5),'missing workplaces');ok(!hire43(s,99),'invalid pair');
   ok(hire43(s,0),'assignment');ok(!hire43(s,0)&&!craft43(s,0,1),'double order');
   s.journey={};ok(!hire43(s,1),'away');s.journey=null;
   const old=s.town.splice(1,1)[0];s.victories++;resolveCrew43(s);
   ok(s.people43.bond[0]===0,'vacant workspace');s.town.push(old);resolveCrew43(s);ok(s.food===24,'unearned pay');
   s.echo43={record:[1]};resolveCrew43(s);ok(s.people43.bond[0]===1,'story effort');
   s.outlands=Array(20).fill(0);s.outlands[0]=1;resolveCrew43(s);ok(s.people43.bond[0]===3,'terrain change');
   const bad=[p=>p.work=8,p=>p.bond[0]=13,p=>p.bond.pop(),p=>p.pick[0]=1,p=>p.seen[0]++,p=>p.seen[1]=-1,p=>p.last=4,p=>p.bond[1]=-1,p=>p.pick=null];
   for(const fn of bad){const v=structuredClone(s);fn(v.people43);ok(!validCity42(v),'invalid '+fn)}
   for(const [i,a] of pairs43.entries())for(const pick of [1,2]){
    const x=base();
    for(const t of new Set(pairs43.map(q=>q.site)))if(!lvl(x,t))x.town.push({t,l:1,x:0,z:0});
    ok(hire43(x,i),'assign '+i);
    for(let k=1;k<=12;k++){
     x.victories++;resolveCrew43(x);ok(x.people43.bond[i]===k,'effort '+i);
     if(k===4){
      ok(craft43(x,i,pick)&&!craft43(x,i,3-pick),'double craft');
      ok(crewExtra43(x,'load',a.load)===Number(pick===1),'cargo at choice');
      ok(crewExtra43(x,'deal',i)===Number(pick===2),'deal at choice');
     }
     ok(validCity42(JSON.parse(JSON.stringify(x))),'reload '+i+' at '+k);
    }
    ok(crewExtra43(x,'load',a.load)===1&&crewExtra43(x,'deal',i)===1,'both trades');
    const [site,good]=neighbors43[i],spot=x.town.find(b=>b.t===a.site);
    x.town=x.town.filter(b=>b.t!==site);
    const near={t:site,l:1,x:spot.x+6.01,z:spot.z};x.town.push(near);
    ok(!crewNear43(x,i),'out of range');
    near.x=spot.x+6;ok(crewNear43(x,i),'in range');
    x.outlands=Array(20).fill(0);x.outlands[1]=1;
    const bag=good==='ore'||good==='ink'?x.domain:x,original=bag[good];resolveCrew43(x);resolveCrew43(x);
    ok(bag[good]===original+1,'specialty '+i);
    x.city42=blankCity42();x.city42.deals=i;
    const v=trader42(x);x[v.k]=60;
    const wallet=v.out==='ore'||v.out==='ink'?x.domain:x,before=wallet[v.out];
    ok(trade42(x,i)&&wallet[v.out]===before+arrivals42[i][5]+1,'trade boost paid');
    ok(!trade42(x,i),'merchant replay');
    x.victories+=3000;resolveCrew43(x);ok(x.people43.bond[i]===12,'max bond');
   }
   return {pairs:pairs43.length,invalid:bad.length};
  });
  await ev("management(0);action('station:service')");
  await page.locator('.crew43 summary').tap();
  for(const [width,height] of [[320,570],[360,780],[425,900],[720,360]]){
   await page.setViewportSize({width,height});
   assert(await ev("Array.from(modal.querySelectorAll('.crew43, .crew43 button')).every(x=>x.scrollWidth<=x.clientWidth+1&&(x.tagName!=='BUTTON'||x.offsetHeight>=44))"),'overflow '+width);
  }
  assert.deepEqual(errors,[]);console.log('PASS town pair services, mobile controls, persistence, active rewards',stats);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
