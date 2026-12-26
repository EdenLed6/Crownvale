# Crownvale 3.2 | Adventure playtest

Android version code 17, package games.crownvale.realm. Install with **Update** over the existing private test build. Keep your existing app data. For an extra copy, use Settings > Save transfer & recovery before installing.

## Player controls

| Feature | How to play | Code and visual evidence |
| --- | --- | --- |
| Map | Tap the top-right minimap. Pinch and drag the chart. Use the target to reset. Colored symbols mark finds, enemies and ordinary supplies. Unknown rooms stay hidden until explored or specifically charted. | [Miniature](../web/charts.js#L5), [coastlines](../web/charts.js#L45), [gestures](../web/charts.js#L317), [dungeon](charts32-rooms.png), [saga](charts32-saga.png), [forest](charts32-wood.png), [desert](charts32-expanse.png) |
| Action | Read the changing red button. Approach enemies, supplies, clues or objects. Search helps locate nearby targets. Use Return separately. | [Priorities](../web/game.js#L438), [action dispatch](../web/game.js#L454), [search on device](android32-search.png) |
| Auto Gather | Tap once to gather known wood, food and stone in this area. The hero walks each route. Movement, a second tap, danger and opening a panel interrupt it. New discoveries require a new request. Quests and chests remain manual. | [Filtering](../web/gather.js#L16), [movement](../web/gather.js#L80), [in progress](android32-auto.png), [after](android32-auto-after.png) |
| Pick lock | Drag or use the small arrows. Hold briefly to feel resistance. Release and adjust toward the side that lets the cylinder turn farther. Keep holding when aligned. A clean turn adds two tonics. Choosing 3 gold skips the attempt. Breaking the last pick leaves 1 gold. | [Five grades and rewards](../web/legends.js#L56), [input and wear](../web/legends.js#L166), [offer](android32-offer.png), [dial](android32-lock.png), [manual reward](android32-result.png) |
| Prepare | Each chest starts with a free basic pick. At the Smithy or in Craft, make a tempered spare for 3 wood, 2 stone and 4 gold. One spare is fitted automatically if the basic pick snaps. Three Pathfinding discoveries each increase tolerance by 2 degrees and reduce wear by 9% of base. Existing discoveries retain credit. | [Forge](../web/hall.js#L186), [studies](../web/realm.js#L32), [breakage](../web/legends.js#L205), [crafted](android32-pick-crafted.png) |

## Findings fixed during review

- The old empty action opened a map or started a return. Added touch regressions for empty and cleared rooms, wilderness and Frontier. Retained legacy field approach and empty-area feedback for imported saves.
- The map showed a city construction objective in the Pale King hunt. The new test covers tracking, key search, boss and secured states. See [quest logic](../web/guide.js#L145) and [touch checks](../tests/controls32.cjs#L24).
- Door targets could slide off an arch on short screens. An initial change then covered the arriving hero at 240 of 960 entrances. The final placement keeps the doorway inside the touch target, reserves the arrival point and adjusts the short-screen camera. [Placement](../web/game.js#L129) and [camera](../web/world.js#L257).
- The minimap could keep a collected marker while standing still. Marker state now participates in invalidation. Red Salt still looked tiled after the first pass. Rounded bank contours now follow the walking grid, including internal holes. The contour check resets the test canvas transform before comparing path and grid coordinates.

## Verification

- Ran `./verify.ps1` in segments. [Initial log](verify32.log) reached the legacy checks in play27. After the compatibility fix, [continued from edges27](verify32-edges.log) until arrival25 exposed the hero overlap. [Resumed at arrival25](verify32-arrival.log) after correcting the camera and touch bounds.
- [Targeted reruns](focused32.log) used `node tests/controls32.cjs`, `node tests/charts32.cjs`, `node tests/locks32.cjs`, `node tests/hud32.cjs`, `node tests/pins25.cjs`, `node tests/gather32.cjs`, `node tests/tools32.cjs` and `node tests/play27.cjs`. Passed 60 HUD layouts, 1,792 room views with 6,866 buttons, 248 gathering checks and the 60 legacy checks. Gathering found 687 routes and safely skipped one blocked route.
- After terrain polish, `node tools/pack.cjs`, `node tests/charts32.cjs --shots` and `node tests/controls32.cjs` passed. [Output](terrain32.log). The test compares 16,820 grid centers across 20 regions, renders 12 saga layouts of 24 rooms each and exercises drag, pinch, reset and taps.
- Android 16 emulator in airplane mode. Used `adb install -r` over the 3.1 kingdom. Level 4, inventory and tracked quest survived. [Before](android32-before.png), [after](android32-after.png), [candidate install](install32-first.log). Using touch input, crafted a pick, rode to the Pale King hunt, searched, gathered, examined tracks and visited three rooms. Pinched the chart to zoom. The first lock test at center was close. Turning right met resistance, then turning left opened the chest for 9 gold and 2 stone. This playthrough used the first 3.2 candidate before the map objective, terrain and small-screen corrections.

- The wilderness help still referred to Scout after the button changed. [Regression before](compass32-before.log). Updated the hint and repacked. [Final pack and node tests/wild26.cjs](compass32.log) passed.
- All 118 distinct test scripts passed across the recorded segments and targeted reruns. The automated mobile campaign completed offline in 231.4 seconds with 36 dodge taps and persisted victory. The route accelerates travel. This is functional coverage only.
- Android smoke checks, APK signing and universal bundle conversion passed. The build verified 73 packaged assets against source, no requested permissions, launch activity, zip alignment and DEX. The unsigned staging bundle remains local.

## Final Android checks

- Installed the archived [3.1 APK](install32-baseline.log) on a second Android 16 emulator in airplane mode. Started Gloamwood, lit the first lantern, collected food and force-stopped the game. The [3.1 cold restart](android32-baseline-ready.png) and [direct 3.2 upgrade](android32-final-upgrade.png) both showed 14% explored, 1/3 lanterns, 108 HP and one food. [Install log](install32-direct.log).
- Tapped Search and [Auto Gather](android32-wild-auto.png) on that save. [Result](android32-field-loot.png) showed 32% explored, three wood, three stone, one food, one lantern. The new supply visible during the walk was left for another request.
- Upgraded the first emulator to the same final APK. [Briarwood resumed](android32-final-room.png) at 3/7 with the correct key objective and 9 gold. [Gathered remaining supplies](android32-final-cache.png), entered the [vault](android32-vault.png) and held Strike to [beat its guardian](android32-fight.png). On an [Adept chest](android32-vault-offer.png), forced a snap and confirmed the [tempered spare](android32-vault-test.png) was consumed. Taking the fallback yielded [3 gold and 2 reserved food](android32-vault-safe.png). No Crownvale crash entries appeared in the inspected Android crash buffers.
- Both installed APKs matched SHA-256 `b29970757bc8903c885fce2b8e395989273a65a378675b438c74ed96dc851fcb`. [First device on final build](install32-final.log). Packaging command `./tools/package.ps1`. The Android ZIP contains only the APK.

This is a private test build. Physical phone frame pacing, thermal behavior and vibration strength remain unverified. The emulators ran without audio output. No claim of 320 hours of human enjoyment follows from these tests.

