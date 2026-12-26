'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  const tap=cmd=>p.locator('[data-do="'+cmd+'"]:visible').last().tap();
  const shot=async n=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/regalia13-'+n+'.png'})};
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await p.evaluate('document.fonts.ready');
  assert.equal(await p.evaluate('typeof regaliaImpact13'),'function','legendary impacts');
  const count=await p.evaluate(()=>{
   const ok=(b,m)=>{if(!b)throw Error(m)};
   const ids=[120,121,122,130,131,132,140,141,142];
   // Simulate successful regional returns through the real reward and training rules.
   const realm=fresh();heroInit(realm);
   for(let i=0;i<90;i++){
    const run=realm.journey={hp:10,kills:1,saga:{region:10},cleared:true};
    ok(heroVictory(realm,run),'regional reward');
    realm.journey=null;
   }
   ok(ids.every(id=>realm.hero.bag.some(p=>p.id===id)),'all nine drop through victories');
   for(let w=0;w<6;w++){
    const id=ids.find(k=>heroCatalog[k].weapon===w);
    ok(heroChange(realm,'equip',id),'equip earned item');
    for(let i=0;i<25;i++){
     const run=realm.journey={hp:10,kills:1,saga:{region:i%2+9},cleared:true};
     ok(!finishStyle9(realm,run,true),'defeat earns nothing');
     ok(finishStyle9(realm,run,false)&&!finishStyle9(realm,run,false),'one award per win');
     realm.journey=null;
    }
   }
   const loaded=JSON.parse(JSON.stringify(realm));
   ok(checkSave(loaded)&&loaded.hero.marks===6&&ids.every(id=>awakened13(loaded,id)===id),'training survives reload independently of hero marks');
   const s=fresh();heroInit(s);
   const h=s.hero;
   h.bag=ids.map(id=>({id,gem:-1,enchant:-1}));
   const wear=id=>heroKit(s).wear[0]=id;
   const fight=(id,d=1.2)=>{
    wear(id);
    const n={t:'wolf',hp:2000,max:2000,x:0,z:d};
    const j=s.journey={x:0,z:0,hp:20,nodes:[n],stamina:10,cool:0,hits:0,kills:0,id:0};
    return {j,n};
   };
   wear(120);delete s.shell9;
   ok(!awakened13(s)&&heroValid(s),'legacy kingdom');
   const ledger=ensureShell9(s);
   for(const id of ids){
    const pat=heroCatalog[id],w=pat.weapon,threshold=id>=140?48:24;
    wear(id);ledger.stars[w]=threshold-1;
    ok(!awakened13(s),'below '+id);
    const raw=sample12(pat,s);
    ledger.stars[w]++;
    ok(awakened13(s)===id,'at '+id);
    const raised=sample12(pat,s);
    ok(raw.geometry.attributes.position.count<raised.geometry.attributes.position.count,'ornament '+id);
    raw.geometry.dispose();raised.geometry.dispose();
   }
   ok(heroValid(s)&&validShell9(s),'old IDs preserved');
   let {j,n}=fight(120);j.counter=1;
   attack(s,n);ok(j.stamina===24,'riposte refund');
   ({j,n}=fight(121));n.shell=1;attack(s,n);ok(!n.shell&&n.open>0,'split shell');
   ({j,n}=fight(122,3.1));attack(s,n);ok(j.ward>0,'long thrust');
   ({j,n}=fight(122));attack(s,n);ok(!j.ward,'short thrust');
   ({j,n}=fight(130,5));attack(s,n);ok(!n.open,'before arrow');heroAdvance(s,.23);ok(n.open>0,'opening shot');
   ({j,n}=fight(130,5));attack(s,n);j.room=2;heroAdvance(s,.23);ok(!n.open,'missed arrow');
   ({j,n}=fight(131));j.hits=2;j.heroCD=Array(14).fill(2);attack(s,n);ok(j.heroCD[0]<2,'third knife');
   ({j,n}=fight(132));n.hp=1;
   regaliaImpact13(s,n,1);ok(j.hp===20,'no mend before kill');
   n.hp=0;j.id=3;j.oath=true;regaliaImpact13(s,n,1);ok(j.hp===20,'healing oath');
   j.id=0;regaliaImpact13(s,n,1);ok(j.hp===26,'mend');
   ({j,n}=fight(140));n.hp=0;regaliaImpact13(s,n,1);ok(j.haste>0,'bell');
   ({j,n}=fight(141));n.hp=300;const boost=heroDamage(s,n,100);
   ledger.stars[2]=47;ok(boost>heroDamage(s,n,100),'finish below quarter');
   ({j,n}=fight(142,5));attack(s,n);heroAdvance(s,.23);ok(!n.slow,'no slow on first');
   n.hp=1600;j.cool=0;attack(s,n);heroAdvance(s,.23);ok(n.slow>0,'wounded slow');
   wear(-1);ok(!awakened13(s),'unequip');
   const m=new T.Group();
   for(let i=0;i<6;i++){
    pose13(m,{face:.2,swing:.09,hits:1},i);
    ok(Number.isFinite(m.rotation.x+m.rotation.y+m.position.y),'pose '+i);
   }
   return ids.length;
  });
  assert.equal(count,9);
  await p.evaluate(()=>{
   state=fresh();state.sound=false;depart(state,0);rebuild();screen();
   const hero=actors.find(a=>a.n===state.journey).obj;
   if(!hero.weaponArm13)throw Error('missing arm joint');
   const joint=hero.weaponArm13,weapon=joint.children[0];
   let disposed=0;
   weapon.geometry.addEventListener('dispose',()=>disposed++);
   state.journey.swing=.09;animateWorld(0);
   if(!joint.rotation.x)throw Error('stiff strike');
   state.motion6=true;animateWorld(.01);
   if(joint.rotation.x||joint.rotation.y||joint.rotation.z)throw Error('movement under reduced motion');
   state.journey=null;rebuild();
   if(disposed!==1)throw Error('arm release '+disposed);
  });
  await p.evaluate("state=fresh();state.sound=false;refresh();craftCatalog()");
  await p.locator('#craftSearch').fill('kingsbane');await tap('catalog:pick-g120');
  const fitsPrice=()=>p.evaluate(()=>document.querySelector('.craftCosts').getBoundingClientRect().bottom<=document.querySelector('.craftBody10').getBoundingClientRect().bottom+1);
  assert(await fitsPrice(),'costs in view before forging');
  assert.match(await p.locator('.regalia13').innerText(),/0\/24/);
  await shot('sealed');
  for(const [width,height] of [[320,568],[568,320],[262,534],[390,844]]){
   await p.setViewportSize({width,height});
   assert(await p.evaluate("['.craftBook','#craftDetail','.regalia13'].every(k=>{const e=document.querySelector(k);return e.clientHeight>0&&e.scrollWidth<=e.clientWidth+1})"),'bounds '+width);
  }
  await p.evaluate("closePanel();state.hero.marks=6;state.hero.dust=42;state.hero.lands=12;state.steel=42;give(state,cost(200,200,200,200));state.town.push({t:'forge',l:1,x:6,z:-3,at:Date.now()});ensureShell9(state).stars[0]=24;refresh();craftCatalog()");
  await p.locator('#craftSearch').fill('kingsbane');await tap('catalog:pick-g120');
  await shot('awake');
  assert.match(await p.locator('.regalia13').innerText(),/Awake/);
  await tap('catalog:make-g120');await p.locator('.craftReceipt').waitFor();
  assert.equal(await p.evaluate("state.hero.bag.filter(v=>v.id===120).length"),1);
  assert.notEqual(await p.locator('.craftReceipt').evaluate(c=>getComputedStyle(c).animationName),'none');
  await p.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await p.locator('.craftReceipt').evaluate(c=>getComputedStyle(c).animationName),'none');
  await p.emulateMedia({reducedMotion:'no-preference'});
  await p.evaluate("state.motion6=true;applyAccess43()");
  assert.equal(await p.locator('.craftReceipt').evaluate(c=>getComputedStyle(c).animationName),'none');
  await p.evaluate("closePanel();heroChange(state,'equip',120);heroPanel()");
  await shot('hero');
  assert.match(await p.locator('.regalia13').innerText(),/Awake/);
  await p.evaluate("heroInspect(120)");await shot('inspect');
  assert.equal(await p.locator('.regalia13').count(),1);
  if(process.argv.includes('--shots')){
   const styles=await p.evaluate(()=>{
    const realm=fresh();heroInit(realm);
    const ledger=ensureShell9(realm);
    return Object.keys(regalia13).map(key=>{
     const id=Number(key),item=heroCatalog[id];
     const art=[0,goal13(id)].map(n=>{
      ledger.stars[item.weapon]=n;
      const canvas=document.createElement('canvas');canvas.width=344;canvas.height=408;
      const mesh=sample12(item,realm);
      studio12(mesh,canvas,item)(.23);mesh.geometry.dispose();
      return canvas.toDataURL();
     });
     return {name:item.name,effect:regalia13[id][1],art};
    });
   });
   const sheet=await browser.newPage({viewport:{width:1060,height:1170}});
   await sheet.setContent(`<style>
    *{box-sizing:border-box}body{background:#0a1b24;padding:32px;margin:0;color:#ffdf9e;font:18px Georgia}
    header{font-size:36px;border-bottom:1px solid #82694b;display:flex;align-items:center;justify-content:space-between;padding-bottom:18px;margin-bottom:20px}
    header span{letter-spacing:3px;font:bold 15px Arial;color:#ba9a62}
    main{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
    section{text-align:center;background:radial-gradient(ellipse at 70% 40%,#284f58,#132833 75%);border:1px solid #45616b;border-radius:18px;padding:16px 0}
    img{width:145px;filter:drop-shadow(0 6px 5px #071622aa)}div{font:600 13px Arial;letter-spacing:1.6px;color:#c6d6db;margin:12px}
    div b{color:#a2f1ce;margin-left:68px}strong{display:block;font-weight:normal;font-size:24px}
    small{display:block;height:36px;font:16px Arial;color:#efdebd;padding:0 16px}
   </style><header>Legendary awakenings<span>CROWNVALE &nbsp; / &nbsp; 13.0</span></header><main>`+
   styles.map(({name,effect,art})=>'<section><strong>'+name+'</strong><img src="'+art[0]+'"><img src="'+art[1]+'"><div>DORMANT<b>AWAKE</b></div><small>'+effect+'</small></section>').join('')+'</main>');
   await sheet.locator('body').screenshot({path:'qa/regalia13-gallery.png'});
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 9 earned powers, thresholds, silhouettes, direct and delayed combat, 4 layouts, craft, gear and reduced motion');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

