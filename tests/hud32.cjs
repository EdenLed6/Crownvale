'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s);
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const sizes=[[320,480],[320,568],[360,740],[390,844],[412,915],[768,1024],[568,320],[640,360],[667,375],[844,390],[960,540],[1024,768],[590,300],[600,400],[740,330]];
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   for(const [key,run] of Object.entries({hunt:'depart(state,0)',saga:'sagaLaunch(state,0,"story",0)',field:'startExpanse(state,2,4)',forest:'startWild(state,"wood")'})){
    await ev('state=fresh();state.chapter=10;state.sound=false;state.hero.skills.push(0,1,2,3);heroKit(state).bar=[0,1,2,3];'+run+';refresh()');
    const bad=await p.evaluate(()=>{
     const issues=[];
     const nodes=[...hud.querySelectorAll('button,.stick')];
     const mini=hud.querySelector('.radar').getBoundingClientRect();
     if(mini.right<innerWidth-45||mini.y>40||mini.width<50)issues.push('minimap position');
     for(const el of nodes){
      const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
      if(r.x<0||r.y<0||r.right>innerWidth||r.bottom>innerHeight||!el.contains(document.elementFromPoint(x,y)))issues.push('blocked '+el.className);
      for(const other of nodes.slice(nodes.indexOf(el)+1)){
       const t=other.getBoundingClientRect();
       if(Math.min(r.right,t.right)>Math.max(r.left,t.left)+1&&Math.min(r.bottom,t.bottom)>Math.max(r.top,t.top)+1)issues.push(el.className+' vs '+other.className);
      }
     }
     return issues;
    });
    if(bad.length)errors.push([width,key,bad]);
    if(process.argv.includes('--shots')&&[320,360,568,844].includes(width)&&height!==480)await p.screenshot({path:'qa/hud32-'+width+'-'+key+'.png'});
   }
  }
  console.log('HUD layouts',4*sizes.length,JSON.stringify(errors.slice(0,12)));assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
