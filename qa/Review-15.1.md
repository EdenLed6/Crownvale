# Crownvale 15.1 | The remaining 13 UX findings

Android playtest 34. The [15.0 register](Review-15.0.md) remains unchanged as a record of the previous APK. All 13 entries marked "Check further" now have changes and passing regression coverage. Player interpretation and handset performance are separate acceptance questions.

## Where to try each change

| ID | Try this | What to check | Source and tests |
| --- | --- | --- | --- |
| A-05 | Move the city, pinch, rotate, tap the framed house | Recenters. The Highkeep label has a larger hit area. | [City report](city151.md), web/city151.css:1 |
| A-07 | Claim a chapter, reload, reopen Journal | Receipt and next goal stay distinct. Reopening cannot pay twice. | [Journal](city151-claim.png), web/endings.js:59, tests/city151.cjs:32 |
| F-02 | Tap between close pickups, then drag or pinch | Closest center wins on contact. Cancelled presses cannot collect. | [Field report](field151.md), web/field151.js:3, tests/field151.cjs:36 |
| F-03 | Tap the active objective, then compare the minimap | The task has a focused view. The map still allows exploration. Unknown paths stay hidden. | [Objective](field151-frontier.png), web/field151.js:20 |
| F-06 | In combat open Skills, then try Brace as an enemy winds up | Costs and mastery are visible without Pause. Brace checks the threat and stamina on tap. | [Combat report](combat151.md), web/battle5.js:149-164,196-235 |
| F-07 | Take a Side job and reach each post | Optional status, deadline and intermediate progress are visible. | [Post](field151-post.png), web/missions8.js:192,229, tests/field151.cjs:69 |
| F-13 | Watch Parry and Charge before using them | A cue shows the timing window and cooldown. | [Hunt](combat151-brace.png), web/hero.js:790-813, tests/combat151.cjs:30 |
| F-18 | Return after a win, a partial hunt and a defeat | Main outcome and delivered goods precede secondary rewards. Empty credit and losses have explanations. | [Return](city151-return320.png), web/endings.js:29-49, tests/city151.cjs:54 |
| L-02 | On a locked chest tap Try safely, then play the live lock | The pick flexes. Practice leaves real wear and solution unchanged. | web/legends.js:139-185, tests/combat151.cjs:57 |
| S-01 | Open Settings and change a sound or control option | Four shortcuts and five collapsible sections. Only one group expands. The active group survives redraw. | [Settings](evidence/15.1/apSettings.png), web/game.js:294-301, web/settings151.js:21-33 |
| S-04 | Enable left hand, high contrast and larger labels | Preview includes health, map, objective, abilities and movement. Permanent labels change too. | [Preview](evidence/15.1/controls320.png), web/settings151.js:8-16, web/settings151.css:33-49 |
| S-06 | Settings > How to play, or Defense > Unit counters | Replay pinch, swap and hold demonstrations. Reduced motion retains static instructions. | [Guide](evidence/15.1/guide.png), web/settings151.js:35-43, web/siege14.js:152 |
| S-08 | Settings > About & support | Public GitHub Issues and copy fallback. The browser opens separately after a tap. No automatic report is sent. Keep save codes private. | [Copy](evidence/15.1/apCopy.png), android/RealmActivity.java:142-154, web/guide.js:225, tests/settings151.cjs:47 |

## Packaged test history

[223-row test matrix](checks151.csv). A blank cell means the suite did not run in that round. Latest records the most recent result for each test. These are automated suites using extracted APK files, including synthetic high-level saves. Only the Android checks below use the installed application.

- Pilot. 19/20 passed. A partial victory needed an explanation for zero boss credit. The subsequent city151 check covers that case.
- RC1. `node tools/check91.cjs` ran 223 suites, 216 passed. The inactive Brace button appeared in three control inventories. The small build drawer clipped 12 px. Three existing tests looked inside collapsed settings without first opening the section.
- RC2. `node tools/check91.cjs outdoor session24 hud32 city25 briefs25 hero27 resume22 combat151 field151 settings151 city151 battle5 combat11-ui locks32 combat91 field9 tactics7` passed 16/17. Inactive Brace is now absent from the HUD. The version, assist and reachability tests open the actual sections. Increasing drawer height hid the placement point at 1.68x zoom.
- RC3. `node tools/check91.cjs city25 city151 city27 settings151 combat151 field151 layout experience15 player15 controls6 access43 shell9 siege14 gestures27 menus25 flows` passed 16/16. Only the short portrait Build layout changed since RC2. Smaller internal gaps and 52 px previews preserve the placement area. The city25 test covers 6 screens, 3 zooms and 5 tools. All 223 latest results pass.

Build from a disposable checkout. Follow [Android setup](../android/README.md), keep the private test signer outside the project, and make Playwright available to Node. Each candidate used a new staging directory.

```powershell
node tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
./tools/stage-apk.ps1 -Destination ../stage151
Set-Location ../stage151
node tools/check91.cjs
```

The smoke fixture produced matching APKs and matching AABs. The final APK and universal conversion passed manifest, DEX, alignment and asset checks. The final package used 198 assets and a byte-identical standalone HTML rebuild. The APK uses the test signing identity. The AAB remains unsigned.

## Android API 36 emulator

- `adb install -r Crownvale-15.0.apk`, launch, then `adb install -r Crownvale-15.1.apk`. Both returned Success. `adb shell dumpsys package games.crownvale.realm` showed code 33 then 34. Level 2, Chapter 2, 48 timber, 39 stone, 41 food, 28 gold and the pack leader objective persisted. [Before](evidence/15.1/before15.png) and [after](evidence/15.1/after151.png).
- On the first candidate, tapped Settings > About & support > Copy support link, then opened the support URL. Android launched the external browser. Back returned to the same expanded section. [Return](evidence/15.1/apBack.png). No issue was posted.
- On the final candidate, tapped [Build](evidence/15.1/build151.png), Back, [World](evidence/15.1/world151.png), Briarwood, Prepare trip, [Ride](evidence/15.1/ride151.png), [current objective](evidence/15.1/objective151.png), Back and [Skills](evidence/15.1/skills151.png). The objective directed the player north to find the key. Two Android UI hierarchy dumps returned a null root during transitions into the objective view and back to town. The [screen capture](evidence/15.1/objective151.png) and next input verified the visible panel.
- `adb shell am force-stop games.crownvale.realm`, then `adb shell am start -W -n games.crownvale.realm/.RealmActivity` returned Status ok and [restored the trip](evidence/15.1/restart151.png) in room 1/7.
- After resuming, Auto Run advanced from [113 HP at entry](evidence/15.1/entry151.png) to [99 HP in room 5](evidence/15.1/auto151.png) and [85 HP in room 6](evidence/15.1/boss151.png). Auto Run stopped at the [boss decision](evidence/15.1/last151.png). I tapped Fight and held Strike. [Combat](evidence/15.1/battle151.png) showed Snare, Dodge and Brace at 13 HP. The [defeat](evidence/15.1/finish151.png) reported 26 XP and 5 of 6 gold kept, 1 recoverable. Back to town restored the [city](evidence/15.1/town151.png) with the incomplete hunt still tracked. The crash log had no matches for games.crownvale.realm.
- Performance remains open for real hardware. On the headless SwiftShader emulator at 1080 x 2340, `adb shell dumpsys gfxinfo games.crownvale.realm` marked 864/1642 frames janky in the early city sample and 1465/3697 in the cumulative sample through Skills. The latter reported p50 42 ms and p90 53 ms. These are Android rendering statistics. They do not measure device WebGL FPS. Confirm frame pacing, heat, audio, close pickups and multi-touch on a physical device. Audio output was disabled on the emulator.
- New-player comprehension, long play sessions and store certification remain unproven. The optional support address is a public issue tracker. It requires a browser and network. The game can still run offline.

## Integrity

`apksigner verify --print-certs` returned the same certificate SHA-256 for 15.0 and 15.1. The ZIP was reopened and its sole member hashed against the APK.

| Item | SHA-256 |
| --- | --- |
| Certificate | 6fe2baf6b1243724cad22d113263cc520c60375fce3d44375751fdbe37f6d4f8 |
| Crownvale-15.1.apk | 72E0F4D0144CD48BA47694FF3B29AB4E76A41A285CF8837B7581F93C28233757 |
| Crownvale-15.1-Android.zip | 55D202266130B54018A8BC6972967EF4CEB18DD3DEEB965346989A118CCE927B |
| Crownvale-unsigned.aab | 793616FE8ACF50483845E22B3C6EFAC20CB256F2C33C8EABAA385D0777569F52 |
