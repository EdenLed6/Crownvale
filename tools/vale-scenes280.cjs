'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s);
  for(let id=0;id<5;id++){
   await p.evaluate(id=>{
    closePanel();state=fresh();state.sound=false;createVale280(state,id);refresh();
    const j=state.journey;
    if(id===1){j.z=.6;j.x=1}
    if(id===2)useVale280(j,nextVale280(j));
    if(id===3){j.z=1;j.x=-1}
    if(id===4){j.vale280.bits=3;useVale280(j,nextVale280(j));j.z=0}
    updateCam();paintValeHUD280(j);animateWorld(1);
   },id);
   for(const [width,height] of [[360,740],[568,320],[320,568]]){
    await p.setViewportSize({width,height});
    await p.evaluate(()=>new Promise(requestAnimationFrame));
    const issues=await ev(`Array.from(hud.querySelectorAll('button,.stick')).flatMap(b=>{
     const a=b.getBoundingClientRect();
     if(b.hidden)return [];
     if(b.dataset.do==='vale:use'&&b.innerText.trim()==='Strike')return ['duplicate attack'];
     if(b.dataset.do==='vale:use'&&b.innerText.trim()==='Mend'&&!hud.querySelector('.valeGoal280 small').textContent.includes('/70'))return ['hidden cart HP'];
     return a.x<0||a.y<0||a.right>innerWidth||a.bottom>innerHeight||a.height<44||a.width<44||b.scrollWidth>b.clientWidth+1?[b.dataset.do||'stick']:[];
    })`);
    assert.deepEqual(issues,[],'Layout '+[id,width,issues]);
    if(process.env.SHOTS280)await p.screenshot({path:path.join(process.env.SHOTS280,'field'+id+'-'+width+'.png')});
   }
  }
  assert.deepEqual(errors,[]);console.log('PASS 15 field views, hit sizes and visible boundaries');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
