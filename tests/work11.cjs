'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const deficits=await p.evaluate(()=>{
   const s=fresh(),w=s.wards7={day:1,stock:[0,1,0,0,0],lots:Array(9).fill(null)};
   s.districts=['heath'];s.town.push({t:'house',l:1,x:0,z:-25},{t:'farm',l:1,x:3,z:-25});
   for(const i of [0,5])w.lots[i]={job:0,folk:1,since:0,short:0,streak:0,aid:false,route:true,star:0};
   const f=wardForecast10(s),result=[...f.filter(Boolean).map(v=>v.working),wardAlert7(s,5)];
   const before=s.food;
   wardReturn7(s,s.journey={cleared:true,hp:80},false);
   return [...result,s.food-before===f[0].units,w.lots[5].short];
  });
  assert.deepEqual(deficits,[true,false,true,true,1],'two wards cannot claim the last import');
  const stale=await p.evaluate(()=>{
   const s=fresh();s.town.push({t:'forge',l:1,x:7,z:6,at:1});
   s.gold=30;
   const r=workshopRecipes(s,'pick')[0],q=quote10(s,r,5);
   s.town.pop();
   const save=JSON.stringify(s);
   return [buyQuote10(s,r,5,q.stamp),JSON.stringify(s)===save];
  });
  assert.deepEqual(stale,[false,true],'a former station cannot fulfill a quote');
  const results=await p.evaluate(()=>{
   const ok=(x,m)=>{if(!x)throw Error(m)};
   let traversed=0;
   for(const [zone,room,base] of [[0,'cache',0],[1,'entry',40],[1,'cache',100],[3,'entry',60]]){
    for(const visit of [0,1,2,3,4,5,6,7])for(const mask of [0,1,2,3]){
     const s=fresh();s.sound=false;s.chapter=10;s.visits=visit;s.domain.known=[base];
     for(const bit of [1,2])if(mask&bit)s.domain.known.push(base+bit);
     ok(depart(s,zone),'depart');const j=s.journey;
     j.room=room;current(j).seen=true;j.nodes=current(j).nodes;
     const keys=branchOptions10(s,j);
     ok(keys.length===s.domain.known.length-1,'discovery gate '+base);
     for(const key of keys){
      const copy=structuredClone(s),trip=copy.journey;
      ok(!takeBranch10(copy,key+120),'unknown route');
      Object.assign(trip,branchSpot10(trip));trip.hp=20;
      ok(takeBranch10(copy,key),'could not take '+key);
      ok(!takeBranch10(copy,key),'repeated');
      ok(checkSave(copy)&&checkSave(unpackVale(JSON.stringify(copy))),'reload '+key);
      if(key===201)ok(trip.hp>20,'salve');
      if(key===61)ok(trip.room==='trial'&&!trip.rune,'footwork');
      if(key===62)ok(trip.rooms.lair.nodes.some(n=>enemy(n)&&n.hp<n.max),'drill');
      if(key===101)ok(trip.rooms.trial.nodes.every(n=>n.t!=='trap'||n.done),'wards');
      if(key===102)ok(trip.order.length===1&&trip.order[0]===answer[0],'sigils');
      if([202,41,42].includes(key)){
       ok(!settleSeam10(copy,trip,false),'early');
       trip.cleared=true;
       ok(!settleSeam10(copy,trip,true),'loss');
       if(key!==202){
        ok(!settleSeam10(copy,trip,false),'no chest');
        trip.nodes.forEach(n=>n.done=true);
       }
       const resource=key===202?'food':'gold',prior=copy[resource];
       ok(settleSeam10(copy,trip,false)&&copy[resource]>prior&&!settleSeam10(copy,trip,false),'single payment');
      }
      traversed++;
     }
    }
   }
   return traversed;
  });
  assert.equal(results,128);
  const economics=await p.evaluate(()=>{
   const s=fresh();
   s.town=[{t:'keep',l:1,x:0,z:0},{t:'farm',l:1,x:7,z:0},{t:'granary',l:1,x:7,z:7}];
   const idle=forecastPlacement10(s,{t:'granary',x:7,z:7,index:2});
   const active=forecastPlacement10(s,{t:'granary',x:7,z:6.99,index:2});
   const t={...s,town:s.town.map(x=>({...x}))};
   if(!construct(t,'granary',7,6.99,2))throw Error('moved granary');
   const tribute=s=>{
    const before=s.food;
    const j=s.journey={saga:{region:0},xp:0,loot:cost()};
    civicVictory(s,j);s.journey=null;return s.food-before;
   };
   const change=tribute(t)-tribute(s);
   s.trim=[{t:'road',x:3,z:0},{t:'road',x:4,z:0},{t:'road',x:5,z:0}];
   const roads=forecastPlacement10(s,{t:'farm',x:12,z:0,index:1});
   const connection=roadNetwork(s);s.trim[1].t='gate';
   const blocked=!roadLinked({x:4,z:0,t:'gate',vertical:false},s.trim[0]);
   s.trim.splice(1,1);
   const disconnected=roadNetwork(s);
   const w=s.wards7={stock:[1,0,0,0,0],day:11,lots:Array(9).fill(null),colonies9:Array.from({length:3},emptyColony9)};
   w.lots[0]={job:0,since:0,folk:1,star:1,aid:false,streak:0,short:0};
   const c=w.colonies9[0];c.growth=11;c.pending=orders9(s,0,c)[0];
   const forecast=nextCargo10(s,0,c,c.pending);
   settle9(s);const chosen=inherit9(s,0,0);
   s.town[1].x=17;s.town[2].x=17;const original=s.food;settle9(s);
   return {idle,active,change,roads,connection,blocked,disconnected,forecast,chosen,stopped:s.food===original};
  });
  assert.equal(economics.idle,'');
  assert.match(economics.active,/Food 0 → 6/);assert.equal(economics.change,6);
  assert.match(economics.roads,/Gold 2 → 0/);assert.equal(economics.connection,1);
  assert.equal(economics.blocked,true);assert.equal(economics.disconnected,0);assert.match(economics.forecast,/heir/);
  assert(economics.chosen&&economics.stopped);
  assert.deepEqual(errors,[]);
  console.log('PASS',results,'new field decisions, simultaneous imports and stale workshop quotes');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
