'use strict';
// The flood displaced twelve communities. Every chapter names a concrete object
// in dispute. The verdict determines who brings a permanent benefit home.
const sagaBooks=[
 ['Gloamwood','The walking orchard','Una','the forester','The Ash Hart',0,'Track marks open a hidden way to the grove.',
 'Restore the timber road','Leave a refuge for the herd',
 'Pitch in the flood|A deer at the granary|The rafts return|Trees under warrant|The root court|A bridge of antlers|The empty nursery|The hart at dawn',
 'Pitch on the drowned rafters came from a single orchard.|Follow the doe carrying a strip of the missing ferryman’s coat.|Empty rafts climb the river. Find who is towing them.|Recover the warrant that lets the guard fell living trees.|An old charcoal burner saw the royal seal change hands.|Trace the crossing that appears only at first light.|Someone moved every sapling into the flood tunnel.|Drive the wounded hart from the sluice. Decide whose road this becomes.',
 'A broken snare|Fallow’s collar|The charcoal bed|An alder flute|An axeman’s grave|Three pockets of seed|The blind fawn|A door of bark',
 'Coppice lanes|Raised granary|Orchard hospice|Hart reserve',
 'Foxfire|Briar|Widow oak|Ash ford|Fallow|Blackthorn|Charcoal|Tall pine|Green rift|Hollow hill'],
 ['Windward Reach','The salt petition','Neris','the pilot','Admiral Brine',1,'Storm surge leaves spike beds beside the safe channels.',
 'Build a public ferry','Grant passage to privateers',
 'Barrels of rain|The unlit buoy|Oars in the reeds|A manifest in wax|Salt petition|Three empty hammocks|The sixth beacon|Admiral of driftwood',
 'Fresh water washes up inside royal barrels. Find the ship.|Rekindle the buoy that guides the night fleet.|Hidden oars prove that the wreck had survivors.|Free the cargo list from its block of wax.|Families demand the harbor keys. Bring the clerk home.|Cross the drowned barracks to the deserters’ berth.|Locate the light that lured the relief fleet onto the reef.|Break the blockade and give the sea road a keeper.',
 'Brass compass|A drowned flag|The cabin boy|Neris’s ledger|A skiff of bones|The privateer’s knot|The lighthouse cat|One last crossing',
 'Storm sirens|Net houses|Ferry landing|Pilots’ school',
 'Red buoy|Gull rock|Shark fin|Tidal cut|Shale bank|Seal skerry|Starboard|White mast|Old tide|Lime quay'],
 ['Saffron Wastes','The missing hour','Sahir','the well digger','The Noon Eater',1,'Mirages hide the next gate until a chart is read.',
 'Open the wells','Trust the sun guild',
 'Glass rain|A sunless camp|The buried bell|Caravan of shadows|The cold kiln|Witness in brass|The noon machine|Hour of reckoning',
 'Collect the cooled glass that fell on the caravan.|Search a camp whose sundial casts two shadows.|The missing bell rings beneath an abandoned well.|Find the surveyors before they follow a false sunset.|Trace the stolen fuel to an underground glassworks.|A brass figure remembers the hours erased by the machine.|Turn the mirrors away from the wells before the water boils.|End the long noon. Choose who will keep the water flowing.',
 'A spare shadow|Dates for a widow|The dry rope|Glass compass|Tin salve|The midnight market|A mason’s flask|Sahir’s first well',
 'Cisterns|Canal locks|Glassworks|Open observatory',
 'Amber dune|Salt pan|Sundial|Shifting step|Scarab|Lion gate|Glass reed|Black glass|Twin moons|Oasis'],
 ['Frostmere','The thaw below','Edda','the ice mason','The Winter Bride',2,'A hot camp restores a quarter of your strength.',
 'Keep the spring free','Seal the frozen passes',
 'Milk blue ice|Fish in the chapel|Winter guest|The third thaw|Missing chisels|A wedding song|Under the choir|Vows in white',
 'Touch the blue ice where the pass first cracked.|Silver fish swim in the nave. Find the broken culvert.|Bring out the rider imprisoned in the salt house.|Ice melts from below. Send the millers a warning.|Follow stolen chisels to the glacier steps.|A song shakes the ceiling loose. Track its source.|Close the hot vent beneath the wedding hall.|Free the bride from the glacier. Decide what to do with the spring.',
 'Mittens for two|A white bell|The frozen mill|The chisel notch|Bluefire|Mason’s daughter|Icebound letters|A cup of steam',
 'Smoke shelters|Hot baths|Stone culvert|Glacier stair',
 'White bear|North pool|Blue tongue|Moraine|Frost gate|Glacier|Snow arch|Snowbird|Slate ice|Ice rose'],
 ['Emberfall','A debt of sparks','Cair','the founder','The Iron Widow',3,'The foundry guard wears counter armor.',
 'Return the furnace to laborers','Reopen the crown mint',
 'The weight of ash|Coal in the cradle|Strike bell|The debt pit|The lost mold|Smoke signatures|A coin with two faces|Heart of the furnace',
 'The relief wagons carry ash instead of coin. Weigh the loads.|Rescue families sleeping beside the abandoned furnace.|Find the bell that called an entire shift into hiding.|Destroy the tablets that bind children to the pit.|Retrieve the mold for the new relief coins.|Follow the smiths’ smoke signals beneath the caldera.|Recover a coin bearing both the king and his supposed killer.|Shatter the widow’s armor and settle the foundry debt.',
 'A hearth stone|Tin soldier|Coal ration|The bent tongs|A salt brand|Apprentice letter|Copper ribbon|The final pour',
 'Ash sluice|Night school|Great bellows|Relief mint',
 'Red slag|Cinder|Boiler|Coal face|Steam cut|Ash beach|Blast doors|Basalt|Widow mine|Brass hatch'],
 ['The Sunken March','Paper crowns','Vey','the notary','The Reed King',0,'A second sentry protects the flooded strongroom.',
 'Seat the village speakers','Restore the marsh court',
 'Under the ink|Crown of reeds|The floating jail|Three drowned votes|The false levee|A paper army|The hanging bench|Trial by water',
 'Recover the census before water washes away the ink.|A child claims the title of king. Trace the maker of the crown.|Open the prison barge before it drifts into the spillway.|Find three village seals hidden in a coffin.|Break the dam that floods only the tenants’ fields.|The army exists only on paper. Bring the paymaster to court.|Collect testimony from the high branches of the gallows tree.|Unmask the king. Decide who speaks for the marsh.',
 'A dry inkwell|The wooden key|Boatman’s name|A wax duck|A deed in bark|The court leech|Wetland almanac|Three signatures',
 'Raised paths|Flood school|Public registry|Floating court',
 'Reed bed|Mire|Frog mouth|Water oak|Bog bell|Black pool|Rush roof|Mud step|Willow|High raft'],
 ['Whispering Peaks','Mountains that speak','Tala','the courier','The Hollow Giant',2,'Ridge scouts strike from farther away.',
 'Free the couriers','Garrison the pass',
 'The wrong echo|A ladder of rope|The border post|Letters never sent|Camp of bells|A broken horn|The cloud stair|A giant’s breath',
 'Hear why a retreat signal came back as an attack.|Climb to the watchmen stranded above the clouds.|Check the border cairns moved by the last avalanche.|Deliver the peace offer hidden inside a boot.|Search the tents of the silent bell makers.|Fit the two pieces of the command horn together.|Find the wind tunnel that carries forged commands.|Silence the giant and choose who controls the road.',
 'Blue feather|A worn boot|Rope for a brother|The postman’s cup|Cloud map|Bell clapper|An unsent promise|The lost harness',
 'Ropeway|Courier stable|Cloud towers|Cliff road',
 'Sun ridge|Goat trail|Stone horn|Grey crag|Cloud well|Storm edge|Peak camp|Sky stair|Eagle rest|Wind door'],
 ['The Hollow Kingdom','The gears of mercy','Pell','the lamplighter','The Last Engineer',3,'A working lock guards every deep vault.',
 'Turn the engines to drainage','Forge machines of defense',
 'A hundred lamps|Coal stars|The lift cage|The black river|Noon whistle|The drowned engine|Eight teeth|The final shift',
 'Find why the mine lamps shine when no miners remain.|Track the luminous coal to a hidden service shaft.|Raise the cage carrying the last maintenance crew.|Trace the river flowing from a sealed wall.|Follow the whistle that calls the dead to work.|Drain the chamber below the main wheel.|Set the broken teeth into the reversing gear.|Stop the engineer’s endless shift. Choose a new use for the pumps.',
 'The borrowed wick|A coal canary|Lost brass lens|The blue lantern|A black pearl|Safety rope|The sleeper’s watch|The first flame',
 'Lift tower|Lamp gallery|Deep drains|Machine hall',
 'Oil well|Brass lift|Night mill|Coal chute|Pump room|Glow cave|Dead shaft|Chain pit|Gear vault|Deep lock'],
 ['Thornwild','Honey and venom','Iri','the beekeeper','The Thousand Wings',0,'Thorn traps strike harder. Enter the camp for shelter.',
 'Seed the wild gardens','Make venom for the archers',
 'Bitter honey|A silent hive|Under the bark|The thorn child|Smoke over petals|Harvest of teeth|The last queen|The singing swarm',
 'Test the honey that felled the road wardens.|Find the empty hives along the royal boundary.|Pull iron stingers from the orchard trees.|Escort a child immune to the thorn fever.|Move the smoke pots out of the bees’ path.|Find the hunters collecting venom at sunrise.|Save the queen from the collectors’ glasshouse.|Calm the swarm and choose a place for the hives.',
 'Iri’s gloves|Wax wings|A wooden queen|Fever tea|Honeycomb|A veil of silk|The shy gardener|One sweet jar',
 'Nursery beds|Herbal ward|Apiary|Seed bank',
 'Thorn nest|Hive mouth|Orchid|Fern hill|Briar den|Sap pond|Needle|Rose gate|Pollen|Wax burrow'],
 ['The Shattered Isles','A fleet of strangers','Koa','the shipwright','The Pearl Corsair',1,'Chart every channel to uncover the harbor.',
 'Join the free islands','Bind the captains by charter',
 'A shore in motion|Red sail|The wreckers’ feast|A hundred keels|Stolen wind|An island’s price|The hidden fleet|The broken pearl',
 'Recover a map whose islands move between tides.|Follow the red sail through the shoals.|Rescue a navigator sold to the reef bandits.|Discover why every village is hiding a ship.|Break the embargo on sailcloth.|Return the governor’s ransom to the islanders.|Lead the hidden fleet into open water.|Take the corsair’s pearl. Write the law of the straits.',
 'Boat nails|A whale rib|Rudder wood|The white sail|Tide marks|A captain’s flute|Reef glass|The keel blessing',
 'Boat slips|Beacon line|Breakwater|Trade fleet',
 'Red reef|Gannet|Hull grave|Coral head|Shallow cut|Whale road|Driftwood|Pirate|Black sail|Turtle bay'],
 ['Ashen Dominion','The unwritten peace','Ruan','the deserter','The Red Marshal',3,'Two guards defend the marshal’s standard.',
 'Offer sanctuary','Hold the frontier',
 'Smoke on the border|Spades and swords|The fourth column|The paper shield|A truce of birds|Chains of command|A flag at dusk|The marshal’s table',
 'Read the warning fires set by the enemy scouts.|Find the field where soldiers buried their swords.|Bring the unlisted regiment out of the valley.|Recover the surrender order that never reached the front.|Release the messenger birds before the archers arrive.|Cut the chains that bind soldiers to the siege train.|Raise a truce flag on the highest tower.|Confront the marshal. Decide what to do with the defeated.',
 'A red sash|Empty scabbard|Bread for twelve|A shield of elm|The guard dog|A missing arm|The hidden letter|A civilian name',
 'Field hospital|Signal post|Relief depot|Peace hall',
 'West wall|Iron road|Siege trench|Red fort|Gatehouse|War camp|Ash canal|High post|Broken wheel|White flag'],
 ['The Veiled Crown','Where the river ends','Mara','the archivist','The Crownless Regent',3,'The final gate tests both memory and steel.',
 'Entrust the bells to every town','Keep one guardian of the bells',
 'The first flood|The empty throne|The king’s debt|An archive of names|The thirteenth seal|The valley below|Three silent bells|Where the river ends',
 'Follow the royal survey to the original breach.|Find the witness who saw the king leave on foot.|Retrieve the contract that traded the valley for peace.|Read the names of every family erased from the roll.|Locate the hidden seal that directs the river.|Choose a safe channel for the next great flood.|Reunite the bells in the order the river taught you.|Overcome the regent. Decide what your kingdom will remember.',
 'A lost page|The quiet clerk|The silver bookmark|Ink from home|A child’s name|The missing year|The torn map|The final entry',
 'Archive vault|Crown canal|Bell tower|Hall of names',
 'Royal tomb|Veil|River mouth|Rune desk|Grand stair|Mirror hall|Silver court|Old breach|Deep archive|Bell chamber']
].map(([name,arc,friend,role,boss,zone,rule,left,right,...lists])=>{
 const [titles,story,bonds,projects,sites]=lists.map(v=>v.split('|'));
 return {name,arc,friend,role,boss,zone,rule,left,right,titles,story,bonds,projects,sites};
});
// Eight personal requests per companion. Returning to the last one resolves the first.
const sagaLetters=[
 [
  'I made that snare for hares. Find out who fitted it with teeth that can break a man’s ankle.',
  'Fallow chewed through her collar. Follow the tracks beside hers. She was leading someone away.',
  'The charcoal burners saw a girl with my dog. Drive the collectors from their shelters.',
  'Carry this tune to the refugee hearth. My sister used to play it when she was frightened.',
  'The marks above my father’s grave spell a name. Read them before the bark peels off.',
  'The collector called it a tax. Take back the seeds Father saved for us.',
  'My sister built a trail a blind fawn could follow. Map it so I can find her.',
  'Behind the bark door she is teaching children to disarm snares. Keep the warden busy while they get out.'
 ],[
  'I gave my compass to a sailor who was afraid of the dark. Its needle is in the wreckers’ strongbox.',
  'That flag was sewn from my old coat. Find the feet that dragged it inland.',
  'The boy aboard my first ship knows the false reef signal. Cut through the watch to him.',
  'Read the names by the fire. Some of those men were marked drowned before we set sail.',
  'Only three knots hold the skiff together. Undo them in the order a pilot would.',
  'A privateer still wears the cord that bound my wrists. Bring me the brass clasp.',
  'The cat walked across dry land to the lighthouse. Chart the sandbar before the tide returns.',
  'The sailor is alive. Break the harbor chain. This time I’ll walk the deck with him until sunrise.'
 ],[
  'I bought a sliver of shade from a man with a box of mirrors. Open the box for me.',
  'Find the widow who brings dates to the empty well. She knows what still grows down there.',
  'I lowered a rope into the pit. It came back dry and cut. Drive out the diggers below.',
  'A caravan follows the sun into a dead end. Take the true bearing to their camp.',
  'The tin of salve bears a healer’s cipher. My hands will never hold a pick without it.',
  'A dealer sells one cup of water for a day of labor. Free his stock.',
  'Find where the moss inside this flask grew. My grandfather drank from that spring.',
  'The mirror merchant paved over the source. Defeat his keeper. I have a pick and two good hands again.'
 ],[
  'Two children left a single pair of mittens in the ice chest. One glove is still warm.',
  'Listen for wool on the bell rope. A little hand rang it from the far side.',
  'The mill wheel is frozen around a sled. Clear the path so we can get it out.',
  'Follow my maker’s notch to the shelter beneath the ice. I carved a door there years ago.',
  'The blue flame only burns inside the old air channels. Work out which leads to the nursery.',
  'My daughter cut those steps. The glacier watch says they own them now. Clear the stairs.',
  'Map the frozen letters set into the floor. They say where the sled was headed.',
  'The children reached the hot spring. Break the toll keeper’s hold on the cave and bring two cups.'
 ],[
  'When a family leaves, the foundry keeps its hearth stone. I want ours back from the office.',
  'My son cast this soldier without a sword. Follow the tiny wax prints to his workbench.',
  'The furnace watch stole our coal vouchers. Push them out before the night shift starts.',
  'Take the bent tongs to the brazier. A warm grip should bring back the shape of his hand.',
  'They marked him with a salt brand. Read the number in the ledger and tell me his new name.',
  'The foreman has the letter that frees my boy. Take it from the iron cabinet.',
  'Look for copper on the rafters. He tied a ribbon at each turn.',
  'The overseer bars our door. Keep him off the floor. My son and I are pouring a new hearth stone.'
 ],[
  'The water took my ink and left the bottom of the well sealed. Open the false base.',
  'Find the peg that fits our courthouse door. It floated into the reeds after the trial.',
  'A boatman was struck from the register for giving me passage. Turn the bailiffs away.',
  'Carry the little duck to the camp. His son will recognize the wax of my seal.',
  'There is a deed under the bark of the elm. Trace its boundary marks.',
  'The court doctor drained a witness until she agreed. Break the guard on her room.',
  'Chart the high-water marks. They show that the disputed field has always been riverbed.',
  'The judge wants to wash our names away again. Hold him back while I sign with ink that sets underwater.'
 ],[
  'My first letter was tied to a blue feather. Look for the undelivered pouch beneath the post.',
  'A man in my boots walked past a sentry. Follow him before he gives the wrong orders.',
  'My brother hangs below a broken span. Clear the far ledge for the rope team.',
  'Show this cup to the couriers at the fire. One of them drank with the impostor.',
  'Read the gaps in the cloud chart. My route is drawn in the spaces between ridges.',
  'Bring back the clapper before the false courier can sound another retreat.',
  'I promised my brother a road home. Mark a way across the snow shelves.',
  'The man in my boots is waiting at the last post. Get him away from the line. This letter goes through.'
 ],[
  'A lamp went out while I was asleep. Open the duty box and see who borrowed its wick.',
  'Our canary walked out of the mine with a black ribbon on one leg. Find its cage.',
  'The lens above the lift has been stolen. Run the scavengers out of the lamp room.',
  'I see a blue light in the deepest cut. Bring the rescue crew to a safe hearth.',
  'Turn the pearl inside the broken lens. The scratches should line up with the old shaft numbers.',
  'The lift master cut the safety rope. Get behind the guard and lower a new one.',
  'Mark the chambers where the miners are still breathing. Tap twice on every pipe.',
  'My apprentice took the wick to light the rescue tunnel. Break through to him. I owe him my lamp.'
 ],[
  'The queen can smell blood through leather. Retrieve my clean gloves from the medicine case.',
  'Someone wore wax wings to the apiary. Follow the drops that fell when the sun came out.',
  'They left a wooden queen in the nursery. Chase the collectors across the ridge.',
  'A child drank bitter honey. Take these leaves to the camp and boil them twice.',
  'The brood was moved by hand. Read the cuts in the comb to find the new box.',
  'The captain has my silk veil. Bring it back before we open the box.',
  'Our gardener is afraid to cross the field. Mark a path clear of yellow flowers.',
  'The collectors are back. Hold them off while the child and I release the queen into the garden.'
 ],[
  'I stamped each nail with the year my daughter was born. Check the salvager’s case.',
  'Her first hull was built around a whale rib. Follow the drag mark across the sand.',
  'The pirates are splitting her rudder for kindling. Scatter them before they light the fire.',
  'Raise her sail by the signal hearth. She can see it from the other side of the reef.',
  'She cut the tide marks herself. Find the hour when a swimmer can reach us.',
  'The captain stole the flute I made for her. Take it from his cabin.',
  'Trace the green glass through the shallows. It came from the windows in her hull.',
  'The wreckers claim the ship is theirs. Clear the ramp. My daughter wants to drive the first nail herself.'
 ],[
  'When I deserted I left my sash in the pay chest. Take it before the clerk counts us.',
  'Follow the men who carry empty scabbards. They buried their blades beside mine.',
  'The provision guard says we feed traitors. Clear the road for twelve hungry soldiers.',
  'I left a shield of elm by the field kitchen. Lead its owner to the refugee fire.',
  'The kennel latch uses a marching pattern. Open it quietly. The dog remembers me.',
  'The surgeon kept my friend’s iron hand against his bill. Get it back.',
  'Map the courier stops. One of them still holds my request for discharge.',
  'The captain calls me by my rank. Defeat his guard. When he asks again, tell him I am Ruan.'
 ],[
  'The first page of the census is missing. Try the false bottom in the chancellor’s desk.',
  'The clerk who bound the book left in silence. Follow the ink on his sleeves.',
  'He sold a silver bookmark for food. Get past the sentries before the dealer melts it.',
  'Bring river soot to the archivists’ fire. We can make the missing writing visible again.',
  'The child’s name is written in the holes left by a needle. Read them against the light.',
  'An entire year sits behind the magistrate’s guard. Bring those volumes out.',
  'Trace both halves of the map. The first page belongs to a village now under water.',
  'The regent’s censor stands at the archive door. Hold him there. I have one village left to enter.'
 ]
];
const sagaCounts={story:8,bond:8,trial:4,city:4,contract:40};
const sagaLabels={story:'Episodes',bond:'Companion',trial:'Ordeals',city:'Works',contract:'Contracts'};
const sagaPics={story:'quest',bond:'heart',trial:'sword',city:'build',contract:'map'};
const sagaTasks=[
 ['Trail','Read the tracks','track'],['Breach','Secure the strongroom','guard'],['Rescue','Reach a safe camp','camp'],
 ['Salvage','Unlock the chest','chest'],['Reckoning','Take the brass keys','rune'],['Survey','Chart the crossings','survey'],
 ['Pursuit','Break the patrol','hunt'],['Cipher','Solve the gate','puzzle'],['Relief','Open the relief route','escort'],['Siege','Defeat the warden','elite']
];
// Each province follows its written plot. Finale bosses stay in episode eight.
const provinceGoals189=[
 [0,3,6,2,4,8,7,9], // Orchard
 [5,2,0,3,8,1,7,9], // Fleet
 [3,2,4,8,0,1,7,9], // Wells
 [0,5,8,1,3,7,4,9], // Thaw
 [3,8,0,1,4,5,7,9], // Foundry
 [3,0,1,4,5,6,8,9], // Registry
 [7,8,5,3,2,0,1,9], // Peaks
 [5,0,8,1,2,3,7,9], // Engine
 [4,0,3,8,5,6,2,9], // Apiary
 [3,6,8,5,1,7,0,9], // Isles
 [0,3,8,7,2,1,6,9], // Armistice
 [5,8,3,4,7,0,2,9]  // Regent
];
function caseSeals189(s,r){
 return s.cases189?.files?.filter(f=>f.verdict&&(f.id>>1)===r).length||0;
}
function priorVerdict189(s,r){
 const files=s.cases189?.files||[];
 for(let i=files.length-1;i>=0;i--)if(files[i].verdict&&(files[i].id>>1)===r)return files[i].verdict;
 return 0;
}
function recallSaga189(s,m){
 const tape=s.saga.routeHistory189??=[];
 const event=m.encounter?m.encounter.id+1:0;
 const kind=['story','bond','city','trial','contract'].indexOf(m.kind);
 tape.unshift(kind*100+m.objective*10+event);
 if(tape.length>16)tape.length=16;
}
const sagaWorkers=[
 ['mill','farm','house','lodge'],['carpenter','granary','market','academy'],['quarry','garden','forge','tavern'],
 ['tower','infirmary','mine','archive'],['stable','armory','caravan','manor'],['council','baths','court','abbey'],
 ['cartographer','range','guild','embassy'],['barracks','alchemist','tannery','siege'],['garden','infirmary','academy','carpenter'],
 ['harbor','tower','market','treasury'],['abbey','barracks','siege','fortress'],['archive','quarry','council','keep']
];
const sagaBets=[
 {resource:'food',title:'Give up your rations',rule:'Start at 55% health.'},
 {resource:'steel',title:'Answer the duel',rule:'A second elite fights beside the sentinel.'},
 {resource:'wood',title:'Chart the labyrinth',rule:'Find every crossing and solve the gate puzzle.'},
 {resource:'gold',title:'Carry the pay chest',rule:'Enemies deal 25% more damage.'}
];
const sagaFactions=['The Commons','The Wardens','The Lanterns','The Guild'];
const sagaEndings=[
 ['The open valley','At sunrise every village answers the bells in its own key. The river passes between a hundred free harbors.'],
 ['The watch of stone','The river curls around the watchfires. For the first time the frontier patrol turns its horses home before dawn.'],
 ['The house of names','The children read the lost census aloud across the spillway. Even the smallest village has a voice in the archive.'],
 ['The silver crossing','The market moves onto the bridge. Each ship pays for a new span, and no family ever again buys its way across.']
];
// Each oath leaves four unfinished stories. The two outcomes take different routes.
const watchTales=[
 ['A toll booth blocks the timber road.','The refuge has drawn poachers.','Stranded woodcutters|The horn at dusk|Antlers in amber|False timber marks','028 619 703 341','802 096 473 136'],
 ['Someone is sinking the free ferries.','The privateers have taken hostages.','The last lifeboat|Harbor chains|A stolen tide chart|The wreck auction','382 169 507 643','218 690 375 406'],
 ['The new wells are running dry.','Water now costs a day of wages.','The hidden cistern|Guards of the noon bell|Shadows on the dial|A salt monopoly','508 493 740 316','823 160 074 634'],
 ['The public spring is flooding homes.','A caravan is trapped behind the ice.','A roof of snow|Steps on the ice|The buried shrine|Furs for the fire','820 691 357 436','205 916 470 138'],
 ['The workers found a sealed furnace.','Light coins are leaving the mint.','Children of the foundry|The iron strike|Smoke signals|The second die','328 190 547 631','082 461 730 314'],
 ['Three villages have lost their speakers.','A second court sits in the reeds.','The floating council|Pikes in the mist|The vanished roll|Paper tribute','085 614 307 439','538 941 570 163'],
 ['Couriers are falling silent.','The garrison has barred the pass.','The messenger’s rope|Arrows in the fog|An unsent warning|The toll bridge','280 659 573 134','803 196 057 361'],
 ['The pumps have uncovered a prison.','The new machines need forbidden fuel.','A knock below|The rust patrol|A keeper’s code|Black oil','308 269 754 431','283 890 437 143'],
 ['A blight stalks the new gardens.','A shipment of venom has vanished.','Smoke over the hives|The thorn riders|The queen’s dance|A bitter harvest','528 601 374 139','208 964 075 346'],
 ['The islands disagree over the border.','A captain refuses the charter.','Families adrift|Knives at low tide|Reefs of glass|The mutiny fund','582 961 457 310','285 609 734 413'],
 ['A spy has followed the refugees.','The outposts have missed a signal.','A name in the ashes|The missing banner|A cipher in charcoal|Stolen rations','018 469 175 630','258 064 537 319'],
 ['One town has stopped ringing.','The guardian cannot hear the bells.','The silent village|An empty throne|The thirteenth note|The stolen clapper','298 194 750 364','238 641 045 391']
];
const watchGifts=['+4 health','+1 power','+2 stamina','+0.25 stamina / s'];
const watchRules=['Start at 55% health','Two final guards per stage','Three gate puzzles','Enemy damage +25%'];
function watchPlan(s,r,f){
 if(!sagaAddress(r,'contract',f)||f>3)return null;
 const b=s.saga?.books?.[r];
 if(b?.story!==8)return null;
 const index=b.contract.find(i=>i%4===f);
 if(index===undefined)return null;
 const t=watchTales[r];
 return {title:t[2].split('|')[f],story:t[b.choice],stages:Array.from(t[3+b.choice].split(' ')[f],Number),index,done:!!(b.watch&1<<f)};
}
function startWatch(s,r,f){
 const plan=watchPlan(s,r,f);
 return !!plan&&!plan.done&&sagaLaunch(s,r,'contract',plan.index,-1,false,true);
}
function watchValid(s,j){
 const m=j.saga;
 if(m.watch===undefined)return true;
 const w=watchPlan(s,m.region,m.variant);
 return m.watch===true&&!!w&&m.kind==='contract'&&m.replay===true&&!m.risk&&m.index===w.index&&w.done===!!m.awarded&&
  Array.isArray(m.stages)&&m.stages.length===3&&w.stages.every((t,i)=>t===m.stages[i]);
}
function watchPanel(r,f){
 const b=state.saga.books[r];
 if(b?.story!==8)return;
 const back=sagaBookDoor(r),door='sagaWatch:'+r;
 let body=sagaBanner(r,'Watchfires');
 const w=watchPlan(state,r,f);
 if(w){
  body+=sagaNote(w.title,w.story)+'<div class="sagaSequence">'+w.stages.map(n=>'<div>'+icon(sagaTaskArt[n])+'<span>'+sagaTasks[n][0]+'</span></div>').join('')+'</div>'+
   '<div class="sagaLead">'+watchRules[f]+'</div><div class="sagaLead">'+watchGifts[f]+' · Permanent</div>'+routeTag('saga:'+r)+
   (w.done?'':cta('sagaLight:'+r+':'+f,'Set out'))+sagaBar([[door,'map','Back']]);
 }else{
  body+='<div class="sagaLead">'+watchTales[r][b.choice]+'</div>';
  for(let i=0;i<4;i++){
   const q=watchPlan(state,r,i);
   if(q)body+=sagaTile('sagaVow:'+r+':'+i,['heart','sword','brassKey','gold'][i],q.title,(q.done?'✓ Permanent · ':'○ Earn · ')+watchGifts[i],q.done);
  }
  body+=sagaBar([[back,'map','Back']]);
 }
 sagaSheet('Watchfires','fire',body);
}
function sagaInit(s){
 s.saga??={books:sagaBooks.map(()=>({story:0,choice:-1,bond:[],city:[],contract:[],trial:[]})),followers:[-1,-1],ending:-1};
 return s.saga;
}
function sagaAddress(r,k,i){
 return Number.isInteger(r)&&r>=0&&r<12&&Object.hasOwn(sagaCounts,k)&&Number.isInteger(i)&&i>=0&&i<sagaCounts[k];
}
function sagaValid(s){
 if(typeof validTales189==='function'&&!validTales189(s))return false;
 const a=s.saga;
 if(!a)return s.v===1&&!s.journey?.saga&&!s.journey?.commission;
 if(a.routeHistory189!==undefined&&(!Array.isArray(a.routeHistory189)||a.routeHistory189.length>16||!a.routeHistory189.every(n=>Number.isInteger(n)&&n>=0&&n<500&&n%10<9)))return false;
 if(a.finishes!=null&&(!Array.isArray(a.finishes)||a.finishes.length>3||!a.finishes.every(k=>typeof k==='string'&&Object.hasOwn(sagaFinish,k))))return false;
 if(a.recent!=null&&(!Array.isArray(a.recent)||a.recent.length>4||!a.recent.every(v=>Number.isInteger(v)&&!!sagaTasks[v])))return false;
 if(!Array.isArray(a.books)||a.books.length!==12||!Number.isInteger(a.ending)||a.ending< -1||a.ending>3)return false;
 if(!a.books.every((b,r)=>b&&Number.isInteger(b.story)&&b.story>=0&&b.story<=8&&[-1,0,1].includes(b.choice)&&(b.story===8)===(b.choice!==-1)&&
  (r===0||!b.story||a.books[r-1].story===8)&&
  (b.watch===undefined||b.story===8&&Number.isInteger(b.watch)&&b.watch>=0&&b.watch<=15&&Array.isArray(b.contract)&&[0,1,2,3].every(f=>!(b.watch&1<<f)||b.contract.some(i=>i%4===f)))&&['bond','city','contract','trial'].every(k=>Array.isArray(b[k])&&new Set(b[k]).size===b[k].length&&b[k].every(i=>sagaAddress(r,k,i)))))return false;
 if(!Array.isArray(a.followers)||a.followers.length!==2||!a.followers.every(r=>r===-1||Number.isInteger(r)&&r>=0&&r<12&&a.books[r].bond.length>=2)||
  a.followers[0]!==-1&&a.followers[0]===a.followers[1])return false;
 const j=s.journey;
 if(j?.commission!==undefined&&!validCommission(s,j))return false;
 return (!j?.saga||!!j.rooms&&sagaRoomsValid(j)&&watchValid(s,j))&&(a.books[11].story===8)===(a.ending>=0);
}
function sagaRegion(s){
 return Math.min(11,(s.saga?.books||[]).filter(b=>b.story===8).length);
}
function sagaFame(s){
 const v=[0,0,0,0];
 for(const [r,b] of sagaInit(s).books.entries()){
  if(b.choice>=0)v[r%2*2+b.choice]+=9;
  for(const i of b.contract)v[i%4]++;
 }
 if(typeof crownVotes5==='function')crownVotes5(s).forEach((n,i)=>v[i]+=n);
 if(typeof reign5==='function')reign5(s).forEach((n,i)=>v[i]+=n);
 if(typeof legacyVotes189==='function')legacyVotes189(s).forEach((n,i)=>v[i]+=n);
 if(typeof householdVotes6==='function')householdVotes6(s).forEach((n,i)=>v[i]+=n);
 return v;
}
function sagaEnding(s){
 const votes=sagaFame(s);
 return votes.indexOf(Math.max(...votes));
}
function sagaDone(s,r,k,i){
 const b=sagaInit(s).books[r];
 return k==='story'?b.story>i:b[k].includes(i);
}
function sagaSeals(s,r){
 const b=sagaInit(s).books[r];
 const jobs=s.jobs41?.done?.filter(k=>k.startsWith('job'+r+'-')).length||0;
 const cases=r===0?s.inquiries?.filter(c=>c.choice).length||0:0;
 return (s.echo43?.record?.filter(n=>Math.floor(n/6)===r).length||0)+jobs+cases+caseSeals189(s,r)+b.bond.length+b.city.length+b.trial.length+b.contract.length;
}
// Optional completionist itinerary. No chapter checks individual job quotas.
function sagaNeeds(i){
 return {bond:i===7?8:i,city:Math.ceil(i/2),trial:Math.ceil(i/2),contract:i===7?32:i*4};
}
function sagaLock(s,r,k,i){
 if(!sagaAddress(r,k,i))return 'Unknown commission';
 if(s.chapter<2)return 'Complete chapter 2';
 if(r>sagaRegion(s))return 'Finish '+sagaBooks[r-1].name;
 if(r>0&&s.chapter<10)return 'Finish the royal story';
 if(r>=4&&lvl(s,'keep')<r)return 'Highkeep '+r;
 const b=sagaInit(s).books[r];
 if(sagaDone(s,r,k,i))return k==='contract'?'':'Complete';
 if(k==='story'){
  if(i!==b.story)return 'Finish chapter '+(b.story+1);
  if(sagaSeals(s,r)<i)return 'Earn a seal';
 }else if(k==='city'){
  const t=sagaWorkers[r][i];
  if(!lvl(s,t))return 'Build '+structures[t][0];
 }else if(k==='bond'&&i!==b.bond.length)return 'Finish '+sagaBooks[r].bonds[b.bond.length];
 return '';
}
function sagaList(s,r,k){
 return Array.from({length:sagaCounts[k]},(_,i)=>i).filter(i=>!sagaDone(s,r,k,i)&&!sagaLock(s,r,k,i));
}
function sagaNext(s){
 const r=sagaRegion(s),b=sagaInit(s).books[r],a=sagaBooks[r],i=b.story;
 return {text:i===8?'Legacy of the bells':a.titles[i],detail:i===8?'96 episodes complete':a.name+' · '+(sagaLock(s,r,'story',i)||'Episode '+(i+1)+'/8'),op:'sagas',pic:'map',chapter:r*8+i};
}
function sagaJob(s,r,k,i){
 const a=sagaBooks[r],title=a.sites[Math.floor(i/4)],f=i%4;
 const trialNames=['The narrow road','An iron debt','The black vault','The long watch'];
 const stakes=[
  ['The search party missed the last ferry.','A convoy of grain carts is waiting.','Three families need a roof tonight.','This chest holds the winter seed.','The water gates are chained shut.','The flood erased every boundary stone.','The raiders are driving our herds north.','The old pumps stopped before dawn.','The midwife is stranded on the far bank.','A toll lord has seized the almshouse.'],
  ['Find the sentry who left the gate open.','A prisoner knows the countersign.','The rear guard needs shelter.','The captain wants the missing orders.','Free the armory before the next watch.','Mark a retreat for the wounded.','The deserters still wear our colors.','The signal tower has gone dark.','Bring the scouts through the blockade.','The watch has mutinied.'],
  ['The surveyor left signs on the banks.','Our charts are locked inside.','Light the path for the river scholars.','Recover the lost census.','The archive was sealed during the flood.','Map the broken pilgrimage road.','Stop the hunters burning the old signs.','The last keeper forgot the sequence.','The novice carries our only copy.','The keeper bars all witnesses.'],
  ['A caravan vanished with the payroll.','The old mint is in enemy hands.','Make the trade road safe after dusk.','Recover the shipwright’s bond.','Open the warehouse before the grain spoils.','Find a route for the stone barges.','The counterfeiters are fleeing.','Open the guild vault.','Get the courier past the toll house.','Break the blockade on the salt road.']
 ];
 const objective=(k==='story'?provinceGoals189[r][i]:k==='bond'?[3,0,6,8,7,1,5,9][i]:k==='city'?[5,2,8,4][i]:k==='trial'?[6,9,7,1][i]:(Math.floor(i/4)+r+[0,3,5,8][f])%10);
 const titleByKind={story:a.titles[i],bond:a.bonds[i],city:a.projects[i],trial:trialNames[i]+' · '+a.sites[i+6],contract:title+' · '+sagaTasks[objective][0]};
 const detail={story:a.story[i],bond:a.friend+' · “'+sagaLetters[r][i]+'”',city:'Secure a site for '+a.projects[i]+'. '+(sagaWorkers[r][i]&&structures[sagaWorkers[r][i]][0]||'')+' receives a permanent field stipend.',
  trial:['Every patrol has a partner.','Armored guards resist ordinary blows.','Decode the gate behind the traps.','Face a second captain before the sentinel.'][i],contract:sagaFactions[f]+' · '+a.name+' · '+title+'. '+stakes[f][objective]+' '+sagaTasks[objective][1]+'.'};
 const replay=sagaDone(s,r,k,i);
 return {region:r,kind:k,index:i,title:titleByKind[k],description:detail[k],objective,floors:k==='story'?(i===0&&r===0?1:3):k==='contract'?1:2,
  ...(k==='story'&&priorVerdict189(s,r)?{ruling189:priorVerdict189(s,r)}:{}),
  variant:k==='contract'?f:-1,choice:-1,replay};
}
// A levy paid once per completed expedition, never accrued by waiting.
function restorationGoods(carts){return cost(145*carts,96*carts,54*carts,51*carts)}
function pendingRestoration(s){
 const book=s.saga?.books?.[0];
 return restorationGoods(book?book.story+book.bond.length+2*(book.city.length+book.trial.length):0);
}
function sagaPay(s,m){
 const a=sagaInit(s),r=m.region,p=m.replay?.25:1,bonus=m.kind==='trial'||m.kind==='story'?12:0;
 const grants=a.books.map((b,i)=>b.choice===-1?-1:i%2*2+b.choice);
 const value=(g,n)=>Math.ceil((n+([0,3].includes(g)?sagaFollower(s,g)*4:0)+grants.filter(i=>i===g).length*5+a.books.filter(b=>b.city.includes(g)).length*3)*p);
 const pay={...cost(value(0,42+3.7*r*r+bonus),value(1,42+3.7*r*r+bonus),value(2,22+2.1*r*r),value(3,22+2.1*r*r)),steel:Math.ceil((1+.23*r*r+bonus/4)*p)};
 // The first valley's restoration charters supply builders once per unique mission.
 if(s.chapter>=10&&!r&&!m.replay&&m.kind!=='contract'){
  const carts=m.kind==='city'||m.kind==='trial'?2:1;
  for(const [k,n] of Object.entries(restorationGoods(carts)))pay[k]+=n;
 }
 if(m.risk&&m.kind==='contract'&&!m.replay){
  const g=sagaBets[m.variant].resource;
  pay[g]+=Math.ceil(pay[g]/4);
 }
 return pay;
}
// The route is fixed for each order. A failed trip leaves the original contract open.
function fieldOrder(r,i){
 const land=(7*i+3*r)%20;
 return {land,tier:Math.min(5,1+Math.floor(r/3)+i%2)};
}
function validCommission(s,j){
 const c=j.commission;
 if(!c||j.saga||!sagaAddress(c.region,'contract',c.index)||typeof c.awarded!=='boolean')return false;
 const {land,tier}=fieldOrder(c.region,c.index);
 return j.expanse===land&&j.tier===tier&&j.wild==='expanse'&&j.run+Number(c.awarded)===(s.outlands?.[land]||0)&&
  c.awarded===!!j.cleared&&c.awarded===sagaDone(s,c.region,'contract',c.index)&&!sagaLock(s,c.region,'contract',c.index);
}
function startCommission(s,r,i){
 if(s.journey||sagaLock(s,r,'contract',i)||sagaDone(s,r,'contract',i))return false;
 const {land,tier}=fieldOrder(r,i);
 if(!startExpanse(s,land,tier))return false;
 s.journey.commission={region:r,index:i,awarded:false};
 return true;
}
function completeCommission(s,j){
 const c=j?.commission;
 if(!c||j!==s.journey||!j.cleared||c.awarded||j.hp<=0||j.found!==3||!j.nodes.some(n=>n.role==='lord'&&n.done))return false;
 const {region:r,index:i}=c;
 if(sagaLock(s,r,'contract',i)||sagaDone(s,r,'contract',i))return false;
 const {land,tier}=fieldOrder(r,i);
 if(j.expanse!==land||j.tier!==tier||j.run+1!==s.outlands?.[land])return false;
 const m=sagaJob(s,r,'contract',i),pay=sagaPay(s,m);
 recallSaga189(s,m);
 c.awarded=true;
 if(typeof clearOrder270==='function')clearOrder270(s,r,'contract',i);
 s.saga.books[r].contract.push(i);
 s.saga.recent=[m.objective,...(s.saga.recent||[])].slice(0,4);
 s.steel+=pay.steel;j.steelEarned+=pay.steel;
 loot(s,pay,60);
 civicVictory(s,j);heroVictory(s,j);
 return true;
}
function sagaClear(s,j){
 return settleSaga280(s,j,false);
}
function earlyRoute280(m){
 return !!m&&!m.watch&&!m.risk&&!m.replay&&['contract','bond','city'].includes(m.kind);
}
function earlyReady280(j){
 const m=j?.saga;
 return earlyRoute280(m)&&!m.awarded&&!m.stageWon&&m.floor===m.floors-1&&m.targets?.length>0&&
  j.hp>0&&!j.road&&!j.cleared&&j.room!=='lair'&&!(j.shot>0)&&!threat(j)&&!sagaBarrier(j,'lair');
}
function earlyOffer280(j){
 return earlyReady280(j)?'Finish<br>&amp; return':'';
}
function earlyAction280(s,j){
 if(!settleSaga280(s,j,true))return false;
 if(typeof state!=='undefined'&&s===state)homecoming();
 return true;
}
// The optional last room pays its own steel, supplies and XP via finishRoom.
function settleSaga280(s,j,early){
 const m=j?.saga;
 if(!m||j!==s.journey||m.awarded||m.floor!==m.floors-1)return false;
 const {kind:k,index:i,region:r}=m;
 if(early){
  if(!earlyReady280(j)||sagaDone(s,r,k,i))return false;
 }else if(!j.cleared||j.room!=='lair'||j.nodes.some(n=>enemy(n)&&!n.done))return false;
 const a=sagaInit(s),b=a.books[r];
 if(sagaLock(s,r,k,i)||k==='story'&&i===7&&![0,1].includes(m.choice))return false;
 if(!watchValid(s,j))return false;
 const pay=sagaPay(s,m);m.awarded=true;
 if(m.watch)b.watch=(b.watch||0)|1<<m.variant;
 if(early){
  m.early280=true;j.cleared=true;
  recallSaga189(s,m);
 }else rememberFinish(s,m);
 a.recent=[m.objective,...(a.recent||[])].slice(0,4);
 s.steel+=pay.steel;j.steelEarned=(j.steelEarned||0)+pay.steel;
 loot(s,pay,m.replay?18:60);
 if(early){
  if(typeof civicVictory==='function')civicVictory(s,j);
  if(typeof heroVictory==='function')heroVictory(s,j);
 }
 finishBook270(s,m);
 return true;
}
function finishBook270(s,m){
 const {region:r,kind:k,index:i}=m,a=sagaInit(s),b=a.books[r];
 if(typeof clearOrder270==='function')clearOrder270(s,r,k,i);
 if(!sagaDone(s,r,k,i)){
  if(k==='story'){
   b.story++;
   if(i===7){
    b.choice=m.choice;
    if(r===11){
     a.ending=sagaEnding(s);
    }
   }
  }else{
   b[k].push(i);
   if(k==='bond'&&b.bond.length===2&&a.followers.includes(-1))a.followers[a.followers.indexOf(-1)]=r;
  }
 }
 return true;
}

// Grow a tree from an edge, reserving the final leaf for the objective.
// Shortcuts never connect to the sealed leaf. A hidden side chamber is optional.
function sagaGraph(seedValue,count){
 let z=seedValue>>>0;
 const draw=n=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return Math.floor(z/4294967296*n)};
 const grid={},nodes=[];
 function insert(x,y,p){
  const n={gx:x,gy:y,id:nodes.length,parent:p,depth:p?p.depth+1:0};
  nodes.push(n);grid[x+','+y]=n;return n;
 }
 insert(draw(5),4);
 const links=[];
 for(let i=1;i<count;i++){
  const frontier=[];
  for(const p of nodes)for(const [d,[x,y]] of Object.entries(cardinal)){
   const gx=p.gx+x,gy=p.gy+y;
   if(gx>=0&&gx<5&&gy>=0&&gy<5&&!grid[gx+','+gy])frontier.push([gx,gy,p,d]);
  }
  const [gx,gy,p,d]=frontier[draw(frontier.length)];
  const next=insert(gx,gy,p);links.push([p.id,next.id,d]);p.branch=true;
 }
 const leaves=nodes.filter(n=>!n.branch).sort((a,b)=>b.depth-a.depth);
 const lair=leaves[0],secret=leaves.length>2?leaves.at(-1):null;
 const keys=nodes.map(n=>n===lair?'lair':n===secret?'hollow':n.id?'r'+n.id:'entry');
 const rooms={};
 for(const {gx,gy,id} of nodes){
  const k=keys[id];
  rooms[k]={gx,gy,kind:'hunt',exits:{},nodes:[],name:'',seen:!id};
 }
 function join(i,j,d){
  const a=keys[i],b=keys[j];
  rooms[a].exits[d]=b;rooms[b].exits[opposite[d]]=a;
 }
 for(const edge of links)join(...edge);
 const spare=[];
 for(const n of nodes)for(const d of ['N','E']){
  const [x,y]=cardinal[d],v=grid[(n.gx+x)+','+(n.gy+y)];
  if(v&&v!==lair&&v!==secret&&n!==lair&&n!==secret&&!rooms[keys[n.id]].exits[d])spare.push([n.id,v.id,d]);
 }
 if(spare.length){
  const k=1+draw(Math.min(4,spare.length));
  for(let i=0;i<k;i++)join(...spare.splice(draw(spare.length),1)[0]);
 }
 const middle=keys.filter(k=>k[0]==='r');
 for(let i=middle.length-1;i>0;i--){const p=draw(i+1);[middle[p],middle[i]]=[middle[i],middle[p]]}
 return {rooms,middle,draw};
}
function sagaFollower(s,type){
 const a=sagaInit(s);
 const extra=typeof oathBenefit6==='function'?oathBenefit6(s,type):0;
 return a.followers.reduce((v,r)=>v+(r>=0&&r%4===type?Math.floor(a.books[r].bond.length/2):0),extra);
}
// Visit side branches together and leave the sealed branch for the return to the lair.
function surveyOrder(rooms,targets){
 const queue=['entry'],parents=new Map([['entry',null]]),branches={};
 for(const key of queue){
  branches[key]=[];
  for(const next of Object.values(rooms[key].exits))if(next!=='hollow'&&!parents.has(next)){
   parents.set(next,key);queue.push(next);branches[key].push(next);
  }
 }
 const spine=new Set();
 for(let k='lair';k;k=parents.get(k))spine.add(k);
 const order=[],wanted=new Set(targets);
 function visit(k){
  if(wanted.has(k))order.push(k);
  for(const child of branches[k])if(!spine.has(child))visit(child);
  for(const child of branches[k])if(spine.has(child))visit(child);
 }
 visit('entry');return order;
}
function sagaFloor(s,j){
 const m=j.saga,r=m.region,b=sagaBooks[r],stage=m.floor,final=stage===m.floors-1;
 const seedValue=m.seed+stage*1000003;
 const count=8+((seedValue>>>0)%17);
 const {rooms,middle,draw}=sagaGraph(seedValue,count);
 const boss=final&&(m.watch||m.kind==='story'&&m.index===7||m.kind==='trial'&&m.index===3);
 const target=sagaStage(m,stage);
 const [label,goal,tag]=sagaTasks[target];
 Object.assign(m,{tag,goal,label,solved:false,targets:[],stageWon:false,needsPuzzle:m.watch&&m.variant===2||tag==='puzzle'||r===2||r===7||boss});
 const p=chestAt;
 function guard(elite=false,lord=false,x=0,z=-.5){
  const n=monster(j.id,x+draw(6)*.13,z,elite,false);
  if(n.t==='boss'&&!lord)n.t='boar';
  if(typeof heroEnemy==='function')heroEnemy(s,n,r,lord);
  if(m.watch){
   n.hp=n.max=Math.max(n.max,power(s)*(lord?22:elite?10:5));
   n.damage=Math.max(n.damage,Math.ceil(health(s)*(lord?.17:elite?.12:.08)));
  }
  n.damage=Math.max(1,n.damage-sagaFollower(s,1));
  if((r===4||m.kind==='trial'&&m.index===1||m.variant===1)&&elite)n.armored=true;
  if(r===6)n.range+=.55;
  if((m.watch||m.risk)&&m.variant===3){n.normalHit=n.damage;n.damage=Math.ceil(n.damage*1.25)}
  return n;
 }
 function fill(id,kind,...nodes){
  const q=rooms[id];q.kind=kind;q.nodes=nodes;
  q.name=b.sites[draw(10)]+' '+({hunt:'road',trial:'stairs',camp:'hearth',cache:'stores',vault:'gate',entry:'landing',lair:'court'}[kind]);
 }
 fill('entry','entry',p('food',-2,1),p('wood',2,-2));
 rooms.entry.name=b.name;
 fill('lair','lair',guard(true,boss));
 rooms.lair.name=boss?b.boss:b.sites[draw(10)]+' keep';
 if(rooms.hollow){
  fill('hollow','vault',guard(true),p('chest',2.5,-2.5),p('stone',-2.6,2.6));
  rooms.hollow.name='The hidden treasury';
 }
 const gates=tag==='survey'?Math.min(middle.length-2,Math.ceil(middle.length*.65)):['hunt','rune','track','escort'].includes(tag)?2:1;
 for(let i=0;i<gates;i++){
  const id=middle.shift();m.targets.push(id);
  if(tag==='survey')fill(id,'hunt',guard());
  else if(tag==='rune'||tag==='puzzle')fill(id,'trial',p('rune',2.7,-2.75),p('trap',.48,.2),p('trap',1.86,-1.25));
  else if(tag==='track'||tag==='escort'&&i===0)fill(id,'cache',p('track',1.7,-2));
  else if(tag==='camp'||tag==='escort')fill(id,'camp',p('camp',0,0));
  else if(tag==='chest')fill(id,'cache',p('chest',-1.7,1.2));
  else fill(id,tag==='hunt'?'hunt':'vault',guard(tag==='elite'));
 }
 if(!['camp','escort'].includes(tag))fill(middle.shift(),'camp',p('camp',0,0));
 if(!['track','escort'].includes(tag)&&rooms.hollow)fill(middle.shift(),'cache',p('track',-2.3,.8),p('stone',2,1));
 for(const id of middle){
  const k=draw(10);
  if(k<6)fill(id,'hunt',guard(),p('food',-2,2));
  else if(k<8)fill(id,'trial',p('trap',-.9,-1),p('trap',1,.9),p('stone',2,-2));
  else fill(id,'cache',p('wood',-1,-2),p('chest',2,2));
 }
 if((m.watch||m.risk)&&m.variant===1)rooms.lair.nodes.push(guard(true,false,2.1,1.6));
 if(m.risk&&m.variant===2){
  m.needsPuzzle=true;
  m.targets.push(...Object.keys(rooms).filter(k=>k.startsWith('r')&&!m.targets.includes(k)));
 }
 if(r===9||m.variant===2){
  const extra=Object.keys(rooms).find(k=>k.startsWith('r')&&!m.targets.includes(k));
  if(extra)m.targets.push(extra);
 }
 for(const [id,q] of Object.entries(rooms)){
  if((q.kind==='vault'&&r===5||q.kind==='lair'&&r===10||q.kind==='hunt'&&m.kind==='trial'&&m.index===0||q.kind==='lair'&&m.kind==='trial'&&m.index===3))q.nodes.push(guard(false,false,-2,1.7));
  if(['cache','hunt','trial'].includes(q.kind)&&(r===1||r===8||m.variant===3)){
   // Keep the central approach clear of repeat spikes during a fight.
   const spike=q.nodes.some(enemy)?p('trap',!r||(seedValue+id.charCodeAt(id.length-1))%2?2:-2,-1.8):p('trap',-.45,1.05);
   q.nodes.push({...spike,hurt:r===8?31:14});
  }
  if(m.variant===0&&q.kind==='cache')q.nodes.push(p('food',2,-1));
  if(q.kind==='camp'&&r===3)q.warm=true;
  // Objective chests contain evidence. Their quest interaction must survive retreat.
  if(!(tag==='chest'&&m.targets[0]===id))markSupplies(s,j,'f'+stage+'-'+id,q.nodes);
 }
 for(const room of Object.values(rooms))for(const n of room.nodes)if(n.t==='trap')n.hurt=Math.max(3,(n.hurt||14)-sagaFollower(s,2)*2);
 if(r===0&&rooms.hollow&&rooms.hollow.exits){
  const main=Object.keys(rooms.hollow.exits)[0];
  rooms[rooms.hollow.exits[main]].nodes.push(p('track',-2.4,-2.6));
 }
 if(tag==='puzzle'){
  const q=rooms[m.targets[0]];
  q.nodes=sagaCircuit(seedValue);q.circuit=true;q.name='Rune circuit';
 }
 if(tag==='survey')m.targets=surveyOrder(rooms,m.targets);
 sagaPrepare(j,rooms,boss,s.saga.finishes||[],s.saga.routeHistory189||[]);
 Object.assign(j,{rooms,room:'entry',nodes:rooms.entry.nodes,x:0,z:2.5,face:Math.PI,rune:false,tracked:false,boon:'',cool:0,roll:0,immune:.68,hit:0,walk:false,swing:0});
}
function sagaLaunch(s,r,k,i,choice=-1,risk=false,watch=false){
 const w=watch&&watchPlan(s,r,i%4);
 if(watch&&(!w||w.done||i!==w.index||k!=='contract'||risk))return false;
 if(risk&&(k!=='contract'||!sagaAddress(r,k,i)||sagaDone(s,r,k,i)))return false;
 if(s.journey||sagaLock(s,r,k,i)||k==='story'&&i===7&&![0,1].includes(choice))return false;
 const m=sagaJob(s,r,k,i);
 if(w)Object.assign(m,{watch:true,stages:w.stages,floors:3,title:w.title,description:w.story,objective:w.stages[2]});
 m.risk=risk;m.floor=0;m.seed=Math.imul(++s.visits,2654435761)>>>0;m.choice=choice;
 const j={saga:m,id:sagaBooks[r].zone,agility:rankOf(s,'grace'),hp:health(s),kills:0,xp:0,loot:cost(),order:[],lights:[false,true,false,false,true],startLevel:level(s),turns:0};
 if((m.watch||m.risk)&&m.variant===0)j.hp=Math.floor(j.hp*.55);
 s.journey=j;
 sagaFloor(s,j);
 return true;
}
function bellPlan(s,r){
 if(!Number.isInteger(r)||r!==(s.bells||0)||r<0||r>=12)return null;
 const book=s.saga.books[r],rank=Math.max(3,r+1),gold=100*(r+1)**2;
 const missing=sagaWorkers[r].find(t=>lvl(s,t)<rank);
 const lock=book.story<8?'Chapters '+book.story+'/8':book.city.length<4?'Works '+book.city.length+'/4':missing?structures[missing][0]+' '+lvl(s,missing)+'/'+rank:'';
 return {gold,lock};
}
function raiseBell(s,r){
 const plan=bellPlan(s,r);
 if(!plan||plan.lock||s.journey||!pay(s,{gold:plan.gold}))return false;
 s.bells=r+1;
 recordDeed(s,sagaBooks[r].name+' bell raised');
 return true;
}
function sagaAdvance(s,option){
 const j=s.journey,m=j?.saga;
 if(!m?.stageWon||m.floor>=m.floors-1||!['camp','arm'].includes(option))return false;
 j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)*((option==='camp'?.6:.2)+.05*bellRank(s,2))));
 rememberFinish(s,m);
 m.floor++;
 sagaFloor(s,j);
 if(option==='arm')j.boon='steel';
 return true;
}
function sagaTarget(j){
 const {targets,tag}=j.saga;
 for(const [i,k] of targets.entries()){
  const q=j.rooms[k];
  if(!q.seen)return k;
  if(!i&&j.saga.override){if(q.nodes.some(n=>!n.done&&(enemy(n)||n.t==='rune')))return k;continue}
  if(tag==='survey'||i>=(['track','escort','rune','hunt'].includes(tag)?2:1))continue;
  if(q.nodes.some(n=>!n.done&&(enemy(n)||['track','rune','camp','chest'].includes(n.t))))return k;
 }
 return '';
}
function sagaObjective(j,k){
 const m=j.saga,idx=m.targets.indexOf(k);
 if(!idx&&m.override)return m.override;
 const primary=['track','escort','rune','hunt'].includes(m.tag)?2:1;
 const goal=m.tag==='survey'||idx>=primary?'Survey':m.tag==='escort'?(idx?'Reach the fire':'Follow tracks'):m.tag==='puzzle'?'Link the runes':m.goal;
 return goal+(m.targets.length>1?' '+(idx+1)+'/'+m.targets.length:'');
}
function sagaBarrier(j,to){
 if(to==='hollow'&&!j.tracked)return 'Read the tracks to reveal this door';
 if(to!=='lair')return '';
 const m=j.saga;
 const target=sagaTarget(j);if(target)return sagaObjective(j,target);
 if(m.needsPuzzle&&!m.solved)return 'Open the map to solve the gate';
 return '';
}
function sagaHint(j){
 const m=j.saga;
 if(j.cleared)return {text:'Victory · Return to the realm',op:'leave',label:'Return home'};
 if(m.stageWon)return {text:'Crossing secured · Choose a road',op:'sagaCross',label:'Choose the next road'};
 if(threat(j))return {text:combatCue(j)||(threat(j).armored?'Counter after a timed dodge':threat(j).heroName||'Defeat the watch'),op:'seek',label:'Engage'};
 const k=sagaTarget(j);
 if((k===j.room||j.room==='lair')&&current(j).circuit){
  const q=current(j),i=sagaCircuitProgress(q);
  if(i<6)return {text:(i?'Follow arrows':'Start on gold')+' · '+i+'/6',op:'sagaTarget:'+q.nodes.findIndex(n=>n.plate&&!n.done),label:'Show next stone'};
 }
 if(!k&&m.needsPuzzle&&!m.solved)return {text:'Unseal the gate',op:'sagaPuzzle',label:'Solve the gate'};
 if(!k&&j.room==='lair'&&m.end&&m.end!=='fight'){
  const i=j.nodes.findIndex(n=>!n.done&&n.t===m.end);
  if(i>=0)return {text:sagaFinish[m.end],op:'sagaTarget:'+i,label:sagaFinish[m.end]};
 }
 if(k===j.room){
  const n=j.nodes.findIndex(n=>!n.done&&['track','rune','camp','chest'].includes(n.t));
  return {text:sagaObjective(j,k),op:'sagaTarget:'+n,label:sagaObjective(j,k)};
 }
 const d=pathTo(j,k||'lair');
 const goal=k?sagaObjective(j,k):earlyReady280(j)?'Optional · +'+steelYield(j)+' steel':sagaFinish[m.end]||sagaFinish.fight;
 return {text:compass[d]+' · '+goal,op:'door:'+d,label:'Go '+compass[d].toLowerCase(),d};
}
function sagaRoomsValid(j){
 const m=j.saga,q=j.rooms;
 if(!m||!sagaAddress(m.region,m.kind,m.index)||(m.risk!==undefined&&typeof m.risk!=='boolean')||m.risk&&(m.kind!=='contract'||m.replay||m.variant!==m.index%4)||!q?.entry||!q.lair||!Object.hasOwn(q,j.room)||!q[j.room].seen||
  !Number.isInteger(m.floor)||!Number.isInteger(m.floors)||m.floor<0||m.floor>=m.floors||m.floors>3||
  !Array.isArray(m.targets)||!m.targets.length||!m.targets.every(k=>Object.hasOwn(q,k)&&k!=='hollow'&&k!=='lair'))return false;
 if(m.ruling189!==undefined&&(m.kind!=='story'||![1,2].includes(m.ruling189)))return false;
 if(m.encounter&&!sagaEventValid(j))return false;
 const keys=Object.keys(q),used=new Set();
 if(!sagaTasks.some(task=>task[2]===m.tag)||!Number.isInteger(m.seed)||m.seed<0||m.seed>4294967295||m.variant!==(m.kind==='contract'?m.index%4:-1)||m.floors!==(m.watch?3:m.kind==='contract'?1:m.kind==='story'?(m.index===0&&m.region===0?1:3):2))return false;
 if(keys.length<8||keys.length>24||!!j.cleared!==!!m.awarded||m.kind==='story'&&m.index===7&&![0,1].includes(m.choice))return false;
 for(const k of keys){
  const room=q[k];
  if(!/^(entry|lair|hollow|r[1-9][0-9]?)$/.test(k)||!room||!sceneKinds.includes(room.kind)||!Number.isInteger(room.gx)||room.gx<0||room.gx>4||!Number.isInteger(room.gy)||room.gy<0||room.gy>4)return false;
  const loc=5*room.gy+room.gx;if(used.has(loc))return false;used.add(loc);
  if(!room.exits||!Array.isArray(room.nodes)||!room.nodes.length||!room.nodes.every(n=>n&&Number.isFinite(n.x+n.z)&&['camp','chest','food','stone','wood','trap','track','rune','boar','wolf','boss'].includes(n.t)))return false;
  if(room.circuit){
   const cells=room.nodes.filter(n=>n.plate);
   if(cells.length!==6||cells.some((p,i)=>p.t!=='track'||(i===5?p.plate!=='end':!Object.hasOwn(cardinal,p.plate))))return false;
   if(cells.some((p,i)=>i&&p.done&&!cells[i-1].done))return false;
  }
  for(const [d,v] of Object.entries(room.exits)){
   const next=q[v];
   if(!Object.hasOwn(cardinal,d)||next?.exits?.[opposite[d]]!==k||next.gx!==room.gx+cardinal[d][0]||next.gy!==room.gy+cardinal[d][1])return false;
  }
 }
 const open=new Set(['entry']);
 for(const k of open)if(k!=='lair'&&k!=='hollow')for(const next of Object.values(q[k].exits))open.add(next);
 return open.size===keys.length;
}

// The skyline and palette echo the terrain behind each map.
function sagaBanner(r,caption){
 const a=sagaBooks[r],sky=['507774','3d8db5','cf7541','758bb3','aa3937','657857','6261a4','705179','35825f','258d91','814450','6d5485'][r];
 const water=[1,5,9].includes(r),town=[4,7,10,11].includes(r);
 const pine=(x,y,size)=>'<path transform="translate('+x+' '+y+') scale('+size+')" d="M0 0L-9 21H-5L-14 34H-7L-18 51H18L7 34H14L5 21H9Z"/>';
 return '<div class="sagaHero" style="--saga-sky:#'+sky+'"><svg viewBox="0 0 340 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle fill="#ffd789" cx="276" cy="34" r="19"/><path fill="#ffe3b9" opacity=".5" d="M106 24l76 -3 25 3zM208 37l88 -4 34 4zM120 14l20 -3 43 3z"/><path fill="#27192b" opacity=".35" d="M0 76L90 22 120 56 194 6 242 54 308 31 340 67V110H0Z"/><g fill="#171a2a">'+
 (water?'<path d="M215 74h99l-15 11h-69zm48-3V18l-43 53zm5 0V26l37 45z"/><path d="M0 89l300 -1 40 7v15H0Z"/>':
 town?'<path d="M195 88V43h17V24l12-19 12 19v33h20V38h5v7h6v-7h6v7h7v-7h6v17h13V29l11-15 11 15v34h19v47H0V94z"/><path fill="#fbe099" d="M221 29h5v10h-5zm45 24h6v13h-6zm40-18h6v12h-6z"/>':
 (r===2?'<path d="M184 90l47-51 25 31 36-47 48 66v21H0z"/>':pine(200,35,.9)+pine(234,10,1.5)+pine(283,53,.75)+pine(319,25,1.2))+
 '<path d="M0 72Q153 61 235 77T340 69V110H0Z"/>')+'</g></svg><div><small>Region '+(r+1)+' / 12</small><strong>'+a.name+'</strong><span>'+caption+'</span></div></div>';
}
function sagaBookProgress(b,k){return k==='story'?b.story:b[k].length}
function sagaBookDoor(r){return 'sagaBook:'+r}
function sagaShowDoor(r,k,i){return 'sagaShow:'+r+':'+k+':'+i}
function sagaNote(title,text){
 return '<details class="sagaNote"><summary>'+icon('quest')+'<span>'+title+'</span></summary><div>'+text+'</div></details>';
}
function sagaPortrait15(r){
 const cloth=['#61aa94','#6889b4','#cb8461','#a474a2'][r%4],skin=['#ffd3ab','#a86545','#dd945b'][r%3];
 return '<i class="portrait15" aria-hidden="true"><svg viewBox="0 0 40 44"><path fill="'+cloth+'" stroke="#edc27f" d="M2 39Q2 3 20 2Q38 3 38 39L20 43Z"/><path fill="#302331" d="M7 28Q7 8 20 8Q34 8 33 28L20 37Z"/><path fill="'+skin+'" d="M11 19L22 12L29 20L27 28L20 33L13 28Z"/><path stroke="#332330" stroke-width="3" d="M14 22h3m6 0h3"/><path stroke="#8e5037" d="M18 28h4"/><path fill="#ffcf80" d="M20 33l4 4-4 4-4-4Z"/></svg></i>';
}
function sagaTile(op,pic,title,tag,active=false){
 const face=op.startsWith('sagaList:')&&op.endsWith(':bond')?sagaPortrait15(Number(op.split(':')[1])):icon(pic);
 return btn(op,face+'<span><b>'+title+'</b><small>'+tag+'</small></span>','sagaTile'+(active?' needed':''));
}
function sagaBar(actions){
 return '<nav class="sagaBar">'+actions.map(([op,pic,title])=>btn(op,icon(pic)+'<span>'+title+'</span>','sagaTab')).join('')+'</nav>';
}
function sagaSheet(title,pic,body){
 panel(title,pic,'<div class="sagaSheet">'+body+'</div>',false);
}
function sagaGate15(s,r){
 if(s.chapter<2)return 'Royal chapter '+Math.min(10,s.chapter+1)+' · Finish chapter 2';
 if(r>sagaRegion(s))return 'Finish '+sagaBooks[r-1].name;
 if(r>0&&s.chapter<10)return 'Royal chapter '+(s.chapter+1)+'/10 · Finish the royal story';
 if(r>=4&&lvl(s,'keep')<r)return 'Highkeep '+lvl(s,'keep')+' / '+r;
 return '';
}
function sagaRecruit15(r){
 const n=state.saga.books[r].bond.length;
 return n<2?'Recruit '+n+'/2 '+(n?'●':'○')+'○<br>'+sagaBooks[r].bonds[n]:'✓ Recruited · Bond '+Math.floor(n/2)+'/4';
}
function sagaPanel(r=sagaRegion(state)){
 const s=state,a=sagaInit(s),b=a.books[r],book=sagaBooks[r];
 if(!book)return sagaAtlas();
 const gate=sagaGate15(s,r);
 let body=sagaBanner(r,book.arc);
 const saved=s.routes270?.active?.r===r?s.routes270.active:null;
 if(gate)body+='<div class="sagaLead">◇ Locked · '+gate+'</div>'+(r>sagaRegion(s)?'<small>Current region · '+sagaBooks[sagaRegion(s)].name+'</small>':'')+sagaNote('Prologue',book.story[0]);
 else{
  body+='<div class="sagaChain" aria-label="'+b.story+' of 8 episodes complete">'+book.titles.map((_,i)=>'<b class="'+(i<b.story?'done':i===b.story?'now':'')+'">'+(i<b.story?'✓':i+1)+'</b>').join('')+'</div>';
  if(b.story<8){
   const m=sagaRecommend(s,r,false);
   if(!m)body+='<div class="sagaLead">◇ Episode '+(b.story+1)+' · 1 seal needed</div><small>Win an errand, ordeal or new contract'+(r?'':' · Or solve a local case')+'</small>';
   if(m){
    const resume=saved&&same270(saved,r,m.kind,m.index);
    const tag=m.kind==='story'?'Episode '+(b.story+1)+' of 8':'1 seal needed for episode '+(b.story+1);
    body+='<section class="sagaNext">'+sagaTile(sagaShowDoor(r,m.kind,m.index),sagaPics[m.kind],m.title,(resume?'Resume · ':'')+tag,true)+(m.kind==='story'?'':'<small class="sealHelp290">Win an errand, ordeal or new contract</small>')+'</section>';
   }
  }else{
   body+='<div class="sagaLead">✓ Story complete</div><small>'+(b.choice?book.right:book.left)+' · +5 '+['wood','stone','food','coins'][r%2*2+b.choice]+' per Saga win</small>';
   if(typeof taleEnding189==='function'&&r===11)body+=taleEnding189(s);
   if(r===11&&a.ending>=0)body+=sagaNote(sagaEndings[a.ending][0],sagaEndings[a.ending][1])+(typeof finale5==='function'?finale5(s):'')+(typeof succession6==='function'?succession6(s):'')+(typeof dominionEnding7==='function'?dominionEnding7(s):'');
   else if(r<11)body+=cta(sagaBookDoor(r+1),'Next · '+sagaBooks[r+1].name);
   body+='<h3>Optional epilogue</h3>';
   const marks=[0,1,2,3].filter(f=>b.watch&1<<f).length;
   if(b.contract.length)body+=sagaTile('sagaWatch:'+r,'fire','Watchfires',marks+' / 4 · Permanent gifts',marks<4);
  }
  body+='<div class="sagaGrid">'+['bond','city','trial','contract'].map(k=>{
   const have=b[k].length,active=have<sagaCounts[k]&&b.story<8&&sagaSeals(s,r)<b.story;
   const resume=saved?.k===k,progress=k==='bond'?sagaRecruit15(r):have+' / '+sagaCounts[k]+(have===sagaCounts[k]?' ✓':'');
   return sagaTile('sagaList:'+r+':'+k,k==='bond'?sagaRoles15[r%4][1]:sagaPics[k],k==='bond'?book.friend:sagaLabels[k],(resume?'Resume · ':active?'+1 seal · ':'')+progress,active||resume);
  }).join('')+'</div>';
  if(caseSeals189(s,r))body+='<small>'+icon('quest')+'Witnesses · '+caseSeals189(s,r)+' seals · '+(priorVerdict189(s,r)===1?'Scout route':'Guard route')+'</small>';
  if(typeof jobsBoard41==='function')body+=jobsBoard41(s,r).replace('<details class="board41" open','<details class="board41"');
 }
 body+=sagaBar([['sagaAtlas','map','Regions'],['sagaCrew','helm','Companions'],...(!gate?[['sagaList:'+r+':story','quest','Episodes']]:[])]);
 sagaSheet('Sagas','map',body);
 if(typeof bindJobs41==='function')bindJobs41(modal.querySelector('.sagaSheet'),r);
}
function sagaAtlas(){
 const r=sagaRegion(state);
 const all=sagaBooks.map((a,i)=>sagaTile(sagaBookDoor(i),i<r?'crown':'map',a.name,sagaGate15(state,i)||state.saga.books[i].story+'/8 episodes',i===r)).join('');
 sagaSheet('Regions','map','<div class="sagaGrid">'+all+'</div>');
}
const sagaRoles15=[['Forager','wood'],['Guard','shield'],['Scout','map'],['Trader','gold']];
const sagaType15={bond:'Errand',story:'Episode',city:'Route',contract:'Contract',trial:'Ordeal'};
function sagaBenefit15(k,r){
 return {bond:'Two errands recruit '+sagaBooks[r].friend+' · Every pair improves a Saga skill',story:'Episode 8 sets a permanent income and 9 votes',city:'Build first · Secure each route for +3 goods per Saga win',trial:'Each new ordeal earns 1 seal and extra Starsteel',contract:'New wins · +1 seal and 1 faction vote'}[k];
}
function sagaMenu(r,k,tab=0){
 const a=sagaBooks[r],b=state.saga.books[r],n=sagaBookProgress(b,k);
 let body=sagaBanner(r,sagaLabels[k]+' · '+n+'/'+sagaCounts[k])+'<small class="sagaLead">'+sagaBenefit15(k,r)+'</small>';
 const saved=state.routes270?.active;
 if(saved?.r===r&&saved.k===k)body+=resume270(state);
 if(k==='contract'){
  const origin=worldReturn?.selection;
  if(origin&&r===sagaRegion(state)&&typeof localContract270==='function')body+=localContract270(state,origin);
  const marks=[0,1,2,3].map(f=>b.contract.filter(i=>i%4===f).length);
  body+='<div class="sagaTabs">'+sagaFactions.map((v,i)=>btn('sagaList:'+r+':'+k+':'+i,v.replace('The ','')+' · '+marks[i]+'/10','sagaTab'+(tab===i?' selected':''))).join('')+'</div>';
 }
 const entries=Array.from({length:sagaCounts[k]},(_,i)=>i).filter(i=>k!=='contract'||i%4===tab);
 const order=i=>sagaDone(state,r,k,i)?2:sagaLock(state,r,k,i)?1:0;
 if(k!=='story')entries.sort((x,y)=>order(x)-order(y));
 body+='<div class="sagaRows">';
 for(const i of entries){
  const job=sagaJob(state,r,k,i),why=sagaLock(state,r,k,i);
  const sub=job.replay?(k==='contract'?'Replay · ¼':'Done'):why.replace('Finish chapter','Finish episode')||sagaTasks[job.objective][0]+' · '+job.floors+' stage'+(job.floors===1?'':'s');
  body+=sagaTile(sagaShowDoor(r,k,i),job.replay?'crown':sagaTaskArt[job.objective],k==='contract'?a.sites[Math.floor(i/4)]:job.title,sub);
 }
 body+='</div>';
 sagaSheet(k==='bond'?a.friend:sagaLabels[k],sagaPics[k],body+sagaBar([[sagaBookDoor(r),'map','Region'],['sagaCrew','helm','Companions']]));
}
const sagaTaskArt=['wolf','shield','fire','chest','gem','map','sword','gem','heart','crown'];
function sagaCourt15(s,x=-1){
 const tally=sagaFame(s),result=v=>{
  const n=Math.max(...v),winner=sagaFactions[v.indexOf(n)];
  return winner+' '+n+(v.filter(y=>y===n).length>1?' · Wins tie':'');
 };
 const now='Leading · '+result(tally);
 if(x!==-1)tally[x]+=9;
 return '<div class="sagaLead">'+now+(x===-1?'':'<br>After victory · '+result(tally))+'</div><small>Ties favor '+sagaFactions.map(v=>v.replace('The ','')).join(' › ')+'</small>';
}
function sagaBrief(r,k,i,selection='standard'){
 const s=state,m=sagaJob(s,r,k,i),a=sagaBooks[r],lock=sagaLock(s,r,k,i);
 const start='sagaStart:'+r+':'+k+':'+i+':',preview='sagaPreview:'+r+':'+k+':'+i+':';
 const back=k==='story'?sagaBookDoor(r):'sagaList:'+r+':'+k+':'+i%4;
 const mode=k==='contract'&&!m.replay,policy=k==='story'&&i===7;
 const risk=mode&&selection==='risk',outdoor=mode&&selection==='outdoor',price=sagaPay(s,{...m,risk});
 let body=sagaBanner(r,m.title);
 const routes=choice=>{
  const short=typeof routeButton270==='function'?routeButton270(s,r,k,i,choice):'';
  return short?'<div class="routeChoice290"><small>Same progress · Choose one</small>'+short+'<b>Full expedition</b></div>':'';
 };
 const choice=!lock&&!m.replay&&selection==='standard'&&!policy?routes(-1):'';
 body+=choice;
 if(lock){
  body+='<div class="sagaLead">'+lock.replace('Finish chapter','Finish episode')+'</div>';
  if(k==='city'&&lock.startsWith('Build '))body+='<small>'+sagaBenefit15(k,r)+'</small>'+cta('plan:'+sagaWorkers[r][i],'View building plan');
 }else{
  if(k==='story')body+='<div class="brief15">'+m.description+'<small>'+a.rule+'</small></div>';
  if(k==='city')body+='<div class="brief15">'+structures[sagaWorkers[r][i]][0]+' · +3 '+['wood','stone','food','coins'][i]+' per Saga win</div>';
  if(k==='bond')body+='<div class="brief15">'+a.friend+' · '+sagaRecruit15(r)+'</div>';
  if(mode)body+='<div class="options15">'+['standard','outdoor','risk'].map((v,n)=>btn(preview+v,['Standard','Outdoors','Wager'][n],'sagaTab'+(selection===v?' selected':''))).join('')+'</div>';
  if(outdoor){
   const {land,tier}=fieldOrder(r,i),field=regions23[land];
   body+='<div class="brief15">'+field.name+' · Danger '+tier+'<small>'+field.title+' · Defeat the boss</small></div>'+routeTag('land:'+land);
  }else{
   if(risk){
    const bet=sagaBets[m.variant],g=bet.resource,premium=price[g]-sagaPay(s,m)[g];
    body+='<div class="brief15">'+bet.title+' · +'+premium+' '+g+'<small>'+bet.rule+'</small></div>';
   }
   body+='<div class="sagaSequence">'+Array.from({length:m.floors},(_,f)=>{
    const n=sagaStage(m,f);
    return '<div>'+icon(sagaTaskArt[n])+'<span>'+(f+1)+' · '+sagaTasks[n][0]+'</span></div>';
   }).join('')+'</div>'+routeTag('saga:'+r);
   if(k==='trial'&&i===1||r===4||m.variant===1&&risk)body+='<small class="sagaLead">Armor · Dodge, then counter</small>';
  }
  if(mode)body+='<small>'+icon('heart')+(risk&&m.variant===0?Math.floor(health(s)*.55):health(s))+'/'+health(s)+' HP · +1 vote · '+sagaFactions[m.variant]+'</small>';
  body+='<div class="sagaLead">'+(choice||policy?'Either route':'On victory')+' · '+(m.replay?'Replay ¼ · 18 XP':'60 XP')+(outdoor?' + Field loot':'')+'</div>'+prices(price);
  if(!outdoor&&!risk&&earlyRoute280(m))body+='<small class="sagaLead">Finish at the goal · Optional last room +'+steelYield({id:a.zone})+' steel +25 XP</small>';
  if(!r&&k!=='contract')body+=s.chapter<10?sagaNote('Later · Restoration grant','Finish the royal story to collect this grant.'+prices(restorationGoods(k==='city'||k==='trial'?2:1))):'<small class="sagaLead">Restoration grant included</small>';
  if(policy){
   const chosen=['0','1'].includes(selection);
   body+='<div class="sagaLead">'+a.boss+' · Choose the region’s future</div><small>Applies on victory'+(r===11?' · Final vote sets the ending':'')+'</small>'+[a.left,a.right].map((v,choice)=>{
    const x=r%2*2+choice;
    return sagaTile(preview+choice,'crown',(String(choice)===selection?'✓ ':'')+v,sagaFactions[x]+' +9 · +5 '+['wood','stone','food','coins'][x]+' per Saga win',String(choice)===selection);
   }).join('')+sagaCourt15(s,chosen?r%2*2+Number(selection):-1);
   if(chosen)body+=routes(+selection)+cta(start+selection,'Set out · '+(selection==='1'?a.right:a.left));
  }else body+=cta(outdoor?'sagaField:'+r+':contract:'+i:start+'-1'+(risk?':risk':''),outdoor?'Set out · Outdoors':risk?'Set out · Wager':'Set out');
 }
 if(k!=='story'||lock)body+=sagaNote(k==='bond'?a.friend:'Story',m.description+'<p>'+a.rule+'</p>');
 body+=sagaBar([[back,'map','Back'],['sagaAtlas','crown','Regions']]);
 sagaSheet(sagaType15[k]+' '+(i+1)+' · '+m.floors+' stage'+(m.floors===1?'':'s'),sagaPics[k],body);
}
function sagaCrew(compare=-1){
 if(typeof companionsPanel270==='function')return companionsPanel270(compare);
 const a=state.saga,f=sagaFame(state),pics=sagaRoles15.map(v=>v[1]);
 const bonus=(r,n=Math.max(1,Math.floor(a.books[r].bond.length/2)))=>['+'+n*4+' base timber','-'+n+' enemy damage','-'+n*2+' trap damage','+'+n*4+' base coins'][r%4];
 let h='<h3>Saga only · '+a.followers.filter(i=>i>=0).length+'/2 allies</h3><div class="partySeats">'+a.followers.map(i=>i<0?'<span>○ Empty</span>':'<span>'+sagaPortrait15(i)+sagaBooks[i].friend+'<small>'+bonus(i)+'</small></span>').join('')+'</div>';
 if(compare>=0&&a.books[compare]?.bond.length>=2&&!a.followers.includes(compare)&&!a.followers.includes(-1)){
  h+='<h3>Invite '+sagaBooks[compare].friend+' · '+bonus(compare)+'</h3><small>Benched allies keep their bond</small>';
  for(const i of a.followers)h+=sagaTile('sagaSwap:'+compare+':'+i,pics[i%4],'Bench '+sagaBooks[i].friend,bonus(i)+' → '+bonus(compare));
  h+=btn('sagaCrew','Cancel','sagaTab');
 }
 h+='<p>Two errands recruit an ally. Active skills apply automatically.</p><h3>Roster</h3>';
 for(const [r,b] of a.books.entries()){
  if(r>sagaRegion(state))break;
  const n=Math.floor(b.bond.length/2),active=a.followers.includes(r),full=n&&!active&&!a.followers.includes(-1);
  const prompt=state.chapter<2?'Finish royal chapter 2':full?'Compare':active?'Bench':n?'Invite':sagaRecruit15(r);
  h+=btn((full?'sagaCompare:':'sagaJoin:')+r,sagaPortrait15(r)+'<span><b>'+sagaBooks[r].friend+' · '+sagaRoles15[r%4][0]+'</b><small>'+bonus(r)+' · '+prompt+'</small></span>','sagaTile'+(active?' needed':''),'',state.chapter<2||!n);
 }
 const governor=typeof governor6==='function'&&governor6(state);
 if(governor)h+='<p>Governor · '+governor.name+' · Trust '+governor.loyalty+'/5</p>';
 h+=sagaNote('Court votes',sagaCourt15(state)+(a.ending>=0?'<div>Final verdict · '+sagaFactions[a.ending]+'</div>':'')+f.map((v,i)=>'<div class="sagaFavor">'+sagaFactions[i]+'<b>'+v+'</b></div>').join(''));
 const fromMap=modal.querySelector('.cvChart,.mapParty10');
 sagaSheet('Companions','helm',(fromMap?'<div class="mapParty10">'+h+'</div>':cta('sagas','Region','')+h));
}
function sagaRecap(j){
 const m=j.saga,a=sagaBooks[m.region];
 return '<p class="note">'+a.name+' · '+(m.watch?watchPlan(state,m.region,m.variant).title+(m.awarded?' · '+watchGifts[m.variant]:''):sagaJob(state,m.region,m.kind,m.index).title)+(m.awarded?' · Secured':' · Interrupted')+'</p>';
}

function sagaCanDecide(j){
 const m=j?.saga;
 return !!(m?.encounter&&!m.encounter.used&&!j.cleared&&!m.stageWon&&j.room==='entry'&&!threat(j)&&!(j.shot>0)&&j.turns===m.startTurn);
}
function sagaFieldOffer(j){
 const e=j.saga.encounter;
 if(!e)return '';
 const [name,pic,a,b]=sagaEvents[e.id];
 if(sagaCanDecide(j))return '<div class="sagaLead">'+name+' · Before leaving camp</div><div class="sagaGrid sgTactics">'+[a,b].map(([title,helper],i)=>sagaTile('sagaOption:'+i,pic,title,helper)).join('')+'</div><div id="sagaConfirm15"></div>';
 if(!e.used)return '';
 return '<div class="sagaLead">'+(e.option?b:a)[0]+(e.id===3?' · '+(e.complete?'✓':e.lost?'Lost':e.left+' doors'):'')+'</div>';
}
function sagaMap(j){
 const m=j.saga,a=sagaBooks[m.region],h=sagaHint(j);
 const mapped=Object.entries(j.rooms).some(([k,q])=>q.charted&&!q.seen&&(k!=='hollow'||j.tracked));
 let body='<div class="sagaStatus"><b>Stage '+(m.floor+1)+'/'+m.floors+'</b><span>▥ Rooms '+visited(j)+'/'+Object.keys(j.rooms).length+'</span></div><div class="brief15">'+h.text+'<small>'+a.rule+'</small></div>'+(earlyReady280(j)?cta('sagaEarly280','Finish &amp; return · 60 XP'):h.d?'':cta(h.op,h.label))+
 findBadge(j.fieldFind)+adventureChart(j)+
 (sagaCanDecide(j)?'<details class="detour91"><summary>'+icon('map')+'Optional detour</summary>'+sagaFieldOffer(j)+'</details>':sagaFieldOffer(j));
 if(m.watch)body+='<small class="sagaLead">'+watchRules[m.variant]+'</small>';
 if(m.risk)body+='<small class="sagaLead">'+sagaBets[m.variant].rule+'</small>';
 const secret=j.rooms.hollow&&j.tracked?'Treasury unlocked':'';
 body+=sagaNote('Field journal',a.name+' · '+m.goal+'<p>'+secret+'</p>'+prices(j.loot)+
  '<div class="sagaLegend"><div>● Visited</div>'+(mapped?'<div>◇ Charted</div>':'')+'<div>▲ You</div></div>')+
  sagaBar([['close','map','Resume'],['leave','crown','Town']]);
 sagaSheet(a.name,'map',body);
 bindAdventureChart(j);
}
function sagaAction(a){
 const route=state.journey;
 if(a==='sagaEarly280'||a==='leave'&&earlyReady280(route))return earlyAction280(state,route);
 if(route?.saga&&current(route).circuit&&(a.startsWith('target:')||a.startsWith('sagaTarget:'))){
  const n=route.nodes[Number(a.split(':')[1])];
  if(n?.plate&&!n.done){
   closePanel();goal={x:n.x,z:n.z,plate:n};return true;
  }
 }
 if(!a.startsWith('saga'))return false;
 const [op,p,k,v,w,risk]=a.split(':'),r=Number(p),i=Number(v),j=state.journey;
 if(j){
  if(!j.saga)return false;
  if(op==='sagaTactics'&&sagaCanDecide(j))sagaSheet('At the crossroads','map',sagaFieldOffer(j)+cta('close','Decide later',''));
  if(op==='sagaOption'&&[0,1].includes(r)&&sagaCanDecide(j)){
   const box=modal.querySelector('.sgTactics');
   if(box){
    box.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('needed',i===r);b.setAttribute('aria-pressed',i===r);b.querySelector('b').textContent=(i===r?'✓ ':'')+sagaEvents[j.saga.encounter.id][i+2][0]});
    const area=modal.querySelector('#sagaConfirm15');
    area.innerHTML=cta('sagaDecide:'+r,'Choose '+sagaEvents[j.saga.encounter.id][r+2][0]);
    area.scrollIntoView({block:'nearest'});
   }
  }
  if(op==='sagaDecide'&&sagaDecide(state,r)){
   stick=null;goal=null;buttonHeld=false;recenter();refresh();
   toast(sagaEvents[j.saga.encounter.id][r+2][0]);
  }
  if(op==='sagaTarget'&&j.nodes[r]){closePanel();approach(j.nodes[r])}
  if(op==='sagaPuzzle'&&sagaHint(j).op==='sagaPuzzle')sagaPuzzle(j);
  if(op==='sagaCross'&&j.saga.stageWon){
   const n=j.saga.floor+2,max=health(state);
   const gains=base=>{const end=Math.min(max,j.hp+Math.ceil(max*(base+.05*bellRank(state,2))));return '+'+(end-j.hp)+' HP · '+end+'/'+max};
   panel('Road ahead','map',sagaBanner(j.saga.region,'Stage '+n+' / '+j.saga.floors)+' '+
    row('sagaMarch:camp','heart','Rest at the spring',gains(.6))+row('sagaMarch:arm','sword','Sharpen steel',gains(.2)+' · +7 damage until the next camp'),false);
  }
  if(op==='sagaMarch'&&sagaAdvance(state,p)){
   stick=null;goal=null;buttonHeld=false;recenter();refresh();toast('Map · '+sagaEvents[j.saga.encounter.id][0]);
  }
  return true;
 }
 if(op==='sagas'||op==='saga')sagaPanel();
 else if(op==='sagaAtlas')sagaAtlas();
 else if(op==='sagaBook')sagaPanel(r);
 else if(op==='sagaCrew')sagaCrew();
 else if(op==='sagaCompare')sagaCrew(r);
 else if(op==='sagaSwap'){
  const f=state.saga.followers,slot=f.indexOf(Number(k));
  if(slot>=0&&Number(k)>=0&&state.chapter>=2&&state.saga.books[r]?.bond.length>=2&&!f.includes(r)&&!f.includes(-1)){
   f[slot]=r;save();sagaCrew();
  }
 }
 else if(op==='sagaPreview'&&sagaAddress(r,k,i)){
  const pos=modal.firstElementChild.scrollTop;
  sagaBrief(r,k,i,w);
  modal.firstElementChild.scrollTop=pos;
 }
 else if(op==='sagaJoin'&&state.saga.books[r]?.bond.length>=2){
  const f=state.saga.followers;
  if(f.includes(r))f[f.indexOf(r)]=-1;
  else if(f.includes(-1))f[f.indexOf(-1)]=r;
  else{toast('Bench an ally to free a seat');return true}
  save();sagaCrew();
 }else if(op==='sagaList'&&sagaAddress(r,k,0))sagaMenu(r,k,i||0);
 else if(op==='sagaShow'&&sagaAddress(r,k,i)){
  const saved=state.routes270?.active;
  sagaBrief(r,k,i,saved&&same270(saved,r,k,i)&&saved.choice>=0?String(saved.choice):'standard');
 }
 else if(op==='sagaWatch')watchPanel(r);
 else if(op==='sagaVow')watchPanel(r,Number(k));
 else if(op==='sagaLight'&&startWatch(state,r,Number(k)))startRoad();
 else if(op==='sagaField'&&k==='contract'&&startCommission(state,r,i))startRoad();
 else if(op==='sagaStart'&&sagaLaunch(state,r,k,i,Number(w),risk==='risk')){
  startRoad();
 }
 return true;
}

// Keep the last four goals, never the player's location history. Prefer a
// different kind of errand when several chapter requirements are outstanding.
function sagaRecommend(s,r,completionist=true){
 const a=sagaInit(s),b=a.books[r],chapter=b?.story;
 if(!b||chapter>=8)return null;
 const need=sagaNeeds(chapter),recent=a.recent||[];
 if(!sagaLock(s,r,'story',chapter)&&(!completionist||Object.entries(need).every(([k,n])=>b[k].length>=n)))return sagaJob(s,r,'story',chapter);
 const pool=[];
 for(const k of ['city','bond','trial','contract']){
  if(b[k].length>=need[k])continue;
  for(const i of sagaList(s,r,k)){
   const m=sagaJob(s,r,k,i),pos=recent.indexOf(m.objective);
   const faction=k==='contract'?b.contract.filter(n=>n%4===i%4).length:0;
   const kind=['story','bond','city','trial','contract'].indexOf(k);
   let repeat=0;
   for(const [n,code] of (a.routeHistory189||[]).entries()){
    const age=16-n;
    if(Math.floor(code/10)%10===m.objective)repeat+=age;
    if(n<3&&Math.floor(code/100)===kind)repeat+=age*2;
   }
   const weight=repeat+(pos<0?0:1000-180*pos)+b[k].length/need[k]*20+faction;
   pool.push({weight,m});
  }
 }
 return pool.sort((a,b)=>a.weight-b.weight)[0]?.m||null;
}
function sagaStage(m,f){
 if(m.watch)return m.stages[f];
 if(f===m.floors-1)return m.objective;
 if(m.ruling189){
  const path=m.ruling189===1?[5,2,8,0]:[6,1,4,3];
  return path.filter(t=>t!==m.objective)[(m.index+f)%3];
 }
 // Offset both approaches by province. The final objective is always the one advertised.
 return (m.objective+1+(m.region*2+m.index+3*f+3)%9)%10;
}
const sagaFinish={fight:'Defeat the sentinel',camp:'Light the refuge',track:'Trace the escape',rune:'Raise the seal',chest:'Open the treasury'};
const sagaEmblems={fight:'sword',camp:'fire',track:'wolf',rune:'brassKey',chest:'chest'};
const sagaEvents=[
 ['Ferryman','map',['Scout ahead','Land at your next objective'],['Safe passage','Sail directly to camp']],
 ['Lookout','bow',['Town maps','Reveal every passage'],['Game trail','Open the hidden treasury route']],
 ['Sapper','build',['Breach','Break walls to open shortcuts'],['Clear spikes','Disable all floor traps']],
 ['Relief rider','heart',['Glass cargo','3 doors · No hits → Ward'],['Rush orders','Goal in 4 doors → Steel']],
 ['Masked envoy','helm',['Truce','Survey 3 places for a safe exit'],['Infiltrate','Solve a cipher for a safe exit']],
 ['Runewright','gem',['Wild magic','Replace one field task with a puzzle'],['Iron oath','Hunt a marked guard instead']],
 ['Caravan','bag',['Smuggle','Bring stores here · Forage'],['Ration','Bring the camp to you']],
 ['Horn keeper','shield',['Stand down','Dismiss the next common patrol'],['Challenge','Call a guard here for a blessing']]
];
function sagaSetEnd(q,m,t){
 const role={camp:'camp',track:'cache',chest:'vault',rune:'trial'};
 m.end=t;
 if(t==='fight')return;
 q.lair.kind=role[t];q.lair.nodes=[chestAt(t,0,-1)];
 q.lair.name={camp:'Refuge',track:'Hidden trail',rune:'The seal',chest:'The relief chest'}[t];
}
function rememberFinish(s,m){
 recallSaga189(s,m);
 s.saga.finishes=[m.end||'fight',...(s.saga.finishes||[])].slice(0,3);
}
function sagaPrepare(j,q,boss,recent,history=[]){
 const m=j.saga;
 const protect=boss||m.risk||m.kind==='trial'&&m.floor===m.floors-1||m.variant===1||
  m.region===0&&m.kind==='story'&&!m.index;
 const ending={track:'fight',camp:'track',escort:'camp',chest:'camp',survey:'rune',guard:'chest',puzzle:'rune',hunt:'fight',elite:'fight',rune:'fight'};
 let end=protect?'fight':ending[m.tag];
 if(!protect&&m.kind==='contract'&&m.variant===3&&end!=='chest')end='chest';
 // Keep named bosses and wager rules intact. Change the actual encounter when a finish repeats.
 const repeated=k=>recent[0]===k&&recent[1]===k;
 const seed=(m.seed+17*m.floor)>>>0;
 if(!protect&&repeated(end)){
  const options=['camp','chest','track','rune','fight'].filter(k=>!recent.includes(k)&&k!==m.tag);
  end=options[seed%options.length];
 }
 sagaSetEnd(q,m,end);
 if(!protect&&end==='track'&&m.tag!=='puzzle'&&(m.region===10||seed%3===1)){
  q.lair.circuit=true;q.lair.name='The hidden stair';q.lair.nodes=sagaCircuit(seed);
 }
 const pool=[0,3,5,6];
 if(q.hollow)pool.push(1);
 if(Object.values(q).some(r=>r.nodes.some(n=>n.t==='trap'))&&sagaWalls(q).length)pool.push(2);
 if(!protect&&end==='fight'&&!m.needsPuzzle&&!repeated('track'))pool.push(4);
 if(sagaPatrol(q,m))pool.push(7);
 const roll=(m.seed^(m.index*431+m.floor*1601+m.region*7))>>>0;
 const freshEvents=pool.filter(id=>!history.slice(0,3).some(n=>n%10===id+1));
 const options=freshEvents.length?freshEvents:pool;
 const id=options[roll%options.length];
 m.encounter={id,used:false};m.startTurn=j.turns;delete m.override;
}
function sagaPatrol(q,m){
 return Object.keys(q).find(k=>k.startsWith('r')&&!m.targets.includes(k)&&q[k].nodes.some(n=>!n.done&&enemy(n)&&!n.elite));
}
function sagaWalls(q){
 const walls=[];
 for(const [k,u] of Object.entries(q)){
  if(['lair','hollow'].includes(k))continue;
  for(const d of ['N','E']){
   if(u.exits[d])continue;
   const [x,y]=cardinal[d];
   const t=Object.keys(q).find(v=>!['lair','hollow'].includes(v)&&q[v].gx===u.gx+x&&q[v].gy===u.gy+y);
   if(t)walls.push([k,d,t]);
  }
 }
 return walls;
}
function sagaEventValid(j){
 const m=j.saga,e=m.encounter;
 if(!Number.isInteger(e.id)||!sagaEvents[e.id]||typeof e.used!=='boolean'||e.used&&![0,1].includes(e.option)||!Object.hasOwn(sagaFinish,m.end))return false;
 if(m.end==='fight'?!j.rooms.lair.nodes.some(enemy):!j.rooms.lair.nodes.some(n=>n.t===m.end))return false;
 if(sagaCanDecide(j)){
  if(e.id===1&&!j.rooms.hollow||e.id===7&&!sagaPatrol(j.rooms,m))return false;
  if((e.id===0||e.id===6)&&!Object.keys(j.rooms).some(k=>k!=='lair'&&j.rooms[k].kind==='camp'))return false;
 }
 return !e.used||e.id!==3||Number.isSafeInteger(e.left)&&e.left>=0&&e.left<=4&&Number.isFinite(e.hp)&&Object.hasOwn(j.rooms,e.mark);
}
function sagaLanding(j,k){
 current(j).nodes=j.nodes;
 j.room=k;j.nodes=current(j).nodes;current(j).seen=true;
 Object.assign(j,{x:0,z:3,walk:false,immune:.7,hit:0,swing:0,turns:j.turns+1});
}
function sagaArrival(j){
 const e=j.saga.encounter;
 if(e.id!==3||!e.used||e.complete||e.lost)return;
 e.left=Math.max(0,e.left-1);
 if(!e.option&&j.hp<e.hp)e.lost=true;
 if((!e.option&&!e.left||e.option&&j.room===e.mark)&&!e.lost){
  e.complete=true;j.boon=e.option?'steel':'guard';
 }else if(!e.left)e.lost=true;
}
function sagaDecide(s,choice){
 const j=s.journey,m=j?.saga,e=m?.encounter;
 if(!e||![0,1].includes(choice)||!sagaCanDecide(j))return false;
 const q=j.rooms;
 // Only commit at the starting camp. Returning after exploring cannot reroll a choice.

 const camp=Object.keys(q).find(k=>k!=='lair'&&q[k].kind==='camp');
 switch(e.id){
  case 0:
   sagaLanding(j,choice?camp:m.targets[0]);
   break;
  case 1:
   if(choice){j.tracked=true;q.hollow.charted=true;Object.values(q.hollow.exits).forEach(k=>q[k].charted=true)}
   else for(const [k,u] of Object.entries(q))if(k!=='hollow')u.charted=true;
   break;
  case 2:
   if(!choice)for(const [k,d,t] of sagaWalls(q)){
    q[k].exits[d]=t;q[t].exits[opposite[d]]=k;
    q[k].charted=q[t].charted=true;
   }
   else for(const room of Object.values(q))for(const n of room.nodes)if(n.t==='trap')n.done=true;
   break;
  case 3:
   Object.assign(e,{hp:j.hp,left:choice?4:3,mark:m.targets[0]});
   break;
  case 4:
   if(choice)m.needsPuzzle=true;
   else{
    const extra=Object.keys(q).filter(k=>k.startsWith('r')&&!m.targets.includes(k)).slice(0,3);
    m.targets.push(...extra);
   }
   sagaSetEnd(q,m,'track');
   break;
  case 5:{
   const u=q[m.targets[0]];
   delete u.circuit;
   if(!choice){
    u.kind='trial';u.nodes=[chestAt('rune',1,1)];m.needsPuzzle=true;
   }else{
    const sentry=monster(j.id,.7,-1,false,false);
    if(typeof heroEnemy==='function')heroEnemy(s,sentry,m.region,false);
    u.kind='hunt';u.nodes=[sentry];
   }
   m.override=choice?'Marked guard':'Rune cipher';
   break;
  }
  case 6:
   if(choice){
    // Objectives that require this particular fire keep their own copy.
    j.nodes.push(chestAt('camp',0,-1.3));
    if(!m.targets.includes(camp)){
     q[camp].nodes=[chestAt('track',0,0)];q[camp].kind='cache';
    }
   }else{
    for(const [k,u] of Object.entries(q))if(!m.targets.includes(k)&&k!=='lair'&&k!=='hollow'){
     const cargo=u.nodes.filter(n=>!n.done&&['food','wood','stone'].includes(n.t));
     if(!cargo.length||k==='entry')continue;
     u.nodes=u.nodes.filter(n=>!cargo.includes(n));
     if(!u.nodes.length)u.nodes.push(chestAt('track',1,0));
     const n=cargo[0];n.x=0;n.z=-1;j.nodes.push(n);break;
    }
    j.boon='forage';
   }
   break;
  case 7:{
   const u=q[sagaPatrol(q,m)],n=u.nodes.find(v=>enemy(v)&&!v.elite&&!v.done);
   u.nodes=u.nodes.filter(v=>v!==n);
   if(!u.nodes.length)u.nodes.push(chestAt('track',0,0));
   if(choice){n.x=0;n.z=-2;j.nodes.push(n);j.boon='steel'}
   else{u.kind='cache';u.charted=true}
   break;
  }
  default:return false;
 }
 if(q.hollow&&!Object.values(q).some(u=>u.nodes.some(n=>n.t==='track')))j.nodes.push(chestAt('track',-2,-2));
 e.used=true;e.option=choice;
 return true;
}

// Walk the six stones in arrow order. The first glows amber. The star closes
// the chain. Track nodes give no loot or XP, including after a reset.
function sagaCircuit(seed){
 const path=[[0,1,2,5,4,3],[1,2,5,4,3,0],[0,3,4,1,2,5]][seed%3];
 const variant=Math.floor(seed/3)%8;
 const nodes=path.map(k=>{
  let x=(k%3-1)*2.64,z=(Math.floor(k/3)-.5)*2.64;
  if(variant&1)x=-x;
  if(variant&2)z=-z;
  if(variant&4)[x,z]=[z,x];
  return chestAt('track',x,z);
 });
 for(const [i,n] of nodes.entries()){
  const v=nodes[i+1];
  n.plate=!v?'end':v.x>n.x?'E':v.x<n.x?'W':v.z>n.z?'S':'N';
 }
 return nodes;
}
function sagaCircuitProgress(q){return q.nodes.filter(n=>n.plate&&n.done).length}
function sagaCircuitCheck(q){
 let gap=false;
 for(const n of q.nodes)if(n.plate){
  if(!n.done)gap=true;
  else if(gap){
   for(const p of q.nodes)if(p.plate)p.done=false;
   q.misses=(q.misses||0)+1;
   return false;
  }
 }
 return true;
}
function sagaCircuitHUD(j){
 const q=current(j);
 if(!q.circuit)return;
 const plates=q.nodes.filter(n=>n.plate),i=sagaCircuitProgress(q);
 const stamp=j.room+'-'+i+'-'+(q.misses||0);
 if(q.touchStamp!==stamp){
  if(q.touchStamp&&q.misses&&i===0)toast('Broken path · Start on gold');
  else if(i===6)toast('Runes linked · Gate aligned');
  q.touchStamp=stamp;
 }
 // Drop the pulse after the first tap. Arrows show the path. The map still offers a hint.
 for(const {el,n} of pinList)if(n.plate){
  const first=n===plates[0];
  if(!el.classList.contains('sagaPlate')){
   el.classList.add('sagaPlate');
   el.classList.toggle('sagaStart',first);
   el.textContent=({E:'→',W:'←',S:'↓',N:'↑',end:'★'})[n.plate];
   el.setAttribute('aria-label',(first?'Start · ':'')+(compass[n.plate]||'Finish'));
  }
 }
 const p=plates.find(n=>!n.done&&(!goal?.plate||goal.plate===n)&&dist(n,j)<.54);
 if(q.contact&&(!p||q.contact!==plates.indexOf(p)+1))q.contact=0;
 if(!p||q.contact)return;
 q.contact=plates.indexOf(p)+1;
 harvest(state,p);makePins();save();
}

