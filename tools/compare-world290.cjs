'use strict';
const {chromium,devices}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url'),fs=require('node:fs'),assert=require('node:assert/strict');
const [first,second,last,out]=process.argv.slice(2);
assert(out,'Pass the unpacked 26.0, 28.1 and 29.0 web roots and an output directory');
fs.mkdirSync(out,{recursive:true});
async function saveCheck(p,version,files){
 if(version!=='290'){
  for(const running of [false,true]){
   const data=await p.evaluate(({version,running})=>{
    const s=fresh();s.sound=false;s.chapter=10;s.food=300;s.steel=17;s.medals=[1,0,0,0];s.writs=[1,0,0,0];
    s.saga.books[0].bond=[0,1];s.saga.followers=[0,-1];
    const cases=caseFiles(s);cases[1].mask=63;
    if(!resolveCase(s,1,1))throw Error('case reward');
    cases[0].mask=63;
    if(version==='281')cases[0].trail270={step:1,beat:1,way:''};
    if(running&&!trialStart(s,0,true))throw Error('start trial');
    if(!checkSave(s))throw Error('invalid '+version+' fixture '+running);
    return JSON.stringify(s);
   },{version,running});
   files.push({version,running,data});
  }
 }else for(const file of files){
  await p.evaluate(({version,running,data})=>{
   const old=JSON.parse(data),s=readKingdom({getItem:k=>k==='slot'?data:null},'slot');
   const same=(x,y,key)=>{if(JSON.stringify(x)!==JSON.stringify(y))throw Error(version+' '+key)};
   if(!checkSave(s))throw Error('invalid import');
   for(const k of ['chapter','xp','food','steel','wood','medals','writs'])same(s[k],old[k],k);
   same(s.saga.followers,[0,-1],'seats');same(s.saga.books[0].bond,[0,1],'bond');
   const c=caseFiles(s);
   same(c[0].mask,63,'clues');same(c[0].trail270,old.inquiries[0].trail270,'cart road');
   same(c[1].choice,1,'claimed');
   if(running){
    same(s.journey.trial,2,'trial');same(s.journey.rule280,old.journey.rule280,'rule');
    same(s.journey.hp,old.journey.hp,'HP');same(s.journey.room,old.journey.room,'room');
   }else{
    if(resolveCase(s,1,1)||s.xp!==old.xp)throw Error('duplicate credit');
    if(version==='26'&&!resolveCase(s,0,2))throw Error('legacy decision');
    if(version==='281'&&resolveCase(s,0,2))throw Error('skipped rescue');
   }
  },file);
  console.log('PASS save',file.version,file.running?'active trial':'case decision');
 }
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const files=[],rows=['Version,Scene,ScrollPx,Title,Buttons'];
 try{
  for(const [version,dir] of [['26',first],['281',second],['290',last]]){
   const p=await b.newPage({viewport:{width:360,height:740},userAgent:devices['Pixel 5'].userAgent,hasTouch:true,isMobile:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.goto(pathToFileURL(path.resolve(dir,'index.html')).href);
   await p.evaluate('document.fonts.ready');
   await saveCheck(p,version,files);
   if(process.env.SAVES_ONLY)continue;
   const views={map:'',pin:'brief:0',wild:'outdoors',frontier:'expeditions',quests:'quests175',find:'find11',tales:'tales',witness:'tales tales189:board',charter:'tales wake42',case:'tales inquiry:0',sagas:'sagas',selected:'brief:0 sagas',regions:'sagas sagaAtlas',story:'sagas sagaShow:0:story:0',contracts:'brief:0 sagas sagaList:0:contract',contract:'sagas sagaShow:0:contract:0',empty:'sagaCrew',crew:'sagaCrew',full:'sagaCrew',oaths:'oaths',pledge:'oaths oathBrief:0',trials:'trials',star:'trials previewTrial15:0',rewards:'steel'};
   if(version!=='26')Object.assign(views,{stories:'tales vale:open',nell:'tales vale:open vale:brief:0',levels:'oaths levels270',rescue:'tales inquiry:0',tracked:'',return:'brief:0'});
   for(const [name,steps] of Object.entries(views)){
    const line=await p.evaluate(({name,steps})=>{
     closePanel();cancelControls();state=fresh();state.sound=false;state.chapter=10;state.town[0].l=8;state.food=300;state.steel=17;
     if(['rescue','tracked','return'].includes(name)){
      Object.assign(caseFiles(state)[0],{mask:63,trail270:{step:1,beat:1,way:''}});state.trackedQuest='case0';
     }
     if(['crew','full'].includes(name)){
      state.saga.books[0].bond=[0,1];state.saga.followers=[0,-1];
      if(name==='full'){state.saga.books[1].bond=[0,1];state.saga.followers[1]=1}
     }
     refresh();openPane('travel');
     for(const action of steps.split(' ').filter(Boolean))openPane(action);
     const card=modal.firstElementChild;
     return [card.scrollHeight-card.clientHeight,card.querySelector('h2')?.innerText.replace(/[,\n]/g,' ')||'Map',Array.from(card.querySelectorAll('button[data-do]'),e=>e.dataset.do).join(' ')];
    },{name,steps});
    rows.push([version,name,...line].join(','));
    if(version==='290'&&['sagas','selected'].includes(name))assert.equal(line[0],0);
    await p.screenshot({animations:'disabled',path:path.join(out,version+'-'+name+'.png')});
   }
   assert.deepEqual(errors,[]);await p.close();
  }
  fs.writeFileSync(path.join(out,'screens.csv'),rows.join('\n')+'\n');console.log(rows.length-1,'screens');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
