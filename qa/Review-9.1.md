# Crownvale 9.1 | Android combat, controls and stability

[Private test APK](../Crownvale-9.1.apk) | [ZIP alternative](../Crownvale-9.1-Android.zip) | [Final test index](checks91.csv)

## Auto Run on Android

I used a new Android 16 emulator profile in airplane mode. I [built the sawmill](fresh91-sawmill.png), [claimed 45 XP](fresh91-claim.png), followed the [Briarwood marker](fresh91-destination.png) and walked to the first dungeon. I tapped Auto Run once. The displayed health fell from [113](fresh91-auto.png) to [99](fresh91-autoHit.png) and then [85](fresh91-handoff.png). The route collected the key and supplies, reached [room 7](fresh91-boss.png) and stopped for the Pack Leader. The hero used a potion and fought under manual control. [Defeat](fresh91-end.png) listed lost supplies and XP. No state injection or clock acceleration on either Android emulator.

The [9.0 baseline](combat91-before.log) dodged ordinary hits automatically. The [9.1 combat loop](../web/journey41.js#L62) removes those automatic dodges. In mobile Chrome, after a controlled launch, one tap on a fresh 108 HP hero produced [108 to 94 to 80](combat91-live.log). The six paired tests matched incoming damage with manual and automatic play, both with and without Assist. An intentional dodge still worked. A weaker automatic hero can die. Strong equipment can kill an enemy before it lands a hit.

The [route test](../tests/route91.cjs) covered six weapon types across 27 maps. The initial test found 96 failed approaches and an endless chase. The revised script completed [162 runs](run91-1.log), including 190 transitions, 416 damage ticks and 85 defeats using deliberately weak kits with low-health protection off. No detected stall or timeout remained in the sample. Four runs stopped without a safe trail and one without a safe approach. Bosses, puzzles and unsafe routes can require manual control. [Combat report](combat91.md).

## Interface and gameplay fixes

- Adventure entry no longer stops automatic travel for a choice. The map shows the objective and keeps [detours and route preferences folded](safety91-map.png). The game leaves the detour undecided. [Map changes](../web/sagas.js#L897).
- [Pause](combat91-pause.png) opens with HP, stamina, Resume and optional controls. [Damage feedback](../web/controls6.js#L33) shows the loss and updates the health label immediately. Unrelated keyboard events no longer stop the route. [Reproduction](safety91-before.log).
- Manual Android review found that holding Engage out of range could leave the hero waiting for release. The [six-weapon failure](engage91-before.log) led to a [press-to-approach fix](../web/game.js#L603). The [regression](../tests/engage91.cjs) checks approach, damage and single release for all six weapon families. A hunting knife can no longer use resource pickup distance to qualify for an attack.
- [Kingdom and equipment](kingdom91.md) covers optional professions, stale Ready indicators, precise missing materials, empty starter slots, control size and mirrored model styling.
- [World and quests](world91.md) covers untracked evidence, a ready verdict opening the wrong investigation, contradictory route hints, clipped travel controls, ride resumption and stale risk input. The [paired reward test](../tests/bonds8.cjs#L79) requires exactly one trust award and separately checks for an earned clue, including duplicate payout prevention.

## Upgrade and recovery

The other offline emulator held [9.0 at Briarwood](android91-entry90.png). The first 9.1 build restored [the same hero, map and 143 HP](android91-entry.png). The upgraded hero cleared ordinary encounters with full health and reached the [boss](android91-boss.png). I traveled to Amber Pass and chose a detour. After installing the revised build over that run, [6/7 rooms, the key and 10/12 loot remained](android91-amberReload.png). I held Engage, observed [109 HP](android91-heldStrike.png), [43 HP](android91-heldResult.png) and then [Defeat](android91-defeat.png). No app crash entries were found at either check.

## Review and verification

Three parallel agents and the integration lead completed four review rounds. The first covered combat, travel, economy and menus. The second covered repeated routes, layouts and control simplification. The third used the first signed package and found the held-button issue and an obsolete receipt assumption. The fourth tested the revised package, a fresh Android profile and the map drag timing.

The [first package index](checks91-first.csv) records 173 of 174 passing. The [final parallel run](checks91-full.csv) recorded 174 of 175 passing, with one stale drag reported under load. An unchanged 36-round [extended run](perf91-extended.log) passed. [32 event traces](drag91.log) showed zero stale drags after the requested move. A CDP command may return before a move reaches the page. The [test now captures drag size on delivery](../tests/perf28.cjs#L21) before releasing the finger and still requires zero. [Focused rerun](retry91-0.log) passed on the same packaged assets. [175 distinct passing results including rerun](checks91.csv). The original intermittent observation remains documented.

- [Mobile campaign](run91-0.log) finished all ten chapters offline under acceleration, with 28 dodge taps and victory retained in 272.8 seconds.
- [Synthetic histories](combined91.log) exercised 1,095 wins and 123 defeat checks with injected resources, solutions and outcomes.
- [180-round scene stress test](perf91-soak.log) completed with zero stale drags and no errors. First and last counts matched for 47 geometries, two textures, 13 programs, 238 materials and five models.
- [Rendering benchmark](benchmark91.log) passed all five scenes with zero tracked resource growth. Software-rendered p95 was 25.6 ms in town, 23.0 in the capital, 29.5 in forest, 22.2 in dungeon and 29.3 in saver mode. Forest was 26.4 in [9.0](benchmark90.log). These single runs cannot establish a phone regression or performance gain.
- [Manifest and signature](build91-gold.log), [same signer as 9.0](signer91.log), [175-test suite](checks91.csv), [148 assets and 75 JS files](syntax91.log), [smoke builds](smoke91.log), [bundle](bundle91.log), [store captures](store91.log), [iOS source structure](ios91.log).
- Android version 9.1, code 27, minimum API 26, target 36. SHA-256 BB06D2ACDCEFB4331662CC66AB50E392757CA14C29777DCBBBFFA73ACFDE4EA3 matched the [upgrade](installed91.log), [fresh Android installation](fresh91.log) and [ZIP entry](zip91.log).

## Reproduction

With the existing Android SDK, private test key, Playwright and Chrome, use a new staging folder. The check runner writes its logs there.

```powershell
. ./tools/node.ps1
$exe=Find-CrownvaleNode
$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
node tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
$dir=Join-Path $env:TEMP ([guid]::NewGuid().ToString())
./tools/stage-apk.ps1 -Destination $dir
Push-Location $dir
node tools/check91.cjs
node tools/check91.cjs perf28
node tests/perf28.cjs --soak
node tests/performance.cjs --benchmark
node tests/linked-year7.cjs --combined9
Pop-Location
node qa/live-auto91.cjs
node qa/drag91.cjs
node store/capture91.cjs
```

## Limits

This is a private test build. Physical phone graphics, speakers, heat, long sessions and one-handed comfort remain open. The emulators used software graphics and had audio output disabled. The route matrix uses controlled starts. The year simulation does not measure 320 hours of enjoyment. This audit did not personally read every historical line or prove every possible input sequence. The [release checklist](../docs/RELEASE.md) remains open.
