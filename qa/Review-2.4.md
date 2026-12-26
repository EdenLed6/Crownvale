# Crownvale 2.4 | Bug fixes and QA

Private Android build 9. Install using Update to retain the existing kingdom. The 2.3 backup APK remains separate. No store submission.

## Manual Android QA

I used the running game on an API 36 emulator in airplane mode. I chose the next tap, Back press or swipe from the screen after each step. The checks below used actual app controls on an existing chapter 2 kingdom. No save edits or simulated victories were used in these checks.

| Flow | What happened | Evidence |
| --- | --- | --- |
| Upgrade 2.3 to 2.4 | Level 2, chapter 2, seven buildings and 69 timber, 54 stone, 53 food and 32 gold retained. | [Old](v24-world.png), [updated](v24-city.png), [install](install24.log) |
| Open World, preview Briarwood, dismiss, open Sagas, press Android Back | 2.3 resurrected the dismissed preview. 2.4 returned directly to the atlas. | [Before](v24-backafter.png), [after](v24-backfixed.png) |
| Select Quarry, rotate, place, recolor, undo, redo and cancel | Done disabled while a placement was pending. After placement, eight sites and 43 / 46 / 45 / 32 resources. Cancel restored the original seven sites and stock. | [Placement](v24-placement.png), [construction](v24-quarry.png), [cancel](v24-cancel.png) |
| Upgrades, Highkeep, Ranks, Android Back | Current values, cost and chapter lock visible. Back returned to the same list. | [Upgrade](v24-highkeep.png), [ranks](v24-ranks.png), [return](v24-return.png) |
| Witchlight, Elite, pause and ride | Pause displayed the chosen risk of 4/5. The ride reached the forest. | [Travel options](v24-pause.png) |
| Rotate into landscape, use Listen, steer, locate the first lantern and tap it | The map and combat controls stayed independently accessible. The counter moved to 1/3. The lantern disappeared on the first 2.4 candidate, so I corrected the world rendering. | [Landscape](v24-landscape.png), [approach](v24-north.png), [defect](v24-lit-check.png) |
| Open survey, rotate, background, force-stop and cold launch | 10% surveyed, 113 HP, on Elite, 1/3 lit. Installing the final candidate over this save retained the active expedition and rendered the completed lantern. Tapping it again did not advance progress. Parry and Dodge worked. | [Map](v24-survey.png), [restart](v24-loaded.png), [final restore](v24-final-restore.png), [beacon](v24-final-lit.png), [skill](v24-skill.png) |

## Regression register

| Area | Corrected behavior | Code and test |
| --- | --- | --- |
| Construction | Pending placements and lines cannot be silently committed. Undo cancels the preview before rolling back purchases. Cancel restores the original camera. Redo restores the edited building or selected district. | [town.js:37](../web/town.js#L37), [build24](../tests/build24.cjs) |
| Streets | Touching stock does not paint through it. Back during a line keeps previous edits. A road cannot turn through the bridge rail. Visible blueprints render first when scrolling. | [town.js:365](../web/town.js#L365), [town.css:67](../web/town.css#L67) |
| Management | Correct Back behavior for gear, salvage, retraining, specialization and roof selection. Correct specialty gains by level, keepsake counts, tonic yield and projectile damage after mitigation. | [hero.js:405](../web/hero.js#L405), [domain-ui.js:38](../web/domain-ui.js#L38), [management24](../tests/management24.cjs) |
| Progress and saves | Reject invalid staffing, training, gear, false quest progress, early escorts, malformed caches and impossible journey stages. Prevent town actions during journeys. | [realm.js:54](../web/realm.js#L54), [rules.js:141](../web/rules.js#L141), [expanse.js:117](../web/expanse.js#L117) |
| Combat and exploration | Barriers block sight and interactions. No repeated loot or hits against dormant wardens. Escort follows walkable ground. Victory resolves safely on damaging ground. Trees give the hero more clearance. | [hunt.js:45](../web/hunt.js#L45), [expanse.js:147](../web/expanse.js#L147), [combat24](../tests/combat24.cjs) |
| Controls | Interrupted touches clear on pause. The radar avoids hero abilities. Restoring graphics preserves the placement preview. | [game.js:511](../web/game.js#L511), [game.css:238](../web/game.css#L238), [session24](../tests/session24.cjs) |
| Travel | Dismissed destinations stay out of Back history. A selected detour survives interruption. Danger and travel event costs reflect the selected tier. | [domain-ui.js:109](../web/domain-ui.js#L109), [travel.js:33](../web/travel.js#L33) |
| Lighting | A completed beacon burns in explored sight, cannot be used twice and stays hidden beyond visual range. | [expanse.js:403](../web/expanse.js#L403), [lantern24](../tests/lantern24.cjs) |

## Scope and limits

The manual pass covered the flows above. The other maps, bosses, puzzles, economy and long campaign checks used scripted inputs or simulations. The automated mobile replay uses accelerated travel. The 96-chapter economic simulation assumes victories. None of those measures human play time. Physical phones, the player's own save, device speakers and long-session thermal performance remain unverified. A passing suite cannot exclude every bug.

[Verification log](verification24.log) | [Final Android install](install24-final.log) | [Release checklist](../docs/RELEASE.md)

## Commands and outcomes

- `./verify.ps1` exited 0. The full run included `node tests/build24.cjs`, `node tests/management24.cjs`, `node tests/combat24.cjs` and `node tests/session24.cjs`. See verification24.log lines 41-66. The run began before the final lantern change.
- `node tests/mobile.cjs` completed the ten opening chapters offline with 38 dodge taps and persisted the victory. The kingdom had 12 buildings, three upgrades, a level 2 sword and one research discovery. See verification24.log lines 210-212.
- `node tests/lantern24.cjs` failed before the beacon change and passed afterwards. It is now part of verify.ps1. `node tools/pack.cjs` rebuilt the offline page. Final focused runs passed for `node tests/combat24.cjs`, `node tests/expanse23.cjs`, `node tests/session24.cjs` and `node tests/world23.cjs`. These covered 1,000 layouts, 40 scripted boss clears, 240 tap routes, 80 escorts and 14 field layouts.
- `./android/build.ps1` and `./android/bundle.ps1 -CheckUniversal` verified version 2.4, build 9, all 57 assets, signature and alignment. The Java compiler reports deprecated API use. The bundle is unsigned for staging.
- Installed with `adb -s emulator-5584 install -r .\release\android\Crownvale.apk`. The installed and final APK SHA-256 was `76E9C3B0EDA5B14F3DAAF574941EA4FBE530C4CD4B27CB677A4CD8F89300EE75`.

