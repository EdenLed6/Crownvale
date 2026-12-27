'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Android',viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const result=await p.evaluate(()=>{
   state.sound=false;state.quality=true;rebuild();screen();
   const list=()=>cityScenery.filter(o=>o.name==='Yards179'),roles=()=>list().map(o=>o.userData.role);
   const base=roles();action('jobs16:crewAdd-0');closePanel();animateWorld(1);
   const staffed=roles();
   state.town.push({x:9,z:10,l:3,t:'barracks'});rebuild();screen();animateWorld(1);
   const stamp=()=>JSON.stringify(list().map(o=>o.children.map(c=>[c.position.toArray(),c.rotation.toArray()])));
   const one=stamp();animateWorld(3);const changed=one!==stamp();
   townEditor=true;animateWorld(5);const hidden=list().every(o=>!o.visible);townEditor=false;
   state.motion6=true;animateWorld(8);const still=stamp();animateWorld(10);
   return {base,staffed,roles:roles(),changed,hidden,still:still===stamp(),visible:list().every(o=>o.visible)};
  });
  assert(result.base.includes('flock')&&result.base.includes('trader'),'Farm and market scenes missing');
  assert(!result.base.includes('farm')&&result.staffed.includes('farm'),'Crew roster must update the visible shift');
  assert(result.roles.includes('drill')&&result.changed&&result.hidden&&result.still&&result.visible,JSON.stringify(result));
  assert.deepEqual(errors,[]);console.log('PASS',JSON.stringify(result));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
