'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const ev=s=>p.evaluate(s),tap=s=>p.locator(s).tap({timeout:5000});
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 await ev('state.sound=false');
 await tap('.nav [data-do=travel]');
 assert(!/sawmill/i.test(await p.locator('.atlasTask').innerText()),'Town chores should not displace the atlas legend');
 assert(await ev("typeof traceHome9==='function'"),'regional campaign missing');
 const shots=async n=>{if(process.argv.includes('--shots'))await p.screenshot({path:process.env.TEMP+'/trace9-'+n+'.png'})};
 const result=await ev(()=>{
  const need=(ok,n)=>{if(!ok)throw Error(n)};
  const prep=()=>{const s=fresh();s.chapter=10;s.sound=false;return s};
  need(!traceCommand9(fresh(),'follow',0),'gate');
  need(chronicles9.length===20,'case count');let checked=0;
  for(let i=0;i<20;i++){
   const c=chronicles9[i];
   need(chronicles9[c[3]][3]===i&&c[3]!==i,'pair '+i);
   need(c[4]!==c[5]&&c[6].length===3&&c[7].length===3,'leads');
   for(let chosen=0;chosen<3;chosen++){
    let s=prep();need(checkSave(s),'legacy');
    need(traceCommand9(s,'follow',i)&&!traceCommand9(s,'rule',i,1),'early');
    let t=s.trace9;
    const fail=s.journey={expanse:i,wild:'expanse',hp:0,cleared:true};
    need(!traceHome9(s,fail,true).length&&t.mask[i]===0,'defeat');
    const j=s.journey={expanse:i,wild:'expanse',tier:3,deep6:{sites:[0,1,2],delivered:2},hp:health(s),found:3,kills:9,mission8:{step:3},grid:[1,1,1,1],fog:[1,1,1,1],cleared:true};
    need(!traceCommand9(s,'follow',i),'field lock');
    need(traceHome9(s,j,false).length&&t.mask[i]===6,'field '+i);s.journey=null;
    need(!traceCommand9(s,'rule',i,0),'missing witness');
    t.mask[i]=7;
    const xp=s.xp;
    need(traceCommand9(s,'rule',i,chosen)&&s.xp===xp+60&&!traceCommand9(s,'rule',i,chosen),'resolve');
    need(checkSave(s)&&checkSave(JSON.parse(JSON.stringify(s))),'saved');
    for(const corrupt of [a=>a.mask[i]=0,a=>a.ruling[i]=7,a=>a.recent.push(23),a=>a.relay=-2,a=>a.turn=NaN,a=>a.gain=-1,a=>a.focus=i]){
     const bad=structuredClone(s);corrupt(bad.trace9);need(!checkSave(bad),'corrupt');
    }
    need(startExpanse(s,c[3],2),'partner start');
    const live=s.journey;need(live.deep6&&scoutPost9(s,live),'partner news');need(live.fog[live.deep6.sites[chosen]]&&checkSave(s),'post known');
    s.journey=null;
    const h=s.journey={...j,tracePaid9:false,expanse:c[3]};
    const [key,n]=linkedGifts9[chosen],before=s[key];
    need(traceHome9(s,h,false).length&&s[key]===before+n&&!traceHome9(s,h,false).length,'partner');
    checked++;
   }
  }
  const s=prep();s.trace9=newTrace9();const t=s.trace9;t.mask.fill(7);t.ruling.fill(2);
  const tasks=new Set(),destinations=new Set(),pairs=new Set(),lastTasks=[];
  for(let turn=0;turn<1000;turn++){
   const i=freshRegion9(s,true),kind=traceTask9(t,i);
   need(!t.recent.includes(i),'repetition');
   need(!lastTasks.includes(kind),'repeated job '+turn);lastTasks.unshift(kind);lastTasks.splice(3);
   tasks.add(kind);destinations.add(i);pairs.add(i+':'+kind);
   need(traceCommand9(s,'relay',i)&&!traceCommand9(s,'relay',i),'relay');
   const j=s.journey={expanse:i,wild:'expanse',tier:3,deep6:{sites:[0,1,2],delivered:2},hp:health(s),found:3,kills:9,mission8:{step:3},grid:[1,1,1,1],fog:[1,1,1,1],cleared:true};
   traceHome9(s,j,false);s.journey=null;
   need(t.turn===turn+1&&checkSave(s),'relay save '+turn);
  }
  return {checked,regions:destinations.size,tasks:tasks.size,pairs:pairs.size};
 });
 console.log('Campaign spread',result);
 assert(result.pairs>=135,'courier pair diversity');assert.equal(result.checked,60);assert.equal(result.tasks,8);assert.equal(result.regions,20);
 await ev('closePanel();state.chapter=2;refresh()');
 await tap('.nav [data-do=quest]');await tap('.chronicles9 summary');
 await p.locator('.chronicles9 select').selectOption('1');await tap('[data-trace9="follow:1"]');
 await p.locator('.chronicles9').evaluate(el=>el.scrollIntoView({block:'center'}));await shots('journal');
 await p.reload();assert(await ev('state.trace9.focus===1&&checkSave(state)'));
 await tap('.nav [data-do=travel]');await tap('.atlasTabs [data-do=expeditions]');await shots('atlas');
 assert(await ev('!!document.querySelector(".casePin9")'));
 await tap('[data-do="country:1"]');
 assert(await ev('document.querySelector(".traceBanner9").innerText.includes("Ghost inn")'));
 await shots('preview');
 await ev('closePanel();startExpanse(state,1,2);let j9=state.journey;Object.assign(j9,fieldPoint(j9.deep6.sites[1]));surveyField(j9);refresh();recenter(j9.x,j9.z);fieldHUD();useDeep6(j9)');
 await tap('.witness9 button');await shots('inn');
 assert(await ev('state.trace9.mask[1]===1&&checkSave(state)'));
 await ev('closePanel();state.journey.fog.fill(1);state.journey.found=2;homecoming(false);closePanel();questPanel()');
 await tap('.chronicles9 summary');await p.locator('.chronicles9').evaluate(el=>el.scrollIntoView({block:'center'}));await shots('ruling');
 assert(await ev('state.trace9.gain===3'),'homecoming includes interview and field clue');
 const fg=await p.locator('.chronicles9 li button small').first().evaluate(el=>getComputedStyle(el).color);
 assert(Number(fg.split(',')[1])>175,'verdict chart label '+fg);
 await tap('[data-trace9="rule:0"]');
 assert(await ev('state.trace9.ruling[1]===1&&checkSave(state)'));
 await tap('[data-trace9^="relay:"]');
 await p.reload();assert(await ev('state.trace9.relay>=0&&checkSave(state)'));
 for(const [width,height] of [[320,480],[360,780],[430,840],[740,360]]){
  await p.setViewportSize({width,height});
  await ev('closePanel();questPanel()');await tap('.chronicles9 summary');await p.waitForSelector('.traceStrip9');
  assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'),'book '+width);
  await ev('closePanel();worldAtlas("lands");atlasPreview("land:1")');
  assert(await ev('(()=>{const el=modal.querySelector(".worldSheet");return el.scrollWidth<=el.clientWidth+1})()'),'map '+width);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 60 verdicts, 1000 couriers, 4 layouts, interview, ruling, reload');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
