# Crownvale 26.0 vs 28.1 | What happens after tapping World

**The opening map was restored. The full World experience was not.** I could open the same landmark, get the same Briarwood preview and then encounter a different campaign menu, companion system, challenge board, trial objective and investigation sequence. I was wrong to describe the entire experience as restored.

**Audit only.** No changes to the game, the player's device, release APKs or existing saves. Everything below describes the released builds or a proposed decision.

[Android walk-through and all 374 visual checkpoints](world-audit-281/screens.md) · [114 touch sequences](world-audit-281/touch.csv) · [Text, buttons and scrolling](world-audit-281/screens.csv) · [1,861 paired menu checks](world-audit-281/actions.csv)

**Left is 26.0 throughout. Right is 28.1.** Each image links two captures from the same comparison. For a short review, start with the map below and then [Sagas from the selected pin](world-audit-281/saga-pin.jpg), [Tales](world-audit-281/34-fresh-tales.jpg), [Oaths](world-audit-281/19-oaths.jpg), [Party](world-audit-281/30-saga-party.jpg), [Trials](world-audit-281/open-trials.jpg) and [Rewards](world-audit-281/21-rewards.jpg).

![World on two Android emulators](world-audit-281/02-world.jpg)

## Why the earlier sign-off missed this

The [prior 48 comparisons](evidence/28.1/mobile26/comparison.csv) repeated 12 states at four viewport sizes. They measured opening World, a pin, Back, zoom, Wild lands, Frontiers, Quests, a tracked objective, a hunt, the wolf preview, return and the late map. The [actual test](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/tools/compare-atlas281.cjs#L36-L45) ends with the Trials button present. It never opens the six footer tools. The [28.1 release notes](Review-28.1.md#L6-L16) describe moving new activities into those tools. Moving them out of the destination sheet fixed that sheet while leaving substantial changes one tap away.

My acceptance criterion was too narrow. Matching a toolbar proves where the buttons are. It says nothing about the number of decisions, which button starts the quest, how far the player must scroll or where Back leads.

## 1. World surface and destination windows

| Screen and evidence | What I saw in 26.0 | What I saw in 28.1 | Effect |
|---|---|---|---|
| [Town](world-audit-281/01-town.jpg) to [World](world-audit-281/02-world.jpg) | Realm selected, map above the quest strip and five tools | Same hierarchy, terrain, roads and opening locations | Keep. No evidence that the base map needs redrawing. |
| [Wild lands](world-audit-281/26-wild.jpg) and [Frontiers](world-audit-281/27-frontiers.jpg) | Twelve wilderness markers and twenty frontier markers | Same arrangement and state in the native walk-through | Both become dense on [small portrait screens](world-audit-281/narrow-stage10-expeditions.jpg). |
| [Briarwood](world-audit-281/03-briarwood.jpg), [locked Cinder Gate](world-audit-281/gate-cinder.jpg), [late Briarwood](world-audit-281/stage10-pin.jpg) | Local story, goal, reward and launch, or chapter lock | Same in matched states. Late game adds optional jobs to both | Destination parity holds here. No extra local-level or valley selector in this sheet. |
| [Pale King tracked](world-audit-281/pin-pale.jpg) and [hunt detail](world-audit-281/pale-preview.jpg) | Special hunt alongside ordinary Pack Leader | Same split and 4s preparation route | Shared risk. A player can enter the regular dungeon while tracking the hunt. Do not count an ordinary clear as proof the hunt works. |
| [Wild previews](world-audit-281/screens.md#wild-destinations) and [frontier previews](world-audit-281/screens.md#frontier-destinations) | Destination, danger, loot and departure | Same rendered text and button sequence across 12 + 20 late-state previews, plus all four dungeon previews | Compare [side path](world-audit-281/extra-voyage209-0.jpg), [pennant](world-audit-281/extra-chronicle190-arm-0-0.jpg) and [danger 5](world-audit-281/extra-risk-5.jpg). Rewards already appear locally in both. |
| [Find](world-audit-281/23-find.jpg) | For you, Starsteel, Iron ore, Insight, Keepsakes and Stories | Same categories. [Stories](world-audit-281/find-tale.jpg) changes the home hint from Realm to World | Minor wording change. Find still mixes quests with material searches. |
| [Active](world-audit-281/24-quests.jpg), [Available](world-audit-281/25-available.jpg), [Completed](world-audit-281/book-completed.jpg) | Quest categories, Take & track and map ribbons | Same framework. Selected side pin can say Side quest or Rescue. Footer still says Tales | The same objective has different labels on the pin, list and footer. |
| [Zoom](world-audit-281/28-zoom.jpg), [pan](world-audit-281/29-pan.jpg), [X](world-audit-281/32-x.jpg), [City](world-audit-281/33-city.jpg) | Drag and zoom persist after closing Sagas. City exits World | Same observed behavior. After advancing the rescue the wheel landmark appears on the left bank | Changes in quest state can change the map without changing the camera. |

The two shipped **atlas.css** files had the same SHA-256. The [tool strip](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/atlas.js#L35-L49) still adds Trials after chapter 10. The two edits to atlas.js against 26 are the [extra action handler](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/atlas.js#L190-L193) and [placement of moving rescue stops](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/atlas.js#L608-L616). The [pin renderer](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/map175.js#L255-L266) also changes artwork and the ribbon. See the [Stories hint](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/wayfinder11.js#L89) and [hunt actions](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/atlas.js#L112-L188).

## 2. Sagas has the largest change in what players must decide

![Sagas after selecting Briarwood](world-audit-281/saga-pin.jpg)

**High priority.** Open World, select Briarwood, then tap Sagas. In 26 there is one next episode, *Pitch in the flood*. In 28.1 the same sheet can show a collapsed *Briarwood · Infiltration* job, a teal *Rescue* action worth 60 XP and a second teal *Pitch in the flood* action for the full expedition. The first two playable routes serve different purposes. The colors and order do little to convey which one advances the episode.

- **Without a pin**, [the same Sagas button](world-audit-281/stage10-sagas.jpg) omits the local job. [At the beginning](world-audit-281/16-sagas.jpg) both versions show a chapter lock, so a new-save check cannot reveal this issue. [Midgame](world-audit-281/stage5-sagas.jpg) reproduces the split.
- **Below the episode**, Optional quests is a new heading. Contracts changes from 0/40 to 0 finished. The [contract list](world-audit-281/saga-contract.jpg) still shows the larger structure. [Field orders](world-audit-281/extra-fields.jpg) changes Primary / Also track to Main / Pin. Track still exists within each order. The shorter text fits better but the two actions still require interpretation.
- **Inside an episode**, [26 shows one launch](world-audit-281/brief-story.jpg). In 28.1 a regional action can open a [rescue board](world-audit-281/new-regional.jpg), while Set out still opens [the journey](world-audit-281/more-play-story.jpg). A regional victory calls the same book-completion routine and pays 60 XP. This is a real alternative, not just a description of the journey. [Regional award](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/regional270.js#L279-L290) and [book credit](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/sagas.js#L523-L541).
- **Errands, Ordeals, Works and Contracts** can open [Investigation](world-audit-281/new-play-bond.jpg), [Defense](world-audit-281/new-play-trial.jpg), [Settlement](world-audit-281/new-play-city.jpg) and [Infiltration](world-audit-281/new-play-contract.jpg). The [locked Works preview](world-audit-281/brief-city.jpg) retains the building requirement. [Foxfire](world-audit-281/brief-contract.jpg) adds Infiltration above Standard, Outdoors and Wager, with Set out farther down. The [outdoor](world-audit-281/extra-sagaPreview-0-contract-0-outdoor.jpg) and [wager](world-audit-281/extra-sagaPreview-0-contract-0-risk.jpg) variants retain their existing launch.
- **A benefit worth preserving** is the option to finish eligible errands, works and contracts at their objective. [Logic](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/sagas.js#L480-L488) and [brief](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/sagas.js#L943-L977). The optional last room advertises extra steel and 25 XP. Rolling back the whole file would also remove newer ways to play.

[26 campaign layout](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/sagas.js#L823-L864) · [28.1 campaign layout](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/sagas.js#L861-L894) · [Local contract rules](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/regional270.js#L228-L240) · [Old tracking labels](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/jobs41.js#L176-L207) · [New labels](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/jobs41.js#L176-L207)

### Measured scrolling

Pixels below are extra vertical distance inside the menu, in CSS pixels. They are not physical display pixels. Each cell gives 26.0 / 28.1.

| Menu | 360 x 740 | 320 x 568 | 568 x 320 |
|---|---:|---:|---:|
| [Sagas](world-audit-281/stage10-sagas.jpg) | 0 / 91 | 102 / 243 | 235 / 364 |
| [Sagas after selecting Briarwood](world-audit-281/narrow-saga-pin.jpg) | 0 / 143 | 102 / 295 | 235 / 416 |
| [Expanded field orders](world-audit-281/extra-fields.jpg) | 690 / 836 | 897 / 1039 | 859 / 989 |
| [Royal oaths](world-audit-281/narrow-stage10-oaths.jpg) | 0 / 0 | 0 / 95 | 202 / 269 |
| [Tales](world-audit-281/narrow-stage10-tales.jpg) | 0 / 0 | 136 / 163 | 335 / 363 |
| [Party or Companions](world-audit-281/wide-stage10-sagaCrew.jpg) | 0 / 0 | 0 / 0 | 92 / 112 |
| [Rewards](world-audit-281/narrow-stage10-steel.jpg) | 0 / 0 | 179 / 156 | 342 / 320 |

At 360 x 740 the **Regions, Party and Episodes** controls were immediately visible in 26. In 28.1 the corresponding controls were below the initial view. Selecting a location added another 52 pixels even before expanding the local job.

### How widespread is the change?

| Controlled comparison | Paired rows | Different visible text | Different button actions or states |
|---|---:|---:|---:|
| Region home | 12 | 12 | 12 |
| Category lists | 60 | 60 | 0 |
| Standard briefs | 768 | 756 | 756 |
| Alternate previews | 984 | 24 | 24 |
| Building instances, including two cottages | 37 | 0 | 0 |

The 756 standard briefs with a regional launch comprise 84 episode briefs, 96 errands, 48 ordeals, 48 works and 480 contracts. Each also offered the expedition action in this unlocked fixture. The 12 final episodes first ask for a [policy choice](world-audit-281/more-end.jpg). Both alternatives in each region gain a regional launch [after selection](world-audit-281/more-choice.jpg). The other 960 previews are the two contract alternatives. This measures repeated changes to templates, not 756 separate bugs or 756 completed adventures.

## 3. Tales, investigations and the two Briarwood stories

![The same correct deduction in the two installed builds](world-audit-281/12-resolution.jpg)

**High priority.** The [Tales menu](world-audit-281/34-fresh-tales.jpg) used to start with the Side quests heading. That space now holds a selectable Briarwood stories 0/5 row. The Ninth Stone and Pale King still follow. Witnesses, River Charter and the three investigations remain. [26 list](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/legends.js#L16-L23) · [28.1 list](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/legends.js#L16-L23).

1. [The Brindle Inn](world-audit-281/04-inn.jpg) under the Briarwood pin uses walking and conversation. [Hearth Inn](world-audit-281/07-case.jpg) in The Empty Bed is an illustrated clue search. [Rescue Nell](world-audit-281/new-story0.jpg) on the new local map involves another inn and a different missing child. Three similarly themed starts do not represent the same quest. A player can spend time at the wrong inn.
2. I collected [three clues](world-audit-281/08-clues.jpg), switched to [Mill landing](world-audit-281/09-mill.jpg), collected [all six](world-audit-281/10-clues.jpg) and made [the same deduction](world-audit-281/11-deduction.jpg) in both Android builds. Version 26 offered a final decision worth 75 XP with timber or insight. In 28.1 I had to match a hem, then [follow a wagon](world-audit-281/14-fork.jpg).
3. Back in [Available](world-audit-281/25-available.jpg), the record showed **Hearth Inn 6/6** in 26 and **Cart road 2/5** in 28.1. Both still offered Take & track. No reward had been claimed on either device. The second number is a position along a rescue route. Nothing in the initial six slots indicated the upcoming change of units. [26 answer](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/quests4.js#L263-L270) · [28.1 answer](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/quests4.js#L283-L291) · [stage counter](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/mystery270.js#L4-L18).
4. I also rendered the five tracked map states against the six-clue 26 checkpoint. [Thimble Row](world-audit-281/rescue-map-0.jpg), [Cart road](world-audit-281/rescue-map-1.jpg), [Reed camp](world-audit-281/rescue-map-2.jpg), [Watch tent](world-audit-281/rescue-map-3.jpg) and [Mill landing](world-audit-281/rescue-map-4.jpg) move the pin. The last three were staged, not completed manually. The [ending decision](world-audit-281/new-rescue-4.jpg) still exists. [Progress storage](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/quests4.js#L95-L118) · [route sequence](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/mystery270.js#L36-L55).
5. The [Ninth Stone](world-audit-281/open-nine.jpg), [Pale King](world-audit-281/open-legend.jpg), [Witnesses](world-audit-281/extra-tales189-board.jpg), [first witness file](world-audit-281/extra-case.jpg), [River Charter](world-audit-281/extra-wake42.jpg), [A bell under water](world-audit-281/open-inquiry-1.jpg) and [Ash courier](world-audit-281/open-inquiry-2.jpg) retained their opening layouts. Their return paths vary.

**The five new stories are distinct playable content.** In Android I opened the [local map](world-audit-281/35-stories.jpg), tapped the tent, saw [The king's shadow](world-audit-281/36-tent.jpg), took the [road](world-audit-281/37-field.jpg), checked [Back on the road](world-audit-281/38-road-back.jpg), walked to the [infiltration field](world-audit-281/39-valley.jpg) and checked [Back in play](world-audit-281/40-valley-back.jpg). The other fields start with [an inn](world-audit-281/new-field0.jpg), [a wagon escort](world-audit-281/new-field2.jpg), [a river investigation](world-audit-281/new-field3.jpg) or [a winter defense](world-audit-281/new-field4.jpg). [Selector and briefs](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/valley280.js#L60-L95) · [actions](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/valley280.js#L148-L166).

## 4. Challenges, costs and rewards

| Screen | Version 26.0 | Version 28.1 | Judgment |
|---|---|---|---|
| [Royal oaths](world-audit-281/19-oaths.jpg) | Food on hand over 18, elite modifiers, four pledges | Local challenges above the food line. Unlocked pledges include destination names | Clearer cost wording. A free activity now sits inside a paid category. |
| [Local challenges](world-audit-281/20-local.jpg) | No equivalent | Four district buttons, 1/2/3 and three stars, a short level, trial, optional oath and ore guidance | High priority. Reading the six slots as one required ladder is misleading. |
| [Ironwood](world-audit-281/open-oathBrief-0.jpg), [Copper tithe](world-audit-281/extra-oathBrief-1.jpg), [Ashless flame](world-audit-281/extra-oathBrief-2.jpg), [Empty flask](world-audit-281/open-oathBrief-3.jpg) | Pledge plus Other oaths | Shows 60 XP, keeps 18 food, removes Other oaths at the bottom | The XP was already paid in 26. Back now does more navigation work. |
| [Bell trials](world-audit-281/open-trials.jpg) | Seven rooms and sanctum in one trip. Rows show travel time, tier and enemy buffs | One star per objective. Rows name the mission. Buffs and time move to the preview | Better goal variety, weaker at-a-glance comparison. |
| [First star](world-audit-281/open-previewTrial15-0.jpg), [second](world-audit-281/extra-star1.jpg), [third](world-audit-281/extra-star2.jpg) | Same seven room markers, escalating stats | Warn the hunters, Recover the stolen stores, Hunt the pack leader. Specific steps plus 6 starsteel, 3 ore, 80 XP | Retain specific goals. The first [road](world-audit-281/road-trial-0.jpg) and [field objective](world-audit-281/field-trial-0.jpg) also change. |
| [Victory rewards](world-audit-281/21-rewards.jpg) | Explains final enemy or shrine. Lists steel amounts, ore and smelting | Shorter introduction, same separate ledger and amounts | Earlier request to rely on local payouts is only partially satisfied. Existing destination payouts make a separate footer ledger redundant for choosing a trip. |

In [late Briarwood](world-audit-281/new-challenge0.jpg) I could open [Level 4](world-audit-281/new-local-star.jpg) with Level 1 still offered. The trial gate checks chapter progress and medals independently of short levels. The optional oath opens [the same paid pledge](world-audit-281/new-local-oath.jpg). “No food cost” on the parent describes the short route, but a player can also reach an 18-food action from there. The cost is shown before pledging. I found no evidence of a hidden charge.

[Short levels](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/map270.js#L53-L66) · [Board conditions](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/map270.js#L75-L89) · [26 trial](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/progress.js#L26-L52) · [28.1 objectives and legacy run check](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/progress.js#L69-L109) · [26 oath payment](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/progress.js#L82-L98) · [28.1 payment](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/progress.js#L139-L154) · [26 ledger](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/town.js#L590) · [28.1 ledger](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/town.js#L590)

## 5. Companions, town and adventures

![Roster opened directly from the map](world-audit-281/30-saga-party.jpg)

**High priority for naming.** The footer still says Saga party. The [Sagas shortcut](world-audit-281/17-crew.jpg) says Companions in 28.1. Both now open Companions. In 26 the two slots and empty count explained capacity. In 28.1 the empty state leads with +1 damage, +0.75 sight and +5 case XP above an unrecruited ally. Those are per-ally previews. They can look like bonuses already owned. [Roster with Una](world-audit-281/extra-party.jpg) changes Bench to Send home, adds errands and describes travelling versus town benefits. These are offline characters. [Old roster](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/sagas.js#L937-L959) · [new routing](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/sagas.js#L983-L986) · [perks](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/companions270.js#L34-L75).

- [Hero](world-audit-281/town-hero.jpg) and [Bag](world-audit-281/town-bag.jpg) gain a Companions shortcut above First gear. The Kingdom [campfire](world-audit-281/town-bonds13-open.jpg) also says Companions but opens a different character and story system. This naming collision remains. [Hero entry](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/hero.js#L588) · [companion action](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/companions270.js#L23-L32).
- [Journal](world-audit-281/town-quest.jpg), [Kingdom](world-audit-281/town-realm.jpg), [Work](world-audit-281/more-jobs16.jpg), [Craft](world-audit-281/more-craft.jpg), [Research](world-audit-281/more-research.jpg), [Stores](world-audit-281/town-stock.jpg), [Court](world-audit-281/town-court219-open.jpg), [City map](world-audit-281/open-cityMap.jpg) and the [36 building types](world-audit-281/screens.md#buildings) matched in the tested states. The controlled town displayed all sites for comparison. No construction or economy balance was inferred.
- [Plans](world-audit-281/town-build.jpg), [Edit](world-audit-281/more-design.jpg), [Streets](world-audit-281/more-streets.jpg), [Expand](world-audit-281/more-districts.jpg), [placement](world-audit-281/more-plan-mill.jpg), [guard setup](world-audit-281/more-front16-watch.jpg), [wave](world-audit-281/more-guard.jpg), [defense pause](world-audit-281/more-watch-pause.jpg), [Settings](world-audit-281/town-settings.jpg), [Records](world-audit-281/town-records.jpg) and [help](world-audit-281/town-help.jpg) showed no comparable redesign.
- The regular [dungeon HUD](world-audit-281/field-zone-0.jpg), [wilderness HUD](world-audit-281/field-wild-wood.jpg), [hunt](world-audit-281/field-legend.jpg), [map](world-audit-281/field-status.jpg), [combat controls](world-audit-281/extra-hr-skills151.jpg), [pause](world-audit-281/extra-hr-plan5.jpg) and [leave confirmation](world-audit-281/field-pause.jpg) retained their layout. Road events varied. Different random encounters alone are insufficient evidence of a redesign.

## 6. Navigation and background issues

The same results held across 360 x 740, 320 x 568 and 568 x 320 in the [touch matrix](world-audit-281/touch.csv). These are browser touch inputs followed by the game Back handler. Native Android checkpoints are separately labeled.

| From World | One Back in 26.0 | One Back in 28.1 |
|---|---|---|
| Briarwood > The Brindle Inn | Briarwood | Briarwood |
| Tales > Ninth Stone, Pale King or Empty Bed opening | Tales | Tales |
| Tales > Witnesses or River Charter | World | World |
| Sagas > Regions, first episode, Contracts or roster | Sagas | Sagas |
| Oaths > Ironwood | Royal oaths | Royal oaths |
| Trials > first star preview | World | Bell trials |
| Find > Stories or Quests > Available | World | World |
| Tales > Briarwood stories | No equivalent | Tales |
| Oaths > Local challenges | No equivalent | Royal oaths |

- [Trial Back](world-audit-281/more-nested-trials.jpg) is a useful improvement. Compare the navigation list in [26](https://github.com/EdenLed6/Crownvale/blob/5a2e0428146b2f88e183d97268c10955619a45ff/web/domain-ui.js#L272-L278) with [28.1](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/domain-ui.js#L272-L303). [Game Back](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/game.js#L757-L771) uses the presence of a back control. Neither version treats all investigation pages alike.
- **Entry path matters.** Starting from a selected Briarwood sheet, I checked all six top-level tools returning to that sheet under matched conditions. [Six returns](world-audit-281/screens.md#back-to-destination). In Android, after advancing The Empty Bed from that pin, Back returned directly to [Briarwood](world-audit-281/15-back.jpg). From the bare map the opening case returned to Tales. Stage and entry point both differ here. The captures do not isolate a single cause. [Stored map context](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/game.js#L43-L69).
- **Shared visual fault.** Enter The Brindle Inn, go Back, open Tales from the footer. The [interior](world-audit-281/06-tales.jpg) remained behind Tales, [Sagas](world-audit-281/16-sagas.jpg) and [Rewards](world-audit-281/21-rewards.jpg) on both devices. Returning to town and reopening World produced an [outdoor background](world-audit-281/34-fresh-tales.jpg). This can feel like the menu belongs to the wrong place. It is a visual observation. [Exit handling](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/places219.js#L372-L377) and [map return](https://github.com/EdenLed6/Crownvale/blob/83a9c5ee3187ba79882e83553ef692fa263e6318/web/game.js#L53-L65) are inspection points, not a proven renderer diagnosis.
- A further difference between Back and X is visible after Ironwood. [Back](world-audit-281/more-nested-oaths.jpg) restores Oaths while [X](world-audit-281/more-oath-X.jpg) closes the stack to World. The two controls should keep separate, predictable meanings.

## 7. Decision before changing anything

**My recommendation is to restore the 26 navigation and first-view hierarchy across the whole World flow.** Keep the earned state and playable routes. A complete rollback would discard several of the few activities that actually break the dungeon loop. Exact pixel parity and exposing every new option on the first screen are incompatible.

| Order | Proposed change | Check before calling it done |
|---|---|---|
| 1 | Use the 26 Sagas first view. One episode entry. Keep regional and expedition choices inside its existing brief with the shared progress and differences visible. Put any pin-specific contract under Contracts. | Opening Sagas with and without a selected pin gives the same order and footer position. At 360 x 740 the footer fits. Both routes can earn the same episode once. |
| 2 | Keep the original Tales heading and order. Give the five new stories a secondary entry after the existing content. Show the person and location for the three inn starts. | A player can distinguish Kit, Nell and The Brindle Inn before leaving. No solution to a puzzle is disclosed. |
| 3 | Preserve the six clues as a completed phase. Label the next counter as rescue progress everywhere and show where each phase resumes. | Completing a deduction never looks like lost progress. Journal, map pin, case and return from a saved trip agree. |
| 4 | Keep the four oaths in their original order. Separate short levels, stars and paid modifiers visually. Show one label per cost and make the independent chapter gate explicit. | No free label covers a paid pledge. A player can tell why a star is available before finishing three short levels. |
| 5 | Keep the two visible seats. Use a single offline roster name and distinguish campfire stories. Show active bonuses only for deployed companions. | The empty, one-member and full roster states are clear from World, Sagas and Hero. |
| 6 | Establish one-level Back, X to the saved map context, City to town. Refresh the backdrop on inn exit. | Test every child from a bare map and a pin with zoom, filter and tracked state. No unexplained parent skip or stale interior. |
| 7 | Keep the ledger for reference while making local rewards sufficient for travel decisions. | Check the displayed amount against actual payout, including failed oaths and optional rooms. |

**Do not silently merge this with a visual redesign.** Keeping the improved trial Back behavior, clearer cost captions or a unified companion name would be deliberate deviations from a literal 26 restoration. List them separately for approval. Any future release needs a disposable 26 and 28.1 save-upgrade test including a running trial, in-progress rescue, recruited allies and claimed rewards.

## Evidence and limits

- I ran the two original Android release APKs concurrently in separate disposable Pixel 6 profiles, Android API 36 at 1080 x 2400. I compared captures side by side and chose each tap, swipe and Android Back action in the native walk-through. The two apps used separate test saves. The APK hashes matched [26.0 code 51](checksums260.txt) and [28.1 code 54](checksums281.txt). The signing certificate matched. The [26.0 revision](https://github.com/EdenLed6/Crownvale/tree/5a2e0428146b2f88e183d97268c10955619a45ff/web) and [28.1 revision](https://github.com/EdenLed6/Crownvale/tree/83a9c5ee3187ba79882e83553ef692fa263e6318/web) matched all 260 and 273 top-level HTML, CSS and JS files checked against the APKs.
- **40 Android checkpoints**, **297 paired browser checkpoints** and **37 additional 28.1-only browser views**. I reviewed the image pairs, with a held 26 screen or a blank labeled half for routes without a counterpart. The gallery uses scaled JPEGs. It is for visual inspection, not byte identity. Screens repeated across sizes or player states are counted as checkpoints.
- Browser checks used the extracted game files in Chrome with touch emulation. Opening, chapter 5 and chapter 10 fixtures use fresh progress and controlled resources. The later fixtures are deliberately synthetic, not a copy of the player's kingdom. Some menus were opened directly, some journey timers advanced, and building availability or quest stages set for comparison. The [screen table](world-audit-281/screens.csv) separates text changes from changes in button identifiers. Matching text does not prove identical interaction.
- The [touch matrix](world-audit-281/touch.csv) records 18 common routes at three sizes in each build plus two new routes at three sizes in 28.1. The [action census](world-audit-281/actions.csv) covers 12 regions, five categories with 8 + 8 + 4 + 4 + 40 entries each and selected alternatives. A leading ! denotes a disabled action. The census compares rendered text and ordered action identifiers including their disabled state. It did not execute every mission.
- I did not play every ending, save permutation, rare event, inventory combination or combat encounter. No physical phone, existing player save, long-term playthrough, performance or audio certification was involved. I did not change the game or build a replacement APK.
