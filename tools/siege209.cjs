'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const results=await p.evaluate(()=>{
   function fight(id,design,mode){
    const s=fresh();s.town[0].l=12;s.badges16=4095;
    for(const [t,x,z] of [['barracks',5,-6],['stable',-4,-6],['tower',5,6],['fortress',0,-6],['forge',9,2]])s.town.push({t,x,z,l:12});
    if(design)for(let i=-10;i<=10;i++){
     for(const sign of [-1,1]){
      s.trim.push({t:i===0?'gate':'wall',x:i,z:10*sign});
      if(Math.abs(i)!==10)s.trim.push({t:i===0?'gate':'wall',x:10*sign,z:i});
     }
    }
    let r=createAssault16(s,id,true),saves=0;
    if(!validAssault16(r)||!orderAssault16(r,'start'))throw Error('create');
    for(let step=0;step<1200&&r.phase==='fight';step++){
     if(mode&&step%8===0&&r.enemies.length){
      const n=r.enemies[0],kind=assault16.threat(r);
      if(mode===2&&kind==='rush'&&!r.elite1810.broken)orderAssault16(r,'rally',n.x,n.z);
      const density=a=>r.enemies.filter(x=>Math.hypot(a.x-x.x,a.z-x.z)<3.2).length;
      const aim=mode===2?[...r.enemies].sort((a,b)=>density(b)-density(a))[0]:n;
      if(!r.volley)orderAssault16(r,'volley',aim.x,aim.z);
      if(r.keep.hp<r.keep.max-(mode===2&&kind==='fire'?0:80))orderAssault16(r,'repair',r.keep.x,r.keep.z);
     }
     tickAssault16(r,.25);
     if(step%40===0){
      r=JSON.parse(JSON.stringify(r));saves++;
      if(!validAssault16(r))throw Error('restore '+[id,design,mode,step]);
     }
    }
    if(!['won','lost'].includes(r.phase)||!validAssault16(r))throw Error('end '+[id,design,mode]);
    return {won:r.phase==='won',hp:Math.round(r.keep.hp),saves};
   }
   return [0,1].flatMap(layout=>[0,1,2].map(m=>{
    const rows=[6,7,8,9,10,11].map(id=>fight(id,layout,m));
    return {layout:layout?'walls and gates':'open',mode:['idle','volley','counter'][m],won:rows.filter(v=>v.won).length,hp:rows.map(v=>v.hp),restores:rows.reduce((a,v)=>a+v.saves,0)};
   }));
  });
  console.log(JSON.stringify(results));assert.equal(results.length,6);
  assert(results.every(v=>v.restores>0));
  for(const offset of [0,3]){
   assert.equal(results[offset].won,0);
   assert(results[offset+2].won>=4,'Counters must be viable');
   assert(results[offset+2].won>results[offset+1].won,'Counters must beat volley spam');
  }
  console.log('PASS 36 level 12 Expert simulations, 6 scenarios, 2 constructed defenses and 3 input policies');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
