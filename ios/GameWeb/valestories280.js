'use strict';
// The outcome index is shared by the adventure, its history entry and the model at Highkeep.
const valeStories280=[
 {title:'The lost bellringer',goal:'Ask at the inn. Bring Nell home.',pic:'heart',
  blurb:'The bell rope lies cut. Nell, the innkeeper’s little girl, is missing.',
  ends:[
   {label:'Ring the bell',result:'Nell rings a new bell at Highkeep for stragglers.',pay:{stone:14,food:4}},
   {label:'Light the path',result:'Nell tends a lantern for travellers after dark.',pay:{wood:12,gold:4}}
  ]},
 {title:'The king’s shadow',goal:'Stop the captain and escape.',pic:'sword',
  blurb:'Your name is on a death warrant. The captain’s own seal could hang him.',
  ends:[
   {label:'Ambush captain',result:'The mutiny ends. His broken blade hangs at the gate.',pay:{gold:15}},
   {label:'Expose plot',result:'The signed order is nailed up for every guard to read.',pay:{gold:9,stone:11}}
  ]},
 {title:'Last caravan',goal:'Guard the grain and timber carts.',pic:'house',
  blurb:'Two carts left the valley before the snows. The guild owes you a share.',
  ends:[
   {label:'Keep grain',result:'The bakers hang a sheaf for the winter bread fund.',pay:{food:24}},
   {label:'Keep timber',result:'A rack of spare beams marks the road repair fund.',pay:{wood:24}}
  ]},
 {title:'Bitter water',goal:'Trace two spills. Stop the poison.',pic:'potion',
  blurb:'The trout have turned belly up. One alchemist knows the antidote.',
  ends:[
   {label:'Spare alchemist',result:'The alchemist stocks antidotes at the gate.',pay:{food:14,gold:6}},
   {label:'Defeat alchemist',result:'The masons fit a copper grate over the intake.',pay:{stone:18,gold:4}}
  ]},
 {title:'The winter watch',goal:'Build defences. Hold the line.',pic:'shield',
  blurb:'A snowstorm has buried the road. The last defenders need shelter.',
  ends:[
   {label:'Light beacon',result:'A watchfire above the gate guides the relief patrol.',pay:{wood:12,food:10}},
   {label:'Fortify gate',result:'Iron stakes crown the gate against a second attack.',pay:{stone:16,gold:5}}
  ]}
];
function valeImpact280(s){
 const rows=valeStories280.map(({title,pic,ends},i)=>{
  const ending=ends[s.vale280?.ends?.[i]];
  if(!ending)return '';
  return '<div class="receipt161">'+icon(pic)+'<span><b>'+escapeVale(title)+'</b><small>'+escapeVale(ending.result)+'</small></span>✓</div>';
 }).join('');
 return rows?'<details class="ledger161 legacy280" open><summary>Briarwood · Highkeep</summary>'+rows+'</details>':'';
}
function valeLandmarks280(s,group){
 const keep=s.town[0],ends=s.vale280?.ends;
 if(!keep||!ends)return;
 const brass=0xffb434,ash=0x45393f,oak=0x94502a,star=0xfff0ae;
 const slots=[[-1.33,1.42,2.08],[1.33,1.42,2.08],[-1.32,.54,2.08],[1.32,.54,2.08],[0,2.77,1.95]];
 for(let i=0;i<slots.length;i++){
  const choice=ends[i];
  if(choice!==0&&choice!==1)continue;
  const g=new T.Group();
  g.position.set(...slots[i]);
  g.rotation.y=(keep.turn||0)*PI/2;
  g.position.applyAxisAngle(new V(0,1,0),g.rotation.y);
  g.position.x+=keep.x;g.position.z+=keep.z;
  group.add(g);
  const bar=(c,x,y,z,w,h,d,r=0)=>{box3(g,c,x,y,z,w,h,d).rotation.z=r};
  const pole=(c,x,y,z,r,h)=>post(g,c,x,y,z,r,h);
  if(i<4){
   bar(ash,0,0,-.26,.62,.72,.62);
   bar(i%2?0x31556d:0x803042,0,0,.06,.54,.64,.05);
  }else{
   for(const x of [-.24,.24])bar(ash,x,-.53,0,.075,1.11,.075);
   bar(brass,0,-.09,0,.76,.09,.38);
  }
  switch(i*2+choice){
   case 0:
    pole(brass,0,.05,.17,.147,.26);
    pole(star,0,-.087,.17,.212,.078);
    blob(g,brass,0,-.17,.17,.068);
    break;
   case 1:
    bar(star,0,0,.16,.25,.28,.17);
    cone(g,0x47b6ac,0,.225,.16,.237,.19);
    pole(brass,0,-.165,.16,.164,.07);
    break;
   case 2:
    bar(0xc4d8e2,.05,.05,.16,.109,.31,.07,-.45);
    bar(brass,-.04,-.1,.16,.358,.062,.083,-.45);
    bar(oak,-.1,-.2,.16,.076,.182,.074,-.45);
    bar(star,.19,.23,.16,.087,.132,.072,.44);
    break;
   case 3:
    bar(star,0,.02,.14,.4,.49,.07);
    for(const y of [.14,.042])bar(oak,0,y,.185,.31,.027,.025);
    blob(g,0xb41f30,.09,-.14,.21,.082);
    break;
   case 4:
    for(const x of [-1,0,1])bar(brass,x*.052,.029,.15,.091,.48,.086,-x*.51);
    bar(0x9e3631,0,-.053,.2,.255,.074,.065);
    break;
   case 5:
    for(const y of [-.17,.014,.198])bar(oak,0,y,.154,.451,.14,.14);
    bar(brass,0,0,.233,.088,.48,.049);
    break;
   case 6:
    blob(g,0x65e4c6,0,-.066,.18,.192,.176,.147);
    pole(0x83ffde,0,.115,.18,.073,.216);
    pole(brass,0,.211,.18,.093,.068);
    break;
   case 7:
    for(const x of [-.158,0,.158])bar(0xf28c4a,x,0,.15,.07,.5,.063);
    for(const y of [-.161,.161])bar(brass,0,y,.185,.46,.048,.053);
    break;
   case 8:
    pole(ash,0,.028,0,.295,.192);
    cone(g,0xff592d,0,.35,0,.238,.53);
    cone(g,star,.04,.24,.131,.129,.346);
    break;
   case 9:
    for(const x of [-.26,0,.26]){
     const h=x ? .33 : .52;
     bar(ash,x,h/2,0,.167,h,.18);
     cone(g,0xdeebef,x,h+.088,0,.143,.204);
    }
    break;
  }
 }
}
function mountValeLandmarks280(s){
 if(!s.vale280?.ends?.some(n=>n===0||n===1))return;
 const g=new T.Group();
 valeLandmarks280(s,g);
 const model=bake(g,false);
 model.name='Briarwood legacy';
 root3.add(model);
 cityScenery.push(model);
}
