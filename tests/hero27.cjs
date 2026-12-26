'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv[2]||'web/index.html')).href);
  const result=await p.evaluate(()=>{
   const failures=[];let checks=0;
   const check=(ok,msg)=>{checks++;if(!ok)failures.push(msg)};
   let s,j,h;
   function reset(){
    closePanel();s=state=fresh();s.chapter=10;h=s.hero;j=null;
   }
   reset();
   for(const seed of [20299,778061]){
    const v=makeVault(7,seed);
    check(!vaultWin(v),'Drift tiles begins solved at '+seed);
    const initial=JSON.stringify(v.cells);
    for(let n=0;!vaultWin(v)&&n<31;n++){
     const tile=vaultHint(v);
     if(!vaultStep(v,tile))break;
    }
    check(v.moves>0&&vaultWin(v)&&JSON.stringify(makeVault(7,seed).cells)===initial,'fallback shuffled consistently and solvable '+seed);
   }
   s.town.push({t:'academy',l:1,x:8,z:9,at:1});s.domain.solves=7541;
   const before=s.domain.ink;
   vaultAction('vaultOpen:7');
   check(!modal.querySelector('[data-do=vaultClaim]'),'Unplayed Drift tiles offers reward');
   vaultAction('vaultClaim');
   check(s.domain.ink===before&&s.domain.solves===7541,'Unplayed Drift tiles awards insight');
   for(let k=0;k<12;k++){
    vaultAction('vaultOpen:'+k);
    const v=s.vault;
    vaultAction('vaultOpen:'+k);vaultAction('vaultHint');
    check(v===s.vault&&!!modal.querySelector('.dvBoard .focus'),'hint and resume '+k);
    check(!vaultStep(v,-1)&&!vaultStep(v,v.cells.length)&&!vaultValid({...v,moves:-1})&&!vaultValid({...v,actions:[-1]}),'invalid vault '+k);
    if(k===8)check(!vaultStep(v,v.clue),'fixed queen');
    if(k===7)check(!vaultStep(v,v.cells.indexOf(8)),'empty tile');
    const snap=JSON.stringify(v);
    vaultAction('vaultStep:'+vaultHint(v));
    if(k===2)check(!vaultStep(v,v.focus),'repeated rune');
    if(k===4||k===6){
     vaultAction('vaultStep:'+v.trail[0]);check(!v.trail.length,'sequence reset '+k);
     vaultAction('vaultUndo');
    }
    vaultAction('vaultUndo');check(JSON.stringify(v)===snap,'undo '+k);
    vaultAction('vaultStep:'+vaultHint(v));vaultAction('vaultReset');check(JSON.stringify(v)===snap,'reset '+k);
    for(let a=0;!vaultWin(v)&&a<50;a++){
     const i=vaultHint(v);
     if(!vaultStep(v,i))break;
     v.actions.push(i);
    }
    check(vaultValid(v)&&vaultWin(v)&&!vaultStep(v,0),'solved '+k);
    const ink=s.domain.ink;
    vaultAction('vaultClaim');
    check(s.domain.ink===ink+3&&!vaultAction('vaultClaim'),'award once '+k);
   }
   reset();
   const station=t=>s.town.push({t,l:2,x:9,z:t==='forge'?-8:8,at:1});
   station('barracks');station('forge');Object.assign(h,{marks:6,wins:180,dust:80,lands:12});
   give(s,cost(50,50,50,50));s.steel=40;refresh();
   check(!heroChange(s,'kit',1.1)&&!heroChange(s,'kit',3)&&!heroChange(s,'kit',0),'invalid kits');
   heroAction('hero');heroAction('hr:home');heroAction('hr:kit:2');
   check(h.active===2&&!heroBack(),'kit selected');
   settings();modal.querySelector('[data-section151=play]>summary').click();
   heroAction('hr:aid:0');check(h.assist&&modal.innerText.includes('28%'),'assist enabled');
   heroAction('hr:make:1');check(!h.bag.length&&!heroChange(s,'equip',0),'forge access');
   smithy();heroAction('hr:catalog');heroAction('hr:item:1');
   check(!!modal.querySelector('.hrRecipe'),'recipe');
   heroAction('hr:make:1');heroAction('hr:gem:1:0');heroAction('hr:enchant:1:1');
   check(h.bag[0]?.gem===0&&h.bag[0]?.enchant===1&&h.dust===73,'gem and enchant');
   check(!heroChange(s,'gem',1,0)&&!heroChange(s,'make',1)&&!heroChange(s,'no-op',1)&&h.dust===73,'invalid craft');
   heroAction('hr:confirm:1');heroAction('hr:break:1');
   check(!h.bag.length&&h.dust===74&&hrPage.view==='browse','salvage');
   heroBack();check(activeService()==='forge'&&!modal.querySelector('.hrBook'),'return forge');
   h.bag.push({id:1,gem:-1,enchant:-1});
   closePanel();heroAction('hero');heroAction('hr:quick:1');
   check(hrPage.view==='item'&&heroBack()&&hrPage.view==='home','return bag');
   heroInspect(999);heroInspect(3);heroTalents(100);heroArtsPanel(-1);
   check(hrPage.view==='home','invalid panel selection');
   heroAction('hr:catalog');heroBack();check(hrPage.view==='home','return catalog');
   heroAction('hr:kit:2');check($('toast').textContent.includes('requirements'),'unavailable kit');
   trainingPanel();heroAction('hr:tree:0');
   for(const i of [0,2,4])heroAction('hr:learn:'+i);
   check(heroKit(s).bar[2]===2&&!heroChange(s,'bind',2,9),'unlocked art');
   heroAction('hr:bind:0:2');check(heroKit(s).bar.join()==='2,1,0,-1','swap binding');
   const gold=s.gold;
   heroAction('hr:forget');heroAction('hr:reset:0');
   check(h.kits.every(k=>k.bar.join()==='0,1,-1,-1')&&!h.skills.length&&!heroChange(s,'reset',0)&&s.gold===gold-5,'all kits retrained');
   closePanel();
   for(const tree of heroTrees)for(const id of [0,1,2,3,4,6,8])check(heroChange(s,'learn',tree[id].id),'skill '+tree[id].id);
   check(heroValid(s),'valid learned paths');
   depart(s,0);j=s.journey;
   check(!heroChange(s,'kit',0)&&heroAction('hr:kit:0')&&h.active===2,'kit locked in combat');
   const foe=monster(0,0,1,false,false);j.nodes=[foe];
   Object.assign(j,{x:0,z:0,hp:1,stamina:0});
   heroAction('hr:cast:0');check($('toast').textContent==='Art unavailable'&&!heroCast(s,-1),'stamina guard');
   for(let i=0;i<14;i++){
    heroKit(s).bar=[i,-1,-1,-1];
    Object.assign(j,{hp:1,stamina:65,guard:0,ward:0,counter:0,haste:0,blaze:0,might:0,sightBuff:0});
    check(heroCast(s,0)&&!heroCast(s,0)&&j.heroCD[i]===heroArts[i][3],'cast '+i);
    const good=[j.guard,j.might,j.ward&&j.counter,j.haste,j.ward,j.hp>1,foe.slow,j.sightBuff,j.stamina>65,j.blaze,j.hp>1,j.ward&&j.hp>1,j.might&&j.counter&&j.hp>1,j.haste&&j.blaze];
    check(good[i],'cast result '+i);
   }
   heroKit(s).bar.fill(-1);check(!heroHUD(s)&&!heroCast(s,0),'empty bar');
   j.stamina=10;heroOnKill(s);check(j.stamina===12,'kill stamina');
   j.cleared=true;check(heroVictory(s,j)===false,'ordinary limit');
   reset();h.bag.push({id:0,gem:-1,enchant:-1});depart(s,0);j=s.journey;j.cleared=true;
   check(heroVictory(s,j)&&h.dust===2&&h.bag.length===1,'duplicate loot dust');
   reset();s.chapter=0;legendPanel();
   check(modal.hidden&&!depart(s,0,true)&&!tonic(s),'legend and tonic locked');
   s.chapter=10;depart(s,0,true);j=s.journey;
   const visit=k=>{j.room=k;j.nodes=current(j).nodes;current(j).seen=true};
   const stand=n=>{j.x=n.x;j.z=n.z};
   check(barred(j,'?')==='No passage'&&!passage(j,'?'),'unknown exit');
   visit('hunt');j.rune=true;check(barred(j,pathTo(j,'lair')).includes('tracks'),'tracks prerequisite');
   visit('cache');Object.assign(j,{x:3,z:-3});
   const gold0=s.gold;resolveChest(true);
   check(s.gold===gold0&&!j.nodes.find(n=>n.t==='chest').done,'out of reach chest');
   visit('camp');stand(j.nodes[0]);j.hp=1;
   check(!harvest(s,j.nodes[0])&&!j.nodes[0].done&&pledge(s,'guard')&&j.hp===health(s),'guard restores');
   check(danger(j,{done:true},.1)===0,'spent trap');
   s.policy=3;j.steelEarned=4;j.cleared=true;
   for(const room of Object.values(j.rooms)){room.seen=true;for(const n of room.nodes)n.done=true}
   const steel=s.steel;
   check(finishRoom(s)&&!finishRoom(s)&&j.steelEarned===6&&s.steel===steel+2,'convoy extra steel once');
   sagaPuzzle(j);openVault(0);check(!s.vault,'vault cannot overwrite ordinary journey');
   reset();sagaLaunch(s,0,'trial',0);j=s.journey;
   sagaPuzzle(j);const board=s.vault;sagaPuzzle(j);check(board===s.vault,'resume saga board');
   closePanel();delete s.vault;
   Object.assign(j.saga.encounter,{used:true,option:0,id:3,left:1,hp:j.hp});
   const gate=Object.keys(current(j).exits).find(d=>!barred(j,d));stand(gateAt(gate));
   check(passage(j,gate)&&j.saga.encounter.complete,'crossing encounter');
   visit('lair');j.hp=1;current(j).warm=true;
   j.nodes=current(j).nodes=[{t:'camp',x:j.x,z:j.z}];
   check(pledge(s,'forage')&&j.hp===1+Math.ceil(health(s)/4)&&j.saga.stageWon,'warm camp final stage');
   reset();depart(s,0);j=s.journey;Object.assign(j,{x:0,z:0});
   const unit=(type,x=0,z=1)=>Object.assign(monster(0,x,z,false),{heroType:type,cycle:1,rest:0});
   const heavy=unit(1);j.nodes=[heavy];
   windUp(j,heavy);j.immune=heavy.wind=.03;const startHP=j.hp;
   check(advance(s,.05)===0&&j.hp===startHP&&heavy.open>0,'slam dodged at impact should expose attacker');
   for(const [immune,guard,hit,opening] of [[.029,0,true,0],[.031,0,false,1.82],[0,.03,false,1.48],[.03,.03,false,1.48]]){
    const slam=unit(1);j.nodes=[slam];windUp(j,slam);slam.wind=.03;
    Object.assign(j,{hp:startHP,immune,guard});
    const loss=advance(s,.05);
    check((loss>0)===hit&&startHP-j.hp===loss&&(slam.open||0)===opening,'slam boundary '+immune+'/'+guard);
   }
   Object.assign(j,{counter:0,guard:0,immune:0});
   for(let t=0;t<36;t++){
    const n=unit(t);n.hp=18;
    if(t>=18&&t<30)n.cycle=2;
    j.nodes=[n];windUp(j,n);
    check(n.wind>0&&n.wind===n.windTotal&&n.force>=n.damage&&n.range>=n.baseRange,'warning '+t);
    if(t<6){
     check(n.tactic===['pounce','slam','split','brace','siphon','vault'][t],'special '+t);
     j.stamina=20;heroImpact(s,n);
     if(t===4)check(!j.stamina,'siphon limit');
     if(t===3)check(n.shell===2,'brace shield');
     if(t===0)n.z=3;
     heroRecover(j,n,t===1?9:dist(n,j),false);
     if(t===0)check(n.z<3,'pounce');
     if(t===1)check(n.open>1,'slam whiff');
     if(t===5)check(n.x!==0,'vault sidestep');
    }
    if(t>=30){heroImpact(s,n);check(n.hp>18,'family heal '+t)}
   }
   for(const elite of [7,12]){
    const n=unit(0);n.heroElite=elite;n.cycle=0;
    windUp(j,n);check(elite===7?n.range===n.baseRange+.9:n.chain,'elite '+elite);
   }
   const weak=unit(0);Object.assign(weak,{heroBoss:0,hp:4,cycle:0});windUp(j,weak);
   check(weak.force===Math.ceil(weak.damage*1.2)&&!heroEnemy(s,weak,1),'late phase');
   const partner=unit(2,4,1);
   for(const style of [3,5]){
    const n=unit(style);n.rest=.2;j.nodes=[n,partner];
    heroPursue(j,n,1,.1);check(n.x!==0,'flank '+style);
   }
   const target=unit(0);j.nodes=[target];j.hp=10;
   for(const weapon of [0,1,2,3,4,5]){
    const id=heroCatalog.find(c=>c.weapon===weapon).id;
    h.bag.push({id,gem:-1,enchant:-1});heroKit(s).wear[0]=id;
    Object.assign(j,{hits:2,blaze:0,counter:0,cool:0});
    Object.assign(target,{hp:1000,max:1000,z:4.5,slow:0});
    const force=heroDamage(s,target,100);
    check(force===[100,165,156,177,100,156][weapon],'weapon '+weapon);
    if(weapon===3||weapon===5){
     j.road=true;check(!attack(s,target),'road block');delete j.road;
     const dmg=attack(s,target);heroAdvance(s,.12);
     check(dmg>0&&target.hp===1000&&j.mark.index===0,'delayed shot');
     heroAdvance(s,.11);check(target.hp===1000-dmg&&!j.mark&&!!target.slow===(weapon===5),'shot landed');
    }
   }
   heroKit(s).wear[0]=-1;
   Object.assign(target,{heroType:3,shell:1,open:0});
   check(heroDamage(s,target,100)===28,'shell and warden reduction');
   Object.assign(j,{counter:1,blaze:1,might:1});target.open=1;
   check(heroDamage(s,target,100)===478&&!target.shell&&!j.might,'boosted counter');
   j.rooms=null;s.wolves=1;hitEnemy(s,target,9999);check(s.alpha,'legacy second wolf');
   moveTo(j,0,0,4);check(j.x===0&&j.z===0,'no zero vector drift');
   reset();
   const plates=makeVault(3,36273);
   check(!vaultWin(plates)&&vaultStep(plates,0)&&vaultWin(plates),'already lit plate fallback');
   heroAction('hero');hrPage.view='retired-view';
   check(heroBack()&&hrPage.view==='home','unknown book view back');
   closePanel();depart(s,0);j=s.journey;
   const beast=(variant=0,x=0,z=0)=>bestiaryFoe(0,variant,1,x,z);
   for(const [code,[name,shape,range,,,width]] of Object.entries(bestiaryMoves)){
    const n=beast(),ally=beast(2,4,3),far=beast(2,0,7);
    j.nodes=[n,ally,far];Object.assign(j,{x:0,z:2,hp:1000,counter:1,roll:0,cool:0});
    bestiaryWind(j,n,code);
    check(bestiaryThreat(j,n),name+' threat');
    if(code==='O')check(ally.beast.alarm===4&&!far.beast.alarm,'howl locality');
    j.z=10;check(!bestiaryThreat(j,n),name+' out of reach');
    j.z=shape==='lane'?-1:0;
    if(shape==='lane'||shape==='ring')check(!bestiaryThreat(j,n),name+' dead zone');
    j.z=2;
    if(shape==='lane'||shape==='mark'){
     j.x=width+.01;check(!bestiaryThreat(j,n),name+' width');j.x=0;
    }
    n.wind=0;const damage=bestiaryImpact(s,n,false,false);
    check(damage>0&&j.hp===1000-damage&&bestiaryValid(n),name+' impact');
    if(['K','Q','F'].includes(code))check(j.z>2,name+' push');
    if(code==='L')check(j.z<2,'hook pull');
    if(code==='N')check(j.cool===.92,'snare duration');
    if(code==='I')check(j.roll===.59,'frost delay');
    if(code==='Y')check(j.counter===0,'sting cancel');
    if(code==='C'||code==='J')check(n.beast.lunge===.29&&n.beast.toZ===(code==='C'?range:2)&&n.beast.jumping===(code==='J'),name+' destination');
    if(['M','Q','G','C'].includes(code)){
     j.z=9;check(!bestiaryImpact(s,n,false,false)&&n.open===n.rest,name+' recovery');
    }
   }
   // Compare the combat check with a ray through the rendered warning footprint.
   const ring=new T.Mesh(dangerGeo,warnMat);ring.add(new T.Mesh(outlineGeo,warningEdge));
   for(const [code,[name,shape]] of Object.entries(bestiaryMoves))for(const angle of [0,Math.PI/2,-1.2]){
    const n=beast();j.x=Math.sin(angle)*2;j.z=Math.cos(angle)*2;
    bestiaryWind(j,n,code);
    ring.position.set(0,.147,0);ring.scale.setScalar(n.range);
    bestiaryWarning(n,ring);ring.updateMatrixWorld(true);
    for(const [along,across] of [[.3,.08],[1.9,.03],[.25,3.9],[6.2,.41],[-1.5,.12]]){
     j.x=Math.sin(angle)*along+Math.cos(angle)*across;j.z=Math.cos(angle)*along-Math.sin(angle)*across;
     const ray=new T.Raycaster(new T.Vector3(j.x,5,j.z),new T.Vector3(0,-1,0));
     const warned=ray.intersectObject(ring,false).length>0;
     check(warned===bestiaryThreat(j,n),name+' warning mismatch '+angle+' '+along+'/'+across);
    }
   }
   const armored=beast(45);armored.hp=1;j.counter=0;
   check(bestiaryDamage(s,armored,100)===68,'wounded armor');
   j.counter=1;check(bestiaryDamage(s,beast(35),100)===141,'mutation counter');
   const ambush=beast(20),obj=bestiaryModel(ambush),fx=obj.userData.rig.fx;
   bestiaryPose(obj,ambush,0);
   check(!fx.visible&&obj.position.y<0,'hidden ambush');
   obj.position.y=0;Object.assign(ambush.beast,{lunge:.145,jumping:true,code:'J',aimX:0,aimZ:2,sense:1});
   bestiaryPose(obj,ambush,0);check(obj.position.y>.86,'jump apex');
   Object.assign(ambush.beast,{lunge:0,jumping:false,code:'V'});ambush.swing=.125;
   bestiaryPose(obj,ambush,0);check(fx.visible&&Math.abs(fx.position.z*obj.scale.z-1)<1e-6,'bolt midpoint');
   reset();refresh();
   return {checks,failures};
  });
  console.log('Combat and vaults',result);
  assert.deepEqual([...result.failures,...errors],[]);
 }finally{await browser.close()}
})();
