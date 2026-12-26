'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const result=await p.evaluate(()=>{
   const need=(ok,label)=>{if(!ok)throw Error(label)};
   const restore=s=>JSON.parse(JSON.stringify(s));
   let total=0;
   for(const origin of [0,1])for(const choice of [1,2]){
    let s=fresh();s.chapter=10;s.sound=false;
    caseFiles(s)[0].mask=63;resolveCase(s,0,origin+1);
    need(riverMove7(s,'begin',0),'begin');
    const a=s.mysteries7;
    need(riverPlace7(a,0)===origin,'different sites');
    const seq=origin?[8,9,5,6,10,11]:[4,5,9,10,6,7];
    need(riverMove7(s,'play',0,seq[0]),'first move');
    need(checkSave(restore(s)),'old puzzle survives');
    need(riverCurrent7(s,a).includes('wellNotes10'),'missing optional field clues beside the puzzle');
    for(const bit of (choice===1?[1,2]:[2,1])){
     need(startExpanse(s,origin,1),'clue trip');
     const j=s.journey;
     need(j.well10?.leg===0,'field story');
     const pos=wellSites10(j)[bit===1?'sacks':'wheel'];
     Object.assign(j,pos);surveyField(j);
     need(wellAct10(s,bit===1?'sacks':'wheel'),'record clue');
     need(!wellAct10(s,bit===1?'sacks':'wheel'),'duplicate clue');
     need(checkSave(restore(s))&&a.moves.length===1,'optional evidence changes no puzzle moves');
     s.journey=null;
    }
    need(s.story10.clues===3&&s.story10.leg===1,'two clues any order');
    for(const [i,k] of seq.entries()){
     const want=(i?1<<direction7(k,seq[i-1]):8)|(i+1<seq.length?1<<direction7(k,seq[i+1]):2);
     for(let t=0;t<4&&riverReplay7(a).v[i]!==want;t++)need(riverMove7(s,'play',0,k),'rotate');
    }
    need(riverReplay7(a).done,'solved');
    need(riverMove7(s,'settle',0,choice),'verdict');
    need(checkSave(restore(s)),'saved verdict');
    const legacy=restore(s);delete legacy.story10;
    need(checkSave(legacy)&&startExpanse(legacy,origin,1)&&legacy.journey.well10?.leg===0,'old verdict');
    need(startExpanse(s,1-origin,2)&&!s.journey.well10,'unrelated frontier');
    s.journey=null;
    for(let i=0;i<12;i++){
     const sample=restore(s);
     need(startExpanse(sample,origin,1),'cargo trip');
     const j=sample.journey,sites=wellSites10(j);
     const distance=()=>fieldFlood(j.grid,fieldCell(sites.gate.x,sites.gate.z)).dist[fieldCell(sites.drop.x,sites.drop.z)];
     const longer=distance();
     need(longer>0,'safe alternative');
     need(!wellAct10(sample,'drop'),'deposit from afar');
     Object.assign(j,sites.gate);need(!wellAct10(sample,'gate'),'no shortcut before pickup');
     Object.assign(j,sites.load);need(wellAct10(sample,'load'),'cargo');
     const longRoute=restore(sample);
     Object.assign(longRoute.journey,sites.drop);
     need(wellAct10(longRoute,'drop')&&longRoute.xp===sample.xp+24,'risky detour keeps full cargo');
     Object.assign(j,sites.gate);
     if(choice===2){
      j.clock=5;need(!wellAct10(sample,'gate')&&j.well10.cargo===2,'high water, no cargo spent');
      j.clock=8;
     }
     need(wellAct10(sample,'gate'),'open new crossing');
     need(j.well10.open&&distance()<longer,'shorter walk');
     need(checkSave(restore(sample)),'crossing saved');
     need((choice===1)===(sites.gate.x<0),'different banks');
     need(!wellAct10(sample,'gate'),'no double cost');
     const stock=state;
     state=sample;
     try{
      for(let t=0;t<80&&dist(j,sites.drop)>.15;t++)expanseMove(j,0,sites.drop.z-j.z,.4);
      need(dist(j,sites.drop)<.15,'walked the passage');
     }finally{state=stock}
     const xp=sample.xp;
     need(wellAct10(sample,'drop')&&!wellAct10(sample,'drop'),'only deliver once');
     need(sample.story10.leg===2&&sample.xp>xp&&checkSave(restore(sample)),'cargo rewarded');
     sample.journey=null;
     need(startExpanse(sample,origin,1),'defense');
     const foe=sample.journey.nodes.find(n=>n.role==='river');
     need(foe&&checkSave(restore(sample)),'story rival');
     const defense=sample.journey;
     Object.assign(defense,{x:foe.x,z:foe.z,immune:.2});bestiaryWind(defense,foe,'B');foe.wind=.37;
     tickStory10(sample);need(foe.wind===.37,'incidental immunity is not an interrupt');
     state=sample;
     try{need(evade(defense,null)&&defense.counter>0,'dodge the threatening blow')}finally{state=stock}
     tickStory10(sample);need(!foe.wind&&foe.rest>0,'timed dodge interrupts rival');
     foe.done=true;foe.hp=0;
     tickStory10(sample);
     const doneXP=sample.xp;
     tickStory10(sample);
     need(sample.story10.leg===3&&sample.xp===doneXP&&checkSave(restore(sample)),'defense once');
     sample.journey=null;
     need(startExpanse(sample,origin,1)&&!sample.journey.nodes.some(n=>n.role==='river'),'old ending does not respawn rival');
     total++;
    }
    need(!validStory10({...s,story10:{leg:99,clues:1}}),'malformed');
   }
   return total;
  });
  assert.equal(result,48);assert.deepEqual(errors,[]);console.log('PASS field clues, both origins and verdicts, saved jobs, 48 working shortcuts and defense returns');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
