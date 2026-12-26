'use strict';
// One screen-space veil for both the near mist and opaque unseen ground.
// The ellipse follows the same orthographic ground projection as tap movement.
const veilMat=new T.ShaderMaterial({
 transparent:true,depthWrite:false,depthTest:false,toneMapped:false,
 uniforms:{scale:{value:new T.Vector2()},offset:{value:new T.Vector2()},radius:{value:6},time:{value:0},base:{value:new T.Color()},light:{value:new T.Color()}},
 vertexShader:`varying vec2 st;
 void main(){st=uv-.5;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 st;
 uniform vec2 scale,offset;
 uniform vec3 base,light;
 uniform float time,radius;
 float rand(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
 float cloud(vec2 p){
  vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
  return mix(mix(rand(i),rand(i+vec2(1,0)),f.x),mix(rand(i+vec2(0,1)),rand(i+vec2(1)),f.x),f.y);
 }
 void main(){
  vec2 local=st*scale;
  float dst=length(local);
  vec2 uv=(local+offset)*.35;
  float a=cloud(uv+vec2(time*.065,time*.03));
  float b=cloud(uv*2.6-vec2(time*.052,time*.12));
  float c=cloud(uv*6.+vec2(time*.16,0.));
  float vapor=.53*a+.33*b+.14*c;
  float q=dst-radius;
  float opacity=smoothstep(-2.0,0.,q+(vapor-.4)*1.4);
  opacity=max(opacity,smoothstep(-.44,0.,q));
  float glow=exp(-.32*abs(q+.6));
  vec3 tint=mix(base,light,(.25+glow*.75)*(.22+vapor*.78));
  gl_FragColor=vec4(tint,opacity);
  #include <colorspace_fragment>
 }`
});
const veil=new T.Mesh(new T.PlaneGeometry(2,2),veilMat);
veil.frustumCulled=false;veil.renderOrder=500;
function veilTick(j,t){
 const u=veilMat.uniforms;
 u.time.value=state.quality?t:0;u.radius.value=sight(j);
 u.scale.value.set(viewW,-viewH/.86);u.offset.value.set(j.x,j.z);
}
function openLandscape(j){
 if(j.expanse!=null)return expanseTerrain(j);
 const palette={wood:[0x060c20,0x255077,0xc1daff],coast:[0x123448,0x8abdc1,0xffedbc],dunes:[0x341d38,0xce8a62,0xffdec3]}[j.wild]||frontierSky(j);
 const u=veilMat.uniforms;u.base.value.set(palette[0]);u.light.value.set(palette[1]);sun.color.set(palette[2]);
 if(j.weather!=null){
  const tint=[0x2e4674,0xebaa43,0x764799][j.weather];
  u.base.value.lerp(new T.Color(tint),.35);u.light.value.lerp(new T.Color(tint),.4);
 }
 root3.add(veil);
 const paint=buildBiome(j),spirits=j.wild==='wood'?spiritTrail(j):null;
 const paws=j.hunt?trailMarks(j):null;
 return t=>{if(paint)paint(t);if(spirits)spirits(t);if(paws)paws(t);veilTick(j,t)};
}
function trailMarks(j){
 const marks=[];
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 for(let i=0;i<5;i++){
  const g=new T.Group();
  post(g,0xffb242,0,.04,0,.108,.067);
  for(let k=-1;k<=1;k++)post(g,0xffed8c,k*.095,.048,.17-.035*Math.abs(k),.047,.075);
  const pad=bake(g,false);marks.push(pad);root3.add(pad);
 }
 return t=>{
  const target=huntActive(j)&&wildObjective(j).n;
  const a=target?Math.atan2(target.x-j.x,target.z-j.z):0,d=target?dist(target,j):0;
  for(const [i,pad] of marks.entries()){
   const offset=1.12+i*.68;
   pad.visible=d>offset+.38;
   if(!pad.visible)continue;
   const side=i%2?.18:-.18;
   pad.position.set(j.x+offset*Math.sin(a)+side*Math.cos(a),.126,j.z+offset*Math.cos(a)-side*Math.sin(a));
   pad.rotation.y=a;
   pad.scale.setScalar(reduced?1.1:1+.36*Math.cos(i*1.28-t*5));
  }
 };
}
function wildCamera(j,a){
 viewH=Math.max(10.9,10.55/a)/zoom;viewW=viewH*a;
 Object.assign(cam,{left:-viewW/2,right:viewW/2,top:viewH/2,bottom:-viewH/2});
 cam.position.set(j.x,43,j.z+25.52);cam.lookAt(j.x,0,j.z);cam.updateProjectionMatrix();cam.updateMatrixWorld();
}
function drawSurvey(canvas,j){
 const c=canvas.getContext('2d'),w=canvas.width,k=w/33,map=x=>(x+16.5)*k;
 const color={coast:'#498888',wood:'#375d51',dunes:'#a76641'}[j.wild]||sagaStyles[wildRegions[j.wild].region].floor;
 c.fillStyle='#121827';c.fillRect(0,0,w,w);c.fillStyle=color;
 for(let z=0;z<33;z++)for(let x=0;x<33;x++)if(j.fog[z][x])c.fillRect(x*k,z*k,k+1,k+1);
 const circle=(n,r,fill,stroke)=>{
  c.beginPath();c.arc(map(n.x),map(n.z),r,0,2*Math.PI);c.fillStyle=fill;c.fill();
  c.lineWidth=Math.max(1,w/130);c.strokeStyle=stroke;c.stroke()
 };
 circle(j,sight(j)*k,'#ffe4a72e','#b4eee982');
 for(const n of j.nodes){
  if(!wildActive(j,n)||(!n.seen&&!inSight(j,n))||enemy(n)&&!inSight(j,n)||n.t==='survivor'||n.t==='stag')continue;
  circle(n,w*(n.quarry||n.trail!=null?.025:wildProps[n.t]?.016:.009),enemy(n)?'#fa6462':n.trail!=null?'#fc9f4d':wildProps[n.t]?'#ffe28a':'#aee6bd','#201929');
 }
 if(huntActive(j)){
  const target=wildObjective(j).n,d=dist(j,target);
  const a=Math.atan2(target.z-j.z,target.x-j.x),len=Math.min(d,sight(j)*.76);
  c.save();c.translate(map(j.x),map(j.z));c.rotate(a);
  c.setLineDash([w*.018,w*.015]);c.lineWidth=w*.011;c.strokeStyle='#ffc767';
  c.beginPath();c.moveTo(0,0);c.lineTo(k*len,0);c.stroke();c.restore();
 }
 circle(j,w*.024,'#fff','#092844');
 c.textAlign='center';c.font='bold '+w*.072+'px Georgia';c.fillStyle='#fff2bc';c.fillText('N',w/2,w*.076);
}
function frontierBadge(k){
 const w=wildRegions[k],i=w.region,s=sagaStyles[i];
 const tint=n=>'#'+n.toString(16).padStart(6,'0');
 const ridge=(c,y,h,period)=>{
  const points=Array.from({length:32},(_,v)=>(v*12)+','+(y-.5*h*(1+Math.cos(v*period+i*1.57)))).join(' ');
  return '<polygon fill="'+tint(c)+'" points="0,110 '+points+' 368,110"/>';
 };
 const props=[
  'M193 84L254 23L269 47L295 12L337 69L331 67L296 42L281 53L269 47L259 61L251 49Z',
  'M215 84L263 34L299 34L343 84L294 55L279 63L285 41L268 40Z M273 26L270 6L279 16L283 5L287 25Z',
  'M201 83L231 61L303 61L289 75Z M265 17L265 58L232 54Z M269 28L270 57L298 54Z',
  'M211 43Q252 14 278 39Q304 9 347 38Q306 19 282 48L277 54Q257 27 211 43Z',
  'M229 61L236 31L255 43L258 67Z M264 63L251 27L271 8L281 38L273 62Z M279 62L302 26L311 47L295 69Z',
  'M273 83L265 61L228 43L235 29L236 40L251 46L244 21L257 47L269 49L271 15L278 47L295 37L307 17L301 38L315 36L320 22L322 43L285 59Z',
  'M213 68Q238 48 262 67Q229 60 240 77Q274 48 339 48Q290 58 294 79Q327 84 340 66Q312 108 213 68Z',
  'M224 87L225 39L218 31L219 20L227 20L227 26L234 26L234 20L243 20L243 32L237 41L237 55L292 55L291 36L286 30L286 15L294 15L294 23L300 23L300 15L308 15L308 31L303 38L303 87Z',
  'M231 32L259 51L278 16L295 50L321 29L311 66L242 66Z M242 71H311V79H242Z'
 ][i-3];
 return '<svg aria-hidden="true" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice"><rect width="360" height="100" fill="'+s.floor+'"/><circle cx="292" cy="36" r="33" fill="'+tint(s.rim)+'"/>'+ridge(s.stone,87,46,.69)+ridge(s.rock,98,29,.99)+'<path d="'+props+'" fill="'+tint(s.glyph)+'"/>'+ridge(s.water,116,31,.539)+'</svg>';
}
function frontierCard(k){
 const w=wildRegions[k],n=state.explorations?.[k]||0;
 return btn('wildBrief:'+k,frontierBadge(k)+'<div><strong>'+w.name+'</strong><small>'+w.motto+'</small><small class="fieldGift">'+(n?'✓ '+w.gift+' · '+n+' clears':w.gift+' · +0.2 m sight')+'</small></div>','contract');
}
function wildMenus(){
 const count=wildKeys.filter(k=>state.explorations?.[k]).length;
 return btn('outdoors',icon('map')+'<span><strong>Beyond the walls</strong><small>12 lands · '+count+'/3 keepsakes · '+frontierCount(state)+'/9 lenses</small></span><b>›</b>','trek');
}
function wildJournal(){
 const open=state.chapter>=2;
 const founding=wildKeys.map(k=>{
  const run=state.explorations?.[k]||0;
  if(!run)return contract(k);
  const hunt='<span class="roamOffer">'+pawIcon()+'Hunt · '+quarryNames[k][(run-1)%3]+' ›</span>';
  return contract(k).replace('</div></button>',hunt+'</div></button>');
 });
 panel('Beyond the walls','map','<h3>Founding keepsakes</h3>'+founding.join('')+
 '<h3>Frontiers · '+frontierCount(state)+'/9 lenses</h3>'+(open?'<small>+0.2 m sight per lens</small>':'<small>Complete chapter 2</small>')+
 frontierKeys.map(frontierCard).join('')+cta('travel','Back to expeditions',''));
}
function firstGift(w){
 return w.route?'Permanent +0.2 m frontier sight · +2 insight · +95 XP':'Permanent +3 '+w.goods+' per harvest · +95 XP';
}
function wildBrief(k){
 const w=wildRegions[k],locked=w.route&&state.chapter<2;
 const run=state.explorations?.[k]||0,kind=(run-1)%3,extra=!w.route&&run>0;
 const steps={wood:[['fire','3 lights'],['helm','Stag'],['wood','Tree']],coast:[['fire','3 fires'],['heart','Rescue'],['map','Pier']],dunes:[['quest','3 shards'],['gem','4 pillars'],['crown','Align']]};
 const route=steps[k]?.map(([pic,label])=>'<span>'+icon(pic)+label+'</span>').join('<b>›</b>');
 const hunt=extra?'<div class="roamCard"><strong>'+icon('wolf')+quarryNames[k][kind]+'</strong><small>'+fieldWeather[k][kind]+' · Bonus on return</small>'+
   '<div class="roamSteps"><span>'+pawIcon()+'3 tracks</span><b>›</b><span>'+icon('sword')+'Hunt</span><b>›</b><span>'+icon('crown')+'Quest</span></div>'+
   '<button id="roamHunt" class="cta primary" type="button">Hunt & explore · +3 '+icon('steel')+'</button></div>':'';
 panel(w.name,w.pic,routeTag('wild:'+k)+'<h3>'+w.story+'</h3>'+ 
 prices(w.reward)+'<small>'+(run?'+40 XP':firstGift(w))+'</small>'+hunt+
 (locked?cta('quest','Complete chapter 2'):cta('wild:'+k,extra?'Explore only':'Explore '+w.name,extra?'':'primary'))+
 '<details class="roamTale"><summary>Clues & controls</summary>'+(route?'<div class="roamSteps">'+route+'</div>':'')+'<p>'+w.intro+'</p><p>Drag to walk. Scout follows the compass. Tap the map to return to a discovery.</p></details>',false);
 if(extra)$('roamHunt').onclick=e=>{
  e.stopPropagation();
  if(startWild(state,k,true))startRoad();
 };
}
function pawIcon(){
 return '<i class="roamPaw"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 29Q7 25 15 18Q20 13 25 18Q33 25 32 29Q32 35 26 34L20 32L14 34Q8 35 8 29Z"/><ellipse cx="6" cy="16" rx="4" ry="5"/><ellipse cx="15" cy="9" rx="4" ry="6"/><ellipse cx="25" cy="9" rx="4" ry="6"/><ellipse cx="34" cy="16" rx="4" ry="5"/></svg></i>';
}
function wildHead(j){
 if(j.expanse!=null)return fieldHead(j);
 return btn('status',(j.hunt?pawIcon():'')+'<div><strong>'+wildRegions[j.wild].name+'</strong><span id="taskLine"></span></div>','area roomName fieldTag','Field journal')+
 btn('status','<canvas id="radar" width="132" height="132"></canvas>','radar','Explored terrain');
}
function heading(j,n){
 if(!n)return '';
 const index=(8+Math.round(Math.atan2(n.z-j.z,n.x-j.x)*4/Math.PI))%8;
 return ['E →','SE ↘','S ↓','SW ↙','W ←','NW ↖','N ↑','NE ↗'][index];
}
function exploration(j){if(j.expanse!=null)return Math.round(j.fog.filter((v,i)=>v&&j.grid[i]).length*100/j.grid.filter(Boolean).length);return Math.round(j.fog.reduce((a,b)=>a+b.reduce((v,w)=>v+w,0),0)*100/1089)}
function skyRecord(j){
 return '<div class="note">'+(j.reading.length?j.reading.map(i=>sigils[i]+' = '+colorsOfSky[skyHue.indexOf(allNodes(j,'obelisk')[i].hue)]).join(' · '):'Read a pillar to record its color.')+'</div><ol>'+skyClues(j).slice(0,j.found).map(l=>'<li>'+l+'</li>').join('')+'</ol>';
}
function wildMap(){
 if(state.journey.expanse!=null)return fieldMap(state.journey);
 const j=state.journey,w=wildRegions[j.wild],a=wildObjective(j);
 const h=j.hunt,rush=h?.signs>0&&!trailPrey(j);
 const offer=h?'<div class="roamCard"><strong>'+pawIcon()+huntName(j)+' · +'+(h.rushed?5:3)+icon('steel')+'</strong>'+
 '<small>'+(huntActive(j)?trailPrey(j)?'Dodge the red ring':'Find tracks · '+h.signs+'/3':j.cleared?'Bounty earned':'Finish the quest for steel')+'</small>'+
 (rush?'<button type="button" id="roamRush" class="cta red">Ambush now · +5 '+icon('steel')+'</button><small>+65% enemy HP · +15 damage</small>':'')+'</div>':'';
 panel(w.name,'map','<div class="rank">'+exploration(j)+'% mapped · '+sight(j).toFixed(1)+' m'+(j.weather!=null?' · '+fieldWeather[j.wild][j.weather]:'')+'</div><h3>'+a.text+' '+heading(j,a.n)+'</h3>'+offer+'<canvas id="atlas" width="396" height="396"></canvas>'+
 '<div class="roamKey"><b>●</b> You <b>●</b> Find <b>●</b> Foe</div>'+
 (j.wild==='dunes'?skyRecord(j):'')+prices(j.loot)+cta('close','Resume')+cta('leave','Return to town',''),false);
 if(rush)$('roamRush').onclick=e=>{
  e.stopPropagation();
  if(flushQuarry(state)){goal=null;refresh()}
 };
 const atlas=$('atlas');drawSurvey(atlas,j);
 atlas.onclick=e=>{
  const box=atlas.getBoundingClientRect(),x=Math.floor((e.clientX-box.left)*33/box.width),z=Math.floor((e.clientY-box.top)*33/box.height);
  if(!j.fog[z]?.[x])return toast('That land is still unknown');
  closePanel();goal={x:x-16,z:z-16};
 };
}
function alignPanel(){return puzzleUI.sky(state.journey)}
function wildComplete(j){
 const k=j.wild,w=wildRegions[k];
 const ending={wood:'The three voices blend. Far below, a woodcutter hears his daughter call him home.',coast:'The fisher steps ashore with a sack of seed grain. By spring, the harbor will have bread again.',dunes:'The shadow moves at last. Cool air rolls over the dunes as the caravan sets out.'}[k]||w.ending;
 save();fanfare();makePins();fieldHUD();
 panel(w.story,w.pic,'<p>'+ending+'</p><h3>'+w.gift+'</h3><p>'+(j.run?'+40 XP':firstGift(w))+'</p>'+
  (j.hunt?'<div class="roamCard">'+pawIcon()+huntName(j)+' · +'+j.steelEarned+icon('steel')+'</div>':'')+
  prices(w.reward)+cta('leave','Return to Crownvale')+cta('close','Stay and explore',''),false);
}
function interactWild(j,n){
 const kind=n.t,msg=wildUse(state,n);
 if(msg==='align')return alignPanel();
 if(j.cleared)return wildComplete(j);
 if(kind==='beacon'&&n.t==='lit'||n.trail!=null&&trailPrey(j))rebuild();
 soundCue('rune');save();makePins();fieldHUD();if(msg)toast(msg);
}
function scout(j){
 if(j.cleared)return action('leave');
 const n=wildObjective(j).n;if(!n)return;
 if(inSight(j,n)&&n.t!=='stag')return approach(n);
 const f=Math.min(1,3.75/dist(j,n));goal={x:j.x+(n.x-j.x)*f,z:j.z+(n.z-j.z)*f};
}
function wildernessHUD(j,n,act){
 if(j.expanse!=null)return fieldControls(j,n,act);
 const a=wildObjective(j),message=combatCue(j)||a.text+' '+heading(j,a.n);
 if($('taskLine').textContent!==message)$('taskLine').textContent=message;
 const mode=n?.trail!=null?'trace':n?.t||(j.cleared?'home':'scout');
 if(act.dataset.mode!==mode){
  const pair=wildProps[mode];
  act.dataset.mode=mode;
  const verb=n?.stage!=null?({orrery:'Turn',wreck:'Search',treeheart:'Free',landing:'Signal'})[mode]:null;
  act.innerHTML=mode==='trace'?pawIcon()+'Track':pair?icon(pair[2])+(verb||pair[1]):enemy(n||{})?icon('sword')+'Strike':n?icon('axe')+'Gather':icon('map')+(j.cleared?'Home':'Scout');
 }
 const stamp=Math.round(j.clock*8);
 if($('radar').dataset.stamp!==String(stamp)){
  $('radar').dataset.stamp=stamp;drawSurvey($('radar'),j);
 }
 captureVitals(j);
}
function landingMarker(){
 const p=new T.Group();
 post(p,0x714128,0,.9,0,.078,1.86);
 for(let i=0;i<7;i++)box3(p,0xf4b944,.069+i*.131,1.45,.04*Math.sin(i*1.4),.14,.56-i*.068,.078);
 for(let i=-2;i<=2;i++)box3(p,0xba8041,i*.3,.065,0,.279,.1,.96);
 return bake(p,false);
}
function spiritTrail(j){
 const lights=[];
 for(let i=0;i<3;i++){
  const p=piece3(root3,roundGeo,0x90ffed,0,0,0,.107,.134,.107);
  lights.push(p);
 }
 return t=>lights.forEach((o,i)=>{
  o.visible=i<j.found&&!j.cleared;
  if(o.visible)o.position.set(j.x+Math.sin(i*2.094+t*1.7)*.84,1.29+.28*Math.sin(t*3+i),j.z+.78*Math.cos(i*2.094+t*1.7));
 });
}
function keepsakes(){
 const entries=wildKeys.filter(k=>state.explorations?.[k]),lenses=frontierCount(state);
 return (lenses?'<h3>Frontier lenses · '+lenses+'/9</h3><small>+'+(lenses*.2).toFixed(1)+' m sight on the nine frontiers</small>':'')+(entries.length?'<h3>'+(entries.length===3?'Trailblazer':'Keepsakes · '+entries.length+'/3')+'</h3><small>'+entries.map(k=>wildRegions[k].gift+' +3 '+wildRegions[k].goods).join(' · ')+' per harvest</small>':'');
}
