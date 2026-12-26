# Crownvale 3.1 | Android playtest

Install over 3.0 with **Update**. Keep the existing installation and save. This build uses the private test signer, package games.crownvale.realm, version code 16. The distribution archive contains Crownvale.apk.

## Player guide and review

| Feature | Try this | Evidence |
| --- | --- | --- |
| Craft | Tap the anvil in town. Search by item, set or building. Ready narrows the results to affordable recipes with their requirements met. Choose a tile to compare inventory with cost and see the responsible station. Craft in place. | [City buttons](../web/game.js#L100), [catalog](../web/hall.js#L208), [search](android31-search.png), [recipe gate](android31-keyboard-pick.png) |
| Research | Tap the book. Drag, pinch or use the zoom controls. Choose a field and tap a node to compare its benefit with its requirements. Green marks completed discoveries, arrows show availability, locks show blockers. Build an Academy under Build > Lore to discover. | [Network](../web/domain-ui.js#L3), [gesture controls](../web/domain-ui.js#L38), [pinch](android31-research-pinch.png), [before](android31-research-open.png), [after](android31-discovered.png) |
| Choices | Husbandry, Masonry, Trade, Warcraft, Pathfinding and Mysticism each contain 20 discoveries. At 24 forks either choice opens the way forward once other requirements are met. One path uses less insight, the other fewer coins. The remaining node stays available. Every fifth discovery in each field unlocks a recipe. | [Costs and prerequisites](../web/realm.js#L35), [validator](../web/realm.js#L65), [spending](../web/realm.js#L101), [tests](../tests/research31.cjs#L6) |
| Quests | Open Quests to track the main campaign or an available side tale. The city shows one action and its location. A gold star marks the relevant tab, board or area when travel is needed. Chapter rewards stay in the book. A completed side objective gives way to the campaign. | [Objective selection](../web/guide.js#L56), [tracking](../web/guide.js#L89), [World markers](../web/atlas.js#L38), [journal](android31-journal.png), [search area](android31-clean-world.png) |
| World | Zoom, open a destination, then open Tales. The terrain remains under the window. Close with X to resume the map, or use Back to retrace nested windows. City leaves World. | [Map state](../web/game.js#L39), [window](android31-window-final.png), [nested hunt](android31-pale-final.png), [restored](android31-return-final.png), [hardware Back](android31-back-final.png) |

Craft includes the two base gear upgrades, a tonic, an ingot, 24 researched recipes and 150 gear patterns. Existing station services remain available. Equipment modifications and salvage stay at the Smithy. Recipes still require the corresponding workshop. The building category for production sites is now Industry, keeping it distinct from Craft. The research network keeps the old discovery identifiers. Splits are reversible in the sense that players may complete both branches. Purchases still consume their costs.

## Android evidence

- On an Android 16 emulator in airplane mode, installed 3.0, built a sawmill and claimed the first chapter. Ran `adb -s emulator-5586 install -r .\Crownvale.apk`. The [before](android31-clean-before.png) and [after](android31-clean-after.png) screens show level 2, chapter 2, the sawmill and stock of 37 timber, 30 stone, 28 food and 19 gold. [Initial install](upgrade31-clean.log) and [final install with on-device hash](install31-final.log).
- Separately upgraded a 3.0 save paused in Briarwood on a second Android 16 emulator. [Before](android31-before-ready.png) and [first candidate](android31-upgrade-ready.png) both show room 1 of 7 and 133 HP. Played through returning, [placing the Smithy](android31-smithplaced.png), following [Craft > Arms](android31-objective.png), [filtering](android31-ready.png), forging and seeing [2 of 3](android31-post-forge.png). Tracked the Pale King and confirmed [restart persistence](android31-resume.png). Bought timber, placed the Academy, changed fields and purchased Bee yards. Verified final World navigation after the last backdrop fix.
- The Android keyboard covers the lower portion of the catalog while typing. [Tapping a tile](android31-keyboard-pick.png) dismissed it and exposed the costs. Small Academy station views can require vertical scrolling. The standalone Research screen has more room.
- These are emulator and automated browser checks. Physical-device graphics, human play duration and store approval remain unverified.

## Regression evidence

Run `./verify.ps1` with the dependencies described in [Android setup](../android/README.md). During development the suite stopped at the first failure. It resumed from the next test after focused reruns passed. The earlier logs retain those findings.

- `node tests/map31.cjs --before` reproduced the Sagas close failure in 3.0. `node tests/map31.cjs --captures` passed 24 return combinations, real tool taps at four sizes, zoom, risk, destination and background restoration. The destination card now leaves the zoom controls clear.
- `node tests/dock31.cjs --captures` passed 1,080 hit samples across 12 sizes. `node tests/craft31.cjs --captures` passed five layouts, filters, ownership, duplicate and payment checks, including 178 recipes with funded fixtures.
- `node tests/research31.cjs` passed 121 legacy prefixes, both routes through each fork and duplicate checks. `node tests/research31-ui.cjs` covered purchase, reload, touch, drag, pinch, recenter, and clipped nodes. `node tests/guide31.cjs --shots` passed 33 journal layouts and quest tracking.
- [First segment](verify31.log) caught a history cap regression. [Second segment](verify31-context.log) found clipped Academy controls. [Focused reruns](verify31-focused.log) passed 84 city checks, 166 station views, 537 World checks and related suites. [Remaining suite](verify31-field.log) includes the campaign and Android checks. Accelerated progression simulations substitute combat or puzzle results where specified by their respective logs.


## Delivery

The verification list contains 112 test scripts. All completed across the logged segments and targeted reruns. The automated mobile route completed all ten royal chapters offline in 231 seconds with 37 dodge taps and a persisted victory. The route uses automated input and accelerated travel. This timing is not a player pacing estimate.

Android smoke APKs and bundles matched across consecutive builds. Signature checks passed for the test APK, including v2 and v3. The unsigned app bundle is for release preparation only. All 68 packaged game assets were checked against source. The final APK and the installed direct upgrade share SHA-256 `c5fe157078cc5b4d07a66a2b48c6185faae6942660dcf71a7e0f3f813c318f04`.

Run `./tools/package.ps1` to assemble the archives. The Android archive includes only the APK. The separate source archive excludes the test keystore.

