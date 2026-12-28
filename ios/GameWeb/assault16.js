'use strict';
// The ledger owns only battle data. Navigation is local to one fight and rebuilt on reload.
const assault16=(()=>{
 const W=41,C=W*W,H=20,cache=new WeakMap(),dt=.05;
 const dirs={North:[0,-1],East:[1,0],South:[0,1],West:[-1,0]};
 const threats={r:'raider',a:'archer',c:'rider',s:'sapper'};
 // Each wave has a different front. Sappers take the direct route through a wall.
 const plans=[
  ['rrr','rsarr','rrscaa'],['rssrr','srrsaa','acssrrc'],['raarr','rcaarr','craarar'],
  ['crrac','asrrca','crrcasa'],['ssrarr','asrssrr','rsscarra'],['arracr','rcaracr','rsarcacr'],
  ['ccrar','rrsacc','scrcar','ccacsrr'],['aassr','sscrra','craars','srsracc'],
  ['ssarr','sarsca','rasrsca','ssccrraa'],['rracc','acarcra','raaracs','ccrraaca'],
  ['ssrras','rrsccsa','rasasrs','sssacrar'],['csarrs','sacrcar','raccsrar','cassacarr']
 ];
 const d2=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2;
 const stone=t=>t==='wall'||t==='gate',tower=t=>t==='tower'||t==='fortress';
 const hpFor=(t,l)=>t==='keep'?235+28*l:t==='wall'?105:t==='gate'?78:tower(t)?124+l*15:75+l*8;
 const obj=(b,id)=>({id,x:b.x,z:b.z,t:b.t,l:b.l||1,hp:hpFor(b.t,b.l||1),max:hpFor(b.t,b.l||1),hit:0,dead:false,repair:0,cd:0,open:false});
 const idx=(g,p)=>Math.round(p.x)-g.x+(Math.round(p.z)-g.z)*W;
 const spot=(g,i)=>({x:g.x+i%W,z:g.z+Math.floor(i/W)});
 function grid(r){
  if(cache.has(r))return cache.get(r);
  const g={x:Math.round(r.keep.x)-H,z:Math.round(r.keep.z)-H,block:Array(C),water:new Uint8Array(C),roads:new Uint8Array(C),routes:new Map(),ranged:r.forts.filter(b=>tower(b.t)||b.pike250),gates:r.forts.filter(b=>b.t==='gate')};
  for(let i=0;i<C;i++){
   const p=spot(g,i);
   if(Math.abs(p.x-river(p.z))<1.5)g.water[i]=1;
  }
  for(const b of r.roads){
   const i=idx(g,b);g.roads[i]=1;
   if(b.t==='bridge')g.water[i]=0;
  }
  for(const b of [r.keep,...r.forts]){
   if(b.dead)continue;
   const extent=stone(b.t) ? .5 :b.t==='keep'?1.95:1.33;
   for(let z=Math.ceil(b.z-extent);z<=b.z+extent;z++)for(let x=Math.ceil(b.x-extent);x<=b.x+extent;x++){
    if(x<g.x||x>=g.x+W||z<g.z||z>=g.z+W)continue;
    g.block[idx(g,{x,z})]=b;
   }
  }
  cache.set(r,g);
  return g;
 }
 // Reverse weighted flow. All attackers share two fields, regardless of troop count.
 function route(r,g,kind,goal){
  const id=idx(g,goal),key=kind+id;
  if(g.routes.has(key))return g.routes.get(key);
  const dist=new Float32Array(C).fill(Infinity),parent=new Int16Array(C).fill(-1);
  const queue=new Int16Array(C),queued=new Uint8Array(C);
  let read=0,write=1;
  queue[0]=id;dist[id]=0;
  while(read<write){
   const i=queue[read++%C],b=g.block[i],x=i%W;
   queued[i]=0;
   const penalty=!b||b===r.keep?0:kind==='friend'?0:stone(b.t)?(kind==='sap'?1:b.t==='gate'?2.6:5):7;
   const step=g.roads[i] ? .84 : 1;
   for(let dx=-1;dx<=1;dx++)for(let dz=-W;dz<=W;dz+=W){
    const j=i+dz+dx;
    if(i===j||j<0||j>=C||x+dx<0||x+dx>=W||g.water[j])continue;
    if(dx&&dz&&(g.water[i+dx]||g.water[i+dz]||g.block[i+dx]||g.block[i+dz]))continue;
    if(kind==='friend'&&g.block[j]&&g.block[j].t!=='gate')continue;
    const value=dist[i]+(dx&&dz?1.414:1)*step+penalty;
    if(value>=dist[j]-.0001)continue;
    dist[j]=value;parent[j]=i;
    if(!queued[j]){queue[write++%C]=j;queued[j]=1}
   }
  }
  const result={dist,parent};g.routes.set(key,result);return result;
 }
 function groundSpot(r,p,enemy=false,used=null,from=null){
  const g=grid(r),flow=route(r,g,from?'friend':'foe',from||r.keep);
  let best=null,cost=Infinity;
  for(let i=0;i<C;i++){
   if(!Number.isFinite(flow.dist[i])||g.water[i]||g.block[i]||used?.has(i))continue;
   const q=spot(g,i);
   if(Math.abs(q.x-r.keep.x)>19||Math.abs(q.z-r.keep.z)>19)continue;
   const score=d2(q,p)+(enemy?Math.max(0,10-Math.sqrt(d2(q,r.keep)))**2*3:0);
   if(score<cost){cost=score;best=q}
  }
  if(best&&used)used.add(idx(g,best));
  if(!best&&used)return groundSpot(r,p,enemy,null,from);
  return best;
 }
 function approach(r,depth,side){
  const [x,z]=dirs[r.bearing];
  return {x:r.keep.x+x*depth-z*side,z:r.keep.z+z*depth+x*side};
 }
 function plan(r){
  const pattern=plans[r.id][r.wave-1],used=new Set(),bias=[0,2,-2,0][(r.wave+r.id-1)%4];
  const slots=[0,-3,3,-5,5,-1.5,1.5,-6,6];
  r.next=[];
  for(let i=0;i<pattern.length;i++){
   const q=groundSpot(r,approach(r,12+(i%3),Math.min(6,Math.max(-6,slots[i]+bias))),true,used);
   if(q)r.next.push({...q,t:threats[pattern[i]]});
  }
 }
 // Read the same flow field the assault uses. Defenders, repairs and breaches can change the approach.
 function forecast(r){
  const g=grid(r),lanes=[];
  for(const unit of r.next){
   const flow=route(r,g,unit.t==='sapper'?'sap':'foe',r.keep);
   let cell=idx(g,unit);
   const line=[];
   while(cell>=0&&line.length<C){
    const p=spot(g,cell);line.push(p);
    if(g.block[cell])break;
    cell=flow.parent[cell];
   }
   lanes.push(line);
  }
  const lane=lanes[0]||[];
  const post=lane.length?groundSpot(r,lane.reduce((a,p)=>Math.abs(d2(p,r.keep)-49)<Math.abs(d2(a,r.keep)-49)?p:a)):null;
  return {lanes,post};
 }
 const radius=b=>b.pike250?2.5:5.8+.16*b.l;
 const lastHit=new WeakMap();
 const stats={
  raider:[59,.91,11,1.19,1.25],sapper:[67,.86,8,1.25,1.38],rider:[68,1.65,15,1.28,1.46],archer:[45,.86,9,5.05,1.72],
  pike:[94,1.77,12,1.61,1.03],bow:[68,1.56,10,5.15,1.26],horse:[106,2.44,15,1.48,1.15],worker:[1,0,0,0,1]
 };
 // Expert replays use the ordinary wave formations and a rotating combat rule.
 function threat(r){
  return r.elite1810?['shield','rush','fire'][(r.id+(r.id<9?1:2)*(r.wave-1))%3]:null;
 }
 const active=(r,key)=>threat(r)===key&&!r.elite1810.broken;
 function counter(r){
  r.elite1810.broken=true;
  for(const enemy of r.enemies){
   enemy.cd=1.8;
   hurt(r,enemy,24);
  }
 }
 const multiplier=(r,ally)=>ally?r.training:(1+.05*r.id+(r.id>=6 ? .19 : 0))*(r.elite1810?1.235:1);
 const health239=(r,t,base,bonus)=>Math.round(base*bonus)+(['pike','bow','horse'].includes(t)?r.cover239||0:0);
 function troop(r,p,t,ally){
  const [health,speed,force,range,delay]=stats[t],bonus=multiplier(r,ally),hp=health239(r,t,health,bonus);
  return {id:++r.seq,x:p.x,z:p.z,t,hp,max:hp,speed,force:Math.round(force*bonus),range,delay,yaw:Math.atan2(r.keep.x-p.x,r.keep.z-p.z)+(ally?Math.PI:0),moving:false,redeploy:false,hit:0,attack:0,cd:.3,cell:-1};
 }
 function guards(r){
  const used=new Set();
  for(let i=0;i<r.roster.length;i++){
   const t=r.roster[i],p=groundSpot(r,approach(r,t==='bow'?2:4,[0,-1,2,1,-2][i]),false,used);
   if(!p)continue;
   const u=r.allies.find(a=>a.slot===i);
   if(!u)r.allies.push({...troop(r,p,t,true),slot:i});
   else u.hp=Math.min(u.max,u.hp+Math.ceil(u.max*.4));
  }
 }
 function create(s,id=0,elite=false){
  if(!Number.isInteger(id)||!plans[id])throw RangeError('Invalid assault');
  const keep=obj(s.town[0],0),local=p=>Math.abs(p.x-keep.x)<=H&&Math.abs(p.z-keep.z)<=H;
  const level=t=>Math.max(0,...s.town.filter(b=>b.t===t).map(b=>b.l));
  const hands=s.domain&&typeof freeHands==='function'?freeHands(s):0;
  const treaty=typeof guards189==='function'?guards189(s):{ward:false,drill:false};
  const repairs=Math.min(5,2+Number(treaty.ward)+Math.floor(Math.min(4,Math.max(0,hands))/2)+Number(s.town.reduce((n,b)=>n+(b.t==='house'?b.l:0),0)>=4));
  const roster=['pike','pike','bow'];
  if(level('barracks'))roster.push('pike');
  if(level('stable'))roster.push('horse');
  const signal189=treaty.ward&&roster.length===5;
  if(treaty.ward&&!signal189)roster.push(roster.includes('horse')?'bow':'horse');
  const forts=s.town.slice(1).filter(local).concat((s.trim||[]).filter(p=>local(p)&&stone(p.t))).map((b,i)=>obj(b,i+1));
  const roads=(s.trim||[]).filter(p=>local(p)&&(p.t==='road'||p.t==='bridge')).map(({x,z,t})=>({x,z,t}));
  const r={id,phase:'prepare',wave:1,waves:plans[id].length,eta:3,bearing:sorties14[id][1],time:0,seq:0,kills:0,volley:0,repairs,maxRepairs:repairs,keep,forts,roads,allies:[],enemies:[],shots:[],next:[],roster,training:1+Math.min(.65,(treaty.drill?.08:0)+.05*level('barracks')+.02*level('forge')),lag:0};
  if(typeof sentries240==='function'){
   const {active}=sentries240(s);
   if(active.size)for(const b of forts)if(tower(b.t)&&[...active].some(a=>a.t===b.t&&a.x===b.x&&a.z===b.z))b.sentry240=true;
  }
  if(typeof wallPosts250==='function')wallPosts250(s).forEach((p,i)=>{
   if(!p)return;
   const b=forts.find(b=>b.t==='wall'&&b.x===p.x&&b.z===p.z);
   if(b)b.pike250=i+1;
  });
  if(signal189)r.signal189=true;
  const sentries=typeof service161==='function'?service161(s,2):0;
  if(sentries)r.cover239=3*Math.min(10,sentries);
  if(elite){
   if(id<6||!(s.badges16&1<<id))throw RangeError('Veteran victory required');
   r.elite1810={broken:false,clock:0};
  }
  r.rally=groundSpot(r,approach(r,4,0));
  guards(r);plan(r);
  return r;
 }

 function shot(r,a,b,team,t='arrow'){
  r.shots.push({x:a.x,z:a.z,tx:b.x,tz:b.z,y0:t==='volley'?6:a.pike250?2:tower(a.t)?2.75:1,y1:b.t==='keep'?1.55:.59,f:0,t,team});
 }
 function hurt(r,b,damage){
  if(b.hp<=0)return;
  if(active(r,'shield')&&b.slot===undefined&&!b.l&&b.t!=='worker')damage=Math.ceil(damage*.4);
  b.hp=Math.max(0,b.hp-damage);b.hit=.24;
  if(!b.hp&&b.l){b.dead=true;b.repair=0;b.open=b.t==='gate';cache.delete(r)}
 }
 function order(r,cmd,x,z){
  if(!r||!['prepare','fight'].includes(r.phase))return false;
  if(cmd==='start'&&r.phase==='prepare'){r.phase='fight';return true}
  if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x-r.keep.x)>H||Math.abs(z-r.keep.z)>H)return false;
  const p={x,z};
  if(r.phase==='prepare'&&r.roster.includes(cmd)){
   const used=new Set(r.allies.filter(u=>u.t!==cmd).map(u=>idx(grid(r),u))),posts=[];
   for(const u of r.allies)if(u.t===cmd){
    const spot=groundSpot(r,p,false,used);
    if(!spot||d2(spot,p)>12.25)return false;
    posts.push([u,spot]);
   }
   if(!posts.length)return false;
   for(const [u,q] of posts)Object.assign(u,q,{cell:-1});
   (r.posts239??={})[cmd]=posts[0][1];
   return true;
  }
  if(cmd==='rally'){
   const from=r.phase==='fight'&&r.allies.find(a=>a.t!=='worker');
   const q=groundSpot(r,p,false,null,from);
   if(!q)return false;
   r.rally=q;delete r.posts239;
   const intercept=active(r,'rush')&&r.enemies.some(u=>d2(u,q)<=3.7**2);
   const g=grid(r);g.routes.clear();
   if(r.phase==='fight')for(const u of r.allies)if(u.t!=='worker'){
    u.redeploy=true;u.cell=-1;
   }
   if(intercept){counter(r);reap(r)}
   if(r.phase==='prepare'){
    const used=new Set();
    for(const u of r.allies){
     const a=groundSpot(r,q,false,used);
     if(a){u.x=a.x;u.z=a.z;u.cell=-1}
    }
   }
   return true;
  }
  if(r.phase!=='fight')return false;
  if(cmd==='repair'&&r.repairs){
   let target=null,dist=6.25;
   for(const b of [r.keep,...r.forts]){
    const d=d2(b,p);
    if(d<=dist&&b.hp>0&&b.hp<b.max&&!b.repair){target=b;dist=d}
   }
   if(!target)return false;
   const spawn=groundSpot(r,target);
   if(!spawn)return false;
   r.repairs--;target.repair=4;
   if(target===r.keep&&active(r,'fire')&&r.enemies.length){counter(r);reap(r)}
   r.allies.push({...troop(r,spawn,'worker',true),site:target.id});
   return true;
  }
  if(cmd==='volley'&&!r.volley&&r.enemies.length){
   const targets=r.enemies.filter(u=>u.hp>0&&d2(u,p)<=3.2**2);
   if(!targets.length)return false;
   if(active(r,'shield')&&targets.length>=Math.min(2,r.enemies.length))counter(r);
   for(const b of targets){
    shot(r,{x:b.x-1.5,z:b.z+.75},b,'ally','volley');
    // A charging formation resists arrows until the rally intercepts it.
    hurt(r,b,active(r,'rush')?10:31+Math.min(r.keep.l,8)*2);
   }
   r.volley=r.signal189?9:10;reap(r);return true;
  }
  return false;
 }
 function nearest(items,a,range){
  let best=null,dist=range**2;
  for(const p of items){
   if(!p.hp||p.t==='worker')continue;
   const d=d2(a,p);
   if(d<=dist){best=p;dist=d}
  }
  return best;
 }
 function clear(g,u,p,ally){
  const count=Math.ceil(Math.sqrt(d2(u,p))*3);
  for(let i=1;i<=count;i++){
   const cell=idx(g,{x:u.x+(p.x-u.x)*i/count,z:u.z+(p.z-u.z)*i/count});
   if(g.water[cell]||g.block[cell]&&!(ally&&g.block[cell].t==='gate'))return false;
  }
  return true;
 }
 function strike(r,u,b,ally){
  u.yaw=Math.atan2(b.x-u.x,b.z-u.z);
  if(u.cd>0)return;
  u.attack=.4;u.cd=u.delay;
  if(u.range>3)shot(r,u,b,ally?'ally':'enemy');
  const bonus=u.t==='sapper'&&b.l?3.5:u.t==='pike'&&b.t==='rider'||u.t==='horse'&&b.t==='archer'?1.8:1;
  hurt(r,b,Math.round(u.force*bonus*(!ally&&active(r,'rush')?2.15:1)));
  if(!ally&&b===r.keep){
   lastHit.set(r,u.t);
   if(typeof blowGuard239==='function')blowGuard239(r,u);
  }
 }
 function walk(g,u,p,stop){
  const d=Math.sqrt(d2(u,p)),ahead=Math.min(u.speed*dt*(g.roads[idx(g,u)]?1.18:1),d-stop);
  if(ahead<=.0001)return;
  u.moving=true;
  u.yaw=Math.atan2(p.x-u.x,p.z-u.z);
  u.x+=(p.x-u.x)*ahead/d;u.z+=(p.z-u.z)*ahead/d;
 }
 function move(r,u,ally){
  const g=grid(r);
  u.moving=false;
  u.cd=Math.max(0,u.cd-dt);u.hit=Math.max(0,u.hit-dt);u.attack=Math.max(0,u.attack-dt);
  if(u.t==='worker'){
   const b=u.site?r.forts[u.site-1]:r.keep;
   if(!b.repair||b.dead){u.hp=0;return}
   u.yaw=Math.atan2(b.x-u.x,b.z-u.z);u.attack=(b.repair%.5)*.8;
   b.repair=Math.max(0,b.repair-dt);
   b.hp=Math.min(b.max,b.hp+dt*(b===r.keep?26:20));
   if(!b.repair||b.hp>=b.max){b.repair=0;u.hp=0}
   return;
  }
  const goal=ally?r.posts239?.[u.t]||r.rally:r.keep;
  const candidate=nearest(ally?r.enemies:r.allies,u,ally?Math.max(u.range,3.6):u.range);
  const ranged=u.range>3;
  if(u.redeploy&&d2(u,goal)<3)u.redeploy=false;
  if(candidate&&!u.redeploy&&(ranged||clear(g,u,candidate,ally))){
   if(d2(u,candidate)<=u.range**2)return strike(r,u,candidate,ally);
   if(ally&&d2(candidate,goal)<=25){
    u.cell=-1;return walk(g,u,candidate,u.range*.85);
   }
  }
  if(!ally&&ranged&&d2(u,goal)<=(u.range+1.3)**2)return strike(r,u,goal,false);
  if(ally&&d2(u,goal)<2.8&&clear(g,u,goal,true))return;
  const kind=ally?'friend':u.t==='sapper'?'sap':'foe';
  const current=idx(g,u),flow=route(r,g,kind,goal);
  if(u.cell===-1||d2(u,spot(g,u.cell))<.00001){
   u.cell=flow.parent[current];
  }
  if(u.cell<0){u.redeploy=false;return}
  const dest=spot(g,u.cell),b=g.block[u.cell];
  if(b&&!(ally&&b.t==='gate')){
   if(!ally)strike(r,u,b,false);
   return;
  }
  walk(g,u,dest,0);
 }
 // Separate idle troops without pushing a moving unit off its planned route.
 function lineUp(g,list){
  for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
   const a=list[i],b=list[j],dd=d2(a,b);
   if(dd>=.56||a.moving&&b.moving)continue;
   const dist=Math.sqrt(dd),len=Math.min(.06,(.75-dist)*.5);
   const dx=dist?(a.x-b.x)*len/dist:len,dz=dist?(a.z-b.z)*len/dist:0;
   for(const u of [a,b]){
    if(u.moving||u.t==='worker')continue;
    const sign=u===a?1:-1,p={x:u.x+sign*dx,z:u.z+sign*dz};
    if(clear(g,u,p,false)){u.x=p.x;u.z=p.z}
   }
  }
 }
 function reap(r){
  for(let i=r.enemies.length-1;i>=0;i--)if(!r.enemies[i].hp){r.enemies.splice(i,1);r.kills++}
  for(let i=r.allies.length-1;i>=0;i--)if(!r.allies[i].hp)r.allies.splice(i,1);
 }
 function pulse(r){
  r.time+=dt;
  r.volley=r.volley<=dt+.00001?0:r.volley-dt;
  if(r.next.length){
   r.eta=Math.max(0,r.eta-dt);
   if(r.eta<.00001){
    r.eta=0;
    for(const n of r.next)r.enemies.push(troop(r,n,n.t,false));
    r.next=[];
   }
  }
  if(active(r,'fire')&&r.enemies.length){
   const e=r.elite1810;
   e.clock+=dt;
   if(e.clock>=3.99){
    e.clock=0;
    shot(r,r.enemies[0],r.keep,'enemy');
    hurt(r,r.keep,46);lastHit.set(r,'fire');
    if(typeof blowGuard239==='function')blowGuard239(r,r.enemies[0]);
   }
  }
  for(let i=r.shots.length-1;i>=0;i--){
   const a=r.shots[i];a.f+=dt/.34;
   if(a.f>=1)r.shots.splice(i,1);
  }
  const g=grid(r);
  r.keep.hit=Math.max(0,r.keep.hit-dt);
  for(const b of r.forts)if(b.hit)b.hit=Math.max(0,b.hit-dt);
  for(const b of g.gates)b.open=b.dead||r.allies.some(a=>d2(a,b)<1.45);
  for(const b of g.ranged){
   if(b.dead)continue;
   if(b.cd>0){b.cd=Math.max(0,b.cd-dt);continue}
   const target=nearest(r.enemies,b,radius(b));
   if(target){
    const prior=target.hp;
    shot(r,b,target,'ally');hurt(r,target,b.pike250?8:(b.t==='tower'?8:12)+b.l+(b.sentry240?4:0));
    if((b.pike250||b.sentry240)&&typeof hitGuard240==='function')hitGuard240(r,target,prior-target.hp,!!b.pike250);
    b.cd=1.55;
   }
  }
  for(const u of r.allies)if(u.hp)move(r,u,true);
  for(const u of r.enemies)if(u.hp)move(r,u,false);
  reap(r);
  lineUp(g,r.allies);lineUp(g,r.enemies);
  if(typeof recordGuard239==='function')recordGuard239(r);
  if(!r.keep.hp)r.phase='lost';
  else if(!r.enemies.length&&!r.next.length){
   if(r.wave===r.waves)r.phase='won';
   else{
    r.wave++;r.eta=8;
    if(r.elite1810){r.elite1810={broken:false,clock:0};r.volley=0}
    guards(r);plan(r);
   }
  }
 }
 function tick(r,elapsed){
  if(!r||r.phase!=='fight'||!Number.isFinite(elapsed)||elapsed<=0)return;
  r.lag+=Math.min(1,elapsed);
  while(r.lag>=dt-1e-9&&r.phase==='fight'){
   r.lag=Math.max(0,r.lag-dt);pulse(r);
  }
  if(r.phase!=='fight')r.lag=0;
 }

 function valid(r){
  const num=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b;
  const int=(x,a,b)=>Number.isInteger(x)&&num(x,a,b);
  const list=(a,n)=>Array.isArray(a)&&a.length<=n;
  if(!r||!int(r.id,0,11)||!['prepare','fight','won','lost'].includes(r.phase)||!r.keep||r.keep.t!=='keep'||!num(r.keep.x,-34,34)||!num(r.keep.z,-32,33))return false;
  const point=a=>a&&num(a.x,r.keep.x-H-2,r.keep.x+H+2)&&num(a.z,r.keep.z-H-2,r.keep.z+H+2);
  const inside=a=>point(a)&&Math.abs(Math.round(r.keep.x)-Math.round(a.x))<=H&&Math.abs(Math.round(r.keep.z)-Math.round(a.z))<=H;
  const pointGrid=a=>point(a)&&int(a.x-Math.round(r.keep.x),-H,H)&&int(a.z-Math.round(r.keep.z),-H,H);
  const site=(b,i)=>inside(b)&&b.id===i&&typeof b.t==='string'&&b.t.length<=40&&int(b.l,1,12)&&b.max===hpFor(b.t,b.l)&&num(b.hp,0,b.max)&&b.dead===(b.hp===0)&&num(b.cd,0,2)&&num(b.repair,0,4)&&num(b.hit,0,.25)&&typeof b.open==='boolean';
  if(!site(r.keep,0)||!list(r.forts,1350)||!r.forts.every((b,i)=>site(b,i+1)&&b.t!=='keep')||!list(r.roads,1200)||!r.roads.every(a=>pointGrid(a)&&['road','bridge'].includes(a.t)))return false;
  const pikemen=new Set();
  if(r.keep.pike250!==undefined)return false;
  for(const b of r.forts)if(b.pike250!==undefined){
   if(b.t!=='wall'||!int(b.pike250,1,2)||pikemen.has(b.pike250))return false;
   pikemen.add(b.pike250);
  }
  if(r.waves!==plans[r.id].length||!int(r.wave,1,r.waves)||r.bearing!==sorties14[r.id][1]||!pointGrid(r.rally)||!num(r.time,0,3600)||!num(r.lag,0,dt)||!num(r.eta,0,8)||!num(r.volley,0,10)||!int(r.maxRepairs,2,5)||!int(r.repairs,0,r.maxRepairs)||!int(r.seq,1,128)||!int(r.kills,0,36)||!num(r.training,1,1.65))return false;
  if(r.elite1810!==undefined){
   const e=r.elite1810;
   if(r.id<6||!e||typeof e.broken!=='boolean'||!num(e.clock,0,4)||threat(r)!=='fire'&&e.clock!==0||r.next?.length&&(e.clock||e.broken))return false;
  }
  if(r.signal189!==undefined&&(r.signal189!==true||r.roster?.length!==5))return false;
  if(!list(r.roster,5)||r.roster.length<3||!r.roster.every(t=>['pike','horse','bow'].includes(t)))return false;
  if(r.cover239!==undefined&&(!int(r.cover239,3,30)||r.cover239%3))return false;
  if(r.posts239!==undefined&&(!r.posts239||typeof r.posts239!=='object'||Array.isArray(r.posts239)||!Object.entries(r.posts239).every(([type,p])=>r.roster.includes(type)&&pointGrid(p))))return false;
  const ids=new Set(),hostile=t=>['raider','archer','rider','sapper'].includes(t);
  function unit(a,ally){
   if(!inside(a)||typeof a.redeploy!=='boolean'||!int(a.id,1,r.seq)||ids.has(a.id)||typeof a.moving!=='boolean'||!num(a.yaw,-7,7)||!num(a.attack,0,.4)||!num(a.cd,0,2)||!num(a.hit,0,.25)||!int(a.cell,-1,C-1)||typeof a.t!=='string')return false;
   ids.add(a.id);
   if(ally?(a.t==='worker'?!int(a.site,0,r.forts.length):!int(a.slot,0,r.roster.length-1)||r.roster[a.slot]!==a.t):!hostile(a.t))return false;
   const [h,v,d,range,delay]=stats[a.t],bonus=multiplier(r,ally);
   return a.max===health239(r,a.t,h,bonus)&&num(a.hp,1,a.max)&&a.speed===v&&a.force===Math.round(d*bonus)&&a.range===range&&a.delay===delay;
  }
  if(!list(r.allies,10)||!r.allies.every(a=>unit(a,true))||!list(r.enemies,9)||!r.enemies.every(a=>unit(a,false))||!list(r.next,9)||!r.next.every(a=>pointGrid(a)&&hostile(a.t)))return false;
  if(!list(r.shots,256)||!r.shots.every(a=>point(a)&&point({x:a.tx,z:a.tz})&&num(a.y0,0,6)&&num(a.y1,0,2)&&num(a.f,0,1)&&['ally','enemy'].includes(a.team)&&['arrow','volley'].includes(a.t)))return false;
  const before=plans[r.id].slice(0,r.wave-1).join('').length;
  if(before+plans[r.id][r.wave-1].length!==r.kills+r.next.length+r.enemies.length)return false;
  if(r.next.length&&(r.enemies.length||r.next.map(a=>a.t).join()!==[...plans[r.id][r.wave-1]].map(t=>threats[t]).join()))return false;
  if(r.phase==='prepare'&&(r.time!==0||r.wave!==1||r.allies.length!==r.roster.length||!r.next.length))return false;
  return (r.phase==='lost')===r.keep.dead&&(r.phase!=='won'||r.wave===r.waves&&!r.next.length&&!r.enemies.length);
 }
 return {create,tick,order,valid,threat,forecast,radius,lastBlow:r=>lastHit.get(r)};
})();
function createAssault16(s,id=0,elite=false){return assault16.create(s,id,elite)}
function tickAssault16(r,dt){assault16.tick(r,dt)}
function orderAssault16(r,cmd,x,z){return assault16.order(r,cmd,x,z)}
function validAssault16(r){return assault16.valid(r)}
