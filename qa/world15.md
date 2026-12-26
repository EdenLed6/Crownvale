# World, quests and Sagas | 15.0

Source review against World.md (WU01 through WU50) and the voyage items P-07 to P-09. The entries below describe code changes. "Partial" identifies a remaining design or verification gap. Chrome touch emulation and source checks cannot measure comprehension, fatigue or physical-device performance.

## Journal and orders

| Item | Implementation and limits |
|---|---|
| WU01 | Royal spoils are marked On completion and show XP. Completed chapters replace this preview with Claim reward. web/guide.js:124 |
| WU02 | Royal progress counts goals. Individual incomplete tasks keep their own fraction. web/guide.js:91, web/jobs41.js:141 |
| WU03 | One primary and two explicitly counted secondary slots. Also track, Full, Unpin and Focus. Promoting a pin preserves the previous primary. Selecting an unrelated primary can replace it. web/jobs41.js:125 |
| WU04 | Current objective stays above new Stories, Projects and History shortcuts. Groups collapse independently. History opens the ledger directly. Every visible summary measured at least 44 px at 360x740. web/guide.js:124, web/world15.css:4 |
| WU05 | Immediate delivery shows held quantity before and after. Other rows specify This trip. web/jobs41.js:141 |
| WU06 | Separate Pale King button, regular Pack Leader goal, and regular-only versus matching order badges. web/world15.js:33, web/wayfinder11.js:97 |
| WU07 | New receipts store mission, trip XP, clear state and matched order success. At most three order IDs per entry, at most 32 entries. Old receipts show only known fields. web/wayfinder11.js:43 |

## Destination and travel

| Item | Implementation and limits |
|---|---|
| WU08 | Same map tools in Realm, Wild lands and Frontiers. web/atlas.js:34 |
| WU09 | Distinct Fort and Wilds labels, locked previews show royal progress without departure. web/atlas.js:5,104 |
| WU10 | Overview de-emphasis, lowest danger tint, home direction at zoom, walk time and road/danger label in details. web/atlas.js:32,135,545 |
| WU11 | Finder cards label why a lead appeared. Town-only objectives mention optional travel. web/world15.js:11, web/wayfinder11.js:195 |
| WU12 | Starsteel, ore and insight in Finder show held amounts, purposes, guaranteed and overlapping goods. Common price strips belong to the integration owner. web/wayfinder11.js:142,195, web/game.js:33 |
| WU13 | Finder marks missing versus owned keepsakes and Highkeep use, with a separate alternate hunt button. Leaf, tide drop and sun emblems fill when owned. Finder names the hunt bonus separately from first-clear XP. web/wayfinder11.js:149,219, web/atlas.js:120 |
| WU14 | At home and field headers. Available inn and pennant previews appear alongside the case when reading from Stories. web/wayfinder11.js:89,136,163 |
| WU15 | Credit warnings precede the tier selector and relabel the preparation action. Players can still elect the alternate run. web/atlas.js:132 |
| WU16 | Each selected danger shows a foe attack preview and ore. Minimum tier for tracked tasks has a separate marker. web/world15.js:3 |
| WU17 | Guaranteed goods grouped before the optional pennant preview. Jobs, stories and relic or season details expand separately. At 360x740 the optional bonus is visible without expansion in the tested repeat visit. More complex previews scroll vertically. web/atlas.js:125 |
| WU18 | Prepare trip precedes the separate Walk or Ride choice. web/atlas.js:138, web/travel.js:65 |
| WU19 | Horse artwork and mode-specific resume, route timing detail on pause. web/travel.js:27,74,115 |
| WU20 | Oath cancellation refunds 18 food until the first movement only. Verified before movement, after reload, after movement and on a normal trip. web/progress.js:95, web/travel.js:106 |
| WU21 | Each crossing compares time and exact HP or stock. A lethal shortcut shows its minimum requirement. web/travel.js:65 |

## Investigations and optional challenges

| Item | Implementation and limits |
|---|---|
| WU22 | Case venue and title on evidence and destination cards. Hearth Inn has a quilt, the Red Inn a painted sign and Cedar mill a wheel. These illustrations recur in their dossiers or case notes, selection and resolution views. web/quests4.js:228, web/tales14.js:219 |
| WU23 | Two room totals, grouped clue slots, first clue emphasis and full-case count. web/quests4.js:239 |
| WU24 | Evidence is selectable with on-screen feedback. web/quests4.js:250 |
| WU25 | Compare, select, seal. Also applied to Orrek. Selecting a judgment alone changes no persistent verdict. web/quests4.js:263, web/guide.js:96 |
| WU26 | Ninth Stone handled separately by integration owner. |
| WU27 | Renamed River investigations and identified evidence separately. Charter timeline belongs to city scope. web/mysteries7.js:512 |
| WU28 | Wet path highlighting and inspect-clues wording. Charter timeline belongs to city scope. web/mysteries7.js:214, web/story10.js:172 |
| WU29 | Map pin, clue count and any two plus safe return badge, prioritised below the destination. web/campaign9.js:174,221, web/atlas.js:134 |
| WU30 | Lantern task, return requirement, and paired ride times with rounding via routeInfo. Preview assumes both roads are charted. web/wayfinder11.js:112, web/world15.js:25 |
| WU31 | Venue and pennant routes distinguish story threads and permanent benefits. Inn sign and silver pennant artwork distinguish entries. The inn preview includes the parent story alongside the current stage. web/story11.js:66, web/tales14.js:219 |
| WU32 | Case resolution identifies the named Personal stories follow-up. web/quests4.js:236, web/stories5.js:196 |
| WU33 | Physical ring/post selection, valid destinations, undo and reset confirmation. web/stories5.js:188,228 |
| WU34 | Numbered scenes, cross affected-cell emphasis on pointer or focus. web/echo43.js:193,238 |
| WU35 | Surface count on activities and a separate star legend. web/fieldbook5.js:49 |
| WU36 | Regular boss, Pale King and oath previews distinguish travel from enemy HP, damage or elite modifiers. web/wayfinder11.js:97,154, web/progress.js:91 |
| WU37 | Provisions purchase appears only when eligible and under 18 food. web/progress.js:91 |
| WU38 | Bell trial previews show tier HP and damage growth, seven rooms and the one-trip condition. web/progress.js:26 |

## Sagas

| Item | Implementation and limits |
|---|---|
| WU39 | Informational royal and keep gates, no false task-completion link. web/sagas.js:775 |
| WU40 | Sagas, Regions, Episodes separated from royal chapters. web/sagas.js:787 |
| WU41 | Single seal requirement and acceptable alternatives next to the next episode. web/sagas.js:795 |
| WU42 | All regions appear once, with the next gate. Locked regions show an inspectable prologue. web/sagas.js:817 |
| WU43 | Typed briefs, stage counts, benefit and prerequisite explanations. web/sagas.js:827,856 |
| WU44 | Story hook, victory goods and deferred restoration summary. web/sagas.js:856 |
| WU45 | Standard, Outdoors and Wager preview choices and one departure action, including HP, road, faction and replay terms. web/sagas.js:866 |
| WU46 | Previews for policy effects and final decision. No vote recorded on selection or departure. web/sagas.js:445,885 |
| WU47 | Recruit progress, portrait and next named errand in region and roster. web/sagas.js:762,783,901 |
| WU48 | Bench, compare and swap seats. Exchanging allies preserves bond progression. web/sagas.js:901,995 |
| WU49 | Current and projected leading faction, explicit tie order and final vote consequence. web/sagas.js:847 |
| WU50 | Story complete, optional epilogue and earned versus earnable permanent gifts. web/sagas.js:269,797 |
| P-07 | Stage, rooms and current task separated. Terrain rule beside the objective, optional detour collapsed. web/sagas.js:940 |
| P-08 | Detour choice previews require a separate Choose button. Leaving camp closes the opportunity. web/sagas.js:928,965 |
| P-09 | Actual capped HP gain and resulting HP, plus sharpening duration. web/sagas.js:979 |

## Test record

From the project directory in PowerShell with Chrome installed. Each named suite passed during focused verification. The final pass after the last styling and campaign edits reran world15-oath, world15-trips, world15-sagas, atlas4 and wayfinder11.

~~~powershell
$env:NODE_PATH = Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'
$env:TEMP = $env:TMP = 'D:/CrownvaleQA-Android/temp/qa15'
$env:WORLD15_DIR = $env:TEMP
foreach ($t in 'world15-oath','world15-trips','world15-sagas','inquiries4','mysteries7','jobs41','travel22','stories5','wayfinder11','way14','way14-extra','world91','atlas4','sagas','sagas-ui','briefs25','variety','routes28','world27') {
  node "tests/$t.cjs"
  if ($LASTEXITCODE) { throw $t }
}
~~~

- `node tests/variety.cjs --touch` passed all 16 tactical choices, six in-world pressure plates, incorrect star handling, mid-route reload and a complete touch sequence.
- Before fixes the new oath test observed 6 food instead of 24 after cancellation. The trip test found no common party tool. The Saga test found an actionable quest gate. All three subsequently passed.
- The source-entry variant of return21 passed the short intro, both judgment paths, reload and rejection of duplicate decisions. Command used to generate the temporary source test is below. The repository version still targets the packaged HTML.
- briefs25 reached 768 campaign pages and 5,277 enabled button centers per orientation at 320x568 and 568x320. routes28 checked 480 outdoor contract alternatives. world27 reported 537 checks and no failures. Some campaign tests stage progress, battles or puzzle outcomes. sagas-ui used the actual touch flow, reload, first episode, combat, award and return.
- Screenshot review covered world map, frontier danger, Briarwood, route fork, Saga gates, contract, policy, party and field. Tall offers need scrolling on a 320x568 viewport. No physical phone or long-session enjoyment claim. journey28 was adapted for two-step choices. Its 45-minute run was not repeated in this workstream.

~~~powershell
(Get-Content tests/return21.cjs -Raw).Replace("'Crownvale.html'","'web/index.html'") | Set-Content "$env:TEMP/world15-return.cjs" -Encoding utf8NoBOM
node "$env:TEMP/world15-return.cjs"
~~~

## Follow-up on the first release candidate

- Atlas pins can be inspected while locked. The updated atlas22 counts eligible trips and checks that locked previews offer no launch. It passed 16 previews and 12 viewport sizes.
- The pause panel now displays selected danger, verified with tier 5 in session24. The minimum portrait map projection height was reduced to keep the lower four Frontier destinations reachable at 481x481. maps25 passed all map control center checks. See web/travel.js:118 and web/atlas.js:541.
- Before the follow-up, world15-stories found no keepsake silhouettes. It now verifies all three emblems, a repeat hunt, an optional reward within the scroll viewport, pennant, inn and mill in the same destination, the quilt dossier, active journal shortcuts and 44 px summary height. Screenshots at 360x740 cover the Journal, story groups, keepsakes and reward preview. See web/world15.js:41, web/guide.js:96 and web/atlas.js:138.
- frontier43 reproduced a hidden trade control. The test now expands Local trails and verifies that opening this group cannot spend a reward. The actual trade still requires explicit confirmation. All four trades and 1,000 objective fixtures passed.
- The following focused checks passed in the follow-up using the environment above.

~~~powershell
foreach ($t in 'atlas22','session24','maps25','world15-stories','jobs41','world91','wayfinder11','campaign9','guide31','fieldbook5','inquiries4','frontier43') {
  node "tests/$t.cjs"
  if ($LASTEXITCODE) { throw $t }
}
~~~
