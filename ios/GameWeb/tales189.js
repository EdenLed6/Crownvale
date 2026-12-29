'use strict';
// Six linked family histories. A circle only advances after a verdict, but the
// player can pursue leads in other circles while a witness is waiting.
const circles189=[
 ['The lost line','crown','#c9894b','#472e46','Hessa · governess|Orren · page|Selka · nurse|Branoc · judge|Iven · courier','The old keep becomes a school.','The royal court returns to the keep.'],
 ['The quiet coast','map','#70c7bd','#0e445c','Rynn · diver|Aldo · bell keeper|Essa · pilot|Hagen · net maker|Ysol · singer','Free boats share the beacon.','A royal fleet patrols the straits.'],
 ['A bitter cup','potion','#baaf65','#264c39','Lina · novice|Medren · herbalist|Senne · cook|Borin · glass blower|Nell · gardener','Public healing houses open.','The palace funds an antidote guild.'],
 ['Bread and bone','food','#eda75d','#683833','Piers · baker|Roan · farmer|Nava · salt trader|Corrin · stoker|Ola · widow','The guild lifts its winter toll.','The granaries become royal stores.'],
 ['Ash and ink','quest','#bda5dc','#423b65','Teren · binder|Ayla · cartographer|Dara · priest|Fenn · printer|Melis · poet','The school shares its hidden books.','Royal scribes guard the archive.'],
 ['Below the wall','shield','#c4b79d','#3c4d5a','Corva · mason|Sillo · scout|Bessa · captain|Jory · digger|Tomlin · drummer','The valley raises a volunteer guard.','The crown mans every gate.']
];
// The lead gives the field, its physical test, testimony, three readings and
// the index supported by the testimony. No route or answer is randomized.
const cases189=[
 ['The missing heir','A page found the nursery empty. Two exits were sealed.',
  [0,0,'Wet hoofprints cover a dusty straw trail. Which arrived last?','Dust|Mud|Old straw',1],
  [1,1,'Two cradle knots remain. The severed rope ends are smooth. What freed the cradle?','A blade|A gale|A rat',0],
  'The child left in a grain cart to escape a forced coronation.','Hide the child','Post a royal escort'],
 ['A name sewn twice','The page finds two christening cloaks for one birth.',
  [9,2,'Gold thread lies over a faded name. Which layer predates the change?','New seal|Gold initials|Faded name',2],
  [6,3,'Only a left-handed scribe smudges the final letter. Whose thumb bears ink?','Right|Left|Neither',1],
  'The nurse switched the children to protect a fisher family.','Shield the family','Register both heirs'],
 ['The regent’s key','A warrant locks the nurse in the old powder tower.',
  [12,1,'Two teeth face up and a third faces down. Which key fits?','↑ ↓ ↑|↑ ↑ ↓|↓ ↓ ↑',1],
  [10,4,'One guard drinks only rain. The well was drugged. Which guard stayed awake?','The rain drinker|The well keeper|Both slept',0],
  'The jailer was ordered to release her only after the election.','Break the warrant','Bring the jailer to court'],
 ['The hollow crown','A courier offers the succession vote for sale.',
  [19,5,'Seven votes. Two forged and three bought. How many are clean?','Five|Three|Two',2],
  [17,3,'The proclamation names a judge buried last winter. Which item disproves it?','Burial roll|Crown weight|Vote tally',0],
  'The forged votes all came from the same royal seal.','Elect a steward','Restore the heir'],
 ['The silent village','A ferry returns with hot stew and no passengers.',
  [6,2,'Warm stew, cold hearth. Where was supper made?','On another boat|In the hearth|In the ice hold',0],
  [5,1,'The bell swings without a sound. Its chain is taut. What is missing?','The tower|The clapper|The chain',1],
  'Villagers fled inland after a false plague warning.','Bring them home','Secure the quay'],
 ['A lantern under water','A light repeats the distress signal beneath the pier.',
  [14,0,'The flame rises with the tide. What carries it?','A cliff|A cellar|A float',2],
  [8,2,'A mirror reverses left and right. The pilot sees a flare on her left in it. Where is the flare?','Left|Right|Behind her',1],
  'Wreckers put a hooded light on an anchored barrel.','Mark a safe channel','Set a patrol trap'],
 ['The sunken choir','Singing lures the missing boats toward the reef.',
  [15,4,'Three notes repeat high, low, middle. After two complete rounds which note begins the third?','High|Low|Middle',0],
  [11,3,'The song stops when air leaves the caves. What drives it?','A choir|A tide clock|Wind in pipes',2],
  'A bell keeper built pipes to warn of hidden shoals.','Teach the warning','License the pipes'],
 ['The last crossing','The smugglers offer one safe sailing before dawn.',
  [4,5,'A boat takes four people. Nine wait and no boat returns. How many boats?','Two|Three|Four',1],
  [6,4,'A red sail must follow the white boat and precede the black one. Which leaves last?','White|Red|Black',2],
  'The last boat carries families wanted for unpaid debts.','Forgive the debt','Trade passage for service'],
 ['The king’s poison','Only the king falls ill at a shared feast.',
  [16,0,'All shared bread and wine. The king alone kissed a ring. What should be washed?','Wine cup|Bread knife|Ring',2],
  [1,3,'The poison dissolves in fat. Which sample can retain it?','Butter|Spring water|Salt',0],
  'A guild tested a sleeping balm against the king’s skin.','Reveal the recipe','Confiscate the balm'],
 ['The false saint','A shrine charges pilgrims for a miraculous cure.',
  [9,1,'Every cured pilgrim drank before kneeling. Which step came first?','Prayer|Drinking|Offering',1],
  [14,2,'The shrine spring runs dry, yet the font fills when the mill turns. Where does the water come from?','Mill race|Rain|Spring',0],
  'The keeper moved clean water away from nearby wells.','Reopen the wells','Install a steward'],
 ['Blue fever','Apprentices wake with blue fingers after a midnight shift.',
  [3,4,'Only the hand touching the wet glaze is blue. What should the guild supply?','Boots|Masks|Gloves',2],
  [7,3,'A hot kiln sends fumes up a blocked flue. Which passage restores the draft?','Cellar drain|Roof vent|Well shaft',1],
  'The guild hid the cause to avoid losing a royal order.','Close the kiln','Fund a safer flue'],
 ['The garden trial','The antidote will flower only once this year.',
  [5,5,'The buds open one hour before sunrise. Sunrise is at six. When do you cut?','Five|Six|Seven',0],
  [16,4,'The healer needs two petals per dose. Twelve petals give how many?','Four|Eight|Six',2],
  'The palace wants every dose for its riders.','Send doses to wards','Immunize patrols'],
 ['Winter hunger','Bread prices triple while the granary looks full.',
  [13,1,'Each sack should weigh ten. A sealed row of five weighs thirty. How much is missing?','Ten|Twenty|Thirty',1],
  [0,2,'Dust coats everything except one wheel. Which cart moved?','Clean wheel|Dusty wheel|Broken axle',0],
  'A mill owner substituted husks for the winter seed.','Share the hidden grain','Seize the mill'],
 ['The hollow loaf','A child finds a rolled note inside a loaf.',
  [4,3,'The paper is unburned and the crust slit. When was the note added?','Before kneading|In the oven|After baking',2],
  [10,0,'Two loaves bear ash marks and one a blue cord. The recipient cannot see. Which sign can they feel?','Ash|Cord|Ink',1],
  'The notes contain the names of unpaid field hands.','Pay the workers','Audit the owner'],
 ['A bridge of salt','A tax collector claims the salt vanished on the road.',
  [2,2,'Salt dissolves in water. Which container keeps it dry?','Sealed crock|Open sieve|Wet cloth',0],
  [7,4,'Four toll posts each take a quarter of the original load. How much arrives?','Half|Quarter|Nothing',2],
  'Each keeper believed they held the only toll charter.','Abolish the toll','Issue one shared pass'],
 ['The red oven','The last bakery in the quarter catches fire.',
  [3,5,'The fire ran against the wind along a shining trail. What spread it?','Rain|Lamp oil|Flour sacks',1],
  [17,3,'Three oven keys were issued. Two were melted and returned. How many remain?','One|Two|Three',0],
  'The stoker burned the ledger that tied families to the mill.','Free the debtors','Rebuild public ovens'],
 ['The burning library','Someone locks the archive before lighting the west wing.',
  [8,0,'Smoke curls east. Which wing is upwind?','North|East|West',2],
  [9,1,'A ledger has heat damage only along its spine. Which part faced the fire?','Binding|Page edges|Bookmark',0],
  'A binder hid the last survey inside a prayer book.','Copy the maps','Seal the originals'],
 ['The vanishing parish','Yesterday a road was erased from every temple map.',
  [15,2,'A shadow points west at dawn. In which direction is the light?','West|East|North',1],
  [11,4,'The route runs through a wall raised last spring. When was the map accurate?','Today|After spring|Before the wall',2],
  'The missing road led to a sanctuary for deserters.','Save the sanctuary','Recognize a border post'],
 ['Black rain','Ink stains fall on the market each morning.',
  [1,3,'The first mark is a backward letter pressed flat. Which tool made it?','Printing block|Quill|Reed flute',0],
  [12,0,'The paper is dry except for the letters. Which material was still wet?','Wall plaster|Ink|Roof tile',1],
  'A printer used an aqueduct to distribute forbidden verses.','Publish the poems','Appoint a chronicler'],
 ['A treaty of ash','Two copies of a treaty give opposite orders.',
  [19,5,'One copy mentions the fire, the other predates it. Which is newer?','Both equal|No mention|Names the fire',2],
  [8,4,'The official wax has three rings. Which impression is genuine?','Two rings|Three rings|Four rings',1],
  'A royal clerk added a clause giving the library to the army.','Return the books','Open a royal archive'],
 ['The beast beneath','The paving stones tremble under the west wall.',
  [7,1,'The tremors stop at every shift change. What is the likely source?','Work crews|Thunder|A tide',0],
  [18,2,'Six pulses then a pause. Three cycles leave how many pulses?','Nine|Twelve|Eighteen',2],
  'Miners are opening a passage under the garrison.','Evacuate the homes','Fortify the tunnel'],
 ['A captain without boots','A patrol returns with orders but no captain.',
  [10,4,'Deep prints turn shallow after a pack was dropped. Which prints lead away?','Deep|Shallow|Neither',1],
  [13,3,'The horse ran east, leaving its rider behind. Which way retraces its path?','West|North|East',0],
  'The captain found a camp of conscripted children and stayed behind.','Hide the camp','Dismiss the recruiter'],
 ['Snow on the drums','A false attack signal empties the pass.',
  [2,0,'A drum sounds twice per patrol. Eight beats mark how many patrols?','Two|Three|Four',2],
  [15,4,'A snow-covered skin cannot ring. Which drum sounded?','Buried|Sheltered|Frozen',1],
  'Scouts copied the signal to escort a refugee caravan.','Open a refuge','Register the caravan'],
 ['The gate at dawn','At sunrise the besiegers offer a truce.',
  [17,5,'A white flag followed a red one. The truce is the last signal. Which color means peace?','White|Red|Black',0],
  [12,5,'The writ needs a scout, captain and mason. Two have signed. How many signatures remain?','Three|One|Two',2],
  'The enemy commander will withdraw if the valley is left unarmed.','Raise a peace council','Hold the fort']
];

// At the end of each circle, reconstruct a scene from four illustrated exhibits.
const hearings189=[
 ['The succession','The cradle left before the cloak changed. The prison key came after the cloak. The ballot came last.',[['brassKey','Key'],['quest','Ballot'],['heart','Cradle'],['helm','Cloak']],[2,3,0,1]],
 ['The coast signal','End at the bell. Light the buoy immediately before the rescue. Sound the pipes first.',[['fire','Buoy'],['map','Rescue'],['gem','Bell'],['wood','Pipes']],[3,0,1,2]],
 ['The antidote','Cool ash before adding water. Grind the petals just before adding them to the water.',[['potion','Water'],['heart','Mix'],['food','Grind'],['fire','Cool']],[3,0,2,1]],
 ['Winter accounts','Bread follows flour. Seed comes before grain. The mill accepts only grain.',[['wood','Seed'],['food','Bread'],['gold','Grain'],['stone','Flour']],[0,2,3,1]],
 ['The forged charter','The print came after the map. The ashes followed the print. The treaty came after the fire.',[['fire','Ashes'],['map','Map'],['quest','Treaty'],['ink','Print']],[1,3,0,2]],
 ['The ceasefire','A drum recalled the scout. The scout raised the flag. Only then did the gate open.',[['build','Gate'],['shield','Scout'],['steel','Drum'],['crown','Flag']],[2,1,3,0]]
];
function courtNeeded189(f){return f.id%4===3&&f.proof&&f.heard!==4}
function present189(s,id,exhibit){
 const f=archive189(s,id),heard=f?.heard||0;
 if(s.journey||!f||f.verdict||!courtNeeded189(f)||hearings189[id>>2][3][heard]!==exhibit)return false;
 f.heard=heard+1;
 return true;
}
function trial189(f,act,miss){
 const [title,clue,marks,order]=hearings189[f.id>>2],at=f.heard||0;
 const seen=order.slice(0,at);
 const record=marks.map((_,i)=>'<span>'+(i<at?glyph(marks[seen[i]][0])+marks[seen[i]][1]:i+1)+'</span>').join('');
 const options=marks.map(([pic,name],n)=>seen.includes(n)?'':act('hear-'+f.id+'-'+n,glyph(pic)+name)).join('');
 return '<strong>'+title+' · '+at+'/4</strong><p>'+clue+'</p><div class="proof189">'+record+'</div><div class="exhibit189">'+options+'</div>'+(miss?'<small role="status">Out of order · Check the testimony</small>':'');
}
const archive189=(s,i)=>s.cases189?.files.find(f=>f.id===i);
function validTales189(s){
 const v=s.cases189;
 if(v===undefined)return true;
 if(!v||!Array.isArray(v.files)||!v.files.length||v.files.length>24)return false;
 const done=new Set(),all=new Set();
 for(const f of v.files){
  if(!f||!Number.isInteger(f.id)||f.id<0||!cases189[f.id]||all.has(f.id)||f.id%4&&!done.has(f.id-1))return false;
  if(![0,1,2].includes(f.route)||![0,1,2].includes(f.verdict)||typeof f.proof!=='boolean'||typeof f.miss!=='boolean')return false;
  if(f.heard!==undefined&&(!f.proof||f.id%4!==3||![1,2,3,4].includes(f.heard))||f.verdict&&courtNeeded189(f))return false;
  if(!f.route&&f.proof||!f.proof&&f.verdict)return false;
  all.add(f.id);if(f.verdict)done.add(f.id);
 }
 return all.has(v.focus);
}
function legacyVotes189(s){
 const votes=[0,0,0,0];
 for(const f of s.cases189?.files||[])if(f.verdict)votes[(Math.floor(f.id/4)%2)*2+f.verdict-1]+=f.id%4===3?3:1;
 return votes;
}
function circleEnding189(s,d){
 const files=s.cases189?.files.filter(f=>Math.floor(f.id/4)===d&&f.verdict);
 if(files?.length!==4)return '';
 // The final ruling breaks a two-two tie.
 return circles189[d][files.reduce((n,f)=>n+(f.verdict===1?1:-1),0)+(files[3].verdict===1?.5:-.5)>0?5:6];
}
function taleEnding189(s){
 const districts=circles189.map((_,i)=>circleEnding189(s,i)).filter(Boolean);
 if(!districts.length)return '';
 const popular=districts.filter(t=>circles189.some(c=>c[5]===t)).length;
 const title=districts.length===6?(popular===3?'The divided seal':popular>3?'Charter of the commons':'Court of the six keys'):'District legacies';
 return '<details class="epilogue189"><summary>'+icon('quest')+title+' · '+districts.length+'/6</summary>'+districts.map(t=>'<small>'+t+'</small>').join('')+'</details>';
}
function witness189(id,offset){
 const d=Math.floor(id/4),k=(id%4+offset)%5,n=d*5+k;
 return {n,label:circles189[d][4].split('|')[k]};
}
function patron189(s,n){
 let score=0;
 for(const f of s.cases189?.files||[]){
  if(f.route&&witness189(f.id,f.route-1).n===n)score++;
  if(f.verdict&&witness189(f.id,f.verdict+1).n===n)score++;
 }
 return score;
}
function test189(s,f,j=null){
 const active=cases189[f.id][1+f.route],i=active[0],type=active[1],region=regions23[i].name;
 const prior=f.id%4&&archive189(s,f.id-1)?.verdict,rank=Math.floor((f.id%4)/2);
 const chart=prior===1?20:25,foes=prior===2?1:2;
 const targets=[
  ['Chart '+(chart+10*rank)+'%',()=>exploration(j)>=chart+10*rank],
  ['Defeat '+(foes+rank)+' foes',()=>j.kills>=foes+rank],
  ['Advance local goal · '+(1+rank)+'/3',()=>j.found>=1+rank],
  ['Chart '+chart+'% + defeat '+foes,()=>exploration(j)>=chart&&j.kills>=foes],
  ['Advance local goal · 2/3 + chart '+chart+'%',()=>j.found>=2&&exploration(j)>=chart],
  ['Defeat the warden',()=>j.cleared]
 ];
 const [title,check]=targets[type],risk=rank+1+(f.miss?1:0);
 const correct=!!j&&j.expanse===i&&!j.under43&&!j.deep6?.below&&j.wild==='expanse';
 const tierOK=correct&&j.tier>=risk;
 return {i,region,risk,title,correct,tierOK,met:!!(tierOK&&check()),key:'land:'+i};
}
function focusCase189(s){
 const list=s.cases189?.files;
 return list?.find(f=>f.id===s.cases189.focus&&!f.verdict)||list?.find(f=>!f.verdict);
}
function allLeads1810(s){
 const focus=focusCase189(s);
 if(!focus)return [];
 return [focus,...s.cases189.files.filter(f=>!f.verdict&&f!==focus)].map(f=>taleGuide189(s,f));
}
function taleGuide189(s,f=focusCase189(s)){
 if(!f)return null;
 const field=f.route&&!f.proof?test189(s,f):null;
 return {key:'mystery189'+(focusCase189(s)===f?'':'_'+f.id),task:field?field.title:f.proof?'Verdict':'Choose a lead',title:cases189[f.id][0],areas:field?[field.key]:[],where:field?field.region+' · Risk '+field.risk+'+':'World › Quests › Side quests › Witnesses',tool:field?'':'tales',progress:f.proof?'2/3':f.route?'1/3':'0/3',pic:'quest',minRisk:field?.risk||0};
}
function leads189(s,key){
 return (s.cases189?.files||[]).filter(f=>f.route&&!f.proof&&test189(s,f).key===key);
}
function talePreview189(s,key){
 return leads189(s,key).map(f=>{
  const {risk,title}=test189(s,f),blocked=atlas23.under43||atlas23.tier<risk;
  return '<div class="hint189'+(blocked?' warn':'')+'">'+icon('quest')+'<div>'+cases189[f.id][0]+'<small>'+(blocked?'No credit · Surface risk '+risk+'+':title+' · Return alive')+'</small></div></div>';
 }).join('');
}
function witnessHint189(s,j){
 if(!s.cases189?.files.length||j.under43||j.deep6?.below)return '';
 const f=focusCase189(s);
 if(!f?.route||f.proof||cases189[f.id][1+f.route][0]!==j.expanse)return '';
 const h=test189(s,f,j);
 if(!h.tierOK)return 'Case · Risk '+h.risk+'+ needed';
 if(h.met)return 'Evidence · Return alive';
 return 'Case · '+h.title.replace('Advance local goal','Sites').replace('Defeat the warden','Warden').replace(' + defeat ',' + foes ');
}
function taleField189(s,j){
 return leads189(s,'land:'+j.expanse).map(f=>{
  const h=test189(s,f,j);
  return '<div class="hint189'+(h.tierOK?'':' warn')+'">'+icon('quest')+'<div>'+cases189[f.id][0]+'<small>'+(!h.tierOK?'Surface risk '+h.risk+'+':h.met?'✓ Evidence · Return alive':h.title)+'</small></div></div>';
 }).join('');
}
function returnTales189(s,j,fell){
 if(!j||fell||j.hp<=0||j.road||j.expanse==null||!s.cases189)return '';
 return leads189(s,'land:'+j.expanse).map(f=>{
  const h=test189(s,f,j);
  if(!h.met)return '<p>'+cases189[f.id][0]+' · '+(h.tierOK?h.title:'Surface risk '+h.risk+'+')+'</p>';
  f.proof=true;s.cases189.focus=f.id;
  return '<p>✓ '+cases189[f.id][0]+' · 2/3 · Verdict in Side quests › Witnesses</p>';
 }).join('');
}
function file189(s,id){
 if(s.journey||!Number.isInteger(id)||!cases189[id]||id%4&&!archive189(s,id-1)?.verdict)return;
 const v=s.cases189??={files:[],focus:id};
 let f=archive189(s,id);
 if(!f){f={id,route:0,proof:false,verdict:0,miss:false};v.files.push(f)}
 v.focus=id;
 return f;
}
function reason189(s,id,route,answer){
 const f=archive189(s,id);
 if(s.journey||!f||f.route||![1,2].includes(route)||![0,1,2].includes(answer))return false;
 const right=cases189[id][1+route][4]===answer;
 if(!right){
  if(!patron189(s,witness189(id,route-1).n))f.miss=true;
  return false;
 }
 f.route=route;
 return true;
}
function payCase189(s,id,verdict){
 const f=archive189(s,id);
 if(!f||!f.proof||f.verdict||courtNeeded189(f)||s.journey||![1,2].includes(verdict))return false;
 const {i}=test189(s,f);
 f.verdict=verdict;
 s.xp+=65+15*(id%4);
 s[verdict===1?'food':'stone']+=6+id%4;
 s.gold+=4+(id%4);
 if(typeof affectRealmCase189==='function')affectRealmCase189(s,i,verdict);
 recordDeed(s,cases189[id][0]+' · '+cases189[id][4+verdict]);
 return true;
}

function faces189(id,offset,s){
 const {n,label}=witness189(id,offset),score=patron189(s,n);
 const shade=['#ba7646','#f4c18d','#8c4938','#ecc28f','#dc8955'][(n*3+Math.floor(n/5))%5];
 const hair=['#49302a','#9f4a30','#42302d','#e8ddd0','#dba560','#352535'][n%6];
 const job=n%5;
 const hat=[
  '<path d="M7 25 Q2 6 27 5 Q48 7 40 27 L34 18 Q23 12 14 20L8 31Z"/>',
  '<path d="M8 22L11 9Q29 1 42 14L35 19Z"/><path d="M7 22h35" stroke="#ffde93" stroke-width="3"/>',
  '<path d="M3 24Q23 -10 45 24L41 43L34 30L36 19Q21 11 11 21L14 43Z"/>',
  '<path d="M10 23Q4 14 11 12Q9 5 19 7Q28 0 34 10Q47 13 39 23L31 16Q21 21 11 19Z"/>',
  '<path d="M9 25L7 9L16 14L25 4L32 13L40 9L37 23Q24 14 9 25Z"/>'
 ][job];
 const art='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#17313a" stroke="#ccab74"/><path fill="var(--ochre)" d="M8 41Q24 26 40 41Q24 53 8 41Z"/><path fill="'+shade+'" d="M11 20Q14 2 35 14L37 28Q34 39 24 39Q12 38 11 20Z"/><g fill="'+hair+'">'+hat+([3,4,6,8,11,15,18,21,23,26,29].includes(n)?'<path d="M13 30L24 35L35 29L32 39L23 43L15 38Z"/>':'')+'</g><path d="M16 25h4m7 0h4" stroke="#2b2127" stroke-width="2.6"/><path d="M21 31q3 3 7 0" stroke="#733024" fill="none"/></svg>';
 const [name,trade]=label.split(' · ');
 return '<span class="face189">'+art+'<span><strong>'+name+(score?' ♥'+score:'')+'</strong><small>'+trade+'</small></span></span>';
}
function stamp189(d,id){
 const back=[
  'M40 92V42H55V32H65V42H80V70H94V26L110 7L126 26V55H137V24H145V34H155V24H164V70H182V40L195 20L208 42V58H224V37H253V90Z',
  'M35 77h237l-32 17H57ZM100 74L152 4v70ZM159 72V9l65 63ZM232 70V30l34 40Z',
  'M137 96q-11-33-72-27Q98 89 134 89Q72 53 85 25Q120 27 140 71L143 11l8-8 8 14-9 56Q164 22 207 15Q208 45 151 85Q192 54 236 64Q215 93 147 92Z',
  'M137 88V31h26v57ZM120 20L140 6L152 39L203 20L217 38L162 46L180 83H155L145 53L92 74L83 58L135 44ZM38 89V65L73 42L104 65V90ZM203 87V68L236 44L267 68V87Z',
  'M24 91V53L68 20L104 52H115V25L146 6L179 29V68L230 38L279 67V91H211V60H197V91H159V42H143V91H74V56H59V91Z',
  'M20 94V25H36V39H57V20H72V55H102V43H128V52H150V28H166V39H182V20H198V69H225V35H241V48H265V36H277V95H189V65H162V95Z'
 ][d];
 const x=58+id%4*60;
 return '<svg class="stamp189" viewBox="0 0 300 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="92" fill="var(--dusk)"/><circle cx="'+x+'" cy="38" r="30" fill="var(--ochre)"/><path fill="#ecd29e" opacity=".34" d="M0 46L42 14L70 41L138 25L169 56L238 32L290 50L300 33V94H0Z"/><path fill="#231e2c" d="'+back+'"/><path fill="#100f1b" d="M0 74Q56 69 144 88Q222 69 300 74V99H0Z"/><g fill="#ffebbe"><circle cx="28" cy="8" r="1.5"/><circle cx="189" cy="19" r="1"/><circle cx="248" cy="14" r="1.8"/><circle cx="80" cy="31" r="1.5"/><circle cx="260" cy="7" r="1"/></g></svg>';
}
const paint189=d=>'style="--ochre:'+circles189[d][2]+';--dusk:'+circles189[d][3]+'"';
const tally189=s=>s.cases189?.files.filter(f=>f.verdict).length||0;
function entryTales189(s){
 const f=focusCase189(s);
 return row('tales189:board','quest','Witnesses · '+tally189(s)+'/24',f?cases189[f.id][0]+' · '+taleGuide189(s).progress:'Six linked investigations');
}
function showCircles189(){
 const s=state;
 const body=circles189.map(([name],d)=>{
  const start=d*4,extra=circleEnding189(s,d);
  const first=cases189.findIndex((_,i)=>i>=start&&i<start+4&&!archive189(s,i)?.verdict);
  const id=first<0?start+3:first,idx=id-start;
  const f=archive189(s,id);
  const dots=[0,1,2,3].map(i=>'<i class="'+(i<idx||extra?'sealed':i===idx?'new':'')+'"></i>').join('');
  const next=extra||cases189[id][0];
  return '<button class="tile189" '+paint189(d)+' data-do="tales189:read-'+id+'">'+stamp189(d,id)+'<span><small>'+name+'</small><strong>'+next+'</strong><span class="trail189">'+dots+(f&&!extra?'<b>'+(f.proof?'Verdict':f.route?test189(s,f).region:'Question')+'</b>':'')+'</span></span></button>';
 }).join('');
 panel('Witnesses · '+tally189(s)+'/24','quest','<section class="cases189 caseGrid189">'+body+'</section>'+taleEnding189(s),false);
}
function viewTale189(id,pick=0,miss=false,confirm=0){
 const s=state,f=archive189(s,id),[title,opening]=cases189[id],d=Math.floor(id/4),c=circles189[d],part=id%4;
 const act=(k,inner,cls='')=>'<button class="'+cls+'" data-do="tales189:'+k+'">'+inner+'</button>';
 const strip=Array.from({length:4},(_,k)=>{
  const n=4*d+k;
  return archive189(s,n)?act('read-'+n,n===id?'●':'✓',n===id?'here':''):'<span>'+(k+1)+'</span>';
 }).join('');
 const head='<div class="vol189">'+act('board','‹ Cases')+'<div>'+strip+'</div></div>';
 const opener=stamp189(d,id)+'<div class="line189"><small>'+c[0]+' · '+(part+1)+'/4</small><h3>'+title+'</h3></div>';
 const past=part?archive189(s,id-1):null;
 const memory=past?'<div class="memory189">'+icon('quest')+'<span>'+cases189[id-1][4+past.verdict]+' · '+(past.verdict===1?'Local maps':'Patrol help')+'</span></div>':'';
 let body='';
 if(courtNeeded189(f)){
  body=trial189(f,act,miss);
 }else if(f.proof){
  const gift=v=>icon(v===1?'food':'stone')+'+'+(6+part)+' · '+(v===1?'Trust':'Defense');
  const message=cases189[id][4],where=test189(s,f).region;
  body='<p>'+message+'</p>';
  if(!f.verdict){
   body+='<small>'+where+' · '+(confirm?'Final choice':'Who gets your verdict?')+'</small>';
   for(const v of [1,2]){
    if(confirm&&confirm!==v)continue;
    const what=cases189[id][4+v];
    body+=act((confirm?'verdict-':'judge-')+id+'-'+v,faces189(id,v+1,s)+'<span>'+(confirm?'Confirm · ':'')+what+'<small>'+gift(v)+'</small></span>','person189');
   }
   if(confirm)body+=act('read-'+id,'Reconsider','all189');
  }else{
   const verdict=f.verdict,ending=circleEnding189(s,d);
   body+='<div class="memory189">'+icon('quest')+'✓ '+cases189[id][4+verdict]+'</div><p>'+where+' · '+gift(verdict)+'<br>+'+(65+15*part)+' XP · '+icon('gold')+'+'+(4+part)+' · 1 Saga seal</p>';
   if(part===3)body+='<strong>'+ending+'</strong>';
   else body+=act('read-'+(id+1),'Next · '+cases189[id+1][0]+' ›','all189');
   body+=act('board','All cases','all189');
  }
 }else if(f.route){
  const h=test189(s,f);
  body+='<p>'+opening+'</p>'+faces189(id,f.route-1,s)+'<div class="route189"><strong>'+icon('map')+'Frontiers · '+h.region+'</strong><small>Surface · Risk '+h.risk+'+</small><p>'+h.title+'</p>'+icon('keep')+'Return alive</div>'+memory+
   '<small>Verdict in World › Quests › Side quests › Witnesses</small>';
 }else if(pick){
  const [, ,clue,answers]=cases189[id][1+pick];
  body+=faces189(id,pick-1,s)+'<p>'+clue+'</p>';
  if(miss)body+='<small role="status">'+(f.miss?'Trail cold · +1 risk. Try again.':'Trusted witness · Free retry')+'</small>';
  body+='<div class="answers189">'+answers.split('|').map((a,n)=>act('solve-'+id+'-'+pick+'-'+n,a)).join('')+'</div>'+act('read-'+id,'‹ Other witness','all189');
 }else{
  body+='<p>'+opening+'</p><small>Choose one lead</small>';
  for(const route of [1,2]){
   const h=test189(s,{...f,route});
   body+=act('pick-'+id+'-'+route,faces189(id,route-1,s)+'<span>'+h.region+'<small>'+h.title+' · Risk '+h.risk+'+</small></span>','person189');
  }
  body+=memory;
 }
 panel('Witnesses','quest','<section class="cases189 dossier189" '+paint189(d)+'>'+head+opener+'<div class="paper189">'+body+'</div></section>',false);
}
function talesAction189(arg){
 const s=state;
 if(s.journey||modal.hidden||!/^([a-z]+)(-\d+){0,3}$/.test(arg)||!modal.querySelector('[data-do="tales189:'+arg+'"]'))return;
 const [op,a,b,c]=arg.split('-'),id=+a,route=+b;
 if(op==='board')return showCircles189();
 if(!cases189[id])return;
 if(op==='read'){
  if(!file189(s,id))return;
  save();screen();return viewTale189(id);
 }
 const f=archive189(s,id);
 if(!f||s.cases189.focus!==id)return;
 if(op==='pick'&&!f.route)return viewTale189(id,route);
 if(op==='solve'&&!f.route){
  const solved=reason189(s,id,route,+c);
  // Closing a solved lead should reveal its marker without changing the primary quest.
  if(solved&&worldReturn)Object.assign(worldReturn,{mode:'lands',filter175:'active',focus175:'mystery189',selection:null,under43:false,scale:1,offset:[0,0]});
  save();screen();return viewTale189(id,solved?0:route,!solved);
 }
 if(op==='hear'&&courtNeeded189(f)){
  const ok=present189(s,id,route);
  if(ok)save();
  return viewTale189(id,0,!ok);
 }
 if(op==='judge'&&f.proof&&!f.verdict)return viewTale189(id,0,false,route);
 if(op==='verdict'&&payCase189(s,id,route)){
  save();screen();viewTale189(id);soundCue('gear');
 }
}
