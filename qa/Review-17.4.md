# Crownvale 17.4 | Kingdoms on the road

Android playtest 38 combines the 17.1 to 17.4 work. [APK](../Crownvale-17.4.apk) · [ZIP](../Crownvale-17.4-Android.zip) · [SHA-256](checksums174.txt) · [Test matrix](checks174.csv)

Back up your kingdom under Settings > Your save. Install over the existing game. Keep the installed app if Android refuses to update. The 17.0 and 17.4 APKs have the same signing certificate. The unsigned bundle is for build verification.

## Try the new loop

1. **A workshop story.** Choose Briarwood's Pack Leader on the world map. Look for [Sunmint](evidence/17.4/find174.png). Win and return. In Work > Production assign a baker. Build an Alchemist and an Academy, then study Seed bank. Open [Work > Supplies](evidence/17.4/supply174.png) and make two tonics. The next step appears in Journal and [in the field](evidence/17.4/fieldtask174.png). Clear Amber Pass above half health. Return to Supplies and confirm [a permanent choice](evidence/17.4/lantern174.png).
2. **A district pledge.** Open Kingdom > Great works after building in a district. Pick one beneficiary. Meet their local condition, hold at the gold flag for a second and come home alive. A pledge can be withdrawn before sealing. A sealed district displays a pennant and grants its own effect on later expeditions. [Five districts and ten outcomes](living174.md) · [logic](../web/works13.js#L366-L498)
3. **A warden fight.** Watch the mint diamond. Move there before the attack lands and use Strike during the opening. Terrain changes the attack. Your weapon changes the counter. Auto can still take damage. [Ten attacks, six weapon responses and touch evidence](combat174.md) · [logic](../web/combat42.js#L212-L286)

## What the town changes

[48 route entries](../web/industry174.js#L3-L56) feed three supply lines. A win can carry one crate. Each kind holds three. Processing costs eight basic resources, or four when the two named buildings are less than seven map units apart. Preview the link when placing. The Academy and the indicated discovery are required. [Permanent outcomes](../web/industry174.js#L95-L145) are mutually exclusive per story.

| Example source | Staff and buildings | Study and batch | Follow-up and choice |
| --- | --- | --- | --- |
| Briarwood, Sunmint | Baker, Windmill and Alchemist | Seed bank, food for two tonics | The Last Lantern in Amber Pass. Gain 12 max HP or 10 more healing per tonic |
| Gloamwood, Ironwood | Sawyer, Sawmill and Carpenter | Trail signs, wood for two picks | The Broken Span in Windward Reach. Widen lock tolerance by two degrees or earn two extra wood per staffed win |
| Frostmere, Magnetite | Mason, Quarry and Iron mine, plus Smithy | Mortar, stone for one ingot | The Iron Choir at Cinder Gate. Defeat Orrek. Gain four attack or one extra ingot per batch |

These are optional paths. The 48 sources share three recipes. They do not represent 48 different stories. Players can still finish the Classic critical path with little use of research. The next balance question is whether players choose to make a second delivery because of its effects on a trip.

## Verification

Three parallel agents covered rendering, district consequences and combat. Integration covered the economy, stories, saved games, mobile controls, Android packaging and cross-system regressions. Four APK candidates were staged with `./tools/stage-apk.ps1`. The test runner uses five workers. Logs below are from extracted assets.

| Build | Command and evidence | Result |
| --- | --- | --- |
| A | [Pilot selection](evidence/17.4/a.csv) via `node tools/check91.cjs` with the listed names | 16/16. Review then added the in-field story objective |
| B | `node tools/check91.cjs` [all registered tests](evidence/17.4/b.csv) | 239/240. [ride29](evidence/17.4/b-run91-1.log.txt#L125-L155) exceeded the draw budget in both orientations |
| C | `node tools/check91.cjs` with [these 32 affected names](evidence/17.4/c.csv) | 32/32. [The small royal map](../web/atlas.js#L202-L217) now renders its scenery in one batch. Short rides used 15 and 14 calls, limit 16. Large maps keep local culling |
| D | `node tools/check91.cjs` [final full run](checks174.csv) | 240/240 passed on release D in one run. The separate timed opening also passed. Includes a new touch and alignment regression for moving pickup markers |
| D | `./android/test.ps1`, `./android/build.ps1`, `./android/bundle.ps1 -CheckUniversal`, `./tools/stage-apk.ps1` | [Signature, package, universal bundle build, 211 matching assets and rebuilt HTML](evidence/17.4/release.txt) |

- **Progression.** D ran the [offline mobile campaign](evidence/17.4/d-run91-0.log.txt#L23-L26) through victory and reload in 278.5 seconds of automation. It reached chapter 10 with three upgrades and zero discoveries. `node tests/mobile.cjs --timed-opening` passed the [timed opening and offline reload](evidence/17.4/timedD.txt).
- **Permanent choices.** `node tools/branches174.cjs` checked [all 256 combinations](evidence/17.4/branches.txt) of three workshop decisions and five district outcomes on D. It performed 512 town and field restores and 2,560 regional eligibility checks using seeded states. These are combinations of eight decisions, not 256 authored campaigns.
- **Long saves.** `node tests/linked-year7.cjs --combined9` ran [three linked simulations](evidence/17.4/linked.txt) of 365 wins each, 1,095 save validations, 72 cases and 123 deaths on B. `node tools/fieldwork17.cjs` checked [staffing, offline research and import](evidence/17.4/fieldwork.txt). These scenarios check persistence. They do not exercise every story combination.
- **Android.** On an isolated API 36 software emulator, hired a sixth worker and took the daily gift on 17.0. Installed B using `adb install -r`. Compared [old roster](evidence/17.4/oldRoster.png) and [updated roster](evidence/17.4/workers.png), assigned a baker and walked to [Briarwood](evidence/17.4/travel.png). Auto moved from [108/108](evidence/17.4/dungeon.png) to [94/108](evidence/17.4/autoplay.png) and stopped at the [Pack Leader choice](evidence/17.4/pack.png) at 80/113. Manually engaged and inspected the [dodge and snare window](evidence/17.4/duel.png). After returning to town, installed C over B. The [six workers, assignment and gift](evidence/17.4/retained.png) persisted. After optimizing the marker positions in D, repeated a direct upgrade from 17.0 with a hired worker and gift already claimed. Compared [before](evidence/17.4/baseGiftD.png) with [after](evidence/17.4/directWorkD.png). Tapping the [Highkeep banner](evidence/17.4/cityD.png) opened the [correct upgrade panel](evidence/17.4/highkeepD.png). The [installed APK digests](evidence/17.4/installed.txt) matched. No matching game crash appeared in the emulator crash buffer.

## Frame time

[Renderer measurements, workload and tradeoffs](perf174.md) include eight matching image comparisons. City motion drops from 70,839 to 56,419 triangles per frame but uses five extra draw calls. The stationary small town drops from 16,971 to 5,027 triangles. A long ride drops from 22,654 to 18,604. Browser timings with software rendering improved. Desktop timings varied.

The Android emulator used software graphics and a 1080 x 2400 screen. Each sample reset `adb shell dumpsys gfxinfo games.crownvale.realm reset`, then alternated six horizontal 650 ms swipes at y=1240 to 1250 starting at x=270 and x=815, ending at 1080 minus starting x. These are app frame statistics, not a WebGL FPS benchmark.

| Save and sample | Median | P90 | Janky frames |
| --- | ---: | ---: | ---: |
| [17.0 first town](evidence/17.4/pan170.txt) | 46 ms | 85 ms | 89/126 |
| [Candidate C active town with pickup markers](evidence/17.4/pan174.txt) | 73 ms | 121 ms | 92/108 |
| [Candidate C active town again](evidence/17.4/warm174.txt) | 73 ms | 113 ms | 90/110 |
| [Fresh 17.0 comparison](evidence/17.4/fresh170.txt) | 69 ms | 89 ms | 100/120 |
| [Same town updated to C](evidence/17.4/fresh174.txt) | 44 ms | 65 ms | 89/141 |
| [Candidate C later pass](evidence/17.4/settled174.txt) | 65 ms | 89 ms | 97/120 |
| [C before first pickups](evidence/17.4/pickups174.txt) | 57 ms | 81 ms | 89/125 |
| [C with first pickups](evidence/17.4/producing174.txt) | 89 ms | 150 ms | 85/89 |
| [C later with pickups](evidence/17.4/stableC.txt) | 77 ms | 113 ms | 86/108 |
| [D before pickups](evidence/17.4/readyD.txt) | 48 ms | 89 ms | 99/130 |
| [D at first pickups](evidence/17.4/stationD.txt) | 46 ms | 65 ms | 88/159 |
| [D after pickups appeared](evidence/17.4/lateD.txt) | 44 ms | 61 ms | 85/169 |

During the five-worker suite, the [C sample](evidence/17.4/concurrentC.txt) measured 97 ms and the [D sample](evidence/17.4/concurrentD.txt) measured 121 ms. D had just restarted [without the markers](evidence/17.4/pickupD.png) on an untouched starting kingdom. The [background and resume sample](evidence/17.4/beforeD.txt) with the hired worker took 89 ms at the median in D, before production. These samples have different workloads.

The two D marker samples came after the full suite finished. [Marker positioning](perf174.md#production-markers) was the runtime change from C to D. The camera and exact town roster varied across samples. After panning on D, tapped two gold pickups. [Four markers and six gold](evidence/17.4/pannedD.png) became [two markers and eight gold](evidence/17.4/claimedD.png).

The software emulator still shows significant jank. No reliable physical device frame rate or hardware-specific gain can be inferred. Do not attribute the difference to the pickup markers without a controlled comparison.

## Remaining acceptance work from 17.0

- **Human onboarding.** Observe first-time players attempting construction, staffing, the two Briarwood goals, finding a crate, a district pledge and recovery after defeat. Record wrong taps and whether they need a hint. Automated checks cannot establish comprehension.
- **Endurance and audio.** Profile a physical midrange phone for a 45 to 60 minute session with a dense town, pickups, two-finger movement, mounted travel and a siege. Capture sustained frame pacing, heat, interruptions and speaker output. Emulator audio was disabled.
- **Depth.** Test whether the benefits of layout, research and the regional choices change decisions in later sessions. The simulations establish save integrity for tested histories. A 200-hour claim needs human play records and evidence of variety over time.
- **Commercial work.** Account deployment, cloud saves, rights clearance, iOS, store signing and submission remain separate. Monetization remains deferred.

Run `node tools/audit174.cjs` at the repository root to reconcile all four matrices with the logs and verify the downloadable artifacts against their recorded checksums.
