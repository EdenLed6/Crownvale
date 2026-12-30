# Screen index | Crownvale 26.0 and 28.1
[Read the audit](../World-audit-26-vs-28.1.md) · [Full text and control data](screens.csv) · [Touch paths](touch.csv) · [Campaign and buildings](actions.csv)

Open any image link. Left is 26.0. Right is 28.1. The first 40 pairs are from Android. A held screen marks a path without an equivalent. Other views use staged browser renders of the shipped assets. Each pair is a checkpoint, not necessarily a unique menu.

The two numeric columns give buttons with an unobstructed center, then maximum vertical scroll distance in CSS pixels for a scrollable area. They include disabled buttons, exclude summary elements, and do not guarantee that a control works. Different positions in a long list affect which centers are visible. No dimensions were inferred from Android images.

## Android walk-through

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [01-town](01-town.jpg) / n/a / n/a / Fresh city. Same HUD, quest and bottom actions. /
/ [02-world](02-world.jpg) / n/a / n/a / World. Same starting geography, locked destinations and five tools. /
/ [03-briarwood](03-briarwood.jpg) / n/a / n/a / Briarwood. Same inn above dungeon, payout, route and pinned action. /
/ [04-inn](04-inn.jpg) / n/a / n/a / The Brindle Inn. Same Talk & Read objective and movement cue. /
/ [05-innBack](05-innBack.jpg) / n/a / n/a / Android Back restores the pin with Resume story in both. /
/ [06-tales](06-tales.jpg) / n/a / n/a / Tales. New stories row replaces Side quests. Inn interior stays behind both menus. /
/ [07-case](07-case.jpg) / n/a / n/a / The Empty Bed. Hearth Inn with the same six empty evidence slots. /
/ [08-clues](08-clues.jpg) / n/a / n/a / Three clues found. Same evidence and two-location tabs. /
/ [09-mill](09-mill.jpg) / n/a / n/a / Mill landing. Same second search scene. /
/ [10-clues](10-clues.jpg) / n/a / n/a / Six clues. Both present Compare clues. /
/ [11-deduction](11-deduction.jpg) / n/a / n/a / Same deduction choices. Selected the same answer in both. /
/ [12-resolution](12-resolution.jpg) / n/a / n/a / 26 reaches a reward decision. 28.1 continues into the hem puzzle. /
/ [13-hem](13-hem.jpg) / n/a / n/a / 26 held at decision. 28.1 enters Cart road after matching the cloth. /
/ [14-fork](14-fork.jpg) / n/a / n/a / 26 held. One wagon choice advances 28.1 to 1/3. /
/ [15-back](15-back.jpg) / n/a / n/a / Android Back restores Briarwood in both, skipping Tales. /
/ [16-sagas](16-sagas.jpg) / n/a / n/a / Locked Sagas. Party label becomes Companions. /
/ [17-crew](17-crew.jpg) / n/a / n/a / From Sagas. Empty seats become perk icons and a recruitment card. /
/ [18-return](18-return.jpg) / n/a / n/a / After two Back presses, same selected destination. /
/ [19-oaths](19-oaths.jpg) / n/a / n/a / Royal oaths. Local challenges now precede locked pledges. /
/ [20-local](20-local.jpg) / n/a / n/a / 26 held. 28.1 opens a district board with numbered steps, stars and an oath. /
/ [21-rewards](21-rewards.jpg) / n/a / n/a / Victory rewards. Same ledger and stock. Shorter payout description. /
/ [22-realm](22-realm.jpg) / n/a / n/a / Back then dismiss pin. Compare the changed landmark after the rescue split. /
/ [23-find](23-find.jpg) / n/a / n/a / Find. Same categories, first three routes, time and risk. /
/ [24-quests](24-quests.jpg) / n/a / n/a / Map quests. Both show Active, Build a sawmill and The Brindle Inn. /
/ [25-available](25-available.jpg) / n/a / n/a / Available. Same quest name, different location and counter. 6/6 versus 2/5. /
/ [26-wild](26-wild.jpg) / n/a / n/a / Wild lands. Same grid of twelve. Available filter persists. /
/ [27-frontiers](27-frontiers.jpg) / n/a / n/a / Frontiers. Same twenty markers and button rows. /
/ [28-zoom](28-zoom.jpg) / n/a / n/a / Realm and +. Same camera. Tales changes to Side quest. Look near the lower river too. /
/ [29-pan](29-pan.jpg) / n/a / n/a / Drag. Same offset. Check the Ninth stone ribbon. /
/ [30-saga-party](30-saga-party.jpg) / n/a / n/a / Saga party on the footer. Different titles, seats, perks and recruitment. /
/ [31-no-pin](31-no-pin.jpg) / n/a / n/a / Sagas from unselected map. Same chapter gate. Compare bottom-right action. /
/ [32-x](32-x.jpg) / n/a / n/a / X restores zoom and pan with the prior filter. /
/ [33-city](33-city.jpg) / n/a / n/a / City returns to the town HUD. Inn backdrop clears. /
/ [34-fresh-tales](34-fresh-tales.jpg) / n/a / n/a / World then Tales. Outdoor backdrop restored. Compare the two case counters. /
/ [35-stories](35-stories.jpg) / n/a / n/a / 26 held on Tales. 28.1 opens the illustrated Briarwood selector. /
/ [36-tent](36-tent.jpg) / n/a / n/a / 26 held. 28.1 tent opens The king's shadow with two outcome rewards. /
/ [37-field](37-field.jpg) / n/a / n/a / 26 held. Set out reaches the 4s road in 28.1. /
/ [38-road-back](38-road-back.jpg) / n/a / n/a / 26 held. Back on the road offers Back to trail or Return to town. /
/ [39-valley](39-valley.jpg) / n/a / n/a / 26 held. Walk reaches the playable infiltration field in 28.1. /
/ [40-valley-back](40-valley-back.jpg) / n/a / n/a / 26 held. Back in the field offers Continue or Abandon trip. /

## Opening

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [stage0-tales · Tales of the Vale](stage0-tales.jpg) / 9 / 0 / 10 / 0 / Briarwood stories replaces the Side quests heading. /
/ [stage0-sagas · Sagas](stage0-sagas.jpg) / 4 / 0 / 4 / 0 / Locked footer renamed. /
/ [stage0-sagaCrew · Companions](stage0-sagaCrew.jpg) / 3 / 0 / 2 / 0 / Party becomes Companions. Compare seat status and actions. /
/ [stage0-oaths · Royal oaths](stage0-oaths.jpg) / 6 / 0 / 7 / 0 / Adds Local challenges before four pledges. /
/ [stage0-steel · Victory rewards](stage0-steel.jpg) / 2 / 38 / 2 / 38 / Same amounts. Victory condition text shortened. /
/ [stage0-quests175 · Map quests](stage0-quests175.jpg) / 22 / 0 / 22 / 0 / Same copy and button sequence in this state. /
/ [stage0-find11 · Find a trip](stage0-find11.jpg) / 10 / 0 / 10 / 0 / Same copy and button sequence in this state. /
/ [stage0-outdoors](stage0-outdoors.jpg) / 26 / 0 / 26 / 0 / Same copy and button sequence in this state. /
/ [stage0-expeditions](stage0-expeditions.jpg) / 34 / 0 / 34 / 0 / Same copy and button sequence in this state. /
/ [stage0-map](stage0-map.jpg) / 23 / 0 / 23 / 0 / Same copy and button sequence in this state. /
/ [stage0-pin · Briarwood](stage0-pin.jpg) / 16 / 40 / 16 / 40 / Same copy and button sequence in this state. /

## Midgame

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [stage5-tales · Tales of the Vale](stage5-tales.jpg) / 9 / 0 / 10 / 0 / Briarwood stories replaces the Side quests heading. /
/ [stage5-sagas · Sagas](stage5-sagas.jpg) / 10 / 0 / 8 / 91 / Short mission and full trip share the episode. Footer moves down. /
/ [stage5-sagaCrew · Companions](stage5-sagaCrew.jpg) / 3 / 0 / 3 / 0 / Party becomes Companions. Compare seat status and actions. /
/ [stage5-oaths · Royal oaths](stage5-oaths.jpg) / 6 / 0 / 7 / 0 / Adds Local challenges before four pledges. /
/ [stage5-steel · Victory rewards](stage5-steel.jpg) / 2 / 0 / 2 / 0 / Same amounts. Victory condition text shortened. /
/ [stage5-quests175 · Map quests](stage5-quests175.jpg) / 25 / 0 / 25 / 0 / Same copy and button sequence in this state. /
/ [stage5-find11 · Find a trip](stage5-find11.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [stage5-outdoors](stage5-outdoors.jpg) / 26 / 0 / 26 / 0 / Same copy and button sequence in this state. /
/ [stage5-expeditions](stage5-expeditions.jpg) / 34 / 0 / 34 / 0 / Same copy and button sequence in this state. /
/ [stage5-map](stage5-map.jpg) / 23 / 0 / 23 / 0 / Same copy and button sequence in this state. /
/ [stage5-pin · Briarwood](stage5-pin.jpg) / 18 / 193 / 18 / 193 / Same copy and button sequence in this state. /

## Chapter 10 complete

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [stage10-tales · Tales of the Vale](stage10-tales.jpg) / 9 / 0 / 10 / 0 / Briarwood stories replaces the Side quests heading. /
/ [stage10-sagas · Sagas](stage10-sagas.jpg) / 10 / 0 / 8 / 91 / Short mission and full trip share the episode. Footer moves down. /
/ [stage10-sagaCrew · Companions](stage10-sagaCrew.jpg) / 3 / 0 / 3 / 0 / Party becomes Companions. Compare seat status and actions. /
/ [stage10-oaths · Royal oaths](stage10-oaths.jpg) / 6 / 0 / 7 / 0 / Adds Local challenges before four pledges. /
/ [stage10-steel · Victory rewards](stage10-steel.jpg) / 2 / 0 / 2 / 0 / Same amounts. Victory condition text shortened. /
/ [stage10-quests175 · Map quests](stage10-quests175.jpg) / 25 / 0 / 25 / 0 / Same copy and button sequence in this state. /
/ [stage10-find11 · Find a trip](stage10-find11.jpg) / 10 / 0 / 10 / 0 / Same copy and button sequence in this state. /
/ [stage10-outdoors](stage10-outdoors.jpg) / 27 / 0 / 27 / 0 / Same copy and button sequence in this state. /
/ [stage10-expeditions](stage10-expeditions.jpg) / 35 / 0 / 35 / 0 / Same copy and button sequence in this state. /
/ [stage10-map](stage10-map.jpg) / 24 / 0 / 24 / 0 / Same copy and button sequence in this state. /
/ [stage10-pin · Briarwood](stage10-pin.jpg) / 19 / 193 / 19 / 193 / Same copy and button sequence in this state. /

## Find and quest tracking

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [find-steel · Find a trip](find-steel.jpg) / 12 / 1856 / 12 / 1856 / Same copy and button sequence in this state. /
/ [find-ink · Find a trip](find-ink.jpg) / 12 / 2454 / 12 / 2454 / Same copy and button sequence in this state. /
/ [find-ore · Find a trip](find-ore.jpg) / 11 / 1871 / 11 / 1871 / Same copy and button sequence in this state. /
/ [find-keepsake · Find a trip](find-keepsake.jpg) / 10 / 0 / 10 / 0 / Same copy and button sequence in this state. /
/ [find-tale · Find a trip](find-tale.jpg) / 11 / 1748 / 11 / 1748 / At home breadcrumb changes from Realm to World. /
/ [book-available · Map quests](book-available.jpg) / 30 / 400 / 30 / 400 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [book-completed · Map quests](book-completed.jpg) / 19 / 0 / 19 / 0 / Same copy and button sequence in this state. /
/ [track-pale](track-pale.jpg) / 24 / 0 / 24 / 0 / Same copy and button sequence in this state. /
/ [pin-pale · Briarwood](pin-pale.jpg) / 20 / 0 / 20 / 0 / Same copy and button sequence in this state. /
/ [track-case0](track-case0.jpg) / 24 / 0 / 24 / 0 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [pin-case0 · Briarwood](pin-case0.jpg) / 19 / 193 / 19 / 193 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [track-bells](track-bells.jpg) / 24 / 0 / 24 / 0 / Same copy and button sequence in this state. /
/ [pin-bells · Briarwood](pin-bells.jpg) / 19 / 193 / 19 / 193 / Same copy and button sequence in this state. /
/ [track-moon](track-moon.jpg) / 24 / 0 / 24 / 0 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [pin-moon · Briarwood](pin-moon.jpg) / 19 / 193 / 19 / 193 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [track-job0-0-0](track-job0-0-0.jpg) / 24 / 0 / 24 / 0 / Same copy and button sequence in this state. /
/ [pin-job0-0-0 · Briarwood](pin-job0-0-0.jpg) / 17 / 109 / 17 / 109 / Same copy and button sequence in this state. /
/ [gate-cinder · The Cinder Gate · Dungeon](gate-cinder.jpg) / 20 / 0 / 20 / 0 / Same copy and button sequence in this state. /
/ [pale-preview · The Pale King](pale-preview.jpg) / 18 / 0 / 18 / 0 / Same copy and button sequence in this state. /
/ [inn · The Brindle Inn](inn.jpg) / 3 / 0 / 3 / 0 / Same copy and button sequence in this state. /
/ [inn-return · Tales of the Vale](inn-return.jpg) / 9 / 0 / 10 / 0 / Briarwood stories replaces the Side quests heading. /

## World windows

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [open-nine · The ninth stone](open-nine.jpg) / 21 / 0 / 21 / 0 / Same copy and button sequence in this state. /
/ [open-legend · The pale king](open-legend.jpg) / 4 / 0 / 4 / 0 / Same copy and button sequence in this state. /
/ [open-inquiry-0 · The empty bed](open-inquiry-0.jpg) / 14 / 0 / 14 / 0 / Same copy and button sequence in this state. /
/ [open-inquiry-1 · A bell under water](open-inquiry-1.jpg) / 14 / 0 / 14 / 0 / Same copy and button sequence in this state. /
/ [open-inquiry-2 · The ash courier](open-inquiry-2.jpg) / 14 / 0 / 14 / 0 / Same copy and button sequence in this state. /
/ [open-sagaAtlas · Regions](open-sagaAtlas.jpg) / 14 / 75 / 14 / 75 / Same copy and button sequence in this state. /
/ [open-trials · Bell trials](open-trials.jpg) / 6 / 0 / 6 / 0 / Objective names replace the common seven-room condition and tier summary. /
/ [open-previewTrial15-0 · Briarwood](open-previewTrial15-0.jpg) / 2 / 0 / 3 / 0 / New Back arrow, specific steps and reward preview. /
/ [open-previewTrial15-3 · The Cinder Gate](open-previewTrial15-3.jpg) / 2 / 0 / 3 / 0 / New Back arrow, specific steps and reward preview. /
/ [open-oathBrief-0 · Ironwood](open-oathBrief-0.jpg) / 4 / 0 / 3 / 0 / Shows 60 XP. Other oaths shortcut gone. Header back remains. /
/ [open-oathBrief-3 · The empty flask](open-oathBrief-3.jpg) / 4 / 0 / 3 / 0 / Shows 60 XP. Other oaths shortcut gone. Header back remains. /
/ [open-brief-3 · The Cinder Gate](open-brief-3.jpg) / 16 / 0 / 16 / 0 / Same copy and button sequence in this state. /
/ [open-cityMap · City map](open-cityMap.jpg) / 12 / 0 / 12 / 0 / Same copy and button sequence in this state. /

## Campaign

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [saga-pin · Sagas](saga-pin.jpg) / 10 / 0 / 8 / 143 / Adds local contract summary and short episode action above full trip. /
/ [saga-bond · Una](saga-bond.jpg) / 12 / 0 / 12 / 0 / Party renamed Companions in the footer. /
/ [saga-trial · Ordeals](saga-trial.jpg) / 8 / 0 / 8 / 0 / Party renamed Companions in the footer. /
/ [saga-city · Works](saga-city.jpg) / 8 / 0 / 8 / 0 / Party renamed Companions in the footer. /
/ [saga-contract · Contracts](saga-contract.jpg) / 14 / 195 / 14 / 199 / Party renamed Companions in the footer. /
/ [saga-story · Episodes](saga-story.jpg) / 12 / 0 / 12 / 0 / Party renamed Companions in the footer. /

## Briefs

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [brief-bond · Errand 1 · 2 stages](brief-bond.jpg) / 5 / 0 / 4 / 76 / Regional action added alongside the expedition. /
/ [brief-trial · Ordeal 1 · 2 stages](brief-trial.jpg) / 5 / 0 / 6 / 0 / Regional action added alongside the expedition. /
/ [brief-city · Route 1 · 2 stages](brief-city.jpg) / 5 / 0 / 5 / 0 / Locked Sawmill requirement. No extra start while locked. /
/ [brief-contract · Contract 1 · 1 stage](brief-contract.jpg) / 8 / 0 / 7 / 61 / Regional action added alongside the expedition. /
/ [brief-story · Episode 1 · 1 stage](brief-story.jpg) / 5 / 0 / 6 / 0 / Regional action added alongside the expedition. /

## New paths

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [new-stories · Briarwood](new-stories.jpg) / n/a / 7 / 0 / New path. Briarwood  /  Rescue Nell Stop the captain Guard carts Trace poison Hold the gate /
/ [new-story0 · The lost bellringer](new-story0.jpg) / n/a / 3 / 0 / New path. The lost bellringer  /  The bell rope lies cut. Nell, the innkeeper’s little girl /
/ [new-field0](new-field0.jpg) / n/a / 4 / 0 / New field HUD. Ask at the inn The lost bellringer Ⅱ 108 ➤ Dodge Strike Ask /
/ [new-story1 · The king’s shadow](new-story1.jpg) / n/a / 3 / 0 / New path. The king’s shadow  /  Your name is on a death warrant. The captain’s own seal cou /
/ [new-field1](new-field1.jpg) / n/a / 4 / 0 / New field HUD. Steal orders or kill the captain Stay outside torchlight Ⅱ 108 ➤  /
/ [new-story2 · Last caravan](new-story2.jpg) / n/a / 3 / 0 / New path. Last caravan  /  Two carts left the valley before the snows. The guild owes you a /
/ [new-field2](new-field2.jpg) / n/a / 4 / 0 / New field HUD. Start the caravan Wagons · Depart Ⅱ 108 Dodge Strike Depart /
/ [new-story3 · Bitter water](new-story3.jpg) / n/a / 3 / 0 / New path. Bitter water  /  The trout have turned belly up. One alchemist knows the antidote /
/ [new-field3](new-field3.jpg) / n/a / 4 / 0 / New field HUD. Trace the spills · 0/2 Bitter water Ⅱ 108 ➤ Dodge Strike Sample /
/ [new-story4 · The winter watch](new-story4.jpg) / n/a / 3 / 0 / New path. The winter watch  /  A snowstorm has buried the road. The last defenders need she /
/ [new-field4](new-field4.jpg) / n/a / 4 / 0 / New field HUD. Barricade the passes · 0/2 The winter watch Ⅱ 108 ➤ Dodge Strike  /
/ [new-challenge0 · Local challenges](new-challenge0.jpg) / n/a / 9 / 0 / District selector. Three short goals, three stars and an optional pledge. /
/ [new-challenge1 · Local challenges](new-challenge1.jpg) / n/a / 9 / 0 / District selector. Three short goals, three stars and an optional pledge. /
/ [new-challenge2 · Local challenges](new-challenge2.jpg) / n/a / 9 / 0 / District selector. Three short goals, three stars and an optional pledge. /
/ [new-challenge3 · Local challenges](new-challenge3.jpg) / n/a / 9 / 0 / District selector. Three short goals, three stars and an optional pledge. /
/ [new-regional · Rescue](new-regional.jpg) / n/a / 12 / 0 / New path. Rescue  /  Gloamwood · Pitch in the flood Reach the prisoner Avoid fire · 9 moves /
/ [new-step · Briarwood](new-step.jpg) / n/a / 2 / 0 / New path. Risk 1/5 · Uncharted Briarwood Level 1 · Read the wolf tracks 4s Different trip · /
/ [new-play-contract · Infiltration](new-play-contract.jpg) / n/a / 11 / 0 / New path. Infiltration  /  Gloamwood · Foxfire · Trail Slip into the tower Avoid Guard and  /
/ [new-play-bond · Investigation](new-play-bond.jpg) / n/a / 7 / 0 / New path. Investigation  /  Gloamwood · A broken snare Question witnesses Red cloak Witness /
/ [new-play-trial · Defense](new-play-trial.jpg) / n/a / 7 / 0 / New path. Defense  /  Gloamwood · The narrow road · Charcoal Block the raid on Quay 0/3 blo /
/ [new-play-city · Settlement](new-play-city.jpg) / n/a / 11 / 0 / New path. Settlement  /  Gloamwood · Coppice lanes Build a mill in the forest One road to e /
/ [new-rescue-0 · The empty bed](new-rescue-0.jpg) / n/a / 5 / 0 / New rescue stop. Thimble Row Match the torn hem Blue wool in the chute. The /
/ [new-rescue-1 · The empty bed](new-rescue-1.jpg) / n/a / 4 / 0 / New rescue stop. Cart road Follow the wagon · 0/3 “A carter in blue. One ri /
/ [new-rescue-2 · The empty bed](new-rescue-2.jpg) / n/a / 5 / 0 / New rescue stop. Reed camp Reach the watch tent A guard blocks the tent. Yo /
/ [new-rescue-3 · The empty bed](new-rescue-3.jpg) / n/a / 4 / 0 / New rescue stop. Watch tent Signal Kit Kit taps from the tent. Echo his sig /
/ [new-rescue-4 · The empty bed](new-rescue-4.jpg) / n/a / 5 / 0 / New rescue stop. Mill landing Kit slips out. The camp ledger bears the toll /
/ [new-vale-pause · The lost bellringer](new-vale-pause.jpg) / n/a / 3 / 0 / New path. The lost bellringer  /  Ask at the inn The bell rope lies cut. Nell, the innkeepe /
/ [new-level-back · Royal oaths](new-level-back.jpg) / n/a / 7 / 0 / New path. Royal oaths  /  Local challenges Short routes · No food cost › 18 food per oath · /
/ [new-vale-back · Briarwood](new-vale-back.jpg) / n/a / 7 / 0 / New path. Briarwood  /  Rescue Nell Stop the captain Guard carts Trace poison Hold the gate /
/ [new-local-star · Briarwood](new-local-star.jpg) / n/a / 3 / 0 / New path. Briarwood  /  Star 1/3 · +35% HP · +4 damage Warn the hunters Read the tracks · R /
/ [new-local-oath · Ironwood](new-local-oath.jpg) / n/a / 3 / 0 / New path. Ironwood  /  Walk 4s Road 1/5 Briarwood · Elite · +40% HP · +7 damage Break the p /
/ [new-local-star-back · Local challenges](new-local-star-back.jpg) / n/a / 9 / 0 / New path. Local challenges  /  Briarwood Amber Pass Frostmere The Cinder Gate 1 2 3 ★ ★ ★ B /
/ [new-local-oath-back · Local challenges](new-local-oath-back.jpg) / n/a / 9 / 0 / New path. Local challenges  /  Briarwood Amber Pass Frostmere The Cinder Gate 1 2 3 ★ ★ ★ B /

## Town

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [town-hero · Hero](town-hero.jpg) / 13 / 27 / 14 / 75 / New Companions row above First gear pushes supplies down. /
/ [town-bag · Hero](town-bag.jpg) / 13 / 27 / 14 / 75 / New Companions row above First gear pushes supplies down. /
/ [town-quest · Journal](town-quest.jpg) / 5 / 454 / 5 / 454 / Same copy and button sequence in this state. /
/ [town-build](town-build.jpg) / 17 / 0 / 17 / 0 / Same copy and button sequence in this state. /
/ [town-realm · Upgrades](town-realm.jpg) / 17 / 84 / 17 / 84 / Same copy and button sequence in this state. /
/ [town-catalog · Craft](town-catalog.jpg) / 19 / 5675 / 19 / 5675 / Same copy and button sequence in this state. /
/ [town-stock · Stores](town-stock.jpg) / 1 / 120 / 1 / 120 / Same copy and button sequence in this state. /
/ [town-settings · Settings](town-settings.jpg) / 5 / 0 / 5 / 0 / Same copy and button sequence in this state. /
/ [town-privacy · Privacy](town-privacy.jpg) / 3 / 24 / 3 / 24 / Same copy and button sequence in this state. /
/ [town-licenses · Licenses](town-licenses.jpg) / 4 / 5779 / 4 / 5779 / Same copy and button sequence in this state. /
/ [town-help · Field guide](town-help.jpg) / 4 / 0 / 4 / 0 / Same copy and button sequence in this state. /
/ [town-records · Kingdom records](town-records.jpg) / 6 / 0 / 6 / 0 / Same copy and button sequence in this state. /
/ [town-audio · Settings](town-audio.jpg) / 5 / 0 / 5 / 0 / Same copy and button sequence in this state. /
/ [town-graphics · Settings](town-graphics.jpg) / 5 / 0 / 5 / 0 / Same copy and button sequence in this state. /
/ [town-learn · Research](town-learn.jpg) / 20 / 0 / 20 / 0 / Same copy and button sequence in this state. /
/ [town-inspect-0 · Highkeep](town-inspect-0.jpg) / 12 / 254 / 12 / 254 / Same copy and button sequence in this state. /
/ [town-inspect-2 · Cottage](town-inspect-2.jpg) / 10 / 36 / 10 / 36 / Same copy and button sequence in this state. /
/ [town-hr-slot-0 · Weapon](town-hr-slot-0.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [town-hr-relics · Relics](town-hr-relics.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [town-court219-open · Court](town-court219-open.jpg) / 1 / 0 / 1 / 0 / Same copy and button sequence in this state. /
/ [town-council13-open · Border towns](town-council13-open.jpg) / 9 / 0 / 9 / 0 / Same copy and button sequence in this state. /
/ [town-bonds13-open · Companions](town-bonds13-open.jpg) / 6 / 0 / 6 / 0 / Same copy and button sequence in this state. /
/ [town-works13-open · Great works](town-works13-open.jpg) / 8 / 0 / 8 / 0 / Same copy and button sequence in this state. /
/ [town-work · Work](town-work.jpg) / 3 / 48 / 3 / 48 / Same copy and button sequence in this state. /
/ [town-defense · City defense](town-defense.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [town-home](town-home.jpg) / 15 / 0 / 15 / 0 / Same copy and button sequence in this state. /
/ [town-services · Highkeep](town-services.jpg) / 8 / 1081 / 8 / 1081 / Same copy and button sequence in this state. /
/ [town-roles · Cottage](town-roles.jpg) / 6 / 0 / 6 / 0 / Same copy and button sequence in this state. /
/ [town-complete · Upgrades](town-complete.jpg) / 21 / 2857 / 21 / 2857 / Same copy and button sequence in this state. /

## Travel

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [road-zone-0 · Briarwood](road-zone-0.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [road-zone-1 · Amber Pass](road-zone-1.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [road-zone-2 · Frostmere](road-zone-2.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [road-zone-3 · The Cinder Gate](road-zone-3.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [road-legend · Briarwood](road-legend.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [road-wild-wood · Gloamwood](road-wild-wood.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [road-trial-0 · Briarwood](road-trial-0.jpg) / 2 / 0 / 2 / 0 / Changed trial goal in the same travel or field layout. /
/ [road-oath-0 · Briarwood](road-oath-0.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /

## In the field

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [field-zone-0](field-zone-0.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [field-zone-1](field-zone-1.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [field-zone-2](field-zone-2.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [field-zone-3](field-zone-3.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [field-legend](field-legend.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [field-wild-wood](field-wild-wood.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [field-trial-0](field-trial-0.jpg) / 11 / 0 / 11 / 0 / Changed trial goal in the same travel or field layout. /
/ [field-oath-0](field-oath-0.jpg) / 11 / 0 / 11 / 0 / Same copy and button sequence in this state. /
/ [field-status · Briarwood](field-status.jpg) / 5 / 215 / 5 / 215 / Same copy and button sequence in this state. /
/ [field-pause · Leave the dungeon?](field-pause.jpg) / 3 / 0 / 3 / 0 / Return confirmation. Keep and reset warnings match. /

## Other World actions

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [extra-tales189-board · Witnesses · 0/24](extra-tales189-board.jpg) / 8 / 0 / 8 / 0 / Same copy and button sequence in this state. /
/ [extra-wake42 · River Charter · 1 of 5](extra-wake42.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [extra-sagaBook-1 · Sagas](extra-sagaBook-1.jpg) / 4 / 0 / 4 / 0 / Party renamed Companions in the footer. /
/ [extra-sagaPreview-0-contract-0-outdoor · Contract 1 · 1 stage](extra-sagaPreview-0-contract-0-outdoor.jpg) / 7 / 0 / 7 / 0 / Same copy and button sequence in this state. /
/ [extra-sagaPreview-0-contract-0-risk · Contract 1 · 1 stage](extra-sagaPreview-0-contract-0-risk.jpg) / 7 / 0 / 7 / 0 / Same copy and button sequence in this state. /
/ [extra-oathBrief-1 · Copper tithe](extra-oathBrief-1.jpg) / 4 / 0 / 3 / 0 / Shows 60 XP. Other oaths shortcut gone. Header back remains. /
/ [extra-oathBrief-2 · Ashless flame](extra-oathBrief-2.jpg) / 4 / 0 / 3 / 0 / Shows 60 XP. Other oaths shortcut gone. Header back remains. /
/ [extra-previewTrial15-1 · Amber Pass](extra-previewTrial15-1.jpg) / 2 / 0 / 3 / 0 / New Back arrow, specific steps and reward preview. /
/ [extra-previewTrial15-2 · Frostmere](extra-previewTrial15-2.jpg) / 2 / 0 / 3 / 0 / New Back arrow, specific steps and reward preview. /
/ [extra-brief-1 · Amber Pass](extra-brief-1.jpg) / 16 / 0 / 16 / 0 / Same copy and button sequence in this state. /
/ [extra-brief-2 · Frostmere](extra-brief-2.jpg) / 16 / 0 / 16 / 0 / Same copy and button sequence in this state. /
/ [extra-voyage209-0 · Foxglove Ford](extra-voyage209-0.jpg) / 45 / 0 / 45 / 0 / Same copy and button sequence in this state. /
/ [extra-chronicle190-arm-0-0 · Alderfall](extra-chronicle190-arm-0-0.jpg) / 17 / 438 / 17 / 438 / Alderfall sheet after optional pennant action. Compare the lower options. /
/ [extra-risk-5 · Alderfall](extra-risk-5.jpg) / 17 / 438 / 17 / 438 / Same copy and button sequence in this state. /
/ [extra-vitals15 · Health](extra-vitals15.jpg) / 3 / 0 / 3 / 0 / Same copy and button sequence in this state. /
/ [extra-objective151 · Current objective](extra-objective151.jpg) / 5 / 0 / 5 / 0 / Same copy and button sequence in this state. /
/ [extra-hr-skills151 · Combat skills](extra-hr-skills151.jpg) / 8 / 0 / 8 / 0 / Same copy and button sequence in this state. /
/ [extra-hr-plan5 · Paused](extra-hr-plan5.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [extra-party · Companions](extra-party.jpg) / 3 / 0 / 4 / 0 / Party becomes Companions. Compare seat status and actions. /
/ [extra-tracked](extra-tracked.jpg) / 24 / 0 / 24 / 0 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [extra-star1 · Briarwood](extra-star1.jpg) / 2 / 0 / 3 / 0 / New Back arrow, specific steps and reward preview. /
/ [extra-star2 · Briarwood](extra-star2.jpg) / 2 / 0 / 3 / 0 / New Back arrow, specific steps and reward preview. /
/ [extra-star3 · Bell trials](extra-star3.jpg) / 5 / 0 / 5 / 0 / Objective names replace the common seven-room condition and tier summary. /
/ [extra-zoom](extra-zoom.jpg) / 18 / 0 / 18 / 0 / Same copy and button sequence in this state. /
/ [extra-fields · Sagas](extra-fields.jpg) / 12 / 690 / 12 / 836 / Expanded orders, scrolled down. Also track becomes Pin. /
/ [extra-case · Witnesses](extra-case.jpg) / 6 / 0 / 6 / 0 / Same copy and button sequence in this state. /

## Wild destinations

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [extra-wild-peaks · Whispering Peaks](extra-wild-peaks.jpg) / 16 / 64 / 16 / 64 / Same copy and button sequence in this state. /
/ [extra-wild-frost · Frostmere](extra-wild-frost.jpg) / 16 / 64 / 16 / 64 / Same copy and button sequence in this state. /
/ [extra-wild-ember · Emberfall](extra-wild-ember.jpg) / 16 / 64 / 16 / 64 / Same copy and button sequence in this state. /
/ [extra-wild-wood · Gloamwood](extra-wild-wood.jpg) / 17 / 162 / 17 / 162 / Same copy and button sequence in this state. /
/ [extra-wild-veil · The Veiled Crown](extra-wild-veil.jpg) / 16 / 81 / 16 / 81 / Same copy and button sequence in this state. /
/ [extra-wild-thorn · Thornwild](extra-wild-thorn.jpg) / 16 / 64 / 16 / 64 / Same copy and button sequence in this state. /
/ [extra-wild-coast · Windward Reach](extra-wild-coast.jpg) / 16 / 63 / 16 / 63 / Same copy and button sequence in this state. /
/ [extra-wild-marsh · The Sunken March](extra-wild-marsh.jpg) / 16 / 83 / 16 / 83 / Same copy and button sequence in this state. /
/ [extra-wild-hollow · The Hollow Kingdom](extra-wild-hollow.jpg) / 16 / 81 / 16 / 81 / Same copy and button sequence in this state. /
/ [extra-wild-isles · The Shattered Isles](extra-wild-isles.jpg) / 16 / 100 / 16 / 100 / Same copy and button sequence in this state. /
/ [extra-wild-dunes · Saffron Wastes](extra-wild-dunes.jpg) / 16 / 63 / 16 / 63 / Same copy and button sequence in this state. /
/ [extra-wild-ash · Ashen Dominion](extra-wild-ash.jpg) / 16 / 81 / 16 / 81 / Same copy and button sequence in this state. /

## Frontier destinations

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [extra-land-0 · Alderfall](extra-land-0.jpg) / 17 / 438 / 17 / 438 / Same copy and button sequence in this state. /
/ [extra-land-1 · Witchlight](extra-land-1.jpg) / 17 / 458 / 17 / 458 / Same copy and button sequence in this state. /
/ [extra-land-2 · High Rime](extra-land-2.jpg) / 17 / 421 / 17 / 421 / Same copy and button sequence in this state. /
/ [extra-land-3 · Kilnheart](extra-land-3.jpg) / 17 / 403 / 17 / 403 / Same copy and button sequence in this state. /
/ [extra-land-4 · Red Salt](extra-land-4.jpg) / 17 / 401 / 17 / 401 / Same copy and button sequence in this state. /
/ [extra-land-5 · Mirewatch](extra-land-5.jpg) / 17 / 403 / 17 / 403 / Same copy and button sequence in this state. /
/ [extra-land-6 · Gullscar](extra-land-6.jpg) / 17 / 403 / 17 / 403 / Same copy and button sequence in this state. /
/ [extra-land-7 · Deepmark](extra-land-7.jpg) / 17 / 460 / 17 / 460 / Same copy and button sequence in this state. /
/ [extra-land-8 · Prism Deep](extra-land-8.jpg) / 17 / 478 / 17 / 478 / Same copy and button sequence in this state. /
/ [extra-land-9 · Old Vey](extra-land-9.jpg) / 17 / 480 / 17 / 480 / Same copy and button sequence in this state. /
/ [extra-land-10 · Rook Camp](extra-land-10.jpg) / 17 / 421 / 17 / 421 / Same copy and button sequence in this state. /
/ [extra-land-11 · Quiet Halls](extra-land-11.jpg) / 17 / 480 / 17 / 480 / Same copy and button sequence in this state. /
/ [extra-land-12 · Lion Rampart](extra-land-12.jpg) / 17 / 460 / 17 / 460 / Same copy and button sequence in this state. /
/ [extra-land-13 · Golden Run](extra-land-13.jpg) / 17 / 383 / 17 / 383 / Same copy and button sequence in this state. /
/ [extra-land-14 · Stillwater](extra-land-14.jpg) / 17 / 401 / 17 / 401 / Same copy and button sequence in this state. /
/ [extra-land-15 · Skyreach](extra-land-15.jpg) / 17 / 383 / 17 / 383 / Same copy and button sequence in this state. /
/ [extra-land-16 · Briar Rose](extra-land-16.jpg) / 17 / 421 / 17 / 421 / Same copy and button sequence in this state. /
/ [extra-land-17 · Broken Host](extra-land-17.jpg) / 17 / 401 / 17 / 401 / Same copy and button sequence in this state. /
/ [extra-land-18 · Colossus](extra-land-18.jpg) / 17 / 421 / 17 / 421 / Same copy and button sequence in this state. /
/ [extra-land-19 · Hollow Crown](extra-land-19.jpg) / 17 / 421 / 17 / 421 / Same copy and button sequence in this state. /

## Small portrait

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [narrow-stage10-tales · Tales of the Vale](narrow-stage10-tales.jpg) / 7 / 136 / 8 / 163 / Briarwood stories replaces the Side quests heading. /
/ [narrow-stage10-sagas · Sagas](narrow-stage10-sagas.jpg) / 7 / 102 / 6 / 243 / Short mission and full trip share the episode. Footer moves down. /
/ [narrow-stage10-sagaCrew · Companions](narrow-stage10-sagaCrew.jpg) / 3 / 0 / 3 / 0 / Party becomes Companions. Compare seat status and actions. /
/ [narrow-stage10-oaths · Royal oaths](narrow-stage10-oaths.jpg) / 6 / 0 / 6 / 95 / Adds Local challenges before four pledges. /
/ [narrow-stage10-steel · Victory rewards](narrow-stage10-steel.jpg) / 2 / 179 / 2 / 156 / Same amounts. Victory condition text shortened. /
/ [narrow-stage10-quests175 · Map quests](narrow-stage10-quests175.jpg) / 22 / 0 / 22 / 0 / Same copy and button sequence in this state. /
/ [narrow-stage10-find11 · Find a trip](narrow-stage10-find11.jpg) / 9 / 95 / 9 / 95 / Same copy and button sequence in this state. /
/ [narrow-stage10-outdoors](narrow-stage10-outdoors.jpg) / 27 / 0 / 27 / 0 / Same copy and button sequence in this state. /
/ [narrow-stage10-expeditions](narrow-stage10-expeditions.jpg) / 35 / 0 / 35 / 0 / Same copy and button sequence in this state. /
/ [narrow-stage10-map](narrow-stage10-map.jpg) / 24 / 0 / 24 / 0 / Same copy and button sequence in this state. /
/ [narrow-stage10-pin · Briarwood](narrow-stage10-pin.jpg) / 18 / 345 / 18 / 345 / Same copy and button sequence in this state. /
/ [narrow-book-available · Map quests](narrow-book-available.jpg) / 26 / 609 / 26 / 609 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [narrow-open-trials · Bell trials](narrow-open-trials.jpg) / 6 / 0 / 6 / 0 / Objective names replace the common seven-room condition and tier summary. /
/ [narrow-open-previewTrial15-0 · Briarwood](narrow-open-previewTrial15-0.jpg) / 2 / 0 / 3 / 0 / New Back arrow, specific steps and reward preview. /
/ [narrow-saga-pin · Sagas](narrow-saga-pin.jpg) / 7 / 102 / 6 / 295 / Adds local contract summary and short episode action above full trip. /
/ [narrow-town-hero · Hero](narrow-town-hero.jpg) / 12 / 194 / 13 / 242 / New Companions row above First gear pushes supplies down. /
/ [narrow-town-build](narrow-town-build.jpg) / 17 / 0 / 17 / 0 / Same copy and button sequence in this state. /
/ [narrow-town-works13-open · Great works](narrow-town-works13-open.jpg) / 8 / 105 / 8 / 105 / Same copy and button sequence in this state. /
/ [narrow-town-work · Work](narrow-town-work.jpg) / 2 / 203 / 2 / 203 / Same copy and button sequence in this state. /
/ [narrow-town-defense · City defense](narrow-town-defense.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [narrow-extra-fields · Sagas](narrow-extra-fields.jpg) / 10 / 897 / 10 / 1039 / Expanded orders, scrolled down. Also track becomes Pin. /
/ [narrow-new-stories · Briarwood](narrow-new-stories.jpg) / n/a / 7 / 0 / New path. Briarwood  /  Rescue Nell Stop the captain Guard carts Trace poison Hold the gate /
/ [narrow-new-challenge0 · Local challenges](narrow-new-challenge0.jpg) / n/a / 9 / 0 / District selector. Three short goals, three stars and an optional pledge. /

## Landscape

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [wide-stage10-tales · Tales of the Vale](wide-stage10-tales.jpg) / 4 / 335 / 5 / 363 / Briarwood stories replaces the Side quests heading. /
/ [wide-stage10-sagas · Sagas](wide-stage10-sagas.jpg) / 5 / 235 / 3 / 364 / Short mission and full trip share the episode. Footer moves down. /
/ [wide-stage10-sagaCrew · Companions](wide-stage10-sagaCrew.jpg) / 3 / 92 / 3 / 112 / Party becomes Companions. Compare seat status and actions. /
/ [wide-stage10-oaths · Royal oaths](wide-stage10-oaths.jpg) / 4 / 202 / 4 / 269 / Adds Local challenges before four pledges. /
/ [wide-stage10-steel · Victory rewards](wide-stage10-steel.jpg) / 2 / 342 / 2 / 320 / Same amounts. Victory condition text shortened. /
/ [wide-stage10-quests175 · Map quests](wide-stage10-quests175.jpg) / 21 / 76 / 21 / 76 / Same copy and button sequence in this state. /
/ [wide-stage10-find11 · Find a trip](wide-stage10-find11.jpg) / 8 / 210 / 8 / 210 / Same copy and button sequence in this state. /
/ [wide-stage10-outdoors](wide-stage10-outdoors.jpg) / 27 / 0 / 27 / 0 / Same copy and button sequence in this state. /
/ [wide-stage10-expeditions](wide-stage10-expeditions.jpg) / 35 / 0 / 35 / 0 / Same copy and button sequence in this state. /
/ [wide-stage10-map](wide-stage10-map.jpg) / 24 / 0 / 24 / 0 / Same copy and button sequence in this state. /
/ [wide-stage10-pin · Briarwood](wide-stage10-pin.jpg) / 17 / 345 / 17 / 345 / Same copy and button sequence in this state. /
/ [wide-book-available · Map quests](wide-book-available.jpg) / 22 / 0 / 22 / 651 / Map ribbon now reads Side quest. Compare with the Tales button. /
/ [wide-open-trials · Bell trials](wide-open-trials.jpg) / 5 / 103 / 5 / 103 / Objective names replace the common seven-room condition and tier summary. /
/ [wide-open-previewTrial15-0 · Briarwood](wide-open-previewTrial15-0.jpg) / 2 / 10 / 3 / 29 / New Back arrow, specific steps and reward preview. /
/ [wide-saga-pin · Sagas](wide-saga-pin.jpg) / 5 / 235 / 3 / 416 / Adds local contract summary and short episode action above full trip. /
/ [wide-town-hero · Hero](wide-town-hero.jpg) / 12 / 159 / 13 / 211 / New Companions row above First gear pushes supplies down. /
/ [wide-town-build](wide-town-build.jpg) / 17 / 0 / 17 / 0 / Same copy and button sequence in this state. /
/ [wide-town-works13-open · Great works](wide-town-works13-open.jpg) / 8 / 117 / 8 / 117 / Same copy and button sequence in this state. /
/ [wide-town-work · Work](wide-town-work.jpg) / 2 / 377 / 2 / 377 / Same copy and button sequence in this state. /
/ [wide-town-defense · City defense](wide-town-defense.jpg) / 1 / 165 / 1 / 165 / Same copy and button sequence in this state. /
/ [wide-extra-fields · Sagas](wide-extra-fields.jpg) / 8 / 859 / 8 / 989 / Expanded orders, scrolled down. Also track becomes Pin. /
/ [wide-new-stories · Briarwood](wide-new-stories.jpg) / n/a / 4 / 267 / New path. Briarwood  /  Rescue Nell Stop the captain Guard carts Trace poison Hold the gate /
/ [wide-new-challenge0 · Local challenges](wide-new-challenge0.jpg) / n/a / 7 / 204 / District selector. Three short goals, three stars and an optional pledge. /

## Additional paths

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [more-design](more-design.jpg) / 19 / 0 / 19 / 0 / Same copy and button sequence in this state. /
/ [more-streets](more-streets.jpg) / 19 / 0 / 19 / 0 / Same copy and button sequence in this state. /
/ [more-districts](more-districts.jpg) / 13 / 0 / 13 / 0 / Same copy and button sequence in this state. /
/ [more-plan-mill](more-plan-mill.jpg) / 12 / 0 / 12 / 0 / Same copy and button sequence in this state. /
/ [more-front16-watch](more-front16-watch.jpg) / 7 / 0 / 7 / 0 / Same copy and button sequence in this state. /
/ [more-front16-enter-0](more-front16-enter-0.jpg) / 7 / 0 / 7 / 0 / Same copy and button sequence in this state. /
/ [more-jobs16 · Work](more-jobs16.jpg) / 4 / 0 / 4 / 0 / Same copy and button sequence in this state. /
/ [more-meet209-0 · Highkeep](more-meet209-0.jpg) / 5 / 0 / 5 / 0 / Same copy and button sequence in this state. /
/ [more-guard](more-guard.jpg) / 5 / 0 / 5 / 0 / Same copy and button sequence in this state. /
/ [more-watch-pause · Defense paused](more-watch-pause.jpg) / 2 / 0 / 2 / 0 / Same copy and button sequence in this state. /
/ [more-upgrade · Windmill](more-upgrade.jpg) / 14 / 257 / 14 / 257 / Same copy and button sequence in this state. /
/ [more-research · Research](more-research.jpg) / 18 / 0 / 18 / 0 / Same copy and button sequence in this state. /
/ [more-craft · Craft](more-craft.jpg) / 19 / 5687 / 19 / 5687 / Same copy and button sequence in this state. /
/ [more-oath-X](more-oath-X.jpg) / 24 / 0 / 24 / 0 / X returns to World in both. /
/ [more-end · Episode 8 · 3 stages](more-end.jpg) / 4 / 137 / 4 / 141 / Same copy and button sequence in this state. /
/ [more-choice · Episode 8 · 3 stages](more-choice.jpg) / 3 / 229 / 3 / 326 / Regional action added alongside the expedition. /

## Full trips

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [more-play-story · Gloamwood](more-play-story.jpg) / 2 / 0 / 2 / 0 / Full trip road retained. Ahead event varies between runs. /
/ [more-play-contract · Gloamwood](more-play-contract.jpg) / 2 / 0 / 2 / 0 / Full trip road retained. Ahead event varies between runs. /
/ [more-play-bond · Gloamwood](more-play-bond.jpg) / 2 / 0 / 2 / 0 / Full trip road retained. Ahead event varies between runs. /
/ [more-play-trial · Gloamwood](more-play-trial.jpg) / 2 / 0 / 2 / 0 / Full trip road retained. Ahead event varies between runs. /
/ [more-play-city · Gloamwood](more-play-city.jpg) / 2 / 0 / 2 / 0 / Full trip road retained. Ahead event varies between runs. /

## Back to destination

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [more-back-sagas · Briarwood](more-back-sagas.jpg) / 19 / 193 / 19 / 193 / Back returns to the selected Briarwood sheet in both. /
/ [more-back-trials · Briarwood](more-back-trials.jpg) / 19 / 193 / 19 / 193 / Back returns to the selected Briarwood sheet in both. /
/ [more-back-oaths · Briarwood](more-back-oaths.jpg) / 19 / 193 / 19 / 193 / Back returns to the selected Briarwood sheet in both. /
/ [more-back-steel · Briarwood](more-back-steel.jpg) / 19 / 193 / 19 / 193 / Back returns to the selected Briarwood sheet in both. /
/ [more-back-sagaCrew · Briarwood](more-back-sagaCrew.jpg) / 19 / 193 / 19 / 193 / Back returns to the selected Briarwood sheet in both. /
/ [more-back-tales · Briarwood](more-back-tales.jpg) / 19 / 193 / 19 / 193 / Back returns to the selected Briarwood sheet in both. /

## Back from child

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [more-nested-trials · Bell trials](more-nested-trials.jpg) / 24 / 0 / 6 / 0 / Back reaches World in 26 and the trial list in 28.1. /
/ [more-nested-oaths · Royal oaths](more-nested-oaths.jpg) / 6 / 0 / 7 / 0 / Adds Local challenges before four pledges. /
/ [more-nested-sagas · Sagas](more-nested-sagas.jpg) / 10 / 0 / 8 / 91 / Short mission and full trip share the episode. Footer moves down. /
/ [more-nested-tales · Tales of the Vale](more-nested-tales.jpg) / 9 / 0 / 10 / 0 / Briarwood stories replaces the Side quests heading. /

## Tracked rescue

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [rescue-map-0](rescue-map-0.jpg) / 23 / 0 / 23 / 0 / Hearth Inn at 6/6 versus  Thimble Row Match the torn hem /
/ [rescue-map-1](rescue-map-1.jpg) / 23 / 0 / 23 / 0 / Hearth Inn at 6/6 versus  Cart road Follow the wheel marks /
/ [rescue-map-2](rescue-map-2.jpg) / 23 / 0 / 16 / 0 / Hearth Inn at 6/6 versus  Reed camp Reach the watch tent /
/ [rescue-map-3](rescue-map-3.jpg) / 23 / 0 / 23 / 0 / Hearth Inn at 6/6 versus  Watch tent Signal Kit /
/ [rescue-map-4](rescue-map-4.jpg) / 23 / 0 / 23 / 0 / Hearth Inn at 6/6 versus  Mill landing Choose an escape /

## Buildings

| Open comparison | 26.0 | 28.1 | Observation |
|---|---|---|---|
/ [site-00 · Highkeep](site-00.jpg) / 12 / 254 / 12 / 254 / Upgrade view. Same rendered copy and control list. /
/ [site-01 · Sawmill](site-01.jpg) / 12 / 172 / 12 / 172 / Upgrade view. Same rendered copy and control list. /
/ [site-02 · Quarry](site-02.jpg) / 13 / 231 / 13 / 231 / Upgrade view. Same rendered copy and control list. /
/ [site-03 · Windmill](site-03.jpg) / 14 / 257 / 14 / 257 / Upgrade view. Same rendered copy and control list. /
/ [site-04 · Cottage](site-04.jpg) / 10 / 36 / 10 / 36 / Upgrade view. Same rendered copy and control list. /
/ [site-05 · Smithy](site-05.jpg) / 12 / 131 / 12 / 131 / Upgrade view. Same rendered copy and control list. /
/ [site-06 · Bazaar](site-06.jpg) / 13 / 267 / 13 / 267 / Upgrade view. Same rendered copy and control list. /
/ [site-07 · Watchtower](site-07.jpg) / 12 / 144 / 12 / 144 / Upgrade view. Same rendered copy and control list. /
/ [site-08 · Herb garden](site-08.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-09 · Granary](site-09.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-10 · Stables](site-10.jpg) / 11 / 42 / 11 / 42 / Upgrade view. Same rendered copy and control list. /
/ [site-11 · Barracks](site-11.jpg) / 12 / 86 / 12 / 86 / Upgrade view. Same rendered copy and control list. /
/ [site-12 · Abbey](site-12.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-13 · Royal guild](site-13.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-14 · Council hall](site-14.jpg) / 11 / 0 / 11 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-15 · Treasury](site-15.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-16 · Embassy](site-16.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-17 · Courthouse](site-17.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-18 · Archive](site-18.jpg) / 11 / 93 / 11 / 93 / Upgrade view. Same rendered copy and control list. /
/ [site-19 · Manor](site-19.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-20 · Tavern](site-20.jpg) / 11 / 93 / 11 / 93 / Upgrade view. Same rendered copy and control list. /
/ [site-21 · Infirmary](site-21.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-22 · Academy](site-22.jpg) / 11 / 0 / 11 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-23 · Bathhouse](site-23.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-24 · Iron mine](site-24.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-25 · Armory](site-25.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-26 · Carpenter](site-26.jpg) / 11 / 0 / 11 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-27 · Tannery](site-27.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-28 · Alchemist](site-28.jpg) / 12 / 103 / 12 / 103 / Upgrade view. Same rendered copy and control list. /
/ [site-29 · Archery range](site-29.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-30 · Siege workshop](site-30.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-31 · Fortress](site-31.jpg) / 12 / 0 / 12 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-32 · Harbor](site-32.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-33 · Caravan station](site-33.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-34 · Cartographer](site-34.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
/ [site-35 · Hunters’ lodge](site-35.jpg) / 10 / 0 / 10 / 0 / Upgrade view. Same rendered copy and control list. /
