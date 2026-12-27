# Crownvale 16.0 | City defense and offline work

Android playtest, version code 35. [APK](../Crownvale-16.0.apk) · [ZIP](../Crownvale-16.0-Android.zip) · [SHA-256](checksums16.txt) · [Check matrix](checks16.csv)

## Try it

- **Kingdom > Border towns > Defend Highkeep** opens a free drill immediately. Tap the field to place guards, then start. Red chevrons mark the attack direction. Tap Rally and the ground, Volley and a red ring, or Repair and a damaged structure. Pinch to zoom and drag to pan. Pause before leaving. [Commands](../web/assault16.js#L140-L187) · [HUD](../web/front16.js#L141-L174)
- **Join after chapter 2** to fight for six towns. Each defense uses a snapshot around your own keep. Tower placement, walls, gates, troop buildings and available workers matter. Each town has a veteran assault with its own building, research and keep requirements. The original formation activity remains available as training. [Town panel](../web/council13.js#L207-L255) · [Simulation and balance](assault16.md)
- **First wins** grant 15 XP for the drill, 35 XP and 10 local goods for a normal defense, or 70 XP, 18 goods and 3 starsteel for a veteran defense. Shared formation rewards cannot grant the same raid shield twice. New campaign defeats can cost 10% of starting keep integrity next time. Pay 3 stone after defeat or win a trip to recover. No city building is lost. [Rewards](../web/front16.js#L38-L108)
- **Work** sits between Craft and Research. Old saves keep Classic speed until Work > Enable timed work. New games use timers. Up to four workers accelerate one project to 3x. Queue six orders across two construction sites and one research team. Claim daily supplies here. Consecutive days increase the gift through day seven. Missing a day resets the bonus alone. Producers stop individually at capacity. [Work and caps](jobs16.md) · [Daily rule](../web/front16.js#L17-L37)

## Android playthrough

| Check | Evidence |
| --- | --- |
| Created a sawmill in 15.1 and updated in place to candidate 1. Kept six sites, chapter progress and 30 wood, 24 stone, 24 food and 16 gold. | [Before](evidence/16.0/legacy16.png) · [After](evidence/16.0/updated.png) |
| Enabled timers and claimed the first gift. Placed guards, fired arrows, paused at wave 2 and forced a process restart. Six kills, wave and cooldown survived. Repaired Highkeep and lost the final wave. | [Work](evidence/16.0/timers.png) · [Pause](evidence/16.0/volley3.png) · [Relaunch](evidence/16.0/resume.png) · [Repair](evidence/16.0/repair.png) · [Loss](evidence/16.0/last.png) |
| A roof hid an attacker. Reproduced in Chrome, added an overlay and a contrasting rim, then installed candidate 2 over candidate 1. Played all three waves and verified the drill switched to practice. | [Before](evidence/16.0/endOrder.png) · [Final Android fight](evidence/16.0/waveG.png) · [Target ring over roof](evidence/16.0/waveI.png) · [Completed](evidence/16.0/checkdrill.png) |
| Placed a ten-minute quarry. Raised crew from one to four. The UI rounded remaining time up to four minutes. Force-stopped the app from 02:53:28 to 02:56:43 device time. On return the quarry was complete and all five workers idle. | [Build](evidence/16.0/orderquarry.png) · [One worker](evidence/16.0/onecrew.png) · [Four](evidence/16.0/fastcrew.png) · [Town](evidence/16.0/quarrydone.png) · [Log](evidence/16.0/worklog.png) |

## Verification record

- Pilot APK, 209 of 225 passed. Sixteen older instant-completion scenarios now choose Classic using the Work controls before running their original checks. A separate timed opening ran on candidate 2. A hunt can complete while construction is pending, the chapter still requires the mill, and the quest advances the work. [Test](../tests/mobile.cjs#L114-L123) · [Result](evidence/16.0/timed.txt)
- Candidate 1, 226 of 227 passed. The stock assertion expected 9 while timed storage held 16. The revised test checks 16 in timed mode and 9 in Classic. The Classic mobile route through victory and reload took 279.6 seconds under automation. [Run](evidence/16.0/rc1.csv) · [Mobile log](evidence/16.0/run91-0.log.txt) · [Stock retest](evidence/16.0/city16.txt)
- Candidate 2 changed the siege targeting materials, HUD attribute update frequency and generated cache key. All 18 affected checks and the separate stock retest passed. The matrix combines 208 results from candidate 1, 13 from candidate 2 and 6 from the final package. [Retests](evidence/16.0/rc2.csv) · [Rendering QA](art16.md) · [Touch and save tests](../tests/front16.cjs)
- Candidate 3 adds a 600 ms input guard to the battle report after rapid taps dismissed the result in the emulator. The regression failed against candidate 2 and passed against the packaged fix. [Six final checks](evidence/16.0/rc3.csv) passed. The Android emulator retained the [new quarry](evidence/16.0/upgrade3.png) and [completed drill](evidence/16.0/finalmenu2.png) after reboot and update.
- The APK and universal conversion verified 204 matching assets, no Android permissions and version 16.0. Standalone HTML regenerated identically from the APK. Both 15.1 and 16.0 have signer SHA-256 `6fe2baf6b1243724cad22d113263cc520c60375fce3d44375751fdbe37f6d4f8`. The ZIP contains the identical APK. The debug-signed APK is for playtesting. The AAB remains unsigned.

### Commands

Run with the [Android build prerequisites](../android/README.md) and Chrome plus Playwright installed. Use a fresh destination outside the checkout for each stage.

```powershell
node tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
./tools/stage-apk.ps1 -Destination ../staged16
Set-Location ../staged16
node tools/check91.cjs
node tools/check91.cjs front16 jobs16 assault16 art16 council13 siege14 city151 city15 economy10 edges27 performance life22 sound42 travel-load29 phone8 context26 cache26 restore27
node tools/check91.cjs front16 art16 assault16 council13 jobs16 city15-ui
node tests/city15-ui.cjs
node tests/mobile.cjs --timed-opening
node tests/assault16.cjs --stress
```

## Open risks

- Android 16 emulator, 1080x2340, software GPU. [Frame capture](evidence/16.0/frames-final.txt) flagged 1,137 of 1,523 frames as janky. Median 20 ms, p90 34 ms. Screen capture, emulator rendering and WebView overhead affect this measurement. Check on physical midrange hardware under sustained load. Audio was disabled on the emulator. Browser sound tests cannot establish speaker quality.
- Verify the result guard on a physical phone with fast repeated taps. The device clock controls timers and can be advanced manually.
- The deterministic campaign, 12 assault wins, 56 stress layouts and offline checks establish reachability. Human pacing, tutorial comprehension, long-term variety and 200 unique enjoyable hours remain unverified. No store upload or monetization was performed.
