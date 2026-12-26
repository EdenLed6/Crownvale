'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.6/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');

  const result=await p.evaluate(()=>{
   let count=0;
   const ok=(v,label)=>{count++;if(!v)throw Error(label)};
   const reset=()=>{cancelControls();closePanel();state=fresh();state.chapter=10;recenter();refresh();return state};
   let s=reset();s.quality=true;
   startConstruction(0);animateConstruction(0);animateConstruction(1.5);
   ok(!construction&&!root3.children.find(o=>o.userData.build===0).scale.distanceTo(new T.Vector3(1,1,1)),'construction ended');
   detailScale=.7;frameWindow=frameTotal=stableWindows=previousFrame=0;
   for(let f=1;f<=192;f++)adjustResolution(.016*f);
   ok(detailScale>.7,'quality recovery');
   startWild(s,'marsh');
   let j=s.journey;
   const invalid=mutate=>{const v=structuredClone(j);mutate(v,v.nodes.filter(n=>n.stage!=null));ok(!validFrontier(v),String(mutate))};
   invalid(v=>v.scouts=10);invalid(v=>v.x=-17);invalid((v,a)=>delete a.at(-1).final);
   invalid((v,a)=>a[0].stage=2);invalid((v,a)=>a[0].x++);invalid((v,a)=>a[1].done=true);invalid(v=>v.rescued=true);
   const step=activeFrontierStep(j);j.x=step.x;j.z=step.z;ok(wildCanTap(j,step),'frontier tap');
   s=reset();startWild(s,'isles');j=s.journey;
   j.nodes.filter(n=>n.stage!=null&&!n.final).forEach(n=>n.done=true);j.clock=2;
   ok(frontierTask(j).text.includes('High tide'),'tide');
   activeFrontierStep(j).done=true;ok(frontierTask(j).text==='Journey complete','complete');
   s=reset();startExpanse(s,0,1);j=s.journey;refresh();
   j.hazards=[fieldCell(j.x,j.z)];const hp=j.hp;updateField(j,.05);updateField(j,.05);
   ok(hp-j.hp===4,'ground immunity');j.cleared=true;resolveField(s);ok(j.cleared,'repeat field clear');
   ok(bestiarySight({},{})&&!bestiarySight({grid:Array(841).fill(1),x:fieldScale*70,z:-14*fieldScale},{x:-14*fieldScale,z:-14*fieldScale}),'sight guard');
   Object.assign(j,{x:0,z:0,grid:Array(841).fill(1),cleared:false});
   goal={x:1,z:0};tick(.02);ok(j.x>0,'open field destination');j.x=0;goal=null;
   const foe=(r,v,d,b=-1)=>bestiaryFoe(r,v,1,d,0,b);
   for(const [r,v,d,turn] of [[1,2,2,0],[1,1,3,0],[0,4,3,0],[0,0,3,0],[0,1,1,0],[0,2,3,0],[0,2,1,0],[5,2,1,0],[10,2,1,0],[0,40,1,2],[0,15,1,2],[0,25,1,1]]){
    const n=foe(r,v,d);j.nodes=[n];n.beast.turn=turn;if(v===40)n.hit=.25;
    bestiaryTick(s,n,.04,0,0);
    ok(bestiaryValid(n)&&n.beast.sense>0&&(n.walk||n.face<0),'foe '+r+'/'+v);
    if(v>=15)ok(bestiaryPlan(n.beast).code===({15:'B',25:'P',40:'J'})[v],'mutation');
   }
   const boss=foe(0,0,2,0),ally=foe(0,0,4);j.nodes=[boss,ally];boss.hp=1;
   bestiaryTick(s,boss,.02,0,0);ok(boss.beast.phase===3&&ally.beast.alarm>0,'boss enrage');
   bestiaryWind(j,boss,'J');bestiaryTick(s,boss,boss.wind,3,0);
   const x=boss.x;bestiaryTick(s,boss,.07,0,0);ok(boss.x<x&&boss.beast.lunge<.29,'leap');
   s=reset();depart(s,2);j=s.journey;
   delete j.rooms;delete j.room;refresh();status();ok(modal.innerText.includes('defeated'),'legacy map');closePanel();
   ok(direction(1,0).z<0,'legacy heading');
   s=reset();depart(s,2);j=s.journey;
   const mob=monster(2,j.x+.4,j.z,false,false);
   j.nodes=current(j).nodes=[mob];refresh();
   Object.assign(mob,{slow:1,shell:1,open:1,rest:1});
   goal={x:j.x+1,z:j.z};const before=j.x;tick(.02);
   ok(j.x>before&&[mob.slow,mob.shell,mob.open].every(a=>a===.98),'movement and timers');
   j.shot=.15;j.mark={index:0,room:j.room,damage:5000,x:mob.x,z:mob.z};animateWorld(1);
   ok(shot.visible&&Number.isFinite(shot.position.x),'projectile');
   heroAdvance(s,.2);ok(mob.done&&!j.mark,'projectile finish');
   const room=current(j);room.circuit=true;room.nodes=j.nodes=Array.from({length:6},()=>({done:true,plate:'E'}));
   sagaCircuitHUD(j);ok($('toast').textContent.includes('Runes linked'),'circuit');
   s=reset();depart(s,2);j=s.journey;j.oath=true;j.hp=1;
   const n=monster(2,j.x,j.z,false,false);j.nodes=current(j).nodes=[n];refresh();windUp(j,n);n.wind=.01;
   tick(.02);ok(!s.journey&&j.broken&&j.notified&&modal.innerText.includes('Defeat')&&modal.innerText.includes('Oath incomplete')&&modal.innerText.includes('Frostbite'),'broken oath');
   return count;
  });
  console.log('PASS',result,'supplemental checks');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
