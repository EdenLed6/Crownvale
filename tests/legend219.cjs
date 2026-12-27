'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(5500);p.on('pageerror',e=>errors.push(e.message));
  const ev=src=>p.evaluate(src),tap=selector=>p.locator(selector).first().tap();
  const shot=async key=>{if(process.env.SHOTS219)await p.screenshot({path:path.join(process.env.SHOTS219,'legend-'+key+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  await ev('document.fonts.ready');
  assert.equal(await ev("typeof legendGuide219"),'function','Companion guide missing');

  await ev(()=>{for(const journey of [null,{found:0},{found:3,tier:2},{found:3,tier:3,nodes:[]}])omenHUD219({journey})});
  assert.equal(await p.locator('#omen219').count(),0);
  await ev(()=>{state=fresh();state.chapter=10;state.sound=false;heroInit(state);closePanel();refresh();bonds13()});
  await tap('.campDoor219');
  for(const [width,height] of [[320,480],[568,320],[390,844],[360,780]]){
   await p.setViewportSize({width,height});
   const item=p.locator('.camp219 nav button').last();
   await item.scrollIntoViewIfNeeded();
   assert(await item.evaluate(el=>{
    const box=el.getBoundingClientRect();
    return box.left>=0&&box.right<=innerWidth&&box.height>=44&&el.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
   }),'covered companion '+width);
  }
  await tap('[data-do="legend219:camp-3"]');
  await shot('camp');
  await tap('[data-do="legend219:b-3"]');
  assert(await ev(()=>checkSave(state)&&legendGuide219(state).where.includes(regions23[7].name)),'guide');
  await tap('.camp219 .campDoor219');
  await tap('.campDoor219');
  await shot('task');
  const arcs=await ev(()=>{
   const outcomes=new Set(),ok=(v,msg)=>{if(!v)throw Error(msg)};
   for(let i=0;i<8;i++)for(const c of ['a','b'])for(const k of ['0','1']){
    const s=fresh();s.sound=false;s.chapter=10;heroInit(s);
    ok(legendGuide219(s)===null&&validLegend219(s),'legacy');
    ok(vow219(s,i,c)&&!vow219(s,i,c)&&!vow219(s,i,k),'vow');
    ok(checkSave(s)&&rankLegend219(s,i)===1,'start '+i);
    const t=tale219(i,c),j={wild:'expanse',expanse:t[1],hp:health(s),fog:[1,1],grid:[1,1],found:3,cleared:true};
    ok(legendPreview219(s,j),'preview');
    ok(!legendReturn219(s,{...j,hp:0},true),'death');
    ok(!legendReturn219(s,{...j,under43:true},true),'under');
    ok(!legendReturn219(s,{...j,expanse:20},false),'wrong place');
    ok(!legendReturn219(s,{...j,fog:[0,1],hp:health(s)/2,found:2},false),'incomplete');
    ok(legendReturn219(s,j,true)&&!legendReturn219(s,j,true)&&legendGuide219(s).progress==='2/3','earned');
    const xp=s.xp,steel=s.steel;
    ok(vow219(s,i,k)&&!vow219(s,i,k)&&s.xp===xp+45&&s.steel===steel+(k==='0'?2:0),'final '+i+' '+c+' '+k);
    outcomes.add(t[5+2*Number(k)]);
    ok(rankLegend219(s,i)===2&&legendGuide219(s)===null&&checkSave(s),'finish');
    const partner=partner219(i,c);
    s.legend219.paths[partner]='b!0';
    ok(rankLegend219(s,i)===(k==='0'?2:3),'bond');
    for(const bad of [null,'a0','c','a!2','!','x','b!11']){
     s.legend219.paths[partner]=bad;ok(!validLegend219(s),'bad path');
    }
   }
   return outcomes.size;
  });
  assert.equal(arcs,32);

  const abilities=await ev(()=>{
   const scores=[];
   for(let i=0;i<8;i++){
    const score=active=>{
     const s=fresh();heroInit(s);if(active)vow219(s,i,'a');
     s.journey={hp:1,hits:0,stamina:0,counter:1,nodes:[],x:0,z:0};
     const j=s.journey,n={elite:true,max:100,hp:100,x:0,z:1};
     if(i===0)return -heroMitigate(s,1000);
     if(i===3||i===5||i===7)return heroDamage(s,n,1000);
     if(i===4||i===6){heroOnKill(s);return i===4?j.hp:j.stamina}
     legendReturn219(s,{wild:'expanse',cleared:true,hp:10,expanse:19},true);
     return i===1?s.gold:s.xp;
    };
    scores.push(score(true)-score(false));
   }
   return scores;
  });
  assert(abilities.every(x=>x>0),JSON.stringify(abilities));
  await ev(()=>{
   const j={wild:'expanse',expanse:7,hp:health(state),found:3};
   if(!legendReturn219(state,j,false))throw Error('No return credit');
   camp219(3);
  });
  await tap('[data-do="legend219:1-3"]');
  assert(await ev(()=>state.legend219.paths[3]==='b!1'&&checkSave(state)));
  await shot('ending');
  const duels=await ev(()=>{
   const kinds=new Set(),ok=(v,msg)=>{if(!v)throw Error(msg)};
   for(let i=0;i<20;i++)for(const id of [0,1]){
    const n=bestiaryFoe(i,2,4,0,0,id),b=n.beast;
    n.role='lord';n.rest=0;
    const j={wild:'expanse',nodes:[n],seed:73,expanse:i,hp:200,found:3,x:.9,z:0},s={journey:j},k=archetype219(b);
    ok(!tickOmen219(s,n,.01,false,.9),'hidden');
    ok(tickOmen219(s,n,.01,true,.9)&&bestiaryValid(n),'opened '+i);
    kinds.add(k);
    const o=b.omen219;o.left=7;ok(!bestiaryValid(n),'clock');o.left=5;
    const miss=structuredClone(j),foe=miss.nodes[0];
    const fog=structuredClone(j),hidden=fog.nodes[0];
    ok(!tickOmen219({journey:fog},hidden,.1,false,3)&&!hidden.wind&&!hidden.beast.omen219,'fog cancel');
    const low=bestiaryFoe(i,2,2,0,0,id);low.role='lord';low.rest=0;
    ok(!tickOmen219(s,low,.01,true,.9),'intro difficulty');
    miss.walk=true;
    tickOmen219({journey:miss},foe,5,true,3);
    ok(foe.wind>0&&bestiaryValid(foe),'failed '+k);
    if(k===0||k===3){
     j.walk=true;tickOmen219(s,n,1,true,3);ok(!o.quiet,'reset');
     j.walk=false;tickOmen219(s,n,1.7,true,.9);
    }
    if(k===1||k===2){
     const wrong=structuredClone(j),target=wrong.nodes[0];
     answerOmen219(wrong,target,k===1?(mark219(wrong,target)+1)%3:0);
     ok(target.wind>0&&bestiaryValid(target),'early or wrong');
     ok(bestiaryDamage(s,n,130)===1,'armor');
     o.left=1;answerOmen219(j,n,k===1?mark219(j,n):0);
    }
    if(k===4)answerOmen219(j,n,id);
    if(k===5){
     ok(!answerOmen219(j,n,1),'ram locked');
     for(const a of [0,2,1])ok(answerOmen219(j,n,a)&&bestiaryValid(n),'siege');
    }
    ok(k===4?n.wind&&b.code===(id?'V':'M'):n.open>2,'result '+k);
    ok(!tickOmen219(s,n,.01,true,.9)&&!answerOmen219(j,n,0)&&bestiaryValid(n),'repeat');
   }
   return kinds.size;
  });
  assert.equal(duels,6);
  await ev(()=>{
   closePanel();Math.random=roll23(72);
   startExpanse(state,1,5);
   const j=state.journey,n=j.nodes.find(v=>v.role==='lord');
   j.found=3;for(const q of j.nodes)if(q.site!=null)q.done=true;
   j.x=n.x-.78;j.z=n.z;n.rest=0;
   bestiaryTick(state,n,.02,0,0);
   if(!n.beast.omen219||!checkSave(state))throw Error('Invalid opening '+JSON.stringify(n.beast));
   recenter(j.x,j.z);refresh();save();window.crownPause();
  });
  await p.reload();
  assert(await ev(()=>checkSave(state)&&!!state.journey.nodes.find(n=>n.beast?.omen219)));
  await tap('[data-do="close"]');
  await p.locator('#omen219').waitFor();

  for(const [width,height] of [[320,480],[568,320],[360,780]]){
   await p.setViewportSize({width,height});
   assert(await p.locator('#omen219 button').first().evaluate(b=>{
    const r=b.getBoundingClientRect(),pt=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
    return r.width>=44&&r.height>=44&&b.contains(pt);
   }),'covered rite '+width);
   assert(await p.locator('#omen219').evaluate(el=>{
    const a=el.getBoundingClientRect();
    return [...document.querySelectorAll('#hud button[data-do]')].every(v=>{
     const b=v.getBoundingClientRect();
     return b.width===0||b.height===0||a.right<=b.left||a.left>=b.right||a.top>=b.bottom||a.bottom<=b.top;
    });
   }),'Rite covers HUD '+width);
   if(width!==360)await shot('boss'+width);
  }
  await shot('boss');
  const which=await ev(()=>archetype219(state.journey.nodes.find(n=>n.beast?.omen219).beast));
  if(which===1)await tap('#omen219 button:has(ellipse)');
  else if(which===4)await tap('#omen219 button');
  else throw Error('Unexpected variant '+which);
  assert(await ev(()=>{const n=state.journey.nodes.find(v=>v.role==='lord');return n.beast.omen219===0&&checkSave(state)}),'settled');
  assert.deepEqual(errors,[]);
  console.log({arcs,duels,abilities,which,touchWidths:4,errors});
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
