'use strict';
// A crest changes the opening strike. The species still chooses its own reach,
// effect and next attack. No random roll can shift the warning after it appears.
const strikes14=['','Rake','Ram','Echo','Thorns','Shears','Flare','Fangs','Feint','Bastion'];
function counterChart14(n){
 const b=n.beast;
 if(!(b?.boss>=0)||typeof duelOrders43==='undefined')return '';
 const index=b.form43??Number(duelOrders43[b.region][b.boss][b.phase-1]);
 const [,zones,x,z]=duels43[index],dx=x*8,dz=z*8;
 const paint=zones.map(([a,c,w,h])=>'<rect class="line10" rx="1" x="'+(a-w)*8+'" y="'+(c-h)*8+'" width="'+w*16+'" height="'+h*16+'"/>').join('');
 const mark='<path fill="#ffe07c" stroke="#fff4cb" d="M0 -8 2 -2 8 0 2 2 0 8 -2 2 -8 0 -2 -2Z"/>';
 return '<div class="counter14 duelDemo10" style="--stepX:'+dx+'px;--stepY:'+dz+'px">'+
  '<svg viewBox="0 0 248 68" aria-hidden="true"><g transform="translate(44 34)">'+paint+
  '<g transform="translate('+dx+' '+dz+')">'+mark+'</g><circle class="move14" r="4.4" fill="#fffcef" stroke="#10212f"/></g>'+
  '<path d="M88 34h19m-6-6 6 6-6 6M164 34h19m-6-6 6 6-6 6" fill="none" stroke="#f7ca85" stroke-width="2"/>'+
  '<g transform="translate(136 34) scale(1.9)"><circle r="10" fill="#52351b" stroke="#ecad61"/>'+mark+'</g>'+
  '<g class="defense10" transform="translate(211 34)"><circle r="19"/><path d="M-9 10 8 -7 11 -11 6 -9 -8 6m-3 -4 8 8"/></g></svg>'+
  '<b>Tap ★ <span>›</span> Hold position <span>›</span> Strike</b></div>';
}
function lockStrike14(n){
 const b=n.beast;
 if(!b.mutation||b.boss>=0||b.turn%4!==1)return;
 b.swipe14=true;
 n.moveName=strikes14[b.mutation];
 n.wind=n.windTotal=Math.max(n.wind,1.37-.052*b.tier);
}
function breakStrike14(n,contact){
 const b=n.beast;
 if(!b.swipe14)return;
 delete b.swipe14;
 if(contact)return;
 // A blade that misses leaves its owner exposed. Walking free never
 // grants a dodge, immunity or weapon charge to Auto.
 n.open=Math.max(n.open||0,1.25);
 n.slow=Math.max(n.slow||0,1.25);
}

// Coordinates are metres across/along the locked aim, measured at the player.
// Each footprint consists of convex pieces shared by collision and the mesh.
// Cache by adaptation and species slot only, bounded to 45 terrain-independent pairs.
const marks14=new Map();
function footprint14(v){
 if(marks14.has(v))return marks14.get(v);
 const family=v%5,m=Math.floor(v/5),parts=[];
 const reach=[1.9,2.1,2.4,2.55,2.8][family],gap=[1.63,1.92,2.1,1.51,2.36][family];
 const turn=[0,Math.PI/2,.51,-.74,-.24][family],sn=Math.sin(turn),cs=Math.cos(turn);
 const add=points=>parts.push(points.map(([x,z])=>[x*cs-z*sn,x*sn+z*cs]));
 const box=(x,z,w,h)=>add([[x-w,z-h],[x+w,z-h],[x+w,z+h],[x-w,z+h]]);
 const gem=(x,z,w,h)=>add([[x-w,z],[x,z-h],[x+w,z],[x,z+h]]);
 // Each broken line leaves a nearby escape. The moment of impact always
 // uses the origin and facing from the start of the tell.
 switch(m){
  case 1:
   box(0,0,.45,reach);
   for(const d of [-1,1])box(d*gap,.43,.33,reach*.74);
   break;
  case 2:
   add([[-1,-1.6],[1,-1.6],[1.46,.3],[0,reach],[-1.46,.3]]);
   break;
  case 3:
   gem(0,0,1.04,1.04);
   for(const d of [-1,1])gem(d*reach,0,.58,1.44);
   break;
  case 4:
   gem(0,0,.73,reach);
   for(const d of [-1,1])gem(d*gap,-1.18,.82,1.44);
   break;
  case 5:
   add([[-.52,-1.13],[.52,-1.13],[reach,1.13],[-reach,1.13]]);
   for(const d of [-1,1])box(d*1.64,-1.64,.48,.51);
   break;
  case 6:
   add([[0,-1.9],[reach,1],[-reach,1]]);
   box(0,2.32,1.47,.34);
   break;
  case 7:
   gem(0,0,reach,.84);
   for(const d of [-1,1])gem(d*1.06,1.83,.67,1.01);
   break;
  case 8:
   box(0,0,reach,.46);
   box(-reach+.37,-1.29,.37,.83);box(reach-.37,1.29,.37,.83);
   break;
  case 9:
   box(0,0,.91,.91);
   for(const d of [-1,1])box(0,d*2.34,reach,.39);
   break;
  default:throw RangeError('Unknown creature crest');
 }
 const pattern={parts};
 marks14.set(v,pattern);
 return pattern;
}
function insideStrike14(j,n){
 const b=n.beast,dx=j.x-b.aimX,dz=j.z-b.aimZ,s=Math.sin(n.face),c=Math.cos(n.face);
 const x=dx*c-dz*s,z=dx*s+dz*c;
 // Convex pieces are wound in positive order in the XZ plane.
 for(const piece of footprint14(b.variant).parts){
  let inside=true;
  for(let i=0;i<piece.length;i++){
   const a=piece[i],p=piece[(i+1)%piece.length];
   if((p[0]-a[0])*(z-a[1])<(p[1]-a[1])*(x-a[0])-1e-8){inside=false;break}
  }
  if(inside)return true;
 }
 return false;
}
function drawStrike14(n,ring){
 const b=n.beast,mark=footprint14(b.variant);
 if(!mark.fill){
  const fill=[],edges=[];
  for(const piece of mark.parts){
   const verts=piece.map(([x,z])=>[x,-z,0]).reverse(),k=verts.length;
   const x=verts.reduce((a,p)=>a+p[0],0)/k,y=verts.reduce((a,p)=>a+p[1],0)/k;
   const inner=verts.map(([a,b])=>[a+(x-a)*.12,b+(y-b)*.12,0]);
   for(let i=0;i<k;i++){
    const h=(i+1)%k;
    fill.push(x,y,0,...verts[i],...verts[h]);
    edges.push(...verts[i],...verts[h],...inner[h],...verts[i],...inner[h],...inner[i]);
   }
  }
  const mesh=data=>new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(data,3));
  mark.fill=mesh(fill);mark.edge=mesh(edges);
 }
 ring.geometry=mark.fill;ring.children[0].geometry=mark.edge;
 ring.scale.setScalar(1);ring.children[0].scale.setScalar(1);
 ring.rotation.set(-Math.PI/2,0,n.face);
 const rise=typeof landRise42==='function'&&state.journey?.expanse!=null?landRise42(state.journey,{x:b.aimX,z:b.aimZ}):0;
 ring.position.set(b.aimX,.214+rise,b.aimZ);
}

// Pitch, bank, head lift, head turn. The anticipation comes from the locked
// combat timer and cannot continue through a pause or change the hit area.
const stance14=[
 [0,0,0,0],[-.16,0,.19,0],[.16,0,-.14,0],[-.11,.15,.09,.32],
 [.17,-.06,-.19,0],[.04,.15,-.08,-.37],[-.22,0,.13,.06],
 [-.09,-.13,.12,.24],[0,.21,-.05,-.32],[.08,0,-.12,0]
];
const reduce14=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)');
function stand14(u,n,tell){
 const [pitch,bank,lift,turn]=stance14[n.beast.mutation];
 const k=n.beast.swipe14&&!state.motion6&&!reduce14.matches?Math.min(1,tell*1.4):0;
 // Offset the baked torso around its chest instead of tilting its feet.
 const x=pitch*k,z=bank*k;
 u.torso.rotation.set(x,0,z);
 u.torso.position.set(u.pivot*Math.sin(z),0,-u.pivot*Math.sin(x));
 u.head.position.y+=lift*k;u.head.rotation.y+=turn*k;
}

// Crest and species appendages are baked into the existing articulated parts.
// Profile changes are readable in silhouette and need no per-frame meshes.
function crest14(b,core,mask,y,skin,shine){
 const iron=0xa4b1b3,bone=0xffdda0,rust=0xab5135,deep=0x312638;
 const tip=(g,c,x,h,z,w,l,a,p=0)=>{
  const q=cone(g,c,x,h,z,w,l);q.rotation.z=a;q.rotation.x=p;
 };
 const slot=b.variant%5;
 // Region-specific species carry different tail and shoulder structures.
 if(slot===0)tip(core,skin,0,y+.17,-.52,.154,.74,0,-1.12);
 if(slot===1)box3(core,iron,0,y+.19,-.31,.84,.115,.56).rotation.x=-.28;
 if(slot===2)tip(core,bone,0,y+.22,-.45,.132,.72,0,-.69);
 if(slot===3)for(const d of [-1,1])tip(core,skin,d*.35,y+.13,-.48,.17,.79,d*-.56,-1.09);
 if(slot===4)for(const d of [-1,1])blob(core,shine,d*.3,y+.19,-.4,.125,.125,.25);
 for(const d of [-1,1]){
  switch(b.mutation){
   case 1: // Caller, flared throat
    for(let k=0;k<3;k++)tip(mask,k===1?shine:bone,d*.305,.19-k*.14,-.045,.105,.49,-d*(.94+k*.46));
    break;
   case 2: // Plated, riveted pauldrons
    box3(core,iron,d*.373,y+.24,.04,.384,.224,.582).rotation.z=-d*.29;
    box3(core,deep,d*.48,y+.2,.06,.25,.065,.65).rotation.z=-d*.29;
    blob(core,bone,d*.39,y+.375,.12,.065);
    break;
   case 3: // Echo, forked tuning horns
    post(mask,bone,d*.255,.273,0,.062,.506);
    blob(mask,shine,d*.255,.55,0,.101);
    break;
   case 4: // Lurking, layered thorn leaves
    for(let k=0;k<3;k++)tip(core,k===1?skin:shine,d*(.25+.09*k),y+.18,.14-.26*k,.142,.61,-d*1.03,-.43);
    break;
   case 5: // Twin, long jaws
    tip(mask,bone,d*.267,-.04,.299,.105,.62,-d*.26,1.5);
    tip(mask,iron,d*.305,.055,.24,.072,.39,-d*.51,1.16);
    break;
   case 6: // Raging, broken red crown
    tip(mask,rust,d*.229,.287,-.019,.157,.62,-d*.64,-.58);
    tip(mask,bone,d*.422,.492,-.164,.083,.39,-d*.93,-.35);
    break;
   case 7: // Vampiric, folded red mantle
    blob(core,rust,d*.31,y+.28,-.227,.18,.134,.521).rotation.y=-d*.66;
    tip(mask,bone,d*.099,-.146,.254,.054,.252,0,2.91);
    break;
   case 8: // Nimble, swept fins
    tip(mask,shine,d*.302,.106,-.176,.113,.63,-d*.68,-1.2);
    tip(mask,skin,d*.36,.042,-.136,.089,.72,-d*1.24,-1.2);
    break;
   case 9: // Stoic, segmented carapace
    for(let k=0;k<3;k++)box3(core,k===1?bone:iron,d*.22,y+.26-k*.044,.08-.211*k,.515,.142,.192).rotation.z=-d*.44;
    break;
  }
 }
}
