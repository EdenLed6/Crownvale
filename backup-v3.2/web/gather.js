'use strict';
// One manual request covers resources and ground known at the time of the tap.
let autoGather=null;
function gatherIndicator(active){
 const button=hud.querySelector('[data-do="autoGather"]');
 if(!button)return;
 button.classList.toggle('active',active);
 button.setAttribute('aria-pressed',String(active));
 button.setAttribute('aria-label',active?'Stop auto gather':'Auto gather resources');
}
function stopGather(reason){
 if(!autoGather)return;
 autoGather=null;gatherIndicator(false);
 if(reason)toast(reason);
}
function gatherSupply(j,n){
 return !n.done&&['wood','stone','food'].includes(n.t)&&n.site==null&&n.stage==null&&n.trail==null&&!n.plate&&
  (!j.wild||n.seen&&wildActive(j,n))&&(j.expanse==null||n.stash);
}
function gatherDanger(j){
 return j.nodes.some(n=>{
  if(n.done)return false;
  if(n.t==='trap')return dist(j,n)<1.5;
  if(!enemy(n)||n.legend&&!j.tracked||j.wild&&!wildActive(j,n))return false;
  if(n.beast){
   if(n.beast.lunge>0||n.wind)return true;
   return (n.beast.sense>0||n.beast.alarm>0)&&dist(n,j)<=11||dist(n,j)<=9&&inSight(j,n);
  }
  return n.wind||n.alert||dist(j,n)<Math.max(n.range||0,n.heroType!=null?7:n.t==='boss'?6.3:4.85);
 });
}
function gatherGround(j){
 const field=j.expanse!=null,unit=field?fieldScale:j.wild?1:.5;
 const edge=field?fieldHalf:j.wild?16:j.rooms?10:20,side=edge*2+1;
 const cell=n=>(Math.round(n.z/unit)+edge)*side+Math.round(n.x/unit)+edge;
 const point=k=>({x:(k%side-edge)*unit,z:(Math.floor(k/side)-edge)*unit});
 const open=new Uint8Array(side*side);
 // Walking over a plate or approaching a waiting stag can trigger a quest without a tap.
 const barriers=j.nodes.filter(n=>!n.done&&(n.t==='trap'||n.plate)).map(n=>[n,n.plate ? .75:1.62]);
 if(j.wild==='wood'&&j.found===3&&!j.led&&!j.cleared){
  const stag=j.nodes.find(n=>n.t==='stag');
  if(stag)barriers.push([stag,4.05]);
 }
 for(let k=0;k<open.length;k++){
  if(field)open[k]=j.grid[k]&&j.fog[k]&&(j.cleared||!j.hazards.includes(k))?1:0;
  else{
   const p=point(k),explored=j.wild?j.fog[Math.floor(k/side)][k%side]:Math.abs(p.x)<=9;
   if(explored&&!barriers.some(([t,r])=>dist(t,p)<r))open[k]=1;
  }
 }
 return {cell,point,side,open,field};
}
// A shortest route on explored tiles. Cardinal steps avoid cutting around a wall corner.
function gatherRoute(a){
 const {j,cell,point,side,open,field}=a;
 const start=cell(j),targets=a.targets.filter(n=>gatherSupply(j,n)&&open[cell(n)]);
 if(!targets.length||!open[start])return false;
 const queue=[start],prev=new Int16Array(open.length).fill(-1);prev[start]=start;
 for(let i=0;i<queue.length;i++){
  const k=queue[i],p=point(k);
  const target=targets.find(n=>field?cell(n)===k:dist(n,p)<=1.7);
  if(target){
   const path=[];
   // Walk a straight run in one motion, keeping every turn in the route.
   let last=k;
   for(let at=k;at!==start;at=prev[at]){
    if(last-at!==at-prev[at])path.push(point(at));
    last=at;
   }
   path.push(point(start));a.path=path;a.target=target;
   return true;
  }
  for(const t of [k+1,k-1,k+side,k-side]){
   if(!open[t]||prev[t]!==-1||Math.abs(t%side-k%side)>1)continue;
   prev[t]=k;queue.push(t);
  }
 }
 return false;
}
function toggleGather(){
 if(autoGather)return stopGather();
 const j=state.journey;
 if(!j||!modal.hidden||j.road||j.hp<=0||stick||stickId!=null||buttonHeld||keys.size)return;
 goal=null;
 if(gatherDanger(j))return toast('Danger nearby');
 const targets=j.nodes.filter(n=>gatherSupply(j,n));
 if(!targets.length)return toast('No known supplies here');
 const a={j,room:j.room,nodes:j.nodes,targets,...gatherGround(j)};
 if(!gatherRoute(a))return toast('No safe route');
 autoGather=a;gatherIndicator(true);
}
function gatherTick(j,dt){
 const a=autoGather;
 if(!a)return;
 if(!modal.hidden||a.j!==j||state.journey!==j||a.room!==j.room||a.nodes!==j.nodes||j.hp<=0||j.road||goal||stick||buttonHeld)return stopGather();
 if(gatherDanger(j))return stopGather('Danger nearby');
 const n=a.target;
 if(!j.nodes.includes(n)||!gatherSupply(j,n))return stopGather();
 if(dist(j,n)<=1.85&&(!j.wild||inSight(j,n))){
  interact(n);
  if(!n.done||autoGather!==a)return stopGather();
  if(!gatherRoute(a))stopGather(a.targets.some(n=>!n.done)?'No safe route':'Supplies gathered');
  return;
 }
 const path=a.path;
 while(path.length&&dist(j,path.at(-1))<.035)path.pop();
 const p=path.at(-1);
 if(!p)return stopGather('No safe route');
 const speed=dt*4.5*(1+.04*lvl(state,'stable'));
 if(speed<=0)return;
 moveTo(j,p.x-j.x,p.z-j.z,speed);
 if(!j.walk||!a.open[a.cell(j)])stopGather('No safe route');
}
