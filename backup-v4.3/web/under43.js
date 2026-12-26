'use strict';
// Alternative continuous interiors use the same traversal, collision and fog grid as the surface.
const halls43={
 7:['Copper galleries',0x745243,0xe9b664,'ore','timber','grain'],
 8:['Glass labyrinth',0x495471,0x8ee9ef,'tablet','crate','bread'],
 9:['Flooded baths',0x326866,0xc2eddc,'masonry','timber','fish'],
 11:['Ossuary',0x675775,0xf4ce93,'tablet','firewood','grain'],
 12:['Lion arsenal',0x69434a,0xff9765,'masonry','crate','bread']
};
function validVault43(s){
 const a=s?.under43,j=s?.journey;
 if(a!==undefined&&(!Array.isArray(a)||a.length>5||new Set(a).size!==a.length||
  !a.every(i=>Number.isInteger(i)&&!!halls43[i]&&s.outlands?.[i]>0)))return false;
 return j?.under43===undefined||j.under43===true&&!!halls43[j.expanse]&&!!j.land42;
}
function vaultPay43(s,j){
 if(j!==s.journey||!j.under43||!j.cleared||j.hp<=0||s.under43?.includes(j.expanse))return false;
 (s.under43??=[]).push(j.expanse);s.domain.bars++;loot(s,cost(),55);j.vaultBar43=true;
 recordDeed(s,halls43[j.expanse][0]+' · +1 bar · +55 XP');
 return true;
}
function underground43(i,grid,rng){
 const cell=(x,z)=>{if(Math.abs(x)<=13&&Math.abs(z)<=13)grid[fieldId(x,z)]=1};
 const room=(x,z,w,h,round=false)=>{
  for(let a=-w;a<=w;a++)for(let b=-h;b<=h;b++)
   if(!round||a*a*h*h+b*b*w*w<=w*w*h*h)cell(x+a,z+b);
 };
 grid.fill(0);
 for(const d of [-1,1]){
  // Unequal halls connected by service corridors and optional return loops.
  let prev=0;
  const order=[-10,-5,0,5,10];
  for(const x of order){
   const z=d*(6+Math.floor(rng()*5)),width=i===7?1:2;
   room(x,z,width,i===11?3:2,i===8||i===9);
   room(x,d*6,0,4);
   if(prev){
    const lane=d*(6+Math.floor(rng()*4));
    room(x-2,lane,3,0);
    if(i===7||rng()>.6)room(x-2,d*12,3,0);
   }
   prev=z;
  }
  if(i===7)for(const x of [-8,-3,3,8])room(x,d*9,0,4);
  if(i===8)for(const x of [-7,7])room(x,d*9,4,4,true);
  if(i===9){room(0,d*8,5,3,true);room(0,d*12,11,0)}
  if(i===11)for(let x=-12;x<=12;x+=3)room(x,d*10,0,3);
  if(i===12){room(0,d*8,4,4);room(0,d*11,12,1)}
  room(0,d*11,1,2);
  // Leave open floor around the stairs and reserve both piers for the entrance.
  if(d>0)for(const side of [-1,1])for(const z of [10,11,12])grid[fieldId(2*side,z)]=0;
 }
}
function vaultPiece43(j,g,k,x,z,walk,gate){
 const [,brick,trim]=halls43[j.expanse],y=landRise42(j,{x,z});
 if(!walk){
  if(Math.abs(x)===fieldScale*2&&Math.abs(z-11*fieldScale)<fieldScale*1.1){entrance43(j,g,x,z,y,brick,trim);return}
  const cap=1.08+y;
  box3(g,brick,x,cap*.5-.25,z,2.45,cap+.5,2.45);
  box3(g,0x322d39,x,cap,z,2.43,.14,2.43);
  box3(g,brick,x,cap+.13,z,2.28,.17,2.28);
  if((k+j.seed)%5===0){
   post(g,0x312132,x,cap+.38,z,.28,.35);
   piece3(g,floretGeo,trim,x,cap+.74,z,.21,.47,.21);
  }
  return;
 }
 if(z<=-fieldScale*8&&z>=-fieldScale*11){
  for(const step of [-1,0,1]){
   const dz=step*fieldScale/3,h=landRise42(j,{x,z:z+dz});
   box3(g,step===0?brick:0x705b50,x,h-.065,z+dz,2.45,.25,.816);
  }
  return;
 }
 if(gate){crossingModel42(g,terrain42(j),regions23[j.expanse],gate,x,z);return}
 const style=j.expanse;
 if(z>9*fieldScale&&Math.abs(x)<1.5*fieldScale){
  for(const side of [-1,1])box3(g,side===1?0x33252a:0x403336,x+side*.62,y-.026,z,1.21,.071,2.4);
 }
 if(style===7&&(x===0||Math.abs(z)<fieldScale*9)){
  for(const dx of [-.49,.49])box3(g,0x392b2a,x+dx,y+.024,z,.077,.066,2.42);
  for(const dz of [-.75,0,.75])box3(g,0xad8051,x,y+.026,z+dz,1.32,.046,.14);
 }else if(style===8){
  box3(g,trim,x,y+.024,z,.46,.047,.46).rotation.y=.7854;
 }else if(style===11&&k%3===0){
  box3(g,brick,x,y+.023,z,1.36,.059,1.74);
  box3(g,trim,x,y+.061,z,.16,.032,.6);
 }else if(style===9&&Math.abs(x)<fieldScale*.5||style===12&&x===0){
  const color=style===12?0x8f3943:0x388285;
  box3(g,color,x,y+.015,z,1.55,.055,2.4);
  for(const dx of [-.69,.69])box3(g,trim,x+dx,y+.055,z,.05,.031,2.37);
 }
}
function vaultStash43(j,n){
 const kind=halls43[j.expanse][{stone:3,wood:4,food:5}[n.t]];
 const g=new T.Group();roomCargo(g,kind,chamberStyles[j.id]);
 const model=bake(g,false);model.userData.source=kind;return model;
}
function routeChoice43(s,i,a){
 const c=case43(s),g=c&&!c.e.proof&&c.routes.find(q=>q.land===i);
 const bonus=detour43(s,i);
 const clue=bonus?'<div class="echoTrip43">✧ Detour · '+routes43[bonus.kind]+' · +1 steel</div>':g?'<div class="echoTrip43">✦ '+sagaBooks[c.r].friend+' · '+routes43[g.kind]+'</div>':'';
 if(!halls43[i])return clue;
 const chosen=!!a.under43,done=s.under43?.includes(i);
 return clue+'<button type="button" class="vault43" aria-pressed="'+chosen+'" data-do="under43">'+icon('brassKey')+
  '<span>'+(chosen?'✓ ':'')+halls43[i][0]+'<small>'+(chosen?'Underground':'Take the underpass')+' · '+(done?'Completed':'First win +1 bar')+'</small></span><b>'+(chosen?'✓':'○')+'</b></button>';
}

function entrance43(j,g,x,z,y,brick,trim){
 const d=Math.sign(x),u=x-d*.68,front=Math.round(z/fieldScale),base=0x271f29,stone=0x998575;
 const beam=(c,a,b,w,h,l)=>box3(g,c,u+d*a,y+b,z,w,h,l);
 beam(base,.51,.22,2.15,1.56,2.44);
 beam(brick,.51,1.04,2.18,.21,2.4);
 if(j.expanse===7){
  for(const dz of [-.86,.86]){
   box3(g,0xa8673e,u,y+1.38,z+dz,.44,2.72,.41);
   for(const yy of [.66,2.32])box3(g,base,u,y+yy,z+dz,.48,.21,.46);
  }
  beam(0x9e6946,0,2.81,.57,.3,2.48);
  for(let i=-1;i<=1;i++)blob(g,i===0?trim:stone,u+.63*d,y+1.27,z+i*.47,.6,.43,.34);
 }else if(j.expanse===8){
  for(let n=-1;n<=1;n++)piece3(g,floretGeo,n===0?trim:0x9779ea,u+.45*d,y+1.83,z+n*.68,.46,n===0?1.42:.85,.4).rotation.z=n*.19;
 }else if(j.expanse===11){
  beam(stone,.42,1.37,1.31,.5,2.06);
  beam(0xc7ae8a,.42,1.7,1.53,.22,2.19);
  beam(base,.42,1.85,.48,.15,.62);
  blob(g,0xdac9b3,u+.43*d,y+2.02,z,.31,.31,.38);
 }else{
  for(let i=0;i<5;i++)post(g,i%2?stone:0xe1c389,u,y+1.01+i*.39,z,i===0||i===4?.58:.42,.37);
  if(j.expanse===12){
   beam(0x992a31,-.47,1.54,.07,1.92,1.06);
   beam(trim,-.52,1.47,.1,.55,.55).rotation.x=.79;
  }else{
   beam(0x258080,.95,1.21,1.02,.17,2.41);
   for(let i=-1;i<=1;i++)box3(g,trim,u+.91*d,y+1.33,z+i*.56,.42,.04,.07);
  }
 }
 if(front!==11)return;
 beam(base,-.49,1.35,.84,.19,.16);
 post(g,0x392325,u-.8*d,y+1.57,z,.21,.43);
 cone(g,0xff7d28,u-.8*d,y+2,z,.24,.72);cone(g,0xffed8b,u-.83*d,y+1.9,z+.09,.16,.56);
}
