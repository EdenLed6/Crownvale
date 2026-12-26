'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.stack));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const out=await p.evaluate(()=>{
  const random=Math.random,notes=[],why={},faults=[];
  let runs=0,ticks=0,hits=0,fallen=0,transitions=0;
  try{
   for(let w=0;w<6;w++)for(let id=0;id<27;id++){
    Math.random=roll23(653+id*71+w);
    closePanel();stopGather();state=fresh();state.chapter=10;state.sound=false;
    const item=heroCatalog.find(q=>!q.slot&&q.weapon===w);
    state.hero.bag.push({id:item.id,gem:-1,enchant:-1});
    heroKit(state).wear[0]=item.id;
    state.path42={first:'near',locks:false,scout:true,caution:false,override6:true};
    if(id<4){state.visits=w;depart(state,id)}
    else if(id<7)startWild(state,['wood','coast','dunes'][id-4]);
    else startExpanse(state,id-7,1+id%3);
    refresh();
    const j=state.journey,start=j.hp;
    if(heroWeapon(state)!==w)throw Error('weapon');
    toggleRun41();if(!autoGather)throw Error('could not start');
    let stuck=0,unchanged=0,n=0;
    for(;n<8500&&autoGather&&j.hp>0;n++){
     const room=j.room,x=j.x,z=j.z,t=autoGather.target,prior=j.hp;
     j.walk=false;gatherTick(j,.05);
     if(room!==j.room)transitions++;
     if(!modal.hidden)break;
     advance(state,.05);ticks++;
     if(j.hp<prior)hits++;
     if(j.expanse!=null&&!j.grid[fieldCell(j.x,j.z)])throw Error('illegal cell '+[id,w,n]);
     if(t&&!enemy(t)&&!t.done&&autoGather?.target===t&&j.x===x&&j.z===z)unchanged++;else unchanged=0;
     stuck=Math.max(stuck,unchanged);
    }
    if(j.hp<=0)fallen++;
    const msg=!modal.hidden?'handoff':j.hp<=0?'death':$('toast').textContent;
    why[msg]=(why[msg]||0)+1;
    if(msg==='Route blocked'||stuck>30||n===8500||j.rooms&&j.hp>0&&!['vault','lair'].includes(j.room))faults.push({w,id,n,stuck,hp:j.hp,msg});
    if(msg==='No safe approach'){
     const pos=j.expanse!=null&&fieldCell(j.x,j.z);
     const grounds=gatherGround(j),near=j.nodes.filter(q=>enemy(q)&&!q.done&&inSight(j,q)).sort((a,b)=>dist(j,a)-dist(j,b))[0];
     const stopped={w,id,n,stuck,hp:j.hp,msg,cell:pos};
     notes.push(stopped);
     if(!near||pos===false||grounds.open[pos]&&fieldFlood(grounds.open,pos).list.some(k=>dist(fieldPoint(k),near)<=dist(j,near)-.55))faults.push(stopped);
    }
    runs++;
   }
   return {runs,ticks,transitions,hits,fallen,why,notes,faults};
  }finally{Math.random=random}
 });
 console.log('Route audit',JSON.stringify(out));
 assert.equal(out.runs,162);assert(out.transitions>100&&out.hits>0);
 assert.deepEqual(out.faults,[]);assert.deepEqual(errors,[]);
 console.log('PASS alternate weapons through four dungeons, three wildlands and twenty frontiers');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
