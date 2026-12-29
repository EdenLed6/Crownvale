'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const tap=q=>p.locator(q+':visible').last().tap(),ev=s=>p.evaluate(s);
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const data=await p.evaluate(()=>{
   const s=fresh();s.chapter=10;
   const choices=mapChoices11(s),touched=new Set();
   for(let k=0;k<choices.length;k++){
    const pick=variedTrips189(s,choices)[0];
    touched.add(pick.key);remember189(s,{...pick.j,nodes:[],cleared:true},false);
   }
   return [touched.size,choices.length];
  });
  await ev("state.sound=false;worldAtlas('royal','available')");
  for(const k of ['quests175','tales','tales189:board','tales189:read-0','tales189:pick-0-1','tales189:solve-0-1-1'])await tap('[data-do="'+k+'"]');
  await tap('#modal .headrow [data-do=close]');
  const result=await ev('[atlas23.mode,atlas23.filter175,atlas23.focus175,state.trackedQuest||"main"]');
  console.log({data,result});
  assert.equal(data[0],data[1],'Repeated a suggestion while unvisited places remained');
  assert.deepEqual(result,['lands','active','mystery189','main']);
  assert(await ev("!!modal.querySelector('.focus175')"));
  await tap('[data-do="country:0"]');assert.match(await p.locator('.hint189').first().innerText(),/Chart 25%/);
  const coverage=await p.evaluate(()=>{
   const s=fresh();s.chapter=10;
   let choices=mapChoices11(s);const k=choices[0];remember189(s,{...k.j,nodes:[],cleared:true},false);
   const seen=new Set([k.key]);
   while(seen.size<choices.length){
    const top=pickTrips11(s,'best').find(g=>g.rotation1810);
    if(!top||seen.has(top.key))break;
    seen.add(top.key);remember189(s,{...top.j,nodes:[],cleared:true},false);
   }
   return seen.size;
  });
  assert.equal(coverage,data[1]);
  const check=await p.evaluate(()=>{
   const s=fresh();s.chapter=10;
   for(const g of mapChoices11(s))remember189(s,{...g.j,nodes:[],cleared:true},false);
   const ok=validRecent189(s)&&checkSave(s)&&s.rotation1810.length>=36;
   const clean=unpackVale(JSON.stringify(s)),before=JSON.stringify(clean.rotation1810);
   remember189(clean,{road:{},nodes:[]},false);
   const kept=JSON.stringify(clean.rotation1810)===before;
   const old={...clean};delete old.rotation1810;
   return [ok,kept,checkSave(old),checkSave({...clean,rotation1810:['s','s']}),checkSave({...clean,rotation1810:['<img>']})];
  });
  assert.deepEqual(check,[true,true,true,false,false]);
  const group=await p.evaluate(()=>{
   const s=fresh();s.chapter=2;s.saga.books[0].story=1;
   for(const id of [0,4,8]){file189(s,id);reason189(s,id,1,cases189[id][2][4])}
   const list=()=>questRows175(s,mapGuides161(s),'active').filter(g=>g.key.startsWith('mystery189'));
   const all=list().length;
   s.cases189.files[0].proof=true;s.cases189.files[0].verdict=1;
   return [all,list().length,history161(s).includes(cases189[0][0]),history161(s).includes('1 / 8 episodes'),questRows175(s,mapGuides161(s),'completed').some(g=>g.title===cases189[0][0])];
  });
  assert.deepEqual(group,[3,2,true,false,true]);
  assert.deepEqual(errors,[]);
  console.log('PASS optional rotation, case map focus, save validation and primary preserved');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
