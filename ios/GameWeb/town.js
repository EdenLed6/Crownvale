'use strict';
let townEditor=null;
// The drawer owns one reversible edit session. All tools operate on the same town.
function editorView(){return {focus:{...focus},zoom,cityYaw,page:townEditor?.page,selected:townEditor?.selected??-1}}
function townSnapshot(view=editorView()){
 const {town,trim,districts,targetPlan,wood,stone,food,gold,steel,xp}=state;
 return {view,data:{jobs16:state.jobs16&&JSON.parse(JSON.stringify(state.jobs16)),domain:{...state.domain},paths8:state.paths8&&JSON.parse(JSON.stringify(state.paths8)),town:town.map(b=>({...b})),trim:trim.map(p=>({...p})),districts:districts.slice(),targetPlan,wood,stone,food,gold,steel,xp}};
}
function rememberBuild(before){
 townEditor.undo.push(before);
 if(townEditor.undo.length>40)townEditor.undo.shift();
 townEditor.redo.length=0;
}
function resetTool(){
 if(placement)leavePlan(false);
 styling=-1;brush='';lineStart=null;lineMode=false;
 if(townEditor){townEditor.offer='';townEditor.remove=false}
}
function workshopPage(page,i=-1,view=null){
 if(!townEditor){
  closePanel();
  townEditor={start:townSnapshot(),undo:[],redo:[],filter:'all',selected:-1,scroll:{}};
  zoom=.84;
 }
 resetTool();
 const e=townEditor;
 e.page=page;e.brush='road';e.lineMode=false;
 if(page==='streets')brush='road';
 if(page==='style'){
  e.selected=i>=0?i:Math.max(0,Math.min(state.town.length-1,e.selected));
  styling=e.selected;
  const b=state.town[styling];
  focus={x:b.x,z:b.z};
 }
 if(view){focus={...view.focus};zoom=view.zoom;cityYaw=view.cityYaw}
 streetScene();screen();updateCam();
}
function finishWorkshop(discard){
 const e=townEditor;
 if(!e)return;
 const restore=discard&&e.undo.length&&typeof restorePrompt9==='function'?townSnapshot():null;
 resetTool();
 if(discard){Object.assign(state,e.start.data);focus=e.start.view.focus;cityYaw=e.start.view.cityYaw}
 townEditor=null;
 zoom=discard?e.start.view.zoom:1;refresh();
 if(restore)restorePrompt9(restore,e);
}
function workshopBack(){
 if(lineStart){workshopChange('undoMark');return}
 if(placement){workshopAction('cancel');return}
 if(townEditor.offer||townEditor.remove){townEditor.offer='';townEditor.remove=false;screen();return}
 finishWorkshop(true);
}
function workshopPick(){
 const hit=ray.intersectObjects(root3.children.filter(o=>o.userData.build!=null),true)[0];
 if(!hit)return;
 let node=hit.object;
 while(node&&node.userData.build==null)node=node.parent;
 if(node)workshopPage('style',node.userData.build);
}
function workshopChange(op){
 const e=townEditor;
 if(placement){if(op==='undoMark')workshopAction('cancel');return}
 if(lineStart){if(op==='undoMark'){lineStart=null;streetScene();screen()}return}
 const undo=op==='undoMark',history=undo?e.undo:e.redo;
 if(!history.length)return;
 resetTool();
 (undo?e.redo:e.undo).push(townSnapshot());
 const {data,view}=history.pop();
 Object.assign(state,data);focus=view.focus;zoom=view.zoom;cityYaw=view.cityYaw;e.selected=view.selected;
 if(e.page==='build'&&view.page==='style')e.page='style';
 if(e.page==='style'&&e.selected<0)e.page='build';
 if(e.page==='style')styling=e.selected=Math.max(0,Math.min(state.town.length-1,e.selected));
 if(e.page==='streets'){brush=e.brush||'road';lineMode=!!e.lineMode}
 refresh();
}
function workshopAction(op,arg,i){
 if(op==='build'||op==='streets'||op==='districts'){workshopPage(op);return true}
 if(op==='dress'){if(state.town[i])workshopPage('style',i);return true}
 const e=townEditor;
 if(!e)return false;
 const s=state;
 const apply=fn=>{
  const before=townSnapshot();if(!fn())return false;
  rememberBuild(before);refresh();return true;
 };
 switch(op){
  case 'close':case 'doneBuild':case 'finishStreets':case 'lookDone':if(!placement&&!lineStart)finishWorkshop(false);break;
  case 'cancelStreets':finishWorkshop(true);break;
  case 'cameraHome':{
   const at=placement||lineStart||s.town[styling]||s.town[0];
   cityYaw=0;focus={x:at.x,z:at.z};changeZoom(.84);break;
  }
  case 'undoMark':case 'redoMark':workshopChange(op);break;
  case 'category':e.filter=arg;workshopPage('build');break;
  case 'design':workshopPage('style',Number.isInteger(i)?i:-1);break;
  case 'plan':case 'move':{
   resetTool();
   const t=op==='move'?s.town[i]?.t:arg;
   if(!Object.hasOwn(structures,t)||t==='keep')break;
   if(op==='move'&&s.jobs16&&jobsHere16(s,s.town[i])){toast('Upgrade in progress');break}
   if(op==='plan'&&(lockReason(s,t,0)||sumCount(s,t)>=planCap(t)||!canPay(s,price(t,0)))){
    e.offer=t;screen();break;
   }
   e.beforePlan=editorView();plan(t,op==='move'?i:-1);
   break;
  }
  case 'cancel':workshopPage(e.page,e.selected,placement?e.beforePlan:null);break;
  case 'rotatePlan':if(placement){placement.turn=(placement.turn+1)%4;preview.children[0].rotation.y=placement.turn*PI/2}break;
  case 'put':{
   if(!placement)break;
   const {x,z,t,index,turn}=placement;
   const before=townSnapshot(e.beforePlan);
   if(index<0&&s.jobs16&&!s.jobs16.classic){
    const job=queueJob16(s,{kind:'build',x,z,t,turn});
    if(!job){toast(plot(s,x,z)||jobBlocked16(s));break}
    rememberBuild(before);resetTool();e.page='build';focus={x,z};refresh();soundCue('gear');toast(titleJob16(job)+' · '+etaJob16(job)+' · Undo ↶');break;
   }
   if(!construct(s,t,x,z,index)){toast('Cannot build here');break}
   const id=index<0?s.town.length-1:index;
   s.town[id].turn=turn;
   rememberBuild(before);resetTool();
   e.selected=styling=id;e.page='style';focus={x,z};
   refresh();startConstruction(id);soundCue('gear');toast(structures[t][0]+(index<0?' placed':' moved')+' · Undo ↶');break;
  }
  case 'annex':
   e.parcel=arg;
   if(!apply(()=>annex(s,arg)))break;
   focus={x:districts[arg][2],z:districts[arg][3]};zoom=.74;workshopPage('build');soundCue('gear');toast(districts[arg][0]+' · Land owned');break;
  case 'visit':
   if(districts[arg]){
    e.parcel=arg;streetScene();screen();focus={x:districts[arg][2],z:districts[arg][3]};zoom=.74;
    updateCam();
   }break;
  case 'swatch':{
   const b=s.town[e.selected];
   if(!b||![0,1,2,3].includes(i)||(b.paint||0)===i)break;
   apply(()=>{b.paint=i;return true});break;
  }
  case 'turn':case 'dye':{
   const b=s.town[i];if(!b||i!==e.selected)break;
   const k=op==='turn'?'turn':'paint';
   apply(()=>{b[k]=((b[k]||0)+1)%4;return true});break;
  }
  case 'removeAsk':case 'removeNo':e.remove=op==='removeAsk';screen();break;
  case 'removeYes':{
   const b=s.town[i];
   if(!b||i<=0||i!==e.selected||!e.remove||sumCount(s,b.t)<=1)break;
   if(s.jobs16&&jobsHere16(s,b)){toast('Upgrade in progress');break}
   if(removalBlocked161(s,b)){toast('Reassign workers first');break}
   apply(()=>{
    if(s.targetPlan?.startsWith('b:')){
     const pin=Number(s.targetPlan.slice(2));
     if(pin===i)delete s.targetPlan;else if(pin>i)s.targetPlan='b:'+(pin-1);
    }
    s.town.splice(i,1);e.selected=styling=0;e.remove=false;return true;
   });break;
  }
  case 'draw':case 'brush':
   if(!brush)break;
   if(op==='draw')e.lineMode=lineMode=arg==='line';
   else if(brushes.includes(arg)||arg==='erase'){e.brush=brush=arg;if(arg==='gate'||arg==='flag')e.lineMode=lineMode=false}
   lineStart=null;streetScene();screen();break;
  default:return false;
 }
 return true;
}

let brush='',streetLayer;
let lineMode=false,lineStart=null,gridLayer;
function nearRoad(x,z,r){
 return state.trim?.some(p=>Math.abs(x-p.x)<r&&Math.abs(z-p.z)<r);
}
function snapPlot(p,index=-1){
 const x=Math.round(p.x),z=Math.round(p.z);
 // Preserve fine placement for narrow gaps between older, off-grid buildings.
 if(plot(state,x,z,index)){
  const a=Math.round(p.x*4)/4,b=Math.round(p.z*4)/4;
  if(!plot(state,a,b,index))return {x:a,z:b};
 }
 return {x,z};
}
function plotHint(x,z,issue){
 if(issue==='Too close to a building'){
  const stop=plotBlocker15(state,x,z,placement?.index);
  if(stop)return 'Blocked by '+structures[stop.t][0]+' · Try a green dot';
 }
 if(issue)return issue;
 const covered=state.trim.filter(p=>Math.abs(x-p.x)<1.5&&Math.abs(z-p.z)<1.5).length;
 const d=districtAt(x,z),area=d?districts[d]?.[0]:'Old Town';
 return covered?'Replaces '+covered+' street tile'+(covered===1?'':'s'):'✓ '+area+' · Move or place';
}
function streetGrid(){
 if(gridLayer?.parent){gridLayer.removeFromParent();gridLayer.geometry.dispose()}
 gridLayer=null;
 if(!brush&&!placement&&townEditor?.page!=='districts'&&!townEditor?.parcel)return;
 const pos=[],colors=[],test={...state,trim:[]};
 const occupied=new Map((state.trim||[]).map(p=>[p.x*100+p.z,p.t]));
 const mint=new T.Color(0x98ffcf),coral=new T.Color(0xff6354),amber=new T.Color(0xffbc54),water=new T.Color(0xb6eaff);
 const dot=(x,z,r,c,y=.137)=>{
  pos.push(x-r,y,z-r,x-r,y,z+r,x+r,y,z+r,x+r,y,z+r,x+r,y,z-r,x-r,y,z-r);
  for(let i=0;i<6;i++)colors.push(c.r,c.g,c.b);
 };
 const claimed=(x,z)=>{const d=districtAt(x,z);return !d||state.districts?.includes(d)};
 for(let x=-34;x<=34;x++)for(let z=-32;z<=33;z++){
  if(townEditor?.parcel&&districtAt(x,z)===townEditor.parcel&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>districtAt(x+a,z+b)!==townEditor.parcel))
   dot(x,z,.31,claimed(x,z)?mint:amber,.18);
  if(!claimed(x,z)){
   if(claimed(x-1,z)||claimed(x+1,z)||claimed(x,z-1)||claimed(x,z+1))dot(x,z,.19,amber);
   continue;
  }
  if(occupied.has(x*100+z)&&['gate','flag'].includes(brush)&&(occupied.get(x*100+z)==='wall'||brush==='flag'&&occupied.get(x*100+z)==='gate'))dot(x,z,.32,mint,1.73);
  if(!placement&&!brush||brush==='erase'||brush&&occupied.has(x*100+z))continue;
  if(placement){
   const issue=plot(state,x,z,placement.index);
   if(!issue)dot(x,z,.112,mint);
   else if(Math.abs(x-river(z))>1.75)dot(x,z,.056,coral);
  }else{
   test.trim.length=0;
   const type=streetKind(x,z);
   if(markPlot(test,x,z,type))dot(x,z,.084,type==='bridge'?water:mint);
   else if(Math.abs(x-river(z))>1.75)dot(x,z,.052,coral);
  }
 }
 if(pos.length){gridLayer=batchMesh(pos,colors,false);root3.add(gridLayer)}
}
function verticalGate(x,z,lookup){
 const wall=(dx,dz)=>['gate','wall'].includes(lookup.get((x+dx)*100+z+dz));
 const road=(dx,dz)=>['road','bridge'].includes(lookup.get((x+dx)*100+z+dz));
 const score=(a,b)=>4*(+wall(a,b)+wall(-a,-b))+road(b,a)+road(-b,-a);
 return score(0,1)>score(1,0);
}
let cityGates=[],gateLayer;
function installGates(){
 if(gateLayer?.parent){gateLayer.removeFromParent();gateLayer.geometry.dispose();gateLayer.dispose()}
 gateLayer=null;
 if(!cityGates.length)return;
 const wood=new T.Group();
 for(let i=-2;i<=2;i++)box3(wood,i%2?0x9e5b2c:0x7a3a1e,i*.128,.53,0,.121,1.02,.115);
 for(const y of [.28,.81])box3(wood,0x414048,0,y,0,.66,.085,.146);
 box3(wood,0xecaf46,0,.59,0,.115,.12,.185);
 gateLayer=new T.InstancedMesh(bake(wood,false).geometry,vertexMat,cityGates.length);
 gateLayer.name='portcullises';gateLayer.userData.batched=true;gateLayer.frustumCulled=false;
 gateLayer.instanceMatrix.setUsage(T.DynamicDrawUsage);root3.add(gateLayer);
 for(const [i,gate] of cityGates.entries()){
  const mesh=gate.mesh;
  mesh.position.set(gate.x,.11,gate.z);mesh.rotation.y=gate.vertical?PI/2:0;
  mesh.updateMatrix();gateLayer.setMatrixAt(i,mesh.matrix);
 }
 gateLayer.instanceMatrix.needsUpdate=true;
}
function animateGates(people,carts){
 if(!gateLayer)return;
 let changed=false;
 for(const [i,gate] of cityGates.entries()){
  const {mesh,x,z,vertical}=gate;
  let dist=2.1;
  const approach=o=>{
   const dx=Math.abs(x-o.position.x),dz=Math.abs(z-o.position.z);
   if((vertical?dz:dx)<.51)dist=Math.min(dist,vertical?dx:dz);
  };
  people.forEach(approach);carts.forEach(approach);
  const lift=clamp((2-dist)/1.12,0,1);
  if(lift===gate.lift)continue;
  gate.lift=lift;mesh.position.y=.11+lift*1.06;mesh.scale.y=1-.94*lift;
  mesh.updateMatrix();gateLayer.setMatrixAt(i,mesh.matrix);changed=true;
 }
 if(changed)gateLayer.instanceMatrix.needsUpdate=true;
}
function wallBanner(g,x,z,h){
 post(g,0x673421,x,h+.37,z,.048,.94);
 box3(g,0xa12046,x+.24,h+.57,z,.5,.44,.065);
 box3(g,0xffca4b,x+.26,h+.57,z,.14,.14,.09).rotation.z=.785;
 blob(g,0xffce4b,x,h+.85,z,.083);
}
function streetScene(){
 syncCityEditor();streetGrid();
 if(streetLayer?.parent){streetLayer.removeFromParent();streetLayer.geometry.dispose()}
 streetLayer=null;
 const marks=state.trim||[],g=new T.Group(),lookup=new Map(marks.map(p=>[p.x*100+p.z,p.t]));
 cityGates=[];
 for(const {x,z,t,banner} of marks){
  const join=(a,b)=>{
   const n=lookup.get((x+a)*100+z+b);
   return n===t||t==='wall'&&n==='gate';
  };
  if(t==='gate'){
   const vertical=verticalGate(x,z,lookup);
   const arch=new T.Group();
   streetPiece(arch,0,0,t,join);
   arch.rotation.y=vertical?PI/2:0;arch.position.set(x,0,z);g.add(arch);
   cityGates.push({x,z,vertical,mesh:new T.Object3D()});
  }else streetPiece(g,x,z,t,join);
  if(banner&&(t==='gate'||t==='wall'))wallBanner(g,x,z,t==='gate'?2.35:1.92);
 }
 installGates();
 if(styling>=0&&townEditor?.page==='style'){
  const b=state.town[styling],r=b.t==='keep'?2.46:1.67;
  for(const a of [-1,1]){
   box3(g,0x8cf5c9,b.x+a*r,.18,b.z,.055,.12,2*r);
   box3(g,0x8cf5c9,b.x,.18,b.z+a*r,2*r,.12,.055);
  }
  for(const a of [-1,1])for(const c of [-1,1]){
   box3(g,0xffdc68,b.x+a*r,.2,b.z+c*(r-.31),.109,.18,.738);
   box3(g,0xffdc68,b.x+a*(r-.31),.2,b.z+c*r,.738,.18,.109);
  }
 }
 if(brush&&lineStart){
  const {x,z}=lineStart;
  for(const d of [-.47,.47]){
   box3(g,0xffd942,x+d,.28,z,.105,.2,1.05);
   box3(g,0xffd942,x,.28,z+d,1.05,.2,.105);
  }
  post(g,0xffe698,x,1,z,.055,2);blob(g,0xffba18,x,2,z,.24);
 }
 if(g.children.length){streetLayer=bake(g);root3.add(streetLayer)}
 renderer.shadowMap.needsUpdate=true;
}
function streetPiece(g,x,z,t,join){
  const along=join(0,1)||join(0,-1);
  if(t==='road'){
   box3(g,0xc58e4f,x,.059,z,1.02,.04,1.02);
   for(let q=0;q<4;q++)box3(g,[0xffdf99,0xeebb74,0xf6ce85][(q+Math.abs(x+z))%3],x+(q%2?1:-1)*.25,.091,z+(q>1?1:-1)*.25,.459,.05,.457);
  }else if(t==='lamp'||t==='flag'){
   const lamp=t==='lamp';
   post(g,0x675349,x,.23,z,.18,.36);post(g,0x744234,x,.85,z,.065,1.56);
   if(lamp){
    box3(g,0xffcf65,x,1.47,z,.32,.36,.32);
    cone(g,0x476478,x,1.77,z,.35,.28);post(g,0x915122,x,1.26,z,.26,.085);
   }else{
    box3(g,0xa12046,x+.24,1.39,z,.5,.44,.065);box3(g,0xffca4b,x+.26,1.4,z,.14,.14,.09).rotation.z=.785;
    blob(g,0xffce4b,x,1.73,z,.11);
   }
  }else if(t==='gate'){
   box3(g,0xd9a363,x,.06,z,.98,.11,.98);
   for(const dx of [-.46,.46]){
    box3(g,0x95877a,x+dx,.82,z,.26,1.59,.48);
    for(const h of [.14,1.48])box3(g,0xc5b39a,x+dx,h,z,.31,.21,.54);
    cone(g,0x80382a,x+dx,1.81,z,.32,.55);
   }
   box3(g,0xd1b886,x,1.38,z,.91,.31,.43);
   box3(g,0x865943,x,1.57,z,.96,.09,.52);
   for(const face of [-.23,.23])box3(g,0xb83232,x,1.37,z+face,.24,.25,.07).rotation.z=.785;
  }else if(t==='bridge'){
   for(let i=-2;i<=2;i++)box3(g,0xb77a4a,x+i*.2,.21,z,.19,.19,1.03);
   for(const dz of [-.46,.46]){box3(g,0xeab975,x,.55,z+dz,1,.09,.09);post(g,0x563320,x,.37,z+dz,.076,.55)}
  }else if(t==='hedge'){
   box3(g,0x498047,x,.38,z,1,.62,1);
   blob(g,0x93bf48,x,.72,z,.52,.24,.53);blob(g,0xff8b82,x+.17,.9,z,.125);
  }else{
   const connected=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>join(a,b));
   box3(g,0x847671,x,.53,z,.46,1,.46);box3(g,0xe3cda9,x,1.07,z,.55,.17,.55);
   for(const [a,b] of connected){
    box3(g,0x877a75,x+a*.34,.54,z+b*.34,a?.35:.46,1,b?.35:.46);
    box3(g,0xe4cc9c,x+a*.37,1.07,z+b*.37,a?.28:.55,.17,b?.28:.55);
    box3(g,0xcbb894,x+a*.31,1.265,z+b*.31,.253,.23,.274);
   }
   if(connected.length!==2||connected[0][0]!==-connected[1][0]){
    box3(g,0xb09d8d,x,.64,z,.61,1.22,.61);
    box3(g,0xe4cc9c,x,1.27,z,.74,.21,.74);
   }
  }
}
function streetHUD(){
 const actions=[...brushes,'erase'];
 const hint=lineMode?(lineStart?'Tap end':'Tap start'):brush==='erase'?'Tap to erase':brush==='bridge'?'Tap river':brush==='flag'?'Ground or wall':brush==='gate'?'Tap a wall':'Tap to place';
 return '<section class="brushes"><section class="drawTools">'+btn('draw:tile','Tile',lineMode?'':'using')+btn('draw:line','Line',lineMode?'using':'')+'<small>'+hint+'</small><small class="links15">'+roadNetwork(state)+' linked · +'+(roadNetwork(state)*2)+' gold / saga win</small></section><div>'+
  actions.map(a=>btn('brush:'+a,(a==='erase'?icon('axe'):modelTile(a))+a,a===brush?'using':'' )).join('')+'</div></section>';
}
function streetKind(x,z){
 return brush==='road'&&lineMode&&Math.abs(x-river(z))<1.75?'bridge':brush;
}
function streetPath(a,b,first){
 const p={...a},path=[{...p}];
 for(const axis of [first,first==='x'?'z':'x']){
  const step=Math.sign(b[axis]-p[axis]);
  while(p[axis]!==b[axis]){p[axis]+=step;path.push({...p})}
 }
 return path;
}
function tryStroke(path,problem={}){
 const fail=(x,z)=>{problem.x=x;problem.z=z;return null};
 const draft={...state,trim:state.trim.map(p=>({...p}))};
 let changed=false;
 for(const {x,z} of path){
  const t=streetKind(x,z);
  // A bridge runs bank to bank. A turn here would put the route through the rail.
  if(t==='bridge'&&path.some(n=>n.x===x&&Math.abs(n.z-z)===1))return fail(x,z);
  const mark=draft.trim.find(p=>p.x===x&&p.z===z);
  if(t==='flag'&&mark&&['wall','gate'].includes(mark.t)){
   if(!mark.banner){mark.banner=true;changed=true}
   continue;
  }
  if(t==='erase'&&mark?.banner){delete mark.banner;changed=true;continue}
  if((brush==='road'||brush==='wall')&&mark?.t==='gate')continue;
  if(markPlot(draft,x,z,t)){
   if(mark?.banner&&!['wall','gate'].includes(t))delete mark.banner;
   changed=true;continue;
  }
  if(t!=='erase'&&!draft.trim.some(p=>p.x===x&&p.z===z&&p.t===t))return fail(x,z);
 }
 if(brush==='road'&&lineMode&&path.length>1&&draft.trim.some(p=>p.t==='gate')){
  const lookup=new Map(draft.trim.map(p=>[p.x*100+p.z,p.t]));
  for(let i=0;i<path.length;i++){
   const {x,z}=path[i];
   if(lookup.get(x*100+z)!=='gate')continue;
   const vertical=verticalGate(x,z,lookup);
   for(const n of [path[i-1],path[i+1]])if(n&&(vertical?n.z!==z:n.x!==x))return fail(x,z);
  }
 }
 return changed?draft.trim:false;
}
function setStreet(p){
 if(!brush||!Number.isFinite(p.x+p.z))return;
 const x=Math.round(p.x),z=Math.round(p.z),end={x,z};
 if(districtAt(x,z)==='outside')return toast('Outside the valley');
 if(lineMode&&!lineStart){
  if(tryStroke([end])===null)return toast('Start on a clear tile');
  lineStart=end;streetScene();screen();return;
 }
 const route=first=>tryStroke(lineStart?streetPath(lineStart,end,first):[end]);
 const result=route('x')??(lineStart?route('z'):null);
 if(result===null){previewStroke15(end);return toast(state.trim.length>=1200?'Tile limit reached':lineStart?'Blocked · Choose another end':brush==='bridge'?'Choose open water':'Choose a green spot')}
 lineStart=null;
 if(!result){streetScene();screen();return toast(brush==='erase'?'No tiles to erase':'Already placed')}
 const before=roadNetwork(state);
 rememberBuild(townSnapshot());
 state.trim=result;
 save();streetScene();screen();
 if(brush==='gate'&&typeof coverReadout15==='function'){
  const cover=coverReadout15(state,{...end,t:'gate'});
  toast(cover?'Cover · '+cover:'Link walls on opposite sides');
 }else if(lineMode)toast('Stroke placed · Undo ↶');
 const after=roadNetwork(state);
 if(after!==before)toast('Roads · '+before+' → '+after+' linked · +'+after*2+' gold / saga win');
}

const era=s=>agesOfVale[lvl(s,'keep')-1];
function townAction(op,arg,i){
 const s=state;
 if(s.journey)return false;
 switch(op){
  case 'charters':council();break;
  case 'bell':if(raiseBell(s,i)){save();rebuild();screen();council();chapterCelebration(s.bells,true)}break;
  case 'sealCity':if(sealCharter(s,i)){save();screen();council(false,i)}break;
  case 'policy':if(enact(s,i)){save();screen();works();toast(policies[i][0]+' · '+policies[i][2])}break;
  case 'steel':steelBoard();break;
  default:return false;
 }
 return true;
}
let styling=-1;
// Render the same geometry as the placement ghost, offscreen on the existing GPU context.
const modelArt=new Map(),tileSize=168;
let modelFrame=0,tileTarget;
function modelTile(t,b={},index=-1){
 const key=encodeURIComponent(JSON.stringify([t,b.l||1,b.paint||0,b.turn||0,b.school||'',buildingVariant({...b,t},index<0?state.town.length:index)]));
 if(!modelFrame)modelFrame=requestAnimationFrame(fillModelTiles);
 return '<canvas class="modelTile" width="'+tileSize+'" height="'+tileSize+'" aria-hidden="true" data-model="'+key+'"></canvas>';
}
function fillModelTiles(){
 modelFrame=0;
 let rendered=0;
 const queue=[...document.querySelectorAll('canvas[data-model]')];
 // Draw visible tiles first, including after a category change or scroll restoration.
 const priorities=new Map();
 for(const c of queue){
  const r=c.getBoundingClientRect(),rail=c.closest('.plans'),clip=rail?.getBoundingClientRect();
  const offscreen=Math.max(0,-r.bottom,r.top-innerHeight,(clip?.left??0)-r.left,r.right-(clip?.right??innerWidth));
  const rightFirst=rail&&rail.scrollLeft>(rail.scrollWidth-rail.clientWidth)/2;
  priorities.set(c,offscreen|| (rightFirst?-r.right:0));
 }
 queue.sort((a,b)=>priorities.get(a)-priorities.get(b));
 for(const el of queue){
  const key=el.dataset.model;
  let pixels=modelArt.get(key);
  if(!pixels){
   if(rendered>=2){modelFrame=requestAnimationFrame(fillModelTiles);break}
   pixels=renderModelTile(...JSON.parse(decodeURIComponent(key)));
   if(modelArt.size>=64)modelArt.delete(modelArt.keys().next().value);
   modelArt.set(key,pixels);rendered++;
  }
  el.getContext('2d',{willReadFrequently:true}).putImageData(pixels,0,0);delete el.dataset.model;
 }
}
function renderModelTile(t,l,paint,turn,school,variant){
 const n=tileSize;
 tileTarget??=new T.WebGLRenderTarget(n,n,{colorSpace:T.SRGBColorSpace,samples:2});
 const room=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,90);
 const model=brushes.includes(t)?new T.Group():makeBuilding(t,l,paint,0,variant,school);
 if(brushes.includes(t))streetPiece(model,0,0,t,()=>false);
 const piece=bake(model,false);
 piece.rotation.y=turn*PI/2;
 const keyLight=new T.DirectionalLight(0xffedc5,2.45);
 keyLight.position.set(-6,8,5);
 room.add(piece,keyLight,new T.HemisphereLight(0xfff9ec,0xcea590,1.9));
 camera.position.set(10,11,19);camera.lookAt(0,0,0);camera.updateMatrixWorld();piece.updateMatrixWorld();
 const bounds=new T.Box3(),v=new V(),pos=piece.geometry.attributes.position;
 for(let i=0;i<pos.count;i++)bounds.expandByPoint(v.fromBufferAttribute(pos,i).applyMatrix4(piece.matrixWorld).applyMatrix4(camera.matrixWorldInverse));
 const radius=Math.max(bounds.max.x-bounds.min.x,bounds.max.y-bounds.min.y)*.537;
 const mid=bounds.getCenter(v);
 Object.assign(camera,{left:mid.x-radius,right:mid.x+radius,bottom:mid.y-radius,top:mid.y+radius});
 camera.updateProjectionMatrix();
 const old=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),shadows=renderer.shadowMap.needsUpdate;
 const raw=new Uint8Array(n*n*4),image=new ImageData(n,n);
 try{
  renderer.setClearAlpha(0);renderer.setRenderTarget(tileTarget);renderer.shadowMap.needsUpdate=false;
  renderer.render(room,camera);renderer.readRenderTargetPixels(tileTarget,0,0,n,n,raw);
 }finally{
  renderer.setRenderTarget(old);renderer.setClearAlpha(alpha);renderer.shadowMap.needsUpdate=shadows;
  piece.geometry.dispose();
 }
 for(let i=0;i<n;i++)image.data.set(raw.subarray(i*n*4,(i+1)*n*4),(n-1-i)*n*4);
 return image;
}
function planBenefits(t){
 let stats=buildingStats(t,1);
 if(t==='garden')stats=[['food',lvl(state,t)?'food / tonic · best only':'food / tonic','-1']];
 if(t==='forge')stats=[['fire',lvl(state,t)?'Gear level 1 · best only':'Unlock gear level 1','']];
 return '<span class="planBenefits">'+(['tower','fortress'].includes(t)?'<span>'+glyph('shield')+'Guard · 7 tiles</span>':'')+stats.map(([pic,label,n])=>{
  const amount=n===''?'':String(n).startsWith('-')?n:'+'+n;
  return '<span>'+yieldMark15(label)+glyph(pic)+amount+' '+label.replace(/^(health)$/i,'max HP').replace(' / saga',' / saga win').replace(' / win',' / dungeon')+'</span>';
 }).join('')+'</span>';
}
function plansTray(){
 const e=townEditor,s=state;
 const groups={all:null,homes:'house manor tavern baths infirmary garden abbey',trade:'market harbor caravan treasury guild embassy court council',craft:'quarry mill farm forge mine carpenter tannery alchemist granary',defense:'tower barracks stable armory range siege fortress',lore:'academy archive cartographer lodge'};
 const tabs=Object.keys(groups).map(k=>btn('category:'+k,k==='craft'?'industry':k,e.filter===k?'active':'')).join('');
 const cards=buildingOrder.slice(1).filter(t=>!groups[e.filter]||groups[e.filter].split(' ').includes(t)).map(t=>{
  const [name]=structures[t],cap=planCap(t),n=sumCount(s,t),planned=s.jobs16?booked16(s,t):0,lock=lockReason(s,t,0),done=n+planned>=cap;
  const tile='<span class="blueprint">'+modelTile(t)+'<b>Owned '+n+(planned?' +'+planned:'')+'/'+cap+'</b></span>';
  const service=typeof stationInfo==='object'?stationInfo[t]?.[1]:'';
  const status=done?glyph('check')+(planned?'Queued':'Built'):lock?glyph('lock')+lock:prices(price(t,0),true);
  return btn('plan:'+t,tile+'<span class="planHead"><strong>'+(nextStep(s).op==='plan:'+t?glyph(structures[t][1]):'')+name+'</strong></span>'+(service?'<span class="benchService">'+service+'</span>':'')+planBenefits(t)+'<span class="planCost">'+status+'</span>','',name,done);
 });
 return '<div class="benchTabs">'+tabs+'</div><div class="plans">'+cards.join('')+'</div>';
}
function districtTray(){
 return '<div class="plans estates">'+Object.entries(districts).map(([d,[name,l,x,z,c]])=>{
  const owned=state.districts.includes(d),locked=lvl(state,'keep')<l;
  const direction=['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(z,x)*4/PI)+8)%8];
  const cost=owned?'Owned':locked?'Highkeep '+l:prices(c,true);
  return '<div class="parcel">'+btn('visit:'+d,'<b>'+direction+'</b>'+name,'surveyPlot')+'<span>'+cost+'</span>'+
   btn((owned?'visit:':'annex:')+d,owned?'Focus':'Buy land','plotPay','',!owned&&(locked||!canPay(state,c)))+'</div>';
 }).join('')+'</div>';
}
function designTray(){
 const e=townEditor,i=e.selected,b=state.town[i],name=structures[b.t][0],paint=['Oak','Juniper','Crimson','Iris'][b.paint||0],copy=sumCount(state,b.t)>1?' '+state.town.slice(0,i+1).filter(q=>q.t===b.t).length:'';
 if(e.remove)return '<div class="benchTitle">Remove '+name+copy+'? No refund</div>'+loss15(i)+'<div class="benchRow">'+btn('removeNo','Keep')+btn('removeYes:'+i,'Remove','danger')+'</div>';
 const shades='<div class="benchRow swatches">'+['Oak','Juniper','Crimson','Iris'].map((word,k)=>btn('swatch:'+k,'<span class="paintShade p'+k+'"></span>'+word,k===(b.paint||0)?'active':'',word)).join('')+'</div>';
 return '<div class="benchRow chooser">' +btn('design:'+((i+state.town.length-1)%state.town.length),'‹','','Previous site')+
 '<strong>'+name+copy+' · Lv '+b.l+'<small>Tap a roof</small></strong>'+btn('design:'+((i+1)%state.town.length),'›','','Next site')+
 '</div>'+shades+'<div class="benchRow adjust">'+btn('dye:'+i,'<span class="paintShade p'+(b.paint||0)+'"></span>Cycle','','Color')+
 btn('turn:'+i,'<b>↻</b>Rotate')+btn('move:'+i,glyph('move')+'Move','','',i===0)+
 btn('removeAsk:'+i,icon('axe')+(sumCount(state,b.t)<=1?'Last '+name:'Remove'),'','',!i||sumCount(state,b.t)<=1)+'</div>';
}
function workshopTray(){
 const e=townEditor;
 if(placement)return '<div class="benchTitle">'+structures[placement.t][0]+(placement.index<0&&state.jobs16&&!state.jobs16.classic?' · '+jobHint16(state,placement.t,1):'')+'<small id="valid"></small></div><div class="benchRow">'+btn('cancel',placement.index>=0?'Cancel move':'Cancel')+btn('rotatePlan','↻ Rotate')+btn('put',placement.index>=0?'Move':'Place'+prices(price(placement.t,0),true),'active')+'</div>';
 if(e.offer){
  const t=e.offer,missing=shortages(price(t,0));
  return '<div class="offer">'+modelTile(t)+'<div><strong>'+structures[t][0]+'</strong>'+planBenefits(t)+prices(price(t,0),true)+'<small>'+ (lockReason(state,t,0)||'Need '+missing)+'</small></div>'+btn('cancel','Back')+'</div>';
 }
 return e.page==='build'?plansTray():e.page==='districts'?districtTray():e.page==='streets'?streetHUD():designTray();
}
function drawWorkshop(){
 const e=townEditor,streets=e.page==='streets';
 const tabs=[['build','build','Plans'],['design','style','Edit'],['streets','stone','Streets'],['districts','map','Expand']];
 const nav=tabs.map(([op,g,label])=>btn(op,glyph(g)+label,(op==='design'?'style':op)===e.page?'active':'')).join('');
 const head='<div class="benchTop frame">' +btn('cancelStreets',e.undo.length?'× '+e.undo.length:'×','exitBench','Discard '+e.undo.length+' edits')+btn('undoMark','↶','','Undo',!placement&&!lineStart&&!e.undo.length)+
  btn('redoMark','↷','','Redo',!!placement||!!lineStart||!e.redo.length)+btn('cameraHome',centerIcon,'resetCity','Reset city view')+'<small>'+(streets?state.trim.length+' tiles':state.town.length+' sites')+'</small>'+
  btn(streets?'finishStreets':'doneBuild',placement?'Place first':lineStart?'End line':'Save city','active','',!!placement||!!lineStart)+'</div>';
 const totals=[...goods,'steel'].map(k=>'<span aria-label="'+state[k]+' '+k+'">'+icon(k)+short(state[k])+'</span>').join('');
 hud.innerHTML='<section class="workshop">'+head+'<div class="benchStock">'+totals+'</div>'+
  '<section class="frame benchDrawer"><div class="benchMenu">'+nav+'</div>'+(e.parcel&&districts[e.parcel]&&['build','districts'].includes(e.page)&&!placement?'<div class="land15">'+(state.districts.includes(e.parcel)?'✓ ':glyph('lock'))+districts[e.parcel][0]+'</div>':'')+workshopTray()+'</section></section>';
 const rail=hud.querySelector('.plans');
 if(rail){
  const id=e.page+e.filter;
  rail.scrollLeft=e.scroll[id]||0;
  if(typeof railGuide9==='function')railGuide9(rail,e,id);
  else rail.onscroll=()=>{if(rail.isConnected)e.scroll[id]=rail.scrollLeft};
 }
}
function catalog(filter='all'){workshopPage('build');townEditor.filter=filter;screen()}
function estates(){workshopPage('districts')}
function buildingOffer(t){workshopPage('build');townEditor.offer=t;screen()}
function steelBoard(){
 const s=state;
 const line=(pic,name,n,req)=>'<div class="benefit">'+icon(pic)+'<span>'+name+(s.chapter<req?'<small>Chapter '+req+'</small>':'')+'</span><b>+'+n+' steel</b></div>';
 panel('Victory rewards','steel','<h3>Starsteel · Equipment</h3><p>Dungeons · Defeat the boss or solve the shrine.</p><div class="tierLine">In storage<b>'+icon('steel')+s.steel+'</b></div>'+
 zones.map(([name,,pic,req],id)=>line(pic,name,steelYield({id}),req)).join('')+
 line('wolf','The pale king',steelYield({legend:true}),2)+line('crown','Trial star',steelYield({trial:true}),story.length)+
 '<small>Oath bonus only if kept.</small><h3>Iron ore · Building upgrades</h3><div class="tierLine">'+ledgerIcon('ore')+' Ore '+s.domain.ore+ledgerIcon('bars')+' Ingots '+s.domain.bars+'</div><p>Trials &amp; oaths · 3 ore on clear<br>Sagas · Varies by region</p><p>Smithy · 3 ore + 5 timber + 4 stone → 1 ingot</p>',false);
}
function charterLink(){
 const n=state.charters?.length||0,ready=charterRows.some((_,i)=>charterDone(state,i)&&!state.charters?.includes(i));
 return btn('charters',icon('quest')+'<b>City charters · '+n+'/20</b><span>'+(ready?'Claim':'Council')+' ›</span>','charterLink'+(ready?' open':''));
}
function belfry(s){
 if(!s.saga?.books[0].city.length&&!s.saga?.books[0].story)return '';
 const r=s.bells||0,p=bellPlan(s,r);
 const bonuses=['+0.75 field sight','+1 stamina / s','+5% crossing heal','+10 tonic HP'];
 const heading='<h3>'+icon('crown')+'Highkeep bells · '+r+'/12</h3>'+meter(r,12);
 const raised=r?'<details class="fold"><summary>Permanent bonuses</summary>'+bonuses.map((v,i)=>bellRank(s,i)?'<div class="tierLine">'+v+'<b>×'+bellRank(s,i)+'</b></div>':'').join('')+'</details>':'';
 if(!p)return heading+'<div class="benefit">'+icon('crown')+'All twelve provinces answer Highkeep.</div>'+raised;
 return heading+row('bell:'+r,['map','fire','heart','potion'][r%4],sagaBooks[r].name+' · '+bonuses[r%4],p.lock||'Raise bell · '+p.gold+' gold',!!p.lock||s.gold<p.gold)+raised;
}
function council(expandTrade=false,receipt=-1){
 const s=state,count=s.charters?.length||0;
 const entries=charterRows.map(([name,task,op,pic,target,read],i)=>{
  const claimed=s.charters?.includes(i),done=charterDone(s,i);
  const active=(op==='trials'&&s.chapter<10)||(op==='legend'&&s.chapter<2);
  const tag=claimed?'Sealed':done?'Claim · 60 XP':Math.min(target,read(s))+'/'+target;
  const link='sealCity:'+i;
  return {order:claimed?3:done?0:active?2:1,html:row(link,op==='quest'?'quest':pic,name+' · '+tag,task,claimed||!done)};
 }).sort((a,b)=>a.order-b.order);
 stationView('keep','service','<div class="rank">'+era(s)+' · '+count+' / 20 sealed</div>'+meter(count,20)+
 (count===20?'<h3>The free crown</h3><p>The first four districts have sworn to keep the ferry and the gates open. Every bell in the valley answers.</p>':'')+
 (receipt>=0?'<div class="receipt" role="status">'+glyph('check')+charterRows[receipt][0]+' · +60 XP</div>':'')+(typeof cargoHouse42==='function'?cargoHouse42(s,expandTrade):'')+belfry(s)+'<h3>City projects · '+entries.filter(e=>e.order===0).length+' ready</h3>'+entries.map(e=>e.html).join(''));
}
