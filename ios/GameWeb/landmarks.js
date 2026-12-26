'use strict';

// The field renderer places and disposes each prop as a single vertex-colored mesh.
function wildProp(n){
 const g=new T.Group(),up=new V(0,1,0),oct=new T.OctahedronGeometry();
 const brass=0xd98225,gold=0xffc63c,shine=0xffed99,iron=0x293341,ink=0x271d32,
       dark=0x492832,oak=0x935339,wood=0xc97d41,aqua=0x20f4de,ice=0xd2ffef;
 const block=(...a)=>box3(g,...a),rock=(...a)=>blob(g,...a),disk=(...a)=>post(g,...a);
 const diamond=(c,x,y,z,r,h=r,d=r)=>piece3(g,oct,c,x,y,z,r,h,d);
 function taper(c,x,y,z,bottom,top,h,sides=8){
  const shape=new T.CylinderGeometry(top,bottom,h,sides);
  return piece3(g,shape,c,x,y,z,1,1,1);
 }
 function limb(c,a,b,r,s=r){
  const v=new V(...b).sub(new V(...a)),mid=new V(...a).addScaledVector(v,.5);
  const part=s===r?disk(c,...mid.toArray(),r,v.length()):taper(c,...mid.toArray(),r,s,v.length(),6);
  part.quaternion.setFromUnitVectors(up,v.normalize());
  return part;
 }
 function loop(c,x,y,z,r,t,rx=0,ry=0,rz=0){
  const ring=piece3(g,new T.TorusGeometry(r,t,5,24),c,x,y,z,1,1,1);
  ring.rotation.set(rx,ry,rz);
  return ring;
 }
 function arc(c,r,y,fn,count=8){
  for(let i=0;i<count;i++){
   const a=i*2*PI/count;
   fn(c,r*Math.sin(a),y,r*Math.cos(a),a,i);
  }
 }
 const sides=[-1,1];
 switch(n.t){
 case 'wisp': {
  // Bright interlocking leaf facets give the wings their glassy edges.
  rock(0x0c8f91,0,.78,0,.33,.405,.3);
  rock(aqua,0,.9,.033,.35,.345,.31);
  rock(0x15516b,0,.893,.205,.295,.257,.18);
  diamond(0x2bc8b9,0,.488,-.02,.215,.293,.16);
  diamond(ice,0,.533,.167,.079,.139,.053);
  diamond(aqua,.09,.223,.013,.056,.082);
  for(const d of sides){
   diamond(0x91fffa,d*.11,.903,.374,.048,.097,.032);
   const w=diamond(0x42dfc1,d*.527,1.065,-.118,.173,.438,.079);
   w.rotation.z=-d*.92;
   diamond(0xc0ffe0,d*.54,1.09,-.054,.086,.353,.035).rotation.z=-d*.92;
   diamond(0x65fff3,d*.415,.705,-.082,.114,.27,.064).rotation.z=d*1.1;
   limb(gold,[d*.143,1.101,0],[d*.271,1.272,0],.084,.072);
   limb(shine,[d*.263,1.253,0],[d*.245,1.435,.01],.074,.046);
   limb(shine,[d*.245,1.415,.01],[d*.117,1.486,.01],.053,.006);
   diamond(ice,d*.42,.44,d*.13,.043,.089);
  }
  diamond(shine,0,1.138,.224,.085,.145,.052);
  break;
 }
 case 'treeheart': {
  disk(0x374732,0,.065,0,.64,.13);
  arc(oak,.86,.053,(c,x,y,z,a,i)=>{
   limb(i%2?oak:dark,[.11*Math.sin(a),.51,.1*Math.cos(a)],[x,y+.04,z],.205,.059);
   rock(i%2?0x8ebc35:0x408543,x*.74,.135,z*.78,.21,.126,.2);
  });
  limb(dark,[0,.142,0],[-.145,1.045,-.023],.448,.32);
  limb(oak,[-.14,.931,-.03],[.133,1.76,-.099],.349,.285);
  limb(0x6a3430,[.12,1.56,-.1],[-.16,2.606,-.16],.309,.141);
  limb(wood,[-.27,.16,.28],[-.378,.93,.129],.138,.08);
  for(const d of sides){
   const a=[d*.599,1.79+d*.12,-.09],b=[d*.704,2.135+d*.17,.069];
   limb(oak,[.04,1.26,-.109],a,.198,.13);
   limb(wood,a,b,.135,.088);
   limb(oak,b,[d*.48,2.64,.138],.096,.03);
   limb(wood,a,[d*.852,2.163,-.161],.101,.031);
   limb(dark,[0,.61,.257],[d*.41,1.113,.3],.136,.096);
   limb(oak,[d*.41,1.11,.3],[d*.316,1.552,.319],.105,.067);
   limb(wood,[d*.316,1.55,.319],[d*.12,1.735,.4],.068,.021);
   for(let j=0;j<2;j++){
    const x=d*(.61-j*.175),y=2.334+d*.107+j*.313,z=j?.133:-.107;
    rock(j?0x268753:0x196946,x,y,z,.407,.38,.435);
    rock(j?0x7bd638:0x5dbd38,x,y+.14,z,.359,.284,.397);
   }
   limb(gold,[d*.713,2.22,.185],[d*.713,1.917,.185],.015);
   diamond(aqua,d*.713,1.803,.185,.077,.151);
  }
  rock(0x218047,-.018,2.621,-.16,.59,.46,.61);
  rock(0x67bd32,-.049,2.849,-.11,.477,.375,.486);
  rock(0xc6ea49,-.101,3.007,-.048,.34,.2,.34);
  loop(brass,0,1.224,.382,.339,.039);
  diamond(0x11bfaf,0,1.18,.438,.249,.378,.167);
  for(const d of sides)rock(aqua,d*.114,1.324,.46,.153,.172,.15);
  diamond(ice,0,1.231,.603,.107,.198,.048);
  break;
 }
 case 'beacon':
 case 'lit': {
  const fire=n.t==='lit';
  disk(0x524354,0,.148,0,.755,.296);
  arc(0x8a7570,.6,.176,(c,x,y,z,a,i)=>rock(i%2?c:0x605762,x,y,z,.319,y,.298));
  taper(0x746778,0,.471,0,.677,.54,.442);
  disk(iron,0,.66,0,.602,.129);
  taper(0xb9ac9d,0,1.16,0,.51,.347,.973);
  for(let j=0;j<3;j++)disk(0x807280,0,.95+j*.27,0,.48-.044*j,.032);
  arc(iron,.438,1.166,(c,x,y,z,a)=>{
   const m=block(c,x,y,z,.132,.396,.052);
   m.rotation.set(-.168,a,0,'YXZ');
   if(fire)block(gold,x*1.053,y,z*1.053,.072,.315,.026).rotation.copy(m.rotation);
  },6);
  disk(iron,0,1.698,0,.532,.153);
  disk(brass,0,1.784,0,.536,.064);
  taper(0xb05c32,0,1.988,0,.307,.665,.367);
  disk(0x63313a,0,2.15,0,.708,.123);
  disk(0xdb833b,0,2.226,0,.741,.089);
  disk(ink,0,2.278,0,.639,.027);
  arc(brass,.684,2.252,(c,x,y,z,a,i)=>{
   diamond(i%2?c:gold,x,y,z,.089,.183);
   if(i%2===0)limb(0x6c342b,[x*.69,2.312,z*.69],[-x*.57,2.316,-z*.57],.072);
  });
  if(fire){
   // A tiny cap keeps every face nondegenerate after the bake computes normals.
   taper(0xff610e,0,2.719,0,.452,.007,1.036,7).rotation.z=-.163;
   arc(gold,.261,2.617,(c,x,y,z,a,i)=>{
    const h=.6+.386*Math.abs(Math.cos(a*3));
    taper(i%2?0xff8c0a:c,x,y,z,.209,.007,h,7).rotation.z=-.29*Math.sin(a);
    if(i%2===0)diamond(shine,1.4*x,3.075+.14*i/4,z,.054,.107);
   },7);
   taper(0xfff58a,0,2.582,.368,.178,.007,.729,7);
  }
  break;
 }
 case 'wreck': {
  // Uneven planks on a broken keel, with a forward list.
  const hull=0x75372c;
  block(hull,0,.153,0,2.48,.306,.702);
  for(const d of sides){
   for(let j=0;j<4;j++){
    const y=.214+j*.171,z=d*(.355+j*.072),c=[0xa1512f,wood,hull,0xbc6330][j];
    const left=-1.08-.15*j,right=j===3&&d===1?.681:1.127+.092*j;
    block(c,(left+right)*.5,y,z,right-left,.16,.146).rotation.x=d*.19;
    limb(c,[right,y,z],[Math.min(1.819,right+.357),y+.112,z*.49],.105);
    limb(c,[left,y,z],[left-.171,y+.131,z*.56],.108);
   }
   limb(gold,[-1.489,.788,d*.597],[d>0?.556:1.308,.809,d*.6],.04);
   block(0x672c25,d*1.361,.592,0,.199,.636,1.029).rotation.z=-d*.397;
   block(oak,-1.476,.947,d*.301,.291,.413,.558).rotation.z=.28;
   for(const x of [-.899,-.221,.491]){
    block(hull,x,.473,d*.533,.109,.754,.152).rotation.x=d*.35;
    rock(brass,x,.69,d*.67,.052);
   }
  }
  block(0xb96e36,-.18,.617,0,2.46,.093,1.025);
  for(let i=0;i<3;i++){
   disk(dark,-.82+i*.292,.736,0,.181,.332);
   disk(wood,-.82+i*.292,.905,0,.154,.039);
  }
  limb(wood,[1.353,.695,-.023],[1.828,1.193,.061],.124,.072);
  limb(0xe7aa5c,[1.781,1.152,.062],[1.999,1.19,.038],.068,.022);
  for(const d of sides){
   block(hull,.799,.695,d*.096,.544,.059,.101).rotation.y=d*.48;
   block(wood,1.147,.704,d*.029,.491,.066,.115).rotation.y=-d*.58;
  }
  limb(oak,[.068,.54,0],[-.594,2.976,-.137],.147,.055);
  limb(wood,[-.572,2.873,-.099],[-.542,3.137,-.086],.058,.009);
  limb(wood,[-.568,2.875,-.123],[-.68,3.117,-.102],.059,.012);
  limb(hull,[-1.306,2.227,-.106],[.77,2.718,-.106],.068);
  limb(dark,[.744,2.708,-.115],[1.462,.933,-.279],.019);
  limb(dark,[-1.232,2.246,-.14],[-1.527,1.124,-.283],.021);
  limb(dark,[-1.209,2.215,-.121],[-.53,2.863,-.108],.026);
  for(const x of [-.391,-.483,-.532])disk(0xf5cd88,x,1.509-x*2.37,-.128,.113,.075);
  const sail=(u,v)=>[-1.163+1.792*u+v*.426,2.21+.426*u-v*1.26,-.084+.391*Math.sin(PI*v)+v*.111];
  for(let i=0;i<7;i++){
   const points=[],u=i/7,w=(i+1)/7,len=[.85,.96,.65,1,.73,.85,.59][i];
   for(let j=0;j<4;j++){
    const v=j*.164,end=j===3?len:v+.164;
    const a=sail(u,v),b=sail(w,v),c=sail(w,end),d=sail(u,j===3?len-.074:end);
    points.push(...a,...d,...c,...c,...b,...a,...c,...d,...a,...a,...b,...c);
   }
   const cloth=new T.BufferGeometry();
   cloth.setAttribute('position',new T.Float32BufferAttribute(points,3));
   piece3(g,cloth,i%2?0xffebb8:0xc8302c,0,0,0,1,1,1);
  }
  loop(0xe5be77,-1.047,.665,.678,.179,.048);
  loop(0xdf9f62,-1.047,.677,.703,.125,.024);
  break;
 }
 case 'survivor': {
  for(const d of sides){
   disk(0x402439,d*.139,.156,0,.111,.312);
   block(0x573334,d*.136,.104,.059,.207,.161,.282);
   limb(0xea840d,[d*.201,.697,0],[d*.355,.462,.13],.111,.092);
   rock(0xf8b576,d*.362,.451,.149,.083);
  }
  taper(0xdf7713,0,.508,-.036,.362,.236,.544);
  taper(0xffc51a,0,.569,-.023,.356,.259,.433);
  block(0xaa4d1e,0,.531,.285,.042,.366,.049).rotation.x=-.209;
  rock(0xffbc1e,0,.941,-.084,.367,.37,.313);
  rock(0x6a3126,0,.939,.079,.293,.294,.258);
  rock(0xe99858,0,.973,.129,.258,.217,.233);
  rock(0xffbc79,0,.912,.364,.068,.052,.046);
  for(const d of sides){
   rock(ink,d*.094,.977,.333,.034,.046,.025);
   rock(0xf1ddae,d*.067,.864,.342,.086,.05,.034);
  }
  disk(0x156483,0,.718,.033,.316,.115);
  disk(0xb35d18,0,1.117,.035,.393,.062);
  taper(0xffbd12,0,1.206,.035,.413,.224,.143);
  rock(0xffcf2e,0,1.281,.026,.247,.108,.232);
  loop(iron,.474,.389,.254,.117,.024,0,.37);
  disk(iron,.495,.114,.255,.132,.065);
  disk(0xffe54c,.495,.239,.255,.113,.208);
  taper(iron,.495,.362,.255,.156,.067,.091);
  for(const d of sides)disk(dark,.495+d*.112,.222,.255,.021,.221);
  block(0xffffb1,.523,.224,.361,.057,.174,.021);
  break;
 }
 case 'obelisk': {
  const hue=n.hue??0x4ee6ff;
  disk(iron,0,.114,0,.595,.228);
  taper(0x5d5363,0,.297,0,.557,.389,.197);
  disk(brass,0,.419,0,.411,.073);
  taper(0x424058,0,1.056,0,.465,.29,1.249,4).rotation.y=PI/4;
  for(const d of sides){
   block(0x857a79,d*.261,1.065,.02,.075,1.284,.531).rotation.z=d*.096;
   block(gold,d*.292,.942,.086,.042,.717,.478).rotation.z=d*.096;
   limb(brass,[d*.19,1.503,0],[d*.423,1.809,0],.127,.086);
   limb(gold,[d*.423,1.799,0],[d*.438,2.129,0],.085,.009);
   for(const y of [.724,1.203])block(shine,d*.073,y,.35-(y-.56)*.092,.189,.04,.056).rotation.z=d*.678;
  }
  diamond(hue,0,.984,.301,.117,.186,.064);
  disk(iron,0,1.628,0,.348,.123);
  disk(gold,0,1.711,0,.367,.064);
  diamond(hue,0,2.167,0,.355,.538,.339).rotation.y=-.403;
  diamond(0xffffe9,-.065,2.261,.25,.056,.139,.052);
  break;
 }
 case 'orrery': {
  disk(iron,0,.125,0,.684,.25);
  disk(brass,0,.272,0,.609,.086);
  taper(0x23616e,0,.477,0,.531,.291,.345);
  disk(gold,0,.644,0,.335,.085);
  disk(brass,0,.755,0,.144,.223);
  loop(0xa86637,0,1.552,0,.799,.059,0,.281,.01);
  loop(gold,0,1.552,0,.667,.038,.832,.697,.045);
  loop(shine,0,1.552,0,.765,.027,1.927,-.619,-.742);
  limb(brass,[-.6,.96,.16],[.6,2.144,-.16],.032);
  rock(0xffb223,0,1.552,0,.398);
  rock(shine,-.103,1.729,.137,.206);
  rock(0x25c4be,-.583,.974,.17,.132);
  rock(0xe64e2c,.573,2.123,-.178,.115);
  diamond(aqua,0,2.34,0,.132,.202,.132);
  arc(shine,.704,1.552,(c,x,y,z)=>diamond(c,x*.96,y+z,-x*.277,.043),12);
  break;
 }
 case 'relic': {
  disk(0xe8af67,0,.052,0,.651,.104);
  taper(0xc5663a,0,.312,-.08,.271,.432,.441);
  disk(0xfeb852,0,.527,-.08,.444,.135);
  taper(0xb04e31,0,.675,-.08,.436,.341,.202);
  disk(0x652e2b,0,.778,-.08,.349,.039);
  disk(ink,0,.802,-.08,.292,.024);
  arc(0x149fa2,.398,.578,(c,x,y,z,a,i)=>{
   block(i%2?0x047f86:aqua,x*1.096,y,z*1.096-.08,.108,.108,.042).rotation.set(0,a,PI/4,'YXZ');
   if(i<2||i>9) return;
   const h=.153+.189*Math.cos(i*2)**2;
   block(0xe67936,x*.794,.76+h/2,z*.794-.08,.176,h,.073).rotation.y=a;
   block(shine,x*.79,.752+h,z*.79-.08,.17,.057,.089).rotation.y=a;
  },12);
  loop(0xd96f30,-.414,.666,-.092,.178,.05);
  loop(0xef8f39,.414,.666,-.092,.178,.05);
  arc(0x18ccc5,.671,.162,(c,x,y,z,a,i)=>{
   const m=block(i%3?c:gold,x,y,z,.186,.056,.133);
   m.rotation.set(.34,a+.7,.31);
   diamond(0xfcbe6f,x*.781,.104,z*.792,.171,.087,.137).rotation.y=a;
  },9);
  break;
 }
 case 'stag': {
  const cream=0xffefd0,fur=0xfffbe9,tan=0xe6b879;
  rock(cream,0,.785,-.141,.319,.373,.603);
  rock(fur,0,.766,.174,.304,.404,.337);
  rock(0xffdfa4,0,.834,-.522,.314,.341,.337);
  rock(fur,0,.946,-.802,.131,.183,.117).rotation.x=-.58;
  limb(cream,[0,.742,.154],[0,1.378,.407],.242,.148);
  diamond(fur,0,1.018,.414,.167,.392,.163).rotation.x=.376;
  rock(cream,0,1.426,.459,.243,.254,.278);
  rock(fur,0,1.353,.659,.156,.135,.19);
  rock(iron,0,1.378,.809,.096,.062,.055);
  for(const d of sides){
   for(const f of sides){
    const a=d*.172,z=f*.372-.12,step=d*f*.082;
    const knee=[a,.361,z+step-f*.061],hoof=[a,.109,z+step];
    limb(fur,[a,.731,z],knee,f<0?.156:.105,.065);
    limb(tan,knee,hoof,.063,.045);
    disk(dark,a,.061,z+step+.015,.077,.122);
   }
   rock(ink,d*.162,1.469,.632,.043,.056,.048);
   diamond(fur,d*.276,1.502,.422,.106,.238,.083).rotation.z=-d*.971;
   diamond(0xe8ac78,d*.295,1.51,.461,.063,.175,.058).rotation.z=-d*.971;
   const base=[d*.122,1.574,.358],fork=[d*.383,1.831,.239],tip=[d*.595,2.071,.165];
   limb(brass,base,fork,.088,.067);
   limb(gold,fork,tip,.077,.064);
   limb(shine,tip,[d*.554,2.411,.196],.064,.009);
   limb(gold,tip,[d*.787,2.209,.102],.069,.026);
   limb(shine,[d*.781,2.203,.103],[d*.814,2.336,.153],.029,.005);
   limb(gold,fork,[d*.311,2.052,.221],.071,.044);
   limb(shine,[d*.311,2.052,.221],[d*.343,2.242,.259],.046,.005);
   limb(gold,[d*.183,1.644,.311],[d*.124,1.947,.45],.061,.009);
   for(const z of [-.583,-.391,-.244])rock(fur,d*.238,.963,z,.047);
  }
  loop(brass,0,1.196,.345,.186,.042,PI/2+.369);
  diamond(aqua,0,1.106,.593,.083,.123,.062);
  break;
 }
 default: throw new RangeError('Unknown landmark: '+n.t);
 }
 const result=bake(g,false);
 result.geometry.userData.batched=true;
 return result;
}
