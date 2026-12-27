'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const ev=x=>p.evaluate(x),tap=key=>p.locator('[data-do="citizen190:'+key+'"]:visible').last().tap();
  const shot=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'../run190/citizen-'+tag+'.png'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("state.sound=false;refresh();management(0)");
  assert.equal(await p.locator('[data-do="citizen190:door-0"]').count(),1,'Highkeep resident not discoverable');
  await tap('door-0');await shot('keep');
  assert(await ev('!state.citizens190'));
  await tap('item-0-1');assert(!await ev('state.citizens190'));
  await tap('item-0-0');
  assert(await ev('state.citizens190[0].found===1&&checkSave(state)'));
  await p.reload();await ev('management(0)');await tap('door-0');
  await tap('item-0-2');
  assert(await ev('citizenGuides190(state)[0].areas[0]==="zone:0"'));
  await shot('lead');
  await ev("citizenReturn190(state,{id:0},true);management(0)");await tap('door-0');await shot('choice');
  await tap('gift-0-1');await tap('confirm-0-1');await shot('gift');
  assert.match(await p.locator('.thanks190').innerText(),/Open court/,'Must show the selected promise');
  const life=await p.evaluate(()=>{
   const residents=()=>cityScenery.filter(o=>o.name==='Resident190');
   const changes=()=>JSON.stringify(residents().map(o=>o.position.toArray()));
   const names=residents().map(o=>o.userData.name);
   const era=()=>cityScenery.find(o=>o.name==='Age190')?.userData.era;
   const start=era();animateWorld(1);const first=changes();animateWorld(3);const moved=first!==changes();
   state.motion6=true;animateWorld(5);const rest=changes();animateWorld(7);const still=rest===changes();
   townEditor=true;animateWorld(9);const hidden=residents().every(o=>!o.visible)&&cityScenery.filter(o=>o.name==='Age190').every(o=>!o.visible);
   townEditor=false;state.town[0].l=7;rebuild();const end=era();state.town[0].l=1;state.motion6=false;rebuild();
   return {names,moved,still,hidden,start,end};
  });
  assert(life.names.includes('Iva')&&life.names.includes('Perrin')&&life.names.includes('Nessa')&&life.moved&&life.still&&life.hidden&&life.start===1&&life.end===3,JSON.stringify(life));
  assert(await ev("state.citizens190[0].vows==='1'&&checkSave(state)"));
  await p.reload();
  assert(await ev("state.citizens190[0].vows==='1'"));
  const result=await p.evaluate(()=>{
   function ok(v,k){if(!v)throw Error(k)}
   let branches=0,checks=0;
   const places=new Set();
   for(let side=0;side<8;side++){
    const s=fresh();s.chapter=10;
    for(const a of people190)if(!lvl(s,a.site))s.town.push({t:a.site,l:1,x:12,z:12});
    for(let n=0;n<3;n++)for(let i=0;i<people190.length;i++){
     const task=task190(s,i);
     const step=(side>>n&1)+1;
     ok(!advance190(s,i,'gift',step),'early gift');ok(!advance190(s,i,'item',task.sequence[1]),'wrong object');
     for(const v of task.sequence)ok(advance190(s,i,'item',v),'missing clue');
     ok(validCitizens190(s),'invalid clues');checks++;
     const [k,id]=task.key.split(':'),j=k==='land'?{expanse:+id}:k==='wild'?{wild:id}:{id:+id};
     const d=s.citizens190[i];places.add(task.key);
     for(const entry of [{...j,road:{}},{...j,under43:true},{...j,hp:0},{id:84}])citizenReturn190(s,entry,true);
     citizenReturn190(s,j,false);ok(!d.ready,'invalid evidence');citizenReturn190(s,j,true);
     ok(d.ready&&validCitizens190(s),'lost proof');checks++;
     ok(advance190(s,i,'gift',step)&&!advance190(s,i,'gift',step),'duplicate reward');
     ok(validCitizens190(s),'invalid reward');checks++;branches++;
    }
    const k=s.citizens190[0].vows[1]==='1'?17:19;
    const paid={expanse:k};
    ok(citizenReturn190(s,paid,true).includes('Iva')&&!citizenReturn190(s,paid,true),'Kin cannot pay twice on one return');
    ok(!validCitizens190({...s,citizens190:[{}]}),'invalid length');
    for(const edit of [{vows:'7'},{found:5},{ready:true},{vows:'1111'},{vows:'111',found:1}]){
     const c=structuredClone(s);Object.assign(c.citizens190[0],edit);ok(!validCitizens190(c),'tamper');
    }
   }
   return {branches,checks,places:places.size};
  });
  const labels=await p.evaluate(()=>{
   const s=fresh();s.chapter=10;
   advance190(s,0,'item',0);advance190(s,0,'item',2);
   const hint=citizenPreview190(s,'zone:0');
   citizenReturn190(s,{id:0,legend:1},true);
   if(s.citizens190[0].ready)throw Error('Pale King gave credit');
   citizenReturn190(s,{id:0},true);advance190(s,0,'gift',1);
   const q=task190(s,0);for(const k of q.sequence)advance190(s,0,'item',k);
   atlas23.under43=true;const cave=citizenPreview190(s,q.key);atlas23.under43=false;
   const surface=citizenPreview190(s,q.key);
   return {hint,cave,surface};
  });
  assert.match(labels.hint,/dungeon/i);assert.match(labels.cave,/no credit/i);assert.match(labels.surface,/surface/i);
  for(const [width,height] of [[320,480],[360,780],[393,852],[568,320]]){
   await p.setViewportSize({width,height});
   const sizes=await p.evaluate(()=>{
    const all=[];
    for(let i=0;i<people190.length;i++){
     const p=people190[i];
     if(!lvl(state,p.site))state.town.push({t:p.site,l:1,x:12,z:12});
     visit190(i,stationIndex(p.site));
     const card=modal.querySelector('.card');
     const clipped=card.scrollWidth>card.clientWidth+1;
     const bad=[...modal.querySelectorAll('.object190')].some(b=>b.getBoundingClientRect().width<46||b.getBoundingClientRect().height<46||!b.querySelector('svg')?.childElementCount);
     if(bad||clipped)all.push({i,clipped,bad});
    }
    return all;
   });
   assert.deepEqual(sizes,[],width+'x'+height+' room fit '+JSON.stringify(sizes));
   if(width===393)await shot('archive');
  }
  assert.equal(result.branches,192);assert(result.places>=20);assert.deepEqual(errors,[]);
  console.log('PASS',result);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
