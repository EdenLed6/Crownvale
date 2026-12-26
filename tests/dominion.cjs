'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','realm','sagas','hero','archive','vaults'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
eval(src+'\n('+test.toString()+')()');
function test(){
 const s=fresh(),legacy=fresh();
 delete legacy.hero;delete legacy.saga;delete legacy.domain;legacy.v=1;
 const updated=unpackVale(JSON.stringify(legacy));
 assert(checkSave(updated));assert.equal(updated.v,2);
 const db=new Map(),store={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 store.setItem('test',JSON.stringify(legacy));storeKingdom(store,'test',updated);
 assert.equal(JSON.parse(db.get('test-legacy')).v,1);
 updated.gold+=2;storeKingdom(store,'test',updated);db.set('test','{"wood":0}');
 assert.equal(readKingdom(store,'test').gold,legacy.gold);
 assert.throws(()=>unpackVale('{"__proto__":{}}'));
 assert.throws(()=>unpackVale(JSON.stringify({...updated,domain:{...updated.domain,known:[119]}})));
 const bulk=999999;
 Object.assign(s,cost(bulk,bulk,bulk,bulk),{chapter:10,medals:[3,3,3,3],boss:true,explorations:{wood:1,coast:1,dunes:1},steel:bulk});
 Object.assign(s.domain,{ink:bulk,ore:bulk});
 let count=0;
 function grow(i){
  const b=s.town[i],old=b.l,prev=price(b.t,old-1),p=price(b.t,old);
  if(old>1)assert(p.steel>prev.steel&&p.wood>prev.wood,b.t+' '+old);
  if(b.l>=5){
   const before=JSON.stringify(s);assert.equal(upgrade(s,i),false);assert.equal(JSON.stringify(s),before);
   assert(refine(s,refineNeeded(b)));
  }
  assert(upgrade(s,i),b.t+' '+old+' '+lockReason(s,b.t,old));
  assert.equal(b.l,old+1);assert(checkSave(s));count++;
 }
 const place=t=>{
  for(let z=-31;z<=32;z+=4)for(let x=-33;x<=33;x+=4)if(construct(s,t,x,z))return true;
  return false;
 };
 for(let r=1;r<=12;r++){
  for(const t of buildingOrder)if(!lvl(s,t)&&!lockReason(s,t,0))assert(place(t),t);
  for(const [key,d] of Object.entries(districts))if(d[1]===r)assert(annex(s,key));
  for(const t of buildingOrder.slice(1)){
   const i=s.town.findIndex(b=>b.t===t);if(i<0)continue;
   while(s.town[i].l<r)grow(i);
  }
  for(const q of studies)if(!studyBlock(s,q))assert(research(s,q.id));
  if(r===12)break;
  if(r>=5){assert(highGate(s,r+1));for(let n=0;n<r;n++)Object.assign(s.saga.books[n],{story:8,choice:n%2})}
  grow(0);
 }
 assert.equal(count,396);assert.equal(s.domain.known.length,120);
 for(const b of s.town.filter(b=>b.l===12))assert(!upgrade(s,s.town.indexOf(b)));
 for(const t of buildingOrder){while(s.town.length<100&&sumCount(s,t)<planCap(t))assert(place(t),t)}
 assert.equal(s.town.length,100);assert.equal(unpackVale(JSON.stringify(s)).town.length,100);
 console.log('PASS 396 paid upgrades across 36 plans, explicit prices, 120 discoveries, 8 districts, 100 legally placed buildings, v1 migration and corrupted primary recovery');
}
