'use strict';
// Economic feasibility only. Frontier combat and navigation are tested separately.
// The prologue fixture represents an already playable tier-three settlement.
const assert=require('node:assert/strict'),fs=require('node:fs');
const files=['rules','legends','progress','dungeon','hunt','wild','realm','hero','sagas'];
eval(files.map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n')+'\n('+model.toString()+')()');
function model(){
 const early=fresh();early.chapter=9;early.town[0].l=3;
 const trial=sagaJob(early,0,'trial',0),base=sagaPay(early,trial);
 early.saga.books[0].trial.push(0);
 const pack=pendingRestoration(early),was=early.wood;
 assert.equal(pack.wood,290);assert(claim(early));assert(!claim(early));
 assert.equal(early.wood,was+story[9][5].wood+pack.wood);
 const later=fresh();later.chapter=10;
 assert.equal(sagaPay(later,trial).wood-base.wood,290);
 assert(sagaPay(later,{...trial,replay:true}).wood<base.wood);
 const profiles=['casual','builder','explorer','fighter','optimizer'],rows=[];
 const count=Number(process.argv[2]||1000);
 let seed=914;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const empty=()=>({wood:0,stone:0,food:0,gold:0,steel:0});
 const boundary=[];
 for(let id=0;id<count;id++){
  const s=fresh(),mode=id%5,summary={mode:profiles[mode],wins:0,wings:0,spend:empty(),repeats:0};
  const planOrder=buildingOrder.slice(1).sort((a,b)=>(permits[a]||1)-(permits[b]||1));
  Object.assign(s,{...empty(),chapter:10,boss:true,medals:[0,0,0,0],explorations:{wood:1,coast:1,dunes:1}});
  s.town[0].l=3;
  const plots=[];
  for(let z=-12;z<=13;z+=4)for(let x=-14;x<=14;x+=4)if(!plot(s,x,z))plots.push([x,z]);
  for(const t of ['mill','forge','quarry','tower','stable','granary']){
   const [x,z]=plots.shift();s.town.push({t,l:t==='forge'?2:1,x,z,at:1});
  }
  let reserve=0;
  let grants;
  const credit=(m,n=1)=>{
   const pay=sagaPay(s,m);
   for(const g of Object.keys(pay))s[g]+=(pay[g]+grants[g])*n;
   s.domain.ink+=grants.ink*n;s.domain.ore+=grants.ore*n;
   summary.wins+=n;summary.wings+=n*m.floors;
  };
  for(let r=0;r<12;r++){
   const book=s.saga.books[r],target=Math.min(12,Math.max(3,r+1));
   assert(s.town[0].l>=r);
   const jobs=[];
   const sample=structuredClone(s);const j={saga:{region:r},loot:cost(),xp:0};sample.journey=j;civicVictory(sample,j);
   grants={...j.loot,ore:j.ore,ink:j.insight,steel:1+sagaBooks[r].zone};
   for(const g of ['wood','stone'])grants[g]+=8+grants.steel*2+2*lvl(s,'guild');
   for(const g of ['food','gold'])grants[g]+=1+grants.steel;
   function run(k,i){
    const job=sagaJob(s,r,k,i);
    assert(!sagaLock(s,r,k,i),[id,r,k,i,sagaLock(s,r,k,i)].join('/'));
    credit(job);jobs.push(job);
    if(k==='story'){book.story++;if(i===7)book.choice=rand()<.5?0:1}
    else book[k].push(i);
   }
   const pick=Array.from({length:40},(_,i)=>i);
   for(let p=39;p>0;p--){const q=Math.floor(rand()*(p+1));[pick[p],pick[q]]=[pick[q],pick[p]]}
   const extras=[2,4,8,6,0][mode];
   for(let i=0;i<32+extras;i++)run('contract',pick[i]);
   if(!r){
    // The player must still complete ten legacy trials. Do not credit their supplies.
    s.medals=[3,3,3,1];
   }
   for(const [k,d] of Object.entries(districts))if(!s.districts.includes(k)&&d[1]<=s.town[0].l)assert(annex(s,k));
   for(const t of planOrder)if(!lvl(s,t)&&!lockReason(s,t,0)){
    let pos=plots.shift();
    if(!pos){
     outer:for(let z=-18;z<=20;z+=4)for(let x=-21;x<22;x+=4)if(!plot(s,x,z)){pos=[x,z];break outer}
    }
    assert(pos&&construct(s,t,...pos),t);
   }
   for(const k of ['city','trial','bond'])for(let i=0;i<sagaCounts[k];i++)run(k,i);
   for(let i=0;i<8;i++)run('story',i);
   function fund(c){
    let laps=0;
    for(const g of ['wood','stone','food']){
     const qty=Math.min(Math.ceil(((c[g]||0)-s[g])/10),Math.floor((s.gold-(c.gold||0)-100)/5));
     if(qty>0){s.gold-=5*qty;s[g]+=10*qty}
    }
    while(!canPay(s,c)){
     if(++laps>75)throw Error('funding stalled '+JSON.stringify(c));
     credit({...jobs[laps%32],replay:true});summary.repeats++;
    }
    for(const key of Object.keys(summary.spend))summary.spend[key]+=c[key]||0;
   }
   function promote(b){
    const ingots=refineNeeded(b);
    if(ingots){
     while(s.domain.ore<ingots*3){credit({...jobs[summary.repeats%32],replay:true});summary.repeats++}
     fund({wood:5*ingots,stone:4*ingots});assert(refine(s,ingots));
    }
    fund(price(b.t,b.l));assert(upgrade(s,s.town.indexOf(b)),b.t+' '+lockReason(s,b.t,b.l));
   }
   if(target>s.town[0].l)promote(s.town[0]);
   const rank=Math.min(target,1+r+[0,2,0,1,-1][mode]);
   for(const b of s.town.slice(1)){
    const want=Math.max(studies.some(q=>q.site===b.t)?Math.ceil(target/2):1,rank);
    while(b.l<want)promote(b);
   }
   for(const q of studies)if(!studyBlock(s,q))assert(research(s,q.id));
   const wantItems=[1,2,3,5,2][mode];
   for(let c=0;c<wantItems;c++){
    const item=heroCatalog[Math.floor(r*149/11)],price=heroRecipe(item);
    fund(price);assert(pay(s,price));
   }
   if(!id)boundary.push([r+1,s.town[0].l,s.domain.known.length,s.steel,summary.wins]);
   reserve=Math.min(reserve,s.steel,s.food,s.gold,s.wood,s.stone);
  }
  assert.equal(reserve,0);assert.equal(s.domain.known.length,120);assert.equal(s.town[0].l,12);
  assert.equal(s.saga.books[11].story,8);rows.push(summary);
 }
 console.log('[arc,keep,tech,steel left,wins]',JSON.stringify(boundary));
 for(const mode of profiles){
  const sample=rows.filter(x=>x.mode===mode);if(!sample.length)continue;
  const med=k=>sample.map(x=>x[k]).sort((a,b)=>a-b)[sample.length>>1];
  assert(Math.max(...sample.map(x=>x.repeats))<=3,mode+' repeats '+med('repeats'));
  console.log(mode,sample.length,'profiles',med('wins'),'wins',med('wings'),'stages',med('repeats'),'funding replays. Required minutes per stage for 320h with 20% in town:',(320*60*.8/med('wings')).toFixed(1));
 }
 console.log('PASS',count,'economic profiles to chapter 96, all research, 12th keep. Uses saga payouts, civic bonuses and market buys and assumes expedition success. No human duration claims.');
}
