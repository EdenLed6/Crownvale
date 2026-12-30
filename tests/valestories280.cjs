'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s);
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  assert(await ev("typeof valeStories280!=='undefined'"),'Briarwood story catalogue missing');
  await ev('closePanel();state=fresh();state.sound=false;refresh()');
  const result=await p.evaluate(()=>{
   const check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const seen=new Set(),shapes=new Set(),landmarks=()=>cityScenery.filter(x=>x.name==='Briarwood legacy');
   check(!valeImpact280(state)&&!landmarks().length,'Legacy save must stay clear');
   const empty=()=>({ends:[-1,-1,-1,-1,-1]});
   state.vale280=empty();
   check(!valeImpact280(state),'Empty history');
   for(const [i,story] of valeStories280.entries()){
    check(story.ends.length===2&&story.goal&&story.blurb&&story.title,'Required story beats');
    for(const [choice,end] of story.ends.entries()){
     const s=structuredClone(state);
     s.vale280.ends[i]=choice;
     const original=JSON.stringify(s);
     const g=new T.Group();
     valeLandmarks280(s,g);
     const bounds=new T.Box3().setFromObject(g);
     check(!bounds.isEmpty()&&bounds.min.y>=0&&bounds.max.y<=3.6,'Trophy bounds');
     shapes.add(JSON.stringify(g.children[0].children.map(x=>[x.position,x.scale,x.rotation])));
     const history=valeImpact280(s);
     check(history.includes(end.result)&&!history.includes(story.ends[1-choice].result),'Wrong ending');
     check(!history.includes('data-do'),'History must not lead to solution');
     check(JSON.stringify(s)===original,'Drawing a receipt paid or mutated state');
     check(Object.entries(end.pay).length&&Object.entries(end.pay).every(([k,v])=>goods.includes(k)&&Number.isInteger(v)&&v>0&&v<=32),'Reward');
     seen.add(end.result);
    }
   }
   state.vale280.ends=[0,1,0,1,0];
   rebuild();
   check(landmarks().length===1,'Expected one batch');
   const old=landmarks()[0],position=old.geometry.attributes.position;
   check(position.count<4000,'Trophy geometry budget');
   const sample=new V().fromBufferAttribute(position,0),keep=state.town[0];
   keep.x+=2;keep.z-=1;keep.turn=1;
   rebuild();
   const rotated=landmarks()[0];
   check(landmarks().length===1&&old!==rotated&&old.parent===null,'Stale duplicate trophy');
   const next=new V().fromBufferAttribute(rotated.geometry.attributes.position,0);
   check(Math.abs(next.x-keep.x-(sample.z-keep.z-1))<.001&&Math.abs(next.z-keep.z+sample.x-keep.x+2)<.001,'Trophies did not follow Highkeep');
   townEditor={};syncCityEditor();
   check(!rotated.visible,'City editor clutter');
   townEditor=null;syncCityEditor();
   check(rotated.visible,'Lost trophy after editing');
   state.town[0].turn=0;keep.x-=2;keep.z+=1;refresh();
   return [seen.size,shapes.size];
  });
  assert.deepEqual(result,[10,10]);
  if(process.env.SHOTS280)await p.screenshot({path:path.join(process.env.SHOTS280,'legacy-keep.png')});
  for(const [width,height] of [[320,568],[640,320]]){
   await p.setViewportSize({width,height});
   await ev("closePanel();openPane('quest')");
   await p.locator('[data-tab161="completed"]').tap({timeout:5000});
   assert.equal(await p.locator('.legacy280 .receipt161').count(),5);
   assert(await ev('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'));
   if(process.env.SHOTS280)await p.screenshot({path:path.join(process.env.SHOTS280,'legacy-'+width+'.png')});
  }
  await ev("closePanel();state=fresh();state.chapter=2;state.sound=false;refresh();worldAtlas()");
  assert.equal(await ev("questGuide(state,'pale').where"),'World › Tales');
  assert.equal(await ev("questGuide(state,'case0').where"),'World › Tales › Hearth Inn');
  await p.locator('.atlasTools [data-do=tales]').tap({timeout:5000});
  const heading=()=>p.locator('#modal .headrow').innerText();
  const tap=op=>p.locator('[data-do="'+op+'"]:visible').first().tap({timeout:5000});
  assert.match(await heading(),/Tales of the Vale/i);
  await tap('vale:open');
  for(let i=0;i<5;i++){
   await tap('vale:brief:'+i);
   assert.equal(await p.locator('[data-do="vale:start:'+i+'"]').count(),1);
   assert.equal(await p.locator('.valePay280').count(),2);
   if(i%2)await tap('goBack');else await ev("gameBack()");
   assert.equal(await p.locator('[data-do^="vale:brief:"]').count(),5,'Back lost Briarwood stories');
  }
  await ev("gameBack()");
  assert.match(await heading(),/Tales of the Vale/i);
  await ev("gameBack()");
  await p.locator('.atlasTools [data-do=sagas]').tap({timeout:5000});
  assert.match(await p.locator('#modal .headrow').innerText(),/Sagas/i);
  assert.deepEqual(errors,[]);
  console.log('PASS 5 adventures, 10 outcomes, single batched city model, rotation, editing, two journal layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
