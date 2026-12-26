'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
function exerciseCourts(){
 const ok=(v,msg)=>{if(!v)throw Error(msg)};
 const freshCourt=(chapter=2)=>Object.assign(fresh(),{chapter,food:9000,wood:9000,stone:9000,gold:9000,victories:0});
 const act=(s,op,i=0,k=0)=>realmAction5(s,op,i,k,s.realms5?.seq||0);
 const advance=s=>{s.victories++;resolveRealms5(s)};
 let s=freshCourt(1);
 ok(!act(s,'envoy')&&!s.realms5,'chapter gate');
 s.chapter=2;s.victories=211;
 const old=JSON.stringify(s);resolveRealms5(s);
 ok(JSON.stringify(s)===old&&validRealms5(s)&&reign5(s).every(n=>n===0),'legacy worlds stay intact');
 s.journey={};ok(!act(s,'trade'),'no orders on the road');s.journey=null;
 s.food=0;ok(!act(s,'trade')&&!s.realms5,'no credit');
 s.food=90;
 ok(act(s,'envoy')&&act(s,'envoy')&&s.realms5.peers[0].pact,'ally');
 ok(!act(s,'deploy')&&!act(s,'envoy')&&s.realms5.orders===1,'pact protects');
 const snapshot=JSON.stringify(s);
 resolveRealms5(s);resolveRealms5(s);
 ok(JSON.stringify(s)===snapshot,'no progress without play');
 for(const corrupt of [c=>c.acts=[0,0,0,0],c=>c.peers[0].trust=0,c=>c.peers[1].intel=4,c=>c.event=2,
  c=>c.orders=4,c=>c.peers.pop(),c=>c.owner[0]=3,c=>c.served=2,c=>c.support=8,c=>c.wards[0]=3,c=>c.start--]){
  const fake=JSON.parse(snapshot);corrupt(fake.realms5);ok(!validRealms5(fake),'accepted invalid '+corrupt);
 }
 ok(act(s,'break')&&!act(s,'scout'),'spending the last order');
 s=freshCourt();s.calling5=emptyCalling5();
 const kit=s.calling5.kits[0],demo=newRealms5(s),army=army5(s,demo),base=exchange5(s,demo,0);
 kit.paths=[0,3,6];s.calling5.guard=[1,2,3,4,5];
 ok(army5(s,demo)===army+3,'five wardens and Knight');
 s.calling5.guard.push(6);ok(army5(s,demo)===army+3,'guard cap');
 ok(exchange5(s,demo,0).n===base.n+2&&act(s,'trade')&&s.realms5.peers[0].trust===2,'merchant and envoy');
 const silver=s.realms5.peers[2];silver.trust=-3;
 ok(!act(s,'trade',2),'embargo');
 kit.item=3;delete s.steel;
 ok(act(s,'trade',2)&&s.steel===3,'signet breaks embargo, missing old steel stock');
 s=freshCourt();const blank=newRealms5(s);
 const spring=exchange5(s,blank,0).need,foe=conflict5(s,blank,0).defend;
 s.victories=9;
 ok(exchange5(s,blank,0).need===spring+1&&conflict5(s,blank,0).defend===foe+1,'winter economics and war');
 const issue=neighborhood5(s,blank,2).need;
 s.stories5={decisions:[1]};ok(neighborhood5(s,blank,2).need===Math.max(0,issue-2),'sanctuary');
 const books=neighborhood5(s,blank,4).need;
 s.stories5.decisions[0]=2;ok(neighborhood5(s,blank,4).need===Math.max(0,books-2),'school');
 s.town.push({t:'infirmary',l:1,x:5,z:5},{t:'baths',l:1,x:13,z:5});
 const sick=neighborhood5(s,blank,1);
 s.town.at(-1).x=10;
 const healed=neighborhood5(s,blank,1);
 ok(healed.need<sick.need&&healed.close&&!sick.close,'real layout');
 for(let n=0;n<24;n++){
  const k=[0,3,6,1,4,7,2,5][n%8];
  ok(!act(s,'fund',0,k+8)&&act(s,'fund',0,k)&&validRealms5(s),'funding '+k);
  advance(s);
 }
 ok(s.realms5.wards.every(v=>v===3)&&!act(s,'fund')&&act(s,'rally'),'max civic levels');
 s=freshCourt();
 ok(act(s,'scout')&&!act(s,'scout'),'spy cannot duplicate');
 const enemy=s.realms5.peers[0],stance=enemy.stance;
 advance(s);ok(enemy.intel===2&&enemy.stance===stance,'stable forecast');
 const f=conflict5(s,s.realms5,0),move=(stance+1)%3;
 ok(f.tactics[move]>f.tactics[stance]&&act(s,'deploy',0,move)&&s.realms5.wins===1,'counter wins');
 ok(act(s,'fortify',0,f.next)&&!act(s,'fortify',0,f.next)&&s.realms5.garrison[f.next]===3,'fortification');
 ok(enemy.trust===-3&&act(s,'envoy')&&!act(s,'trade'),'must restore trust');
 const paid=s.wood;advance(s);ok(s.wood===paid+1&&validRealms5(s),'retained holding pays');
 s=freshCourt();
 ok(!act(s,'raid',1)&&act(s,'scout',1),'intel required to raid');
 const target=s.realms5.peers[1],power=target.power;
 ok(act(s,'raid',1)&&target.power===power-2&&!target.intel&&target.trust===-1&&!act(s,'raid',1)&&validRealms5(s),'raid consumes intelligence and provokes war');
 s=freshCourt();
 ok(act(s,'envoy',2)&&act(s,'envoy',2),'second alliance');
 for(let n=0;n<36&&cession5(s.realms5,2)<0;n++)advance(s);
 const k=cession5(s.realms5,2);
 ok(k>=0&&act(s,'accord',2,k)&&!act(s,'accord',2,k)&&validRealms5(s)&&s.realms5.owner[k]===3,'peaceful claim');
 s=freshCourt();
 ok(act(s,'fund',0,4)&&!act(s,'fund',0,4)&&act(s,'fund',0,1)&&validRealms5(s),'choose needs once per round');
 s.stories5={decisions:[1],ferry:[],wax:[]};resolveRealms5(s);
 ok(s.realms5.turn===1,'story verdict awards order');
 s=freshCourt();
 for(let k=0;k<8;k++){
  const pressure=newRealms5(s);
  s.town=s.town.filter(b=>b.t==='keep');
  const base=serviceCost5(s,pressure,k);
  const [,,,,a,b]=issueBook5[k];s.town.push({t:a,l:1,x:1,z:1},{t:b,l:1,x:1,z:6});
  pressure.wards[k]=3;
  ok(serviceCost5(s,pressure,k)!==base,'paired service bonus '+k);
 }
 s=freshCourt(10);
 s.town.push(...['fortress','barracks','range','siege','house'].map((t,i)=>({t,l:12,x:i*4+11,z:15,at:0})));
 ok(act(s,'scout'),'start mature campaign');
 const history=new Set(),seasons=new Set();
 for(let n=0;n<1200;n++){
  advance(s);
  const c=s.realms5,i=Math.floor(n/5)%3,forecast=conflict5(s,c,i);
  const move=forecast.tactics.indexOf(Math.max(...forecast.tactics));
  const planned=[['fund',0,agenda5(c)],['scout',i],['deploy',i,move],['envoy',i],['trade',i]][n%5];
  ok(act(s,...planned)||act(s,'rally',0,agenda5(c)),'deadlock '+n);
  ok(validRealms5(s),'invalid state '+n);
  if(n%53===0){s=JSON.parse(JSON.stringify(s));ok(checkSave(s),'failed checkpoint '+n)}
  history.add(c.owner.join(''));seasons.add(season5(s));
 }
 ok(s.realms5.turn===1200&&history.size>15&&seasons.size===4&&reign5(s).every(v=>v===18),'long horizon');
 return {turns:s.realms5.turn,territoryPatterns:history.size,wins:s.realms5.wins};
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(5300);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do^="r5:'+a+':"]:visible').first().tap();
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  console.log(await ev(exerciseCourts));
  const snap=async k=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/realms5-'+k+'.png'})};
  await ev('document.fonts.ready;state=fresh();state.sound=false;state.chapter=2;state.victories=4;refresh();management(0);action("station:service")');
  assert.equal(await p.locator('.dais5 summary').count(),1,'Highkeep has no visible diplomacy service');
  await p.locator('.dais5 summary').tap();
  await snap('court');
  await tap('trade');
  assert(await ev('checkSave(state)&&state.realms5.acts[3]===1&&!realmAction5(state,"trade",0,0,0)'));
  await tap('scout');await snap('spy');
  await ev('state.victories++;save();save()');
  await p.reload();
  assert(await ev('state.realms5.turn===1&&state.realms5.acts[2]===1&&checkSave(state)'));
  await ev("management(0);action('station:service')");
  await p.locator('.dais5 summary').tap();
  await tap('campaign');await snap('battle');await tap('deploy');
  assert(await ev('state.realms5.acts[1]===1&&checkSave(state)'));
  await tap('homes');await tap('request:0:5');await snap('homes');
  assert(await ev("document.querySelector('.dais5 article').textContent.includes('Cut purses')"));
  await tap('rally');
  assert(await ev('state.realms5.acts[0]===1&&state.realms5.served===32&&checkSave(state)'));
  for(const [width,height] of [[320,568],[360,780],[412,860],[720,360]]){
   await p.setViewportSize({width,height});
   for(const tab of ['homes','select','campaign']){
    await tap(tab);
    assert.deepEqual(await ev(`(()=>{
     const errors=[],c=document.querySelector('.dais5');
     if(c.scrollWidth>c.clientWidth+1||modal.firstChild.scrollWidth>modal.firstChild.clientWidth+1)errors.push('overflow '+innerWidth);
     for(const b of c.querySelectorAll('button')){
      b.scrollIntoView({block:'center'});
      const r=b.getBoundingClientRect(),top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      if(r.width<40||r.height<42||r.left<0||r.right>innerWidth+1||!b.contains(top))errors.push([b.dataset.do,r.width,r.height,r.left,r.right,top?.tagName]);
     }
     return errors;
    })()`),[],width+' '+tab);
   }
  }
  await ev('closePanel();refresh()');
  assert(await ev('!!root3.getObjectByName("realmCrest5")'));
  await snap('city');
  assert.deepEqual(errors,[]);
  console.log('PASS border council touch, trust, intelligence, battle, citizen appeals, reload and four mobile layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
