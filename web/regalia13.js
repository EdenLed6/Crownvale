'use strict';
// Keep the old pattern IDs. Marks earned with any weapon in a family carry over.
const regalia13={
 120:['Royal pardon','Counter restores 14 stamina'],
 121:['Sunder','Crack a shell to expose for 2s'],
 122:['Palisade','Thrust from 3 m for 0.5s ward'],
 130:['First light','Hit a fresh foe from 4 m to expose for 3s'],
 131:['Razor dance','Every third cut trims art cooldowns by 0.6s'],
 132:['Rekindle','Recover 6 HP per kill'],
 140:['Last toll','Kills grant 1.2s haste'],
 141:['Burial rite','+35% damage below 25% foe HP'],
 142:['Aftertone','Arrows slow wounded foes for 2s']
};
const marks13=(s,id)=>s.shell9?.stars?.[heroCatalog[id].weapon]||0;
const goal13=id=>id>=140?48:24;
function awakened13(s,id=heroKit(s)?.wear[0]){
 return regalia13[id]&&marks13(s,id)>=goal13(id)?id:0;
}
function regaliaBadge13(s,p){
 if(!p||!regalia13[p.id])return '';
 const [name,effect]=regalia13[p.id],live=awakened13(s,p.id),goal=goal13(p.id);
 const status=live?'Awake':heroWeapons[p.weapon][0]+' '+marks13(s,p.id)+'/'+goal;
 return '<div class="regalia13'+(live?' live13':'')+'"><b>'+name+'</b><span>'+glyph(live?'gem':'lock')+status+'</span><small>'+effect+'</small>'+
  (live?'':'<small>Win fights and finish trips with this weapon type.</small>')+'</div>';
}
// These effects apply to a valid direct strike. Projectile effects wait for impact.
function regaliaStrike13(s,n,force,stats){
 const j=s.journey,id=awakened13(s);
 if(id===120&&j.counter>0)j.stamina=Math.min(stats.stamina,(j.stamina??stats.stamina)+14);
 if(id===122&&dist(n,j)>=3)j.ward=Math.max(.5,j.ward||0);
 if(id===131&&j.hits%3===0&&j.heroCD){
  for(let i=0;i<j.heroCD.length;i++)j.heroCD[i]=Math.max(0,j.heroCD[i]-.6);
 }
 return id===141&&n.hp<n.max/4?force*1.35:force;
}
function regaliaImpact13(s,n,dmg){
 const j=s.journey;
 if(!s.hero||!(j?.hp>0)||!(dmg>0)||n.done)return;
 const id=awakened13(s);
 if(!n.hp){
  if(id===132&&heroCanHeal(s))j.hp=Math.min(health(s),j.hp+6);
  if(id===140)j.haste=Math.max(1.2,j.haste||0);
 }else if(j.mark&&j.nodes[j.mark.index]===n&&j.shot===0){
  const prior=n.hp+dmg;
  if(id===130&&prior===n.max&&dist(j,n)>=4)n.open=Math.max(n.open||0,3);
  if(id===142&&prior<n.max)n.slow=Math.max(n.slow||0,2);
 }
}
function fieldPawn13(){
 const rig={},model=pawn('hero',0xb82432,null,rig);
 model.add(rig.arm);model.weaponArm13=rig.arm;
 return model;
}
// Each weapon has a different center of motion. Keep the simulation position intact.
function pose13(obj,n,type){
 const u=clamp(1-n.swing/.18,0,1),swing=Math.sin(PI*u),turn=Math.sin(2*PI*u),facing=n.face||0;
 let forward=0;
 if(type===0){obj.rotation.x=.18*swing;obj.rotation.y=facing+.65*turn}
 if(type===1){obj.rotation.x=.39*swing-.27*turn;obj.position.y+=.09*Math.max(0,turn)}
 if(type===2){forward=.31*swing;obj.rotation.x=.23*swing}
 if(type===3){forward=-.12*swing;obj.rotation.x=-.11*swing;obj.rotation.y=facing+.36*swing}
 if(type===4){forward=.14*swing;obj.rotation.x=.2*swing;obj.rotation.y=facing+(n.hits%2?.61:-.61)*swing}
 if(type===5){obj.position.y+=.115*swing;obj.rotation.x=-.14*turn}
 if(forward){obj.position.x+=forward*Math.sin(facing);obj.position.z+=forward*Math.cos(facing)}
 const arm=obj.weaponArm13;
 if(!arm)return;
 if(type===0)arm.rotation.set(.96*swing,.61*turn,.28*turn);
 if(type===1)arm.rotation.set(.92*swing-.64*turn,.16*swing,0);
 if(type===2)arm.rotation.set(1.07*swing,.08*swing,-.12*swing);
 if(type===3)arm.rotation.set(-.38*swing,.29*turn,.13*swing);
 if(type===4)arm.rotation.set(.68*swing,-.26*swing,.51*turn);
 if(type===5)arm.rotation.set(-.42*swing,-.28*turn,.29*swing);
 if(typeof poseArms179==='function')poseArms179(obj,n,type,u);
}

