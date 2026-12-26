'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv[2]||'web/index.html')).href);
  const result=await p.evaluate(()=>{
   const failures=[];let checks=0;
   const check=(actual,message)=>{checks++;if(!actual)failures.push(message)};
   const reset=()=>{closePanel();state=fresh();state.chapter=10;return state};
   let s=reset();
   depart(s,2);
   let j=s.journey;
   function visit(k){
    j.room=k;j.nodes=current(j).nodes;current(j).seen=true;
   }
   const stand=n=>{j.x=n.x;j.z=n.z};
   visit('trial');
   const trap=j.nodes.find(n=>n.t==='trap');
   stand(trap);
   const hp=j.hp;
   trap.wind=.03;j.immune=.04;
   check(advance(s,.05)===0&&j.hp===hp,'trap hit despite immunity at impact');
   j.hp=hp;trap.wind=.03;j.immune=.03;
   check(advance(s,.05)===0&&j.hp===hp,'trap hit on exact immunity boundary');
   j.hp=hp;trap.wind=.03;j.immune=.02;
   check(advance(s,.05)===14&&j.hp===hp-14,'trap missed after immunity expired');
   j.immune=0;j.hp=3;trap.wind=.03;
   check(advance(s,.05)===3&&j.hp===0,'lethal trap reports more damage than remaining health');
   visit('camp');stand(j.nodes[0]);
   check(!pledge(s,'guard')&&j.hp===0,'camp revived a defeated player');
   s=reset();s.visits=3;depart(s,0);j=s.journey;
   visit('cache');const chest=j.nodes.find(n=>n.t==='chest');stand(chest);chest.reserve='gold';refresh();lockPanel();
   const gold=s.gold,potions=s.potion,roll=Math.random;
   function turnLock(n,aligned){
    const raf=window.requestAnimationFrame;
    let next,now=performance.now();
    try{
     window.requestAnimationFrame=f=>{next=f;return 1};
     startLock();
     n.pins.angle=aligned?n.pins.target:n.pins.target<0?80:-80;
     const turn=document.getElementById('turnLock');
     turn.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}));
     for(let i=0;i<120&&next&&turn.isConnected;i++)next(now+=40);
    }finally{window.requestAnimationFrame=raf}
   }
   resolveChest(true);
   check(s.gold===gold&&s.potion===potions&&!chest.done,'direct call bypassed skill check');
   turnLock(chest,true);
   check(s.potion===potions+2&&s.gold===gold+9&&modal.innerText.includes('false bottom')&&!modal.innerText.includes('pick snaps'),'clean unlock plus gold reserve shown as a failed attempt');
   resolveChest(true);
   check(s.gold===gold+9&&s.potion===potions+2,'duplicate chest claim');
   s=reset();depart(s,1);j=s.journey;visit('cache');
   const poorChest=j.nodes.find(n=>n.t==='chest');stand(poorChest);poorChest.reserve='gold';refresh();lockPanel();
   const coins=s.gold;
   turnLock(poorChest,false);
   check(s.gold===coins+4&&modal.innerText.includes('pick snaps'),'gold reserve should not change broken pick outcome');
   s=reset();s.tiles=[8,1,6,3,5,7,4,9,2];
   const xp=s.xp;
   check(solvedNine(s.tiles)&&winNine(s)&&!winNine(s)&&s.xp===xp+85,'ninth stone one award');
   s.town.push({t:'barracks',l:1,x:9,z:8,at:1},{t:'forge',l:2,x:9,z:-8,at:1});
   s.xp=2000;give(s,cost(200,200,200,200));s.steel=30;
   check(train(s,'grace')&&train(s,'grace')&&!train(s,'grace')&&rankOf(s,'grace')===2,'training cap');
   s.hero.marks=2;s.hero.wins=3;s.hero.lands=1;s.hero.dust=10;
   refresh();openPane('inspect:'+(s.town.length-2));openPane('station:service');openPane('hr:tree:0:1');
   check(modal.innerText.includes('Needs '+heroNodes[0].label),'locked talent prerequisite');
   check(!heroChange(s,'learn',1)&&heroChange(s,'learn',0)&&heroChange(s,'learn',1),'skill dependencies');
   const pattern=heroCatalog[1],metal=s.steel;
   check(heroChange(s,'make',1)&&s.hero.dust===10-heroEmbers(pattern)&&s.steel===metal-heroRecipe(pattern).steel,'recipe charged precisely');
   check(heroChange(s,'equip',1)&&!heroChange(s,'break',1)&&heroChange(s,'equip',1)&&heroChange(s,'break',1),'salvage protection');
   s=reset();trialStart(s,0);j=s.journey;
   const gate=pathTo(j,'camp');Object.assign(j,gateAt(gate));check(passage(j,gate)&&j.room==='camp','open passage');
   stand(j.nodes[0]);check(pledge(s,'steel')&&!pledge(s,'guard'),'single blessing');
   visit('lair');j.nodes[0].done=true;finishRoom(s);
   check(j.cleared&&!awardTrial(s)&&!convoy(s)&&j.heroClaimed,'clear before all rooms');
   for(const q of Object.values(j.rooms))q.seen=true;
   check(!convoy(s)&&awardTrial(s)&&!awardTrial(s),'medal without convoy exploit');
   for(const q of Object.values(j.rooms))for(const n of q.nodes)if(enemy(n))n.done=true;
   check(convoy(s)&&!convoy(s)&&!heroVictory(s,j)&&s.hero.bag.length===1,'no repeated convoy or gear');
   s=reset();oathBrief(1);
   check(modal.querySelector('[data-do="swear:1"]')&&swear(s,1),'oath available');
   j=s.journey;visit('hunt');j.nodes.find(enemy).done=true;j.rune=true;
   check(barred(j,pathTo(j,'lair')).includes('vault')&&directionHint(j).text.includes('vault'),'vault guard blocks oath');
   j.cleared=true;j.steelEarned=2;check(!oathAward(s),'guard blocks award');
   j.rooms.vault.nodes.find(enemy).done=true;check(oathAward(s)&&!oathAward(s)&&s.writs[1]===1,'oath award credited once');
   s=reset();depart(s,0);j=s.journey;
   Object.assign(j,{x:0,z:0,hp:2000,roll:0,cool:0,stamina:100});
   const unit=t=>Object.assign(monster(0,0,1,false,false),{heroType:t,cycle:1,rest:0});
   const striker=unit(0),warden=unit(3);j.nodes=[striker,warden];
   const plain=heroDamage(s,striker,100);
   heroPursue(j,warden,1,.05);heroPursue(j,striker,1,.05);
   check(warden.tactic==='brace'&&warden.wind>0&&!striker.wind&&heroDamage(s,striker,100)<plain,'brace protects adjacent ally, no simultaneous warnings');
   heroRecover(j,warden,1,true);check(warden.open>0&&!warden.shell,'parry opens guard');
   j.ward=2;check(heroMitigate(s,80)===40,'ward halves damage');j.ward=0;
   for(let i=0;i<12;i++){
    const boss=monster(0,0,1,true,false);
    heroEnemy(s,boss,i,true);j.nodes=[boss];boss.cycle=2;
    Object.assign(j,{x:0,z:0,stamina:100,heroCD:Array(14).fill(17),hp:2000});
    windUp(j,boss);check(boss.omen&&boss.wind>1,'omen '+i);
    const lost=advance(s,boss.wind);
    check(lost>0&&j.hp===2000-lost,'omen impact '+i);
    if(i===1)check(j.z<0,'boss knockback');
    if(i===2)check(j.stamina===60,'boss stamina drain');
    if(i===7)check(j.heroCD.every(t=>t===17-1.72+2),'silence cooldown');
   }
   s=reset();
   try{Math.random=roll23(159);startExpanse(s,0,1)}finally{Math.random=roll}
   j=s.journey;
   const beast=j.nodes.find(n=>n.beast&&!n.role);stand(beast);beast.rest=0;
   bestiaryTick(s,beast,.02,0,0);check(beast.wind>0,'frontier telegraph');
   for(const guarded of [true,false]){
    bestiaryWind(j,beast,'D');const before=j.hp;
    const damage=bestiaryTick(s,beast,beast.wind,0,guarded?3:0);
    check(guarded?damage===0&&j.counter>0:damage>0&&before-j.hp===damage,'beast contact '+guarded);
   }
   s=reset();const book=s.saga.books[0];book.contract=[0,4];book.story=1;
   check(sagaEnding(s)===0&&sagaList(s,0,'contract').length===38,'faction votes and available contracts');
   const job=sagaRecommend(s,0);
   check(!!job&&!sagaLock(s,job.region,job.kind,job.index),'playable next recommendation');
   sagaMenu(0,'contract');check(modal.querySelector('.sagaTab.selected').innerText.includes('2/10'),'two contracts on faction tab');
   closePanel();check(sagaLaunch(s,0,'contract',2,-1,true),'risk contract starts');
   j=s.journey;
   check(Object.keys(j.rooms).filter(k=>k.startsWith('r')).every(k=>j.saga.targets.includes(k)),'risk survey covers all branches');
   sagaPuzzle(j);
   const v=s.vault;check(v.region&&modal.querySelector('.dvBoard'),'saga gate board');
   for(let i=0;i<40&&!vaultWin(v);i++)vaultAction('vaultStep:'+vaultHint(v));
   check(vaultWin(v),'saga vault solvable');vaultAction('vaultClaim');
   check(j.saga.solved&&!s.vault,'gate remains solved');
   s=reset();sagaLaunch(s,0,'trial',0);j=s.journey;
   const m=j.saga,e=m.encounter;e.id=5;
   check(sagaDecide(s,0)&&!sagaDecide(s,1),'single encounter choice');
   const first=m.targets[0];visit(first);
   check(sagaTarget(j)===first,'rune override pending');
   const rune=j.nodes.find(n=>n.t==='rune');stand(rune);harvest(s,rune);
   check(sagaTarget(j)!==first,'override cleared');
   visit('lair');for(const n of j.nodes)n.done=true;finishRoom(s);
   check(m.stageWon&&sagaAdvance(s,'arm')&&m.floor===1&&j.boon==='steel'&&s.saga.finishes.length===1,'trial second floor');
   visit('lair');for(const n of j.nodes)n.done=true;finishRoom(s);
   check(m.awarded&&!sagaClear(s,j)&&s.saga.books[0].trial.includes(0),'trial rewarded once');
   s=reset();s.saga.finishes=['chest','chest'];
   sagaLaunch(s,0,'contract',3);j=s.journey;
   check(j.saga.end!=='chest','diversify repeated ending');
   Object.assign(j.saga.encounter,{id:3,used:true,left:1,hp:j.hp,option:0});
   sagaArrival(j);check(j.saga.encounter.complete&&j.boon==='guard','unwounded arrival boon');
   s=reset();s.hero.bag.push({id:0,gem:-1,enchant:-1});
   sagaLaunch(s,0,'contract',3);j=s.journey;
   for(const k of j.saga.targets){j.rooms[k].seen=true;for(const n of j.rooms[k].nodes)n.done=true}
   j.saga.solved=true;visit('lair');
   check(j.saga.end==='chest'&&sagaHint(j).op.startsWith('sagaTarget:'),'final chest objective select');
   const lastChest=j.nodes.find(n=>n.t==='chest');stand(lastChest);harvest(s,lastChest,null);
   check(j.saga.awarded&&j.heroReward&&s.hero.bag.length===2,'contract gear added to existing inventory');
   reset();refresh();
   return {checks,failures};
  });
  console.log('Combat checks',result.checks,result.failures);
  assert.deepEqual([...result.failures,...errors],[]);
 }finally{await browser.close()}
})();
