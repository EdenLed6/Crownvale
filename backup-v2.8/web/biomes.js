'use strict';

// World coordinates map directly to the painted floor and batched scenery.
// A grove may be far beyond the opaque veil. Keep the first shadow pass
// complete, then submit only terrain that could project into the visible disc.
function wildGrove(j,trees,understory){
 const cells=new Map();
 function divide(group,cast){
  for(const obj of group.children){
   const key=Math.floor(obj.position.x/7)+64*Math.floor(obj.position.z/7)+(cast?1024:0);
   if(!cells.has(key))cells.set(key,{cast,g:new T.Group()});
   cells.get(key).g.children.push(obj);
  }
 }
 divide(trees,true);divide(understory,false);
 const patches=[];
 for(const {cast,g} of cells.values()){
  const patch=bake(g,cast);patch.geometry.computeBoundingBox();
  patches.push(patch);root3.add(patch);
 }
 let oldX=Infinity,oldZ=Infinity,oldSight=0;
 return ()=>{
  const radius=sight(j);
  const shadows=renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate;
  if(!shadows&&Math.abs(j.x-oldX)+Math.abs(j.z-oldZ)<.23&&Math.abs(radius-oldSight)<.12)return;
  oldX=shadows?Infinity:j.x;oldZ=j.z;oldSight=radius;
  for(const patch of patches){
   const {min,max}=patch.geometry.boundingBox;
   const dx=Math.max(0,min.x-j.x,j.x-max.x);
   const dz=Math.max(0,min.z-j.z-.6*Math.max(0,max.y),j.z-max.z);
   patch.visible=shadows&&patch.castShadow||dx*dx+dz*dz<(radius+.83)**2;
  }
 };
}
function buildBiome(j){
 if(wildRegions[j.wild].route)return openFrontier(j);
 const wood=j.wild==='wood',coast=j.wild==='coast',dunes=j.wild==='dunes';
 const {sin,cos,hypot}=Math,side=j.run%2?-1:1;
 let n=wood?518719:coast?296728:114712;
 const random=()=>((n=n*16807%2147483647)/2147483647);
 const rand=(a,b)=>a+random()*(b-a),choice=a=>a[Math.floor(random()*a.length)];
 const canvas=document.createElement('canvas'),span=50;
 canvas.width=canvas.height=state.quality?1536:1024;
 const c=canvas.getContext('2d'),k=canvas.width/span;
 c.setTransform(k,0,0,k,canvas.width/2,canvas.height/2);
 const fill=(x,z,rx,rz,color,a=0)=>{
  c.beginPath();c.ellipse(x,z,rx,rz,a,0,PI*2);c.fillStyle=color;c.fill();
 };
 function wash(x,z,r,color){
  const grad=c.createRadialGradient(x,z,0,x,z,r);
  grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');
  c.fillStyle=grad;c.fillRect(x-r,z-r,r*2,r*2);
 }
 const water=coast?16.8:25;
 c.fillStyle='#158ac0';c.fillRect(-25,-25,50,50);
 c.fillStyle=wood?'#1e474a':coast?'#a9b843':'#d06b36';c.fillRect(-25,-25,water+25,50);
 const hues=wood?['#112348bd','#2d3e69c2','#069c8978','#28173f94']:coast?['#ffce54c7','#6fa33ece','#568e3bab','#ffe76e9b']:['#fa9722bf','#ac364894','#ffbc63ac','#902e46a2'];
 for(let i=0;i<234;i++)wash(rand(-23,water),rand(-23,23),rand(1.2,6.7),choice(hues));
 const paths=[];
 function trail(points,width){
  const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new V(x,0,z)));
  const pts=curve.getPoints(Math.ceil(curve.getLength()*3));
  paths.push(...pts.map(p=>[p.x,p.z,width]));
  c.beginPath();c.moveTo(...points[0]);
  for(const p of pts)c.lineTo(p.x,p.z);
  c.lineCap='round';c.lineJoin='round';
  const colors=wood?['#14294583','#4874839f','#77b4b836']:coast?['#96622975','#da9648c5','#ffdd85af']:['#a936397e','#f49748b7','#ffd97961'];
  for(const [i,color] of colors.entries()){
   c.strokeStyle=color;c.lineWidth=width*(2.33-i*.432);c.stroke();
  }
  for(const p of pts){
   const a=rand(0,PI*2),d=width*rand(.58,1.28);
   fill(p.x+cos(a)*d,p.z+sin(a)*d,.082,.056,choice(colors),a);
  }
 }
 const s=side;
 if(wood){
  trail([[0,19],[.8,15],[0,12],[-3*s,9],[-1*s,6],[5*s,4],[10*s,3],[13*s,-1],[12*s,-9],[9*s,-13],[8*s,-18]],.89);
  trail([[-18,-5],[-10*s,-3],[-5*s,2],[-1*s,6],[0,-5.7],[9*s,-13]],.61);
 }else if(coast){
  trail([[0,18],[0,12],[3*s,9],[1*s,6],[-6*s,4],[-11*s,2],[-8*s,-5],[-2,-10],[-4,-17]],.83);
  trail([[1*s,6],[6,1],[12,-1],[13.7,-5.8],[6,-7],[-2,-10]],.54);
 }else{
  trail([[-2*s,17],[0,12],[-3*s,9],[-10*s,4],[-8*s,-10],[1,-13],[12*s,-9]],.81);
  trail([[0,12],[7*s,9],[10*s,1],[12*s,-9]],.59);
  trail([[-10*s,4],[-3*s,-2],[10*s,1]],.44);
 }
 for(let i=0;i<6800;i++){
  const x=rand(-21,water),z=rand(-21,21);
  fill(x,z,rand(.035,.146),rand(.022,.071),i%2?'#fff8c426':'#180e2929',sin(z*.77+x*.145)*.712);
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const floorMesh=new T.Mesh(new T.PlaneGeometry(span,span),new T.MeshLambertMaterial({map}));
 floorMesh.rotation.x=-PI/2;floorMesh.position.y=-.015;floorMesh.receiveShadow=true;
 floorMesh.userData.owned=true;root3.add(floorMesh);
 const trees=new T.Group(),groundCover=new T.Group(),waves=new T.Group(),gems=new T.Group(),lights=[];
 const oct=new T.OctahedronGeometry(),stemGeo=new T.CylinderGeometry(.623,1,1,6),chipGeo=new T.ConeGeometry(1,1,3,1,true);
 const stone=(g,color,x,y,z,w,h=w,d=w)=>piece3(g,roundGeo,color,x,y,z,w,h,d);
 const spar=(color,x,y,z,w,h,d)=>piece3(gems,oct,color,x,y,z,w,h,d);
 const trunk=(p,color,x,y,z,x2,y2,z2,r)=>{
  const tip=new V(x2-x,y2-y,z2-z);
  const part=piece3(p,stemGeo,color,(x+x2)*.5,(y+y2)*.5,(z+z2)*.5,r,tip.length(),r);
  part.quaternion.setFromUnitVectors(new V(0,1,0),tip.normalize());
 };
 const sites=[[0,12,.44],...j.nodes.map(p=>[p.x,p.z,1.6])];
 function free(x,z,r){
  return x+r<water&&!sites.some(([a,b,k])=>(a-x)**2+(b-z)**2<(k+r)**2)
   &&!paths.some(([a,b,w])=>(a-x)**2+(b-z)**2<(w+r)**2);
 }
 function reserve(x,z,r){
  if(!free(x,z,r))return false;
  sites.push([x,z,r]);
  fill(x,z,r*1.36,r*.836,wood?'#02061c4d':'#3e1c3121',-.186);
  return true;
 }
 function spruce(x,z,f){
  post(trees,0x503643,x,.554*f,z,.133*f,1.114*f);
  const row=choice([[0x173555,0x1a5069,0x28748b],[0x181e47,0x1c3569,0x305a91],[0x153c51,0x13636a,0x209576]]);
  for(let h=0;h<3;h++){
   const crown=cone(trees,row[h],x,(1.107+h*.482)*f,z,(.879-.129*h)*f,f*1.377);
   crown.rotation.y=h*.796+x*.315;
  }
 }
 function elder(x,z,f){
  const bark=coast?0x744030:0x542f53;
  trunk(trees,bark,x,0,z,x-.231*f,.872*f,z,.228*f);
  trunk(trees,bark,x-.231*f,.844*f,z,x+.109*f,1.776*f,z,.179*f);
  const colors=coast?[0x5d852f,0x8da932,0xcdd342]:[0xc83728,0xef5928,0xff9b2e];
  for(let i=0;i<5;i++){
   const a=PI*2*i/5;
   const b=x+(.704*sin(a)+(coast?.317:0))*f,d=z+.41*cos(a)*f,y=(1.61+rand(-.27,.27))*f;
   trunk(trees,bark,x,.972*f,z,b,y,d,f*.117);
   trunk(trees,bark,x,.329*f,z,x+.626*sin(a)*f,0,z+.521*cos(a)*f,.121*f);
   stone(trees,colors[i%3],b,y+.064*f,d,.662*f,coast?.326*f:.552*f,.595*f);
  }
  blob(trees,colors[2],x+(coast?.804:.043)*f,2.091*f,z,.865*f,.531*f,.694*f);
  for(let i=0;i<19;i++)
   fill(x+rand(-1.486,1.486)*f,z+rand(-1.113,1.113)*f,.127*f,.055*f,coast?'#ffbc50a1':'#ff8d3abb',rand(0,PI));
 }
 function crystal(x,z,f){
  wash(x,z,f*1.892,'#af3aff94');
  for(let i=-1;i<=1;i++){
   const y=(.917-.318*Math.abs(i))*f,b=x+i*.385*f;
   stone(trees,0x7e393f,b,.17*f,z,.513*f,.364*f,.487*f);
   const c=piece3(trees,oct,0x7837b2,b,y,z,f*.316,f*y,f*.321);
   c.rotation.z=-i*.459;
   spar(i?0xae69fa:0xeeaaff,b,y,z+f*.096,.129*f,y*.91,.22*f).rotation.z=-i*.458;
  }
 }
 function palm(x,z,f){
  trunk(trees,0x8b4534,x,0,z,x-.18*f,1.226*f,z,.166*f);
  trunk(trees,0xbc6930,x-.18*f,1.163*f,z,x+.048*f,2.211*f,z,.139*f);
  for(let i=0;i<8;i++){
   const a=PI*.25*i;
   const leaf=piece3(trees,oct,i%2?0x44924b:0x87aa2b,x+.573*f*sin(a),2.161*f,z+.573*f*cos(a),.349*f,.156*f,.889*f);
   leaf.rotation.set(i%2?.429:.026,a,0,'YXZ');
  }
 }
 function mushrooms(x,z,f){
  wash(x,z,1.74*f,'#16d4bd86');
  for(let i=-1;i<=1;i++){
   const h=(i?.193:.387)*f,b=x+.314*i*f;
   piece3(groundCover,stemGeo,0x73acac,b,h*.5,z,.053*f,h,.058*f);
   stone(gems,i?0x21edd4:0x68ffef,b,h,z,h*.734,h*.441,h*.721);
   lights.push([b,h+.064,z]);
  }
 }
 function pool(x,z,r){
  if(!reserve(x,z,r+.167))return false;
  const bands=wood?['#3d6256','#53d1ba','#138e9c','#096482','#0c406e']:['#efae54','#65dfb7','#18b6ab','#128091','#06688b'];
  for(const [i,col] of bands.entries()){
   c.beginPath();
   for(let m=0;m<28;m++){
    const a=2*PI*m/28,u=r*(.957-.127*i)*(.945+.102*sin(3*a+x)+.056*cos(5*a));
    c.lineTo(x+cos(a)*u,z+.814*sin(a)*u);
   }
   c.closePath();c.fillStyle=col;c.fill();
  }
  for(let i=0;i<21;i++){
   const a=rand(0,PI*2),b=x+r*.949*cos(a),d=z+r*.719*sin(a),f=rand(.133,.311);
   if(i%3)stone(groundCover,wood?0x445b70:0xab6139,b,.075,d,f,f*.882,f*1.146);
   else for(let k=-1;k<=1;k++)piece3(groundCover,chipGeo,wood?0x20a08c:0x819331,b+k*.061,.143,d,.049,.363,.063).rotation.z=-k*.398;
  }
  for(let i=0;i<12;i++){
   const a=rand(0,PI*2);
   box3(waves,0x65e4df,x+cos(a)*rand(.07,r*.491),.005,z+sin(a)*rand(.07,r*.463),rand(.09,.336),.014,.039);
  }
  return true;
 }
 function ruins(x,z,h,angle){
  const g=new T.Group();trees.add(g);
  g.position.set(x,0,z);g.rotation.y=angle;
  const ochre=coast?0xb99e72:0xa04339,cap=coast?0xf1d59a:0xffb44f;
  box3(g,ochre,0,.137,0,.911,.274,.883);
  box3(g,cap,0,.305,0,.761,.087,.748);
  post(g,ochre,0,.309+h*.5,0,.33,h);
  for(let k=0;k<3;k++)post(g,cap,0,.346+h*(k===0?.138:k===1?.712:.811),0,.361,.081);
  box3(g,cap,0,h+.393,0,.843,.193,.813);
  box3(g,coast?0x729541:0x7b3942,0,h+.484,0,.786,.098,.762);
  for(let m=-1;m<=1;m++)stone(g,ochre,.431*m,.114,.476,.212,.228,.173);
 }
 function aqueduct(x,z,len,scale){
  const g=new T.Group();trees.add(g);g.position.set(x,0,z);g.scale.setScalar(scale);
  for(let n=0;n<=len;n++){
   const b=n*3.425;
   const ruin=n===len&&len>1,h=ruin?.836:1.812;
   box3(g,0x765f59,b,h*.5,0,.741,h,.875);
   for(let row=0;row<(ruin?2:5);row++)
    box3(g,row%2?0xb98e66:0xd9b789,b,.188+row*.359,.041,.79,.336,.909);
   box3(g,0xffdc97,b,h,0,1,.184,1.006);
   if(n===len)break;
   for(let m=0;m<(n===len-1&&len>1?3:13);m++){
    const a=(m+.5)*PI/13;
    box3(g,m%2?0xffe2a0:0xe1b689,b+1.714-1.554*cos(a),1.8+1.554*sin(a),0,.457,m===6?.798:.636,.921).rotation.z=PI*.5-a;
   }
   if(n===len-1&&len>1)continue;
   box3(g,0xa68660,b+1.713,3.673,0,3.464,.279,.911);
   box3(g,0x9aa336,b+1.713,3.848,0,3.46,.121,.965);
   for(let m=0;m<5;m++){
    const u=b+rand(.185,3.194);
    stone(g,m%2?0x6a8b2b:0xa7b230,u,3.721,.409,.232,.231,.284);
    cone(g,0x61913a,u,3.221,.521,.148,rand(.644,1.03)).rotation.z=PI;
   }
  }
 }
 // Eroded trail shoulders prevent the narrow routes from looking paved.
 let weather=2398;
 const wear=()=>((weather=weather*48271%2147483647)/2147483647);
 for(let i=1;i<paths.length;i++){
  const [x,z,w]=paths[i],a=paths[i-1],theta=Math.atan2(z-a[1],x-a[0]);
  for(let k=0;k<4;k++){
   const sign=k%2?1:-1,off=sign*w*(.643+wear()*.715);
   const col=k>1?(wood?'#152c485c':coast?'#87962e81':'#9f433365'):(wood?'#548a994b':coast?'#edb55a6d':'#f79b4b8a');
   fill(x-sin(theta)*off,z+cos(theta)*off,.056+wear()*.316,.041+wear()*.087,col,theta+wear()*.674);
  }
  if(i%3===0)fill(x+(wear()-.5)*w,z+(wear()-.5)*w,.114+wear()*.172,.037+wear()*.104,wood?'#91c5d23c':'#fff4c540',theta);
 }
 if(wood){
  for(const [x,z,r] of [[3.81*s,10.07,1.992],[-7*s,-8,2.126],[6*s,-3,2.028],[10*s,10,1.815],[-12*s,8,2.126],[2*s,-11.268,2.115]])pool(x,z,r);
  for(const [x,z] of [[-4.153*s,12.817],[3.561*s,14.413],[-.357*s,8.646],[-11.212*s,-6.123],[6.76*s,.613]]){
   if(reserve(x,z,.979))elder(x,z,.646);
  }
  for(let i=0;i<241;i++){
   const x=rand(-17,17),z=rand(-17,17),f=rand(.442,.816);
   if(i%5===0){if(reserve(x,z,1.443*f))elder(x,z,f)}
   else if(reserve(x,z,.911*f))spruce(x,z,f);
  }
  for(let i=0;i<114;i++){
   const x=rand(-17,17),z=rand(-17,17);
   if(reserve(x,z,.363))mushrooms(x,z,.769);
  }
  for(let i=0;i<54;i++){
   const x=rand(-17,17),z=rand(-17,17);
   if(!reserve(x,z,.91))continue;
   const log=new T.Group();trees.add(log);log.position.set(x,.201,z);log.rotation.y=rand(-1.3,1.3);
   post(log,0x6b3342,0,0,0,.219,1.648).rotation.z=PI/2;
   for(const d of [-1,1])post(log,0xf2b566,d*.829,0,0,.155,.031).rotation.z=PI/2;
   for(let k=-1;k<=1;k++)stone(log,0x218771,.217*k,.193,0,.274,.153,.195);
  }
  for(const [x,z] of [[-1.64*s,12.149],[1.823*s,9.294],[2.137*s,13.049],[-4.468*s,10.418]]){
   if(reserve(x,z,.357))mushrooms(x,z,.713);
  }
  for(let i=0;i<71;i++){
   const x=rand(-22,22),z=rand(-22,22),f=rand(.889,1.517);
   if(Math.max(Math.abs(x),Math.abs(z))>18.5)spruce(x,z,f);
  }
 }else if(coast){
  c.fillStyle='#176ba8';c.fillRect(water,-25,25-water,50);
  for(let i=0;i<4;i++){
   c.beginPath();c.moveTo(water,-25);
   for(let m=-25;m<=25;m+=.161)c.lineTo(water+3.21-i*.913+.155*sin(m*2.207+i*.438)+.048*cos(m*5.429),m);
   c.lineTo(water,25);c.closePath();
   c.fillStyle=['#108bbe','#0eb4cf','#4bddd5','#d1ffe2'][i];c.fill();
  }
  for(let i=0;i<133;i++){
   const x=rand(17.223,24),z=rand(-22,22);
   box3(waves,i%2?0x8de4dc:0x4abbd4,x,.006,z,.054,.023,rand(.15,.614)).rotation.y=.217*sin(z);
  }
  for(let z=-22;z<22;z+=.463){
   const h=rand(.147,.566),x=16.618+sin(z*.71)*.317;
   if(z<-3.4&&z>-8.1){
    fill(16.447,z,.904,.568,'#ffe1a4');
    stone(groundCover,0xd2ac76,x+.24,.031,z,.187,h*.385,.182);
    continue;
   }
   stone(trees,0x73605a,x+.17,.041,z,.461,h,.594);
   if(h>.332)stone(trees,0xb69762,x,h*.416,z,.41,h*.471,.448);
   if(random()<.219){
    const column=rand(18.3,21.541),e=.32+1.453*sin(z*.752)**4;
    stone(trees,0x4b5260,column,0,z,.414,e,.563);
    if(e>1)stone(trees,0x9f903c,column,e*.756,z,.28,.195,.281);
   }
  }
  aqueduct(-15.237,-18.245,10,1.011);
  aqueduct(-5.429*s-.926,12.618,1,.557);
  for(const [x,z] of [[-2.912*s,9.294],[3.071*s,14.147],[7.049,4.714],[-13.753,-9.926]])
   if(reserve(x,z,.809))elder(x,z,.469);
  for(let i=0;i<42;i++){
   const x=rand(-17,14.5),z=rand(-17,17),f=rand(.44,.775);
   if(reserve(x,z,1.777*f))elder(x,z,f);
  }
 }else{
  for(const [u,v,r] of [[4.192*s,4.092,2.215],[-11.659*s,11.536,1.962],[10.459*s,-4.126,2.159],[-6.72*s,-5.45,1.543]]){
   for(let i=0;i<90;i++){
    const x=u+cos(i*2.4)*i*.061,z=v+sin(i*2.4)*i*.061;
    if(!pool(x,z,r))continue;
    for(let k=0;k<9;k++){
     const a=PI*.22*k,x1=x+cos(a)*(r+1.046),z1=z-sin(a)*(r+.269);
     if(reserve(x1,z1,.819))palm(x1,z1,.722);
    }
    break;
   }
  }
  for(let i=0;i<52;i++){
   const a=PI*2*i/52,x=sin(a),z=cos(a),d=rand(18.4,22)/Math.max(Math.abs(x),Math.abs(z));
   const h=rand(1.918,6.928);
   for(let k=0;k<4;k++){
    const b=d*x+k*.093,r=(1-.18*k)*1.032;
    piece3(trees,stemGeo,k%2?0xcc5632:0x912e36,b,h*(k+.5)*.249,d*z,r,h*.271,r);
    post(trees,0xe98242,b,h*(k+.966)*.249,d*z,r*.783,.168);
   }
  }
  for(const [x,z] of [[-4.35*s,13.2],[4.7*s,12.4],[6.77*s,14.258],[2.614*s,-10.216],[-4.915*s,-12.15],[-14.226*s,1.4],[14.79*s,3.84]]){
   if(reserve(x,z,.875))ruins(x,z,rand(.667,1.758),rand(-.52,.58));
  }
  for(let i=0;i<26;i++){
   const x=rand(-16,16),z=rand(-16,16);
   if(!reserve(x,z,1.231))continue;
   const col=new T.Group();trees.add(col);
   col.position.set(x,.286,z);col.rotation.y=rand(0,PI);
   post(col,0x953636,0,0,0,.337,1.901).rotation.z=PI/2;
   for(let r=-1;r<2;r++)post(col,0xeaa354,.65*r,0,0,.373,.145).rotation.z=PI/2;
   box3(col,0xe48139,-.968,0,0,.268,.782,.784);
  }
  for(let i=0;i<349;i++){
   const x=rand(-19,19),z=rand(-19,19),w=rand(.562,2.224);
   if(!free(x,z,.45))continue;
   for(let m=0;m<3;m++){
    const b=z+.217*m;
    c.beginPath();c.moveTo(x-w*.51,b);
    c.bezierCurveTo(x-.196*w,b+.024,x+.148*w,b+.317,x+w*.51,b-.023);
    c.lineWidth=.047;c.strokeStyle=m===0?'#ffbc6e9b':'#9c363372';c.stroke();
   }
  }
  for(let i=0;i<66;i++){
   const x=rand(-17,17),z=rand(-17,17),f=rand(.418,.813);
   if(reserve(x,z,.985*f))crystal(x,z,f);
  }
 }
 const blades=wood?[0x15857c,0x1ca37a,0x4987a4]:coast?[0xffda4c,0xffad18,0x98a631]:[0xffc148,0xa94247,0xe78a34];
 for(let i=0;i<(dunes?479:1294);i++){
  const x=rand(-18,16.492),z=rand(-18,18);
  if(!free(x,z,.349))continue;
  const color=choice(blades);
  for(let h=-1;h<=1;h++)piece3(groundCover,chipGeo,color,x+h*.081,.097,z,.062,rand(.168,.467),.062).rotation.z=-h*.54-(coast?.37:0);
  if(coast&&i%4===0){
   const col=choice([0xff411f,0xfffdeb,0x805df8,0xff5f79]);
   for(let h=0;h<4;h++)
    piece3(groundCover,oct,col,x+rand(-.167,.167),rand(.141,.329),z+rand(-.179,.179),.106,.123,.104);
  }
 }
 const clipGrove=wildGrove(j,trees,groundCover);
 if(gems.children.length){
  const shine=bake(gems,false);
  shine.material=new T.MeshBasicMaterial({vertexColors:true});shine.userData.owned=true;
  root3.add(shine);
 }
 const glitter=waves.children.length?bake(waves,false):null;
 if(glitter)root3.add(glitter);
 let motes,gulls,particles;
 if(wood||dunes){
  for(let i=0;i<283;i++)lights.push([rand(-18,18),rand(.22,1.22),rand(-18,18)]);
  particles=new T.BufferGeometry();
  motes=new T.BufferAttribute(new Float32Array(lights.length*3),3);
  particles.setAttribute('position',motes);
  const light=new T.Points(particles,new T.PointsMaterial({size:wood?4.359:2.6,map:hallGlowMap(),color:wood?0xb6ffa6:0xffd767,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));
  light.userData.owned=true;light.frustumCulled=false;root3.add(light);
 }else{
  const flock=new T.Group();
  for(let i=0;i<3;i++){
   const x=i*.728,z=i===1?.142:1;
   for(const d of [-1,1]){
    const wing=piece3(flock,oct,0xfff8e3,x+.179*d,2,z,.246,.056,.101);
    wing.rotation.y=d*.374;
   }
   piece3(flock,oct,0x685857,x,2,z,.058,.056,.193);
  }
  gulls=bake(flock,false);root3.add(gulls);
 }
 return t=>{
  clipGrove();
  if(glitter){
   glitter.position.x=.079*sin(t*1.433);
   glitter.position.z=.088*cos(t*1.635);
  }
  if(motes){
   const radius=sight(j)+1.5;
   let submitted=0;
   for(let i=0;i<lights.length;i++){
    const [x,y,z]=lights[i],a=t+i*2.413;
    if((x-j.x)**2+(z-j.z)**2>radius**2)continue;
    motes.setXYZ(submitted++,x+.319*cos(a),y+.326*sin(a*1.86),z+.167*sin(a*.85));
   }
   particles.setDrawRange(0,submitted);
   motes.needsUpdate=true;
  }
  if(gulls){
   gulls.position.set(7+9*cos(t*.31),.166*sin(4*t),12*sin(t*.42));
   gulls.rotation.y=Math.atan2(-2.79*sin(t*.31),5.04*cos(t*.42));
  }
 };
}

// Expedition routes cover a 32 m square. The surface extends under the entire
// veil so reaching the edge never exposes the clear color behind the map.
function frontierSky(j){
 const s=sagaStyles[wildRegions[j.wild].region];
 return [s.water,s.glint,s.weather==='snow'?0xb9e4ff:s.weather==='fire'?0xffb177:s.weather==='mist'?0xe2cffb:0xffe6ce];
}
function openFrontier(j){
 const r=wildRegions[j.wild].region,s=sagaStyles[r],side=j.run%2?-1:1;
 seed=51913+r*1301+(j.run%32)*337;
 const canvas=document.createElement('canvas'),span=50;
 canvas.width=canvas.height=state.quality?1280:768;
 const c=canvas.getContext('2d'),u=canvas.width/span;
 c.setTransform(u,0,0,u,canvas.width/2,canvas.height/2);
 const hex=n=>'#'+n.toString(16).padStart(6,'0');
 const stones=new T.Group(),sparks=new T.Group(),fluid=new T.Group(),plants=new T.Group();
 const dots=(x,z,w,d,tone,a=0)=>{
  c.fillStyle=tone;c.beginPath();c.ellipse(x,z,w,d,a,0,2*PI);c.fill();
 };
 const trail=(pts,width,tone)=>{
  c.beginPath();c.lineCap='round';c.lineJoin='round';c.strokeStyle=tone;c.lineWidth=width;
  for(const [x,z] of pts)c.lineTo(x,z);
  c.stroke();
 };
 const forest=r===5||r===8,ice=r===3||r===6,fire=r===4||r===10,isles=r===9;
 c.fillStyle=s.floor;c.fillRect(-25,-25,50,50);
 for(let i=0;i<777;i++){
  const x=rnd()*46-23,z=rnd()*46-23,f=.3+rnd()*3;
  dots(x,z,f*1.52,f*.7,hex(i%4?s.rim:s.rock)+'48',rnd()*.78);
 }
 const terrain=(x,z)=>{
  if(isles)return Math.sin(x*.331)+Math.cos(z*.395)+Math.sin(x*.36+z*.395);
  return Math.sin(x*.19+z*.164)+1.28*Math.cos(z*.28-x*.219);
 };
 if(isles||r===5){
  const grid=document.createElement('canvas');
  grid.width=grid.height=432;
  const painter=grid.getContext('2d'),field=painter.createImageData(grid.width,grid.height);
  for(let i=0;i<field.data.length;i+=4){
   const x=((i/4)%432-216)/10,z=(Math.floor(i/1728)-216)/10;
   const d=terrain(x,z)+.062*Math.sin(x*4+z*.391)+.035*Math.sin(z*5.751-x);
   if(d>=.338)continue;
   const color=d>.249?s.rim:d>.187||d<-.381&&d>-.42?s.glint:s.water;
   const multiplier=d>.19?1:.883+.106*Math.sin(x*.614+z*.73)+.077*rnd();
   field.data[i]=(color>>>16)*multiplier;
   field.data[i+1]=((color>>>8)&255)*multiplier;
   field.data[i+2]=(color&255)*multiplier;
   field.data[i+3]=248;
  }
  painter.putImageData(field,0,0);
  c.drawImage(grid,-21.6,-21.6,43.2,43.2);
 }
 // Distinct ridgelines and shallow fords frame the route without masking interactables.
 for(let i=0;i<520;i++){
  const x=rnd()*39-19.5,z=rnd()*39-19.5,q=terrain(x,z);
  if(isles||r===5){
   if(q>.23)continue;
   if(i%2)continue;
   box3(fluid,s.glint,x,.069,z,.346+rnd()*.644,.012,.047);
  }else if(fire||r===7){
   if(q>-.76)continue;
   dots(x,z,1.432,.863,hex(s.rock),-.473);
   for(let p=0;p<5;p++){
    const a=x+(rnd()-.5)*1.28,b=z+(rnd()-.5)*.64;
    trail([[a,b],[a-.199,b+.42],[a+.362,b+.521]],.076,hex(s.glint));
    if(!p)cone(sparks,s.glyph,a,.126,b,.049,.274);
   }
  }else if(ice){
   if(q<.78)continue;
   dots(x,z,1.83,1.487,'#d2edff57',-.209);
   trail([[x,z],[x+.19,z+.548],[x+.567,z+.374],[x+.638,z+.668]],.056,'#12558365');
  }else if(r===11){
   if(q<1)continue;
   c.beginPath();c.arc(x,z,.5+rnd(),0,2*PI);c.strokeStyle='#ffbd9c64';c.lineWidth=.046;c.stroke();
  }
 }
 const planks=[];
 const anchors=[[0,12],...wildRegions[j.wild].route.map(([,x,z])=>[side*x,z])];
 for(let i=1;i<anchors.length;i++){
  const a=anchors[i-1],b=anchors[i],mx=(a[0]+b[0])*.5+(rnd()-.5)*4,mz=(a[1]+b[1])*.5+(rnd()-.5)*4;
  const points=new T.CatmullRomCurve3([new V(a[0],0,a[1]),new V(mx,0,mz),new V(b[0],0,b[1])]).getPoints(31);
  const path=points.map(p=>[p.x,p.z]);
  trail(path,1.8,hex(s.rock)+'54');
  trail(path,1.386,hex(s.rim)+'8e');
  trail(path,.723,hex(s.gold)+'32');
  if(isles)for(let p=1;p<path.length;p++){
   const [x,z]=path[p],[ox,oz]=path[p-1],w=Math.hypot(x-ox,z-oz);
   if(terrain(x,z)>.46&&terrain(ox,oz)>.46)continue;
   planks.push([(x+ox)/2,(z+oz)/2]);
   const y=.104+.018*Math.sin(p*.448);
   const theta=Math.atan2(x-ox,z-oz);
   const group=new T.Group();group.position.set((x+ox)/2,y,(z+oz)/2);group.rotation.y=theta;stones.add(group);
   box3(group,0x573327,0,-.09,0,1.183,.123,w+.03);
   for(let k=0;k<3;k++)box3(group,k%2?0xb87739:0xcb8545,0,0,(k-1)*w/3,1.324,.081,Math.max(.052,w/3-.023));
   if(p%3===0)for(const d of [-1,1]){
    post(group,0x63361e,d*.691,.116,0,.077,.528);
    post(group,s.gold,d*.691,.351,0,.083,.067);
   }
  }
 }
 for(let i=0;i<3500;i++){
  const x=rnd()*39-19.5,z=rnd()*39-19.5;
  dots(x,z,.067+rnd()*.108,.039,i%2?'#17142125':'#fbe5d341',rnd()*.701);
 }
 const mesh=new T.Mesh(new T.PlaneGeometry(span,span),new T.MeshLambertMaterial({map:new T.CanvasTexture(canvas)}));
 mesh.material.map.colorSpace=T.SRGBColorSpace;
 mesh.rotation.x=-PI/2;mesh.position.y=-.031;mesh.receiveShadow=true;mesh.userData.owned=true;root3.add(mesh);
 function free(x,z,r){
  return anchors.every(([a,b])=>(x-a)**2+(z-b)**2>r*r)&&j.nodes.every(n=>(x-n.x)**2+(z-n.z)**2>r*r);
 }
 for(let i=0;i<461;i++){
  const x=(rnd()-.5)*42,z=(rnd()-.5)*42,edge=Math.max(Math.abs(x),Math.abs(z))>16.816;
  if(!edge&&!free(x,z,2.274))continue;
  if(edge){
   const h=1.42+2.819*rnd();
   blob(stones,s.rock,x,.277,z,1.08,h*.355,1.21);
   sagaLandmark(stones,sparks,s,x,z,h,i);
   continue;
  }
  const f=.156+rnd()*.411;
  if((r===5||isles)&&terrain(x,z)<.21)continue;
  if(forest){
   if(i%3===0){
    const hue=r===5?0x7b962d:0x883a58;
    post(plants,0x6b4837,x,f*.41,z,f*.341,f*1.35);
    for(let k=0;k<3;k++)blob(plants,k?0x537323:hue,x+Math.sin(k*2)*f*.61,f*(k?.939:1.608),z+Math.cos(k*2)*f*.54,f*.907,f*.829,f*.766);
    if(r===8)cone(plants,0x41233c,x,f*1.59,z,.118,f*2.216).rotation.z=.63;
   }else for(let k=-1;k<=1;k++)cone(plants,i%2?s.rim:0x7f963c,x+.166*k,f*.45,z,.107,f*1.37).rotation.z=-k*.388;
  }else if(r===7||r===3){
   for(let k=-1;k<=1;k++){
    const shard=piece3(stones,roundGeo,k!==0?s.glint:s.rim,x+.187*k,f*.52,z,f*.386,f*(k?.772:1.154),f*.373);
    shard.rotation.z=-k*.326;
   }
   piece3(sparks,roundGeo,s.glyph,x,f*1.269,z,.067,.162,.057);
  }else if(r===10||r===11){
   for(let k=0;k<3;k++)box3(stones,k===2?s.rim:s.stone,x,f*.487,z+k*.422,.627,f,.412);
   if(i%3===2){
    post(stones,s.rock,x,.661,z,.055,1.39);
    box3(stones,s.cloth,x+.225,1.102,z,.446,.358,.042);
    box3(stones,s.gold,x+.227,1.117,z+.029,.139,.139,.028).rotation.z=PI/4;
   }
  }else{
   blob(stones,s.rock,x,f*.29,z,f*1.24,f,f*.97);
   if(r===6)blob(stones,s.rim,x,f*.889,z,f*.884,f*.549,f*.832);
   if(r===4)cone(sparks,s.glyph,x+.211,f*.743,z,.082,f*1.408);
  }
 }
 const clipGrove=wildGrove(j,stones,plants);
 if(sparks.children.length){
  const gems=bake(sparks,false);
  gems.material=new T.MeshBasicMaterial({vertexColors:true});gems.userData.owned=true;root3.add(gems);
 }
 const tide=fluid.children.length?bake(fluid,false):null;
 if(tide)root3.add(tide);
 let raft;
 if(isles){
  const boat=new T.Group();
  for(let i=-2;i<=2;i++){
   const log=post(boat,i%2?0xdfa65a:0xbd7740,.274*i,0,0,.148,2.1-.074*Math.abs(i));
   log.rotation.x=PI/2;
  }
  for(const d of [-1,1]){
   box3(boat,0x6c4128,0,.077,d*.759,1.427,.109,.094);
   box3(boat,0x82e4f4,d*.667,-.04,-.724,.057,.014,.593).rotation.y=-d*.428;
  }
  raft=bake(boat,false);raft.visible=false;root3.add(raft);
 }
 const weather=sagaWeather(s),cloud=weather?root3.children.at(-1):null;
 if(cloud)cloud.position.set(j.x,0,j.z);
 return t=>{
  clipGrove();
  if(raft){
   raft.visible=terrain(j.x,j.z)<.212&&!planks.some(([x,z])=>(j.x-x)**2+(j.z-z)**2<.5625);
   if(raft.visible){
    raft.position.set(j.x,.018+.013*Math.sin(t*3.338),j.z);
    raft.rotation.y=j.face||0;raft.rotation.z=.031*Math.sin(t*2.32);
   }
  }
  if(tide){tide.position.set(.13*Math.sin(t*.947),.012,.11*Math.cos(t*1.921))}
  if(weather){cloud.position.set(j.x,0,j.z);weather(t)}
 };
}
