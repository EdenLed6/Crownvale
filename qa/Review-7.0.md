# Crownvale 7.0 | Android private release

Build 24. Retained the existing test signer, asset origin and local save. Install over the private game. Export a copy in Settings > Save transfer & recovery first. The [320-hour study](../docs/Design-7.0.md) still needs human players.

## Where to play

| Path | What changes | Implementation and review |
|---|---|---|
| Upgrades > Wards | Found Old Town first. Each of nine areas can support one of five trades. Add homes and nearby workshops. Supply supper, care, safety, trade or lessons. Optional automatic imports use existing inventory. Three consecutive supplied victories earn a star. Three shortages cost a family down to one. | [Production](../web/wards7.js#L27), [orders](../web/wards7.js#L41), [payout](../web/wards7.js#L58), [moving stall flags](../web/wards7.js#L144), [phone](android70-built.png) |
| Craft > Masterworks | A star and a level 2 or 3 Smithy unlock a weapon or coat with a unique effect. Wear its partner to strengthen both special effects by 50%. Reforging a piece keeps its sockets and enchantment. | [Recipes](../web/wards7.js#L177), [equipment](../web/hero.js#L162), [comparison](../web/hero.js#L629), [forge](ward7-smith.png) |
| Quests > The Stolen River | After two chapters, pursue three witnesses through 24 cases and eight disputes. Decide whether to meet a companion in the field. | [Campaign](../web/mysteries7.js#L10), [investigation tests](mysteries7.md) |
| Plan > Fighting style | Choose Bastion, Harrier or Tempest per kit. Spend charges automatically or arm the next strike. Earn traits by casting and winning. Five formations and adaptive bosses change the response. | [Combat](../web/tactics7.js#L95), [review](tactics7.md), [Harrier](android70-harrier.png) |
| Highkeep > Charters > Border council > first order > Sea | Sign the charter, manage 15 ports, three rival fleets, scarcity and diplomatic routes. Six campaigns lead to three settlements. Eight postwar challenges and port votes follow. | [Campaign](../web/dominions7.js#L250), [elections](../web/dominions7.js#L195), [review](dominions7.md) |

## Android walkthrough

The test device was an API 36 emulator with airplane mode on and software graphics. No physical handset was connected. Used `adb install -r .\Crownvale.apk` and `adb shell am start -W -n games.crownvale.realm/.RealmActivity`. Manually operated the emulator with taps, checked screenshots and interrupted the app. There were three signed candidates.

1. [Upgrade from 6.0](upgrade70-before.png) to [7.0](upgrade70-after.png) kept chapter 3 at 2/3 and level 5. Chose Kit's lead. Rotated pipes, interrupted the board, [opened the refuge](android70-refuge.png) for 45 XP and [restored the completed lead](android70-restored.png) after a forced stop. Switched maps rapidly, chose Witchlight, [rode out](android70-ride2.png), selected Harrier and used [Auto Run](android70-auto.png). It stopped at a manual search point. [Install record](install-70-candidate.log).
2. [Updated in the field](install-70-round2.log) and checked the [13% map](android70-final.png) and [selected style](android70-style-restored.png). Returned home, opened [Tanner's Edge comparison](android70-item.png), founded the Orchard and enabled imports. [Town](android70-town-final.png).
3. [Final installation](install70-final.log) kept the [Orchard](android70-gold.png). Sent an envoy, signed a [sea charter](android70-ports.png), paid two timber for an [escort](android70-escort.png) and force-stopped. After a cold start the council showed [zero orders](android70-council-restored.png) and [three turns of protection](android70-port-restored.png). No matching crash buffer entry was observed. The emulator was shut down for performance tests.

## Defects and retests

- Previewing an item accessed an undefined variable. The original equipment, hero, management and campaign tests caught it. Added a [reforged equipment regression](../tests/wards7.cjs#L71). [Failure](ward70-before-gear.log) and [repair](ward70-after-gear.log).
- Craft tiles could cover Masterworks. [Measured overlap](wards7-layout.log) led to content-sized grid rows. Hidden ward controls no longer intercept other menu checks. [Menu retest](check70-menus25.log).
- Rewinding the animation clock could invert a newly built structure. [Failure](building70-before.log), [clock guard](../web/civic.js#L53), [passing placement](building70-after.log).
- Imports could count toward growth without paying resources. [Single-ward failure](ward70-before-import.log) and [corrected yield](../web/wards7.js#L80).
- A combined save failed with an early sea seal. [First seal regression](seal70-before.log), [corrected ledger](../web/dominions7.js#L32), [long test](run70-goldb.log). The test also caught [late stagnation](late70-before.log). Four more storm rules and harbor elections changed the final 100 wins in all three histories.
- Android browsing now places the cached [map paper](../web/atlas.js#L500) under the pins. Transit keeps its 3D camera. Verified 45 positions across three sizes with zero WebGL submissions for inspection. This does not measure real phone input latency.
- A new generated recording was nearly silent and discarded from the game. Three cue cuts from the existing original metal recording now distinguish workshop, stamp and council actions. [Audio sheet](../web/audio.js#L5), [signal and mute tests](audio70.log). No Android speaker listening test. There is no new music track.

## Release checks

Use PowerShell from the project root. `. ./tools/node.ps1; $exe=Find-CrownvaleNode; $env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'`.

- `& $exe tools/pack.cjs`, `& ./android/test.ps1`, `& ./android/build.ps1`, `& ./android/bundle.ps1 -CheckUniversal`. [Smoke](smoke70.log), [Android](build70.log). Target 36, minimum 26, no requested permissions. v2 and v3 signatures, zip alignment and universal conversion verified. Deprecated API warning remains. Play bundle unsigned.
- `& ./tools/stage-apk.ps1 -Destination (Join-Path $env:TEMP ([guid]::NewGuid().ToString()))` extracted the signed assets to an isolated test workspace. [132 assets and regenerated standalone HTML matched](stage70.log). The script stages the tests and fixtures. Execute the script list from [verify.ps1:11](../verify.ps1#L11) in that directory with `& $exe $script`, adding `--touch` for variety. Browser and simulation tests run against the extracted game or rebuilt standalone. Only the Android walkthrough exercised the native Android wrapper.
- `& $exe tests/ios43.cjs` [passed](ios70.log) for 116 local files and 13 clips. `& $exe store/capture7.cjs` [generated eight staged screenshots](../store/v70/). [Syntax](syntax70.log) passed for each extracted JavaScript file using Node --check.
- Installed SHA-256 `9EB9AE28ED1D272748632B84765DA411B63E4C53DDE5813149484D686E44039E`.

## Final test result

All 160 entries matched [the final result index](checks70.csv) with zero failing scripts on the final staged assets. Five parallel workers split the suite. [A](run70-golda.log) covers the accelerated offline campaign through chapter ten, persisted victory, 270.3 seconds and 28 dodge taps. [B](run70-goldb.log) covers outdoor journeys, flows and the three linked histories. [C](run70-goldc.log) covers wards, combat and related checks. [D](run70-goldd.log) includes port elections, 25,568 terminal routes, 3,600 simulated turns and three final settlements. [E](run70-golde.log) includes 48 investigation layouts, 192 verdicts, 248 malformed saves and gear. The prologue run is automated and accelerated. It cannot determine how long a person would play.

The first candidate had item preview, city menu and construction failures. The second passed the then-current 159 checks but the added linked scenario exposed the seal defect. The final 160 checks include that scenario. A turn represents an earned win or case decision according to the system. The linked test supplies resources and progression. Its 1,095 wins, 123 deaths and 72 investigations overlap the game rules in other suites. They are separate from human observation.

## Remaining work

- The [blank diary](Playtest-7.0.csv) has no human data. The illustrated campaign and sea laws are finite. Storm routes repeat after eight rules. Territory changes are useful only if the player cares about the outcome. The late peaceful test still had three ownership patterns over 100 victories. No claim of 320 hours of unique content or enjoyment is justified.
- Android QA used one emulator. Remaining checks include real phones under thermal load, extended riding and pixel flicker, speakers, interruptions, memory pressure, simultaneous touches and TalkBack. No new exhaustive personal line review of all historical files occurred. The new art and audio work is focused on these systems. A complete redesign of every screen and a new score remain outside this build.
- [Release checklist](../docs/RELEASE.md) covers publisher verification, production signing, a public privacy contact, closed testing, store review and native Apple testing. No production upload was attempted.

## Performance comparison

Ran `& $exe tests/performance.cjs --benchmark` with the Android emulator and test workers stopped. [6.0](benchmark60.log) and [7.0](benchmark70.log) used Chrome SwiftShader. P95 frame times in milliseconds were town 22.9 to 24.2, capital 22.3 to 22.0, forest 25.8 to 27.2, dungeon 22.0 to 22.0 and battery saver 28.6 to 29.3. No tracked GPU resource growth in those scenes. Rendering budgets passed. The town and forest samples were slower. This single run cannot establish a general speed change or rule out device-specific artifacts.
