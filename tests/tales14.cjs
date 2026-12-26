'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const results=await p.evaluate(()=>{
   const need=(ok,msg)=>{if(!ok)throw Error(msg)};
   need(typeof innAct14==='function','missing cross-region investigation and verdict actions');
   const rng=Math.random;
   let checks=0,walks=0;
   const answers=new Set(),puzzles=new Set();
   try{
    for(let pass=0;pass<4;pass++)for(let tier=1;tier<=5;tier++)for(const arc of books14){
     Math.random=()=>.129+pass*.182+tier*.006;
     state=fresh();state.sound=false;state.chapter=10;
     const s=state,side=pass%2;
     for(const [chapter,i] of arc.ids.entries()){
      const id=[pass,tier,i].join('/'),c=pages14[i];
      need(startExpanse(s,i,tier),'start '+id);
      const j=s.journey,f=j.post14;need(f,'no inn '+id);
      need(checkSave(s),'initial invalid '+id);
      const clone=()=>JSON.parse(JSON.stringify(s));
      if(!f.aid&&!status14(s,i)){
       const old=clone();delete old.journey.land42;
       need(validInn14(old)&&!innAvailable14(old.journey),'inactive reservation '+id);
       old.journey.post14.settled=true;
       need(!validInn14(old),'no legacy rewards '+id);
      }
      const verify=()=>need(checkSave(clone()),'invalid '+id+' '+s.folks14?.[i]);
      const depth=fieldFlood(j.grid,fieldCell(j.x,j.z)).dist;
      need(f.cells.every(k=>depth[k]>=0&&!j.hazards.includes(k)&&!j.tale11.cells.includes(k)),'unreachable '+id);
      need(!innAct14(s,1),'premature clue '+id);
      const walk=k=>{
       const target=f.cells[k];
       if(pass===0&&tier===1){
        const range=fieldFlood(j.grid,target).dist;
        let here=fieldCell(j.x,j.z);
        while(here!==target){
         const next=adj23(here).find(v=>range[v]===range[here]-1);
         need(next!=null,'broken path '+id);
         const p=fieldPoint(next);
         for(let t=0;t<15&&dist(j,p)>.01;t++)expanseMove(j,p.x-j.x,p.z-j.z,.225);
         need(dist(j,p)<.01,'collision '+id);
         here=next;
        }
        walks++;
       }else Object.assign(j,fieldPoint(target));
       need(storyAction10(j)?.key==='inn14'&&storyAction10(j).k===k,'interaction blocked '+id+' step '+k+' by '+JSON.stringify(storyAction10(j)));
      };
      walk(0);j.road={};need(!innAct14(s,0),'road start');delete j.road;
      need(innAct14(s,0)&&!innAct14(s,0),'accept '+id);verify();
      if(chapter===0){
       const early=clone();early.folks14[arc.ids[2]]=5;
       need(!checkSave(early),'future unlocked');
       const bad=clone();bad.journey.post14.cells[2]=bad.journey.post14.cells[0];
       need(!checkSave(bad),'invalid location');
      }
      for(const k of side?[1,2]:[2,1]){
       need(!innAct14(s,k),'too far '+id);
       walk(k);need(innAct14(s,k)&&!innAct14(s,k),'duplicate clue '+id);
       verify();
      }
      walk(3);need(!innAct14(s,3,side,''),'premature verdict '+id);
      const code=solution14(c.board);
      need(code&&judge14(c.board,code),'unsolved '+id);
      answers.add(c.name);puzzles.add(c.board[0]);
      const xp=s.xp;
      need(innAct14(s,3,side,code),'verdict '+id);
      need(!innAct14(s,3,1-side,code)&&s.xp===xp+40,'duplicate payout '+id);
      verify();s.journey=null;
      need(startExpanse(s,i,tier),'revisit '+id);
      const v=s.journey;
      need(v.post14?.aid===side+1,'absent service '+id);
      if(side)need(v.nodes.filter(n=>n.stash&&v.fog[fieldCell(n.x,n.z)]).length>=2,'missing trail '+id);
      else need(v.hazards.length<=3+tier,'missing hazard clearing '+id);
      if(arc===books14[1])need(side?terrain42(v).gates.every(g=>v.fog[g.cell]):v.hazards.every(n=>v.fog[n]),'missing harbor aid '+id);
      if(arc===books14[2])need(side?v.nodes.filter(n=>n.beast&&v.fog[fieldCell(n.x,n.z)]).length>=3:v.ward>=12,'missing wolf aid '+id);
      if(arc===books14[3])need(side?v.nodes.every(n=>n.site==null&&n.role!=='guard'||v.fog[fieldCell(n.x,n.z)]):v.fog[v.land42.cache],'missing mint aid '+id);
      verify();s.journey=null;checks++;
     }
    }
   }finally{Math.random=rng}
   return {completed:checks,walks,titles:answers.size,puzzles:puzzles.size};
   function solution14([kind,options,goal]){
    if(kind==='weigh'){
     for(let n=1;n<32;n++){
      const key=[0,1,2,3,4].filter(i=>n&(1<<i)).join('');
      if(judge14([kind,options,goal],key))return key;
     }
    }
    if(kind==='pour'){
     const q=[''],seen=new Set();
     for(const key of q){
      const values=level14(options,key);
      if(!values||seen.has(values.join()))continue;
      seen.add(values.join());
      if(values[0]===goal)return key;
      for(const move of ['01','02','10','12','20','21'])q.push(key+move);
     }
    }
    if(kind==='trail')return goal.map(k=>k.toString(12)).join('');
    return String(goal);
   }
  });
  assert.deepEqual(errors,[]);assert.equal(results.completed,400);assert.equal(results.titles,20);assert.equal(results.puzzles,5);
  console.log('PASS',results);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
