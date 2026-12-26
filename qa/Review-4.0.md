# Crownvale 4.0 | Android playtest

Package games.crownvale.realm, code 18. Use Update over 3.2. Keep the existing installation. The private test APK uses the same signing identity. The Play bundle is unsigned staging output.

## What changed

| Area | How to use it | Implementation and evidence |
| --- | --- | --- |
| Town | Tap the portrait for equipment. Tap the adjacent two rows for exact totals, sources and uses of timber, stone, food, gold, starsteel, ore, ingots and insight. Potions, picks and individual gear stay in their relevant inventories. | [Stock](../web/quests4.js#L2), [layout](../web/mobile4.css#L2), [phone](v4-persist.png), [details](v4-stockDetails.png) |
| Equipment | In town, drag an item to the hero or slot. Tap for a comparison. Turn the model. Choose one of three kits. The 150 catalog items use eight slots, 15 passive properties, weapon differences and set effects. Permanent base sword and mail improvements apply across kits. Common gear recipes open after the first win and still require materials. | [Stats](../web/hero.js#L33), [combat](../web/hero.js#L373), [portrait](../web/gear4.js#L16), [3D mesh](../web/gear4.js#L44), [drag](../web/gear4.js#L254), [wardrobe](gear4-worn.png), [comparison](gear4-compare.png) |
| Quests | Follow the star. World > Tales > Hunt the Pale King starts the actual hunt. Ordinary Briarwood clears do not count. Check the map after reading tracks or acquiring a key. Chapters give 45 XP on claim. The Pale King grants 65 bonus XP and the first win adds 4 attack. | [Guide](../web/guide.js#L56), [trip and checklist](../web/quests4.js#L39), [rewards](../web/legends.js#L33), [wrong trip](atlas4-other.png) |
| World | Inspect continuous terrain across the three tabs. Destination sheets keep risk and travel time. Rewards explains how starsteel and smithing ore differ. Party lists the roles, two seats, passive bonuses and recruitment errands for Saga missions. | [Map](../web/atlas.js#L34), [preview](../web/atlas.js#L90), [rewards](../web/town.js#L554), [party](../web/sagas.js#L851), [Android](v4-final-atlas.png) |
| Dungeons | Walk the halls, stairs and doorways. Check the floor label, connected passages and room shapes as the chart fills in. Investigate the floor markings near the campfire. The simulation still changes rooms at corridor crossings. | [Geometry](../web/dungeon.js#L136), [collision](../web/dungeon.js#L179), [secret](../web/dungeon.js#L234), [3D](../web/chambers.js#L318), [cartography](../web/charts.js#L76), [floor plan](depth4-map.png), [stairway](depth4-stairs.png) |
| Investigations | World > Tales offers The empty bed, A bell under water and The ash courier. These use illustrated interactive scenes. Examine six clues per case, test a deduction and choose one of two interventions. Earn 75, 100 or 125 XP and the chosen supplies once. | [Stories](../web/quests4.js#L91), [settlement](../web/quests4.js#L146), [evidence](../web/quests4.js#L204), [inn](v4-final-inn.png), [mill](v4-mill.png) |

## Review and fixes

1. The old header exposed only the four production resources. A failing 4 versus 8 test now verifies eight visible counters, large totals, alignment and hit targets. The late-game session test also requires eight.
2. An early layout showed the main chapter above tracked side quests. A second review found city instructions in Royal Oaths. The journal now identifies the tracked tale and World child panels suppress unrelated tasks.
3. The first chamber pass repeated a bevel shape. Revised silhouettes now share geometry between walking, walls and charts. A late inspection also caught scenery through a boss wall. [Final geometry evidence](depth4-crown2.log).
4. First Android wardrobe entry showed [an empty mirror](v4-kit-ready.png) until a drag. Added a regression that supplies a blank initial readback and a fallback to a single-sample render target. [First opening on final APK](v4-first-gear.png).
5. A new clue moved the whole inn illustration 22 pixels as the evidence list grew. Reserved a stable room view and six evidence slots. The test now compares the scene position before and after all 18 inspections.
6. The manifest check caught Settings still reporting 3.2. Corrected it to 4.0 and passed resume22.

## Verification

Ran the tests listed in `./verify.ps1` in parallel groups with Node, including `node tests/variety.cjs --touch`. All 124 distinct script names have a passing result across [A](verify4-a.log), [B](verify4-b.log), [C](verify4-c.log) and [focused A](final4-a.log), [focused B](final4-b.log). This includes targeted reruns after corrections. The only failure in group B was the version mismatch above. The offline mobile route completed all ten royal chapters with 36 dodge taps in 248.8 seconds and restored victory. It accelerates travel and uses scripted play.

- `node tests/fieldguide4.cjs --shots` and `node tests/atlas4.cjs --shots` covered small screens, wrong trips, eight resources, 162 atlas controls and Party access.
- `node tests/inquiries4.cjs --shots` passed three cases, six scenes, 18 clues, six outcomes, clue stability, wrong answers, mid-case saves and duplicate protection. [Test](../tests/inquiries4.cjs#L12).
- `node tests/gear4.cjs` and `node tests/mirror4.cjs` passed gear rendering, 15 live traits, six layouts, kit switching, cancel, wrong-slot and blank readback checks.
- `node tests/depth4.cjs` covered 5,544 routes, 160 stair checks, 26 ordinary footprints and 4,093 Saga placements. The pin tests covered 6,866 buttons in 1,792 views. All 960 entry checks passed. `node tests/performance.cjs` passed rendering and graphics memory checks.
- `node tools/pack.cjs`, `./android/test.ps1`, `./android/build.ps1` and `./android/bundle.ps1 -CheckUniversal` passed. Verified signatures, alignment, launcher, no requested permissions, target 36, DEX and 77 matching assets. [Build](build4.log).

## Manual Android checks

Android 16 emulator in airplane mode. Ran `adb install -r .\Crownvale.apk` over [3.2](v4-upgrade-before.png). The [candidate](install4-candidate.log) retained [four mapped rooms, 24 XP and loot](v4-resume.png). Reached the key, took the ward and reached the Pale King. The manual fight ended in defeat. [Result](v4-boss-result.png). The scripted mobile route beat the hunt twice. Dragging Tanner’s Edge raised attack from 26 to 29. Opened the inn and inspected the quilt.

Installed the [final build](install4-final.log) over the candidate. The first Bag opening showed the equipped weapon. Dragged the base sword onto the hero and confirmed [26 attack and a different blade](v4-base-drop.png). Resumed the investigation at 1/6, completed both scenes, made a [deduction](v4-deduction.png) and chose a [rescue](v4-rescue.png). The [reward](v4-reward.png) was 75 XP and two insight. Done returned to the [same atlas](v4-backworld.png). Force-stopped and restarted. The [town](v4-persist.png) retained the insight. No Crownvale crash appeared in the inspected Android crash buffer.

Installed SHA-256 `d6aad59da50c91cb8091243421105a7502af24e62ada8df20bc49c79e52be41a`. Distribution command `./tools/package.ps1`. This is a private test release. The Android emulator did not test physical-device thermals, touch feel, vibration or sound output. Long-term enjoyment still needs human playtesting.

