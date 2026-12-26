'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=async n=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/atelier12-'+n+'.png'})};
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');await ev("state=fresh();state.sound=false;refresh();craftCatalog()");
  const restored=await p.evaluate(()=>{
   const pair=[...document.querySelectorAll('.atelier12 canvas')];
   return pair.map(c=>{
    const ctx=c.getContext('2d'),sum=()=>ctx.getImageData(0,0,c.width,c.height).data.reduce((n,v,i)=>n+((i&3)===3&&v>0?1:0),0);
    const pixels=sum();ctx.clearRect(0,0,c.width,c.height);
    c.dispatchEvent(new Event('contextrestored'));
    return pixels>1000&&sum()===pixels;
   });
  });
  assert.deepEqual(restored,[true,true],'item and hero redraw after a lost canvas');
  await tap('catalog:filter-2');await p.locator('#craftSearch').fill('bow');
  await tap('catalog:pick-g10');
  assert.equal(await p.locator('.atelier12 canvas').count(),2,'Need a 3D object and a fitted hero before buying');
  const ink=canvas=>canvas.evaluate(c=>{const ctx=c.getContext('2d');let sum=0;for(const v of ctx.getImageData(0,0,c.width,c.height).data)sum=Math.imul(sum,31)+v|0;return sum});
  const snapshot=()=>ev('JSON.stringify([state.hero,state.wood,state.gold,state.steel,state.domain,state.town])');
  const before=await snapshot();
  const catalog=await ev(`(()=>{
   const variants=new Map(),pixels=[],bodyShapes=new Set(),items=new Set();
   for(const p of heroCatalog){
    const item=sample12(p,state),attr=item.geometry.attributes.position;
    const geometry=m=>{let h=17;for(const v of m.geometry.attributes.position.array){
     if(!Number.isFinite(v))throw Error('geometry '+p.id);
     h=Math.imul(h,31)+Math.round(v*1e5)|0
    }return h};
    const s=dress12(state,p),hero=gearedPawn(s);
    bodyShapes.add(geometry(hero));items.add(geometry(item));
    const key=p.slot?'a'+p.slot:'w'+p.weapon;
    variants.set(key,(variants.get(key)||0)+1);
    const canvas=document.createElement('canvas');canvas.width=canvas.height=96;
    const paint=studio12(item,canvas,p);paint(.25);
    const a=canvas.getContext('2d').getImageData(0,0,96,96).data;
    let count=0;for(let i=3;i<a.length;i+=4)if(a[i])count++;
    if(count<108)throw Error('empty '+p.id);
    pixels.push(count);
    item.geometry.dispose();hero.geometry.dispose();
   }
   return [items.size,bodyShapes.size,variants.size,Math.min(...pixels)];
  })()`);
  assert.deepEqual(catalog.slice(0,3),[150,150,13]);
  await p.waitForFunction(()=>document.querySelector('[data-do="catalog:pick-g10"] canvas')?.dataset.ready==='1');
  await shot('bows');
  assert(await ev("Array.from(document.querySelectorAll('.craftTile .model12 canvas')).every(c=>c.getBoundingClientRect().bottom<=c.closest('button').querySelector('b').getBoundingClientRect().top+1)"),'weapon covers title');
  for(const selector of ['.atelier12 .piece12','.atelier12 .fit12']){
   const c=p.locator(selector),a=await ink(c);assert(a);
   const box=await c.boundingBox();await p.mouse.move(box.x+10,box.y+20);await p.mouse.down();
   await p.mouse.move(box.x+box.width-6,box.y+20,{steps:4});await p.mouse.up();
   await ev('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))');
   assert.notEqual(a,await ink(c),selector+' rotation');
  }
  assert.equal(await snapshot(),before);
  await p.locator('#craftSearch').fill('sword');await tap('catalog:pick-g0');
  for(const [width,height] of [[390,844],[320,568],[568,320],[320,430],[262,534]]){
   await p.setViewportSize({width,height});
   await ev("craftCatalog('pick-g0')");
   assert(await ev(`['.craftBook','#craftList','#craftDetail','.craftBody10','.atelier12'].every(k=>{
    const e=modal.querySelector(k);return e.scrollWidth<=e.clientWidth+1&&e.clientHeight>=40
   })`),'bounds '+width+' '+height);
   await shot(width+'x'+height);
  }
  await p.setViewportSize({width:360,height:780});
  await ev("closePanel();state.hero.marks=1;state.hero.dust=12;state.steel=12;give(state,cost(250,250,250,250));state.town.push({t:'forge',l:1,x:6,z:-3,at:Date.now()});refresh();craftCatalog()");
  await p.locator('#craftSearch').fill('tanner');await tap('catalog:pick-g0');await shot('ready');
  await tap('catalog:make-g0');await ev("action('catalog:make-g0')");
  assert.equal(await ev('state.hero.bag.filter(v=>v.id===0).length'),1);
  await ev("closePanel();heroPanel()");await shot('rack');
  assert.equal(await p.locator('[data-gear="0"] canvas').count(),1);
  await tap('close');await ev('new Promise(resolve=>requestAnimationFrame(()=>resolve(true)))');
  assert.deepEqual(errors,[]);
  console.log('PASS 150 distinct item and worn geometries, fitted preview rotation, 5 layouts, safe craft, inventory',catalog);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

