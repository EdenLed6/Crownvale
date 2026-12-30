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
   const issues=[];let checks=0;
   const ok=(a,m)=>{checks++;if(!a)issues.push(m)};
   const run=(name,fn)=>{try{fn()}catch(e){issues.push(name+' '+e.stack)}};
   const reset=()=>{cancelControls();state=fresh();state.chapter=10;recenter();refresh();return state};
   const msg=t=>$('toast').textContent.includes(t);
   run('tablet',()=>{
    const s=reset();action('nine');action('nineHint');
    ok(!!modal.querySelector('.pzHint'),'hint missing');
    modal.querySelector('.card').dispatchEvent(new KeyboardEvent('keydown',{key:'Tab',bubbles:true}));
    action('digit:6');action('nineReset');ok(s.tiles[1]===0,'reset');
    action('checkNine');ok(!s.moon&&msg('15'),'partial square');
    for(const digit of [1,6,5,7,4,2])action('digit:'+digit);
    const xp=s.xp;action('checkNine');ok(s.moon&&s.xp===xp+85&&modal.innerText.includes('Moonstone'),'moonstone');
    action('checkNine');ok(s.xp===xp+85,'repeat claim');
   });
   run('city',()=>{
    const s=reset();ok(!gameBack(),'back at home');
    action('brief:0');ok(modal.innerText.includes('Pack leader'),'brief');
    modal.click();ok(modal.hidden,'outside click');
    s.chapter=0;action('brief:3');ok(modal.hidden,'locked brief');
    action('travel');action('brief:0');ok(gameBack()&&!modal.querySelector('.worldSheet')&&!modal.hidden,'preview Back');
    closePanel();action('up:0');ok(msg('requirements'),'locked');
    action('move:1');action('rotatePlan');ok(placement.turn===1,'turn');
    placement.x=0;placement.z=-1;action('put');ok(placement&&msg('Cannot'),'overlap');
    gameBack();ok(!placement&&s.town[1].turn==null,'move cancel');
    action('plan:stable');ok(townEditor?.offer==='stable','locked plan');finishWorkshop(true);
    action('get:1');ok(!modal.hidden,'empty income');
    const b=s.town[1],food=s.food;b.at=Date.now()-300100;action('get:1');
    ok(s.food===food+1&&!modal.hidden,'site income');
    closePanel();b.at=Date.now()-300100;action('get:1');ok(s.food===food+2&&modal.hidden,'pin income');
    s.gold=0;action('market');action('buy:gold');action('buy:food');
    ok(s.food===food+2&&msg('Not enough'),'unfunded trade');
    closePanel();s.town.push({t:'forge',l:1,x:9,z:6,at:Date.now()},{t:'barracks',l:1,x:10,z:-4,at:Date.now()});
    action('forge');action('smith');action('craft:blade');ok(!s.blade&&msg('workshop'),'empty forge');
    action('training');action('train:valor');ok(!s.training&&msg('Need'),'tuition');
    s.chapter=9;s.boss=true;action('judgment:watch');ok(s.verdict==='watch','judgment');
    action('not-a-command');ok(s.verdict==='watch','unknown command');
   });
   run('plots',()=>{
    const s=reset();
    const fake=(x,z)=>({t:'house',l:1,x,z,at:Date.now()});
    for(const [x,z] of [[5.9,-2.7],[6.5,5.6],[-2.1,9.4],[9.6,1.4],[6.6,9.8],[1.9,10.3],[-3.6,-6.1],[4.3,-7.2],[10.4,-5]])s.town.push(fake(x,z));
    action('plan:mill');ok(placement&&!plot(s,placement.x,placement.z),'fallback plot');action('cancel');
    for(let x=-14;x<=14;x+=4)for(let z=-12;z<=13;z+=4)s.town.push(fake(x,z));
    action('plan:mill');ok(townEditor?.page==='districts','full city');finishWorkshop(true);
   });
   run('trials',()=>{
    const s=reset();action('trial:0');const j=s.journey;ok(j.trial===1&&j.road,'trial');
    action('walkRoad');tickRoad(30);ok(msg('Trial'),'trial arrival');
    roomDoor('Q');ok(msg('No passage'),'missing door');enterRoom('Q');ok(j.room==='entry','unreachable door');
    const paw=j.nodes.find(n=>n.t==='track');
    j.x=paw.x;j.z=paw.z;harvest(s,paw);
    ok(j.tracked&&!j.medal&&!awardTrial(s),'trail alone must not pay a star');
    const d=Object.keys(current(j).exits).find(d=>current(j).exits[d]==='camp');
    Object.assign(j,gateAt(d));enterRoom(d);ok(j.medal&&s.medals[0]===1,'trial star');
    s.vault={region:true};homecoming();ok(!s.vault,'regional board cleanup');
   });
   run('oath',()=>{
    const s=reset();action('oathBrief:3');ok(modal.innerText.includes('empty flask'),'oath panel');
    action('swear:3');const j=s.journey;ok(j.oath&&j.road,'swear');
    delete j.road;refresh();j.hp=30;action('drink');ok(j.hp===30&&msg('No tonics'),'oath tonic');
    interact({t:'camp'});ok(msg('No blessings'),'oath camp');
    j.oath=false;j.hp=health(s);action('drink');ok(msg('full health'),'full hp');
    approach(null);interact({t:'stone'});ok(!goal,'stale target');
    gameBack();ok(!modal.hidden,'journey back');closePanel();
    delete j.rooms;delete j.room;refresh();interact(null);ok(!!goal,'legacy seek');
    j.nodes.forEach(n=>n.done=true);interact(null);ok(msg('Area cleared'),'empty legacy room');
   });
   run('dunes',()=>{
    const s=reset();startWild(s,'dunes');const j=s.journey;
    refresh();j.code=[0,2];action('clearSky');ok(!j.code.length,'clear sequence');
    action('solveSky');ok(msg('grind'),'bad sky');
    closePanel();j.cleared=true;scout(j);ok(!s.journey,'finished scout');
   });
   run('models',()=>{
    const s=reset();s.quality=false;sagaWeather(sagaStyles[0]);s.quality=true;
    for(let i=0;i<12;i++){
     const m=pawn('boss',0xaaaaaa,{heroBoss:i,heroType:5});
     ok(m.isMesh&&m.geometry.attributes.position.count>0&&m.geometry.attributes.position.array.every(Number.isFinite),'boss '+i);
    }
    const g=new T.Group();for(const k of [1,2,3])heldWeapon(g,k,0x123456,0x111111);
    ok(g.children.length>6&&pawn('man').geometry.attributes.position.array.every(Number.isFinite),'weapons and villager');
    let rejected=false;try{wildProp({t:'absent'})}catch(e){rejected=e instanceof RangeError}
    ok(rejected,'missing landmark');
    const city=root3.children;root3.children=[];try{ok(chimneySmoke()===null,'empty town smoke')}finally{root3.children=city}
    wildJournal();ok(modal.innerText.includes('keepsakes'),'first visit');
    startWild(s,'wood');refresh();trailMarks(s.journey)(0);
    const j=s.journey;j.nodes.filter(n=>n.t==='wisp').forEach(n=>n.done=true);
    goal=null;scout(j);ok(!goal,'stale objective');
   });
   return {issues,checks};
  });
  console.log(result);errors.push(...result.issues);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
