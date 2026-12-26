# Crownvale 13.0 | Private Android playtest

[APK](../Crownvale-13.0.apk) · [ZIP](../Crownvale-13.0-Android.zip) · [Checksums](delivery13.log) · [200 test results](checks13.csv) · [Equipment gallery](regalia13-gallery.png)

Install over the existing private app. First keep a private copy of the code in Settings > Save transfer & recovery. The Android package retains the 12.0 signing certificate. Never uninstall to resolve an update error without a usable backup.

## Where to play

| Place | What changes |
| --- | --- |
| Kingdom > Great works | Pick a plan. World > Find > For you gives the region and minimum risk. Return alive with the field evidence and build in the same panel. [20 sites](../web/works13.js#L3) have three ranks each with [different risks, actions, research and local building requirements](../web/works13.js#L72). The first two ranks in a chapter open the next one. Four distinct sites in one chapter earn a [shared ability](../web/works13.js#L27). Completed ranks add supplies on surface victories. [The city](../web/works13.js#L278) gains colored architectural details. |
| Kingdom > Companions | Choose Kit, Ona or Tern. Each has six stages with personal decisions, puzzles and [return conditions](../web/bonds13.js#L118). [Relationships and active abilities](../web/bonds13.js#L98) affect losses, healing and sight. [Puzzle](bonds13-board.png) · [Decision](bonds13-choice.png). |
| Kingdom > Marches | Finish chapter 2. Raise the banner to enter the conflicts. Choose how to take, protect and specialize six towns. [Trade, invasions, proof and seals](../web/council13.js#L63) depend on your expeditions. Winning on the same recent route does not keep refreshing the market. [Market](council13-market.png) · [Treaties](council13-court.png) · [Peace](council13-peace.png). |
| Kingdom > Great works > Night watch | Opens after four built ranks. Track either of two jobs instead of the current work. Recovered work plans remain banked. The [offer rotation](../web/watch13.js#L19) moves on a successful return, independent of real dates. The [six tasks and five conditions](../web/watch13.js#L3) include perfect evasion, mapping, salvage, variable fog and close-range fighting. [Selection](watch13-choice.png) · [Route](watch13-road.png). |
| Hero and Craft | Nine endgame weapons [awaken through weapon-family practice](../web/regalia13.js#L3). Each has a distinct effect. [Attack movement](../web/regalia13.js#L55) varies across six families. [Hero](regalia13-hero.png) · [Forge](regalia13-awake.png). |

## Manual Android review

The player has tested the releases on her own phone and reported usability and gameplay problems throughout development. Those are real playtests. No handset model, instrumented session length or 13.0 handset result is inferred from them. This review adds hands-on control testing using adb touch, swipes and Android Back on a dedicated API 36 emulator at 720 x 1560, density 320, airplane mode.

- First pass. Installed the 13.0 candidate over [12.0](cv13-before.png) with adb install -r. [Chapter 2, resources](cv13-after.png) and the [six buildings](cv13-hall.png) remained. Selected [Kit](cv13-leading.png) and [Hartwalk](cv13-project.png), found [both trips](cv13-find.png), walked into Alderfall and used the stick.
- Corrections. [Opens in Chapter 2](cv13-marches.png) was one chapter early. [Finish chapter 2](cv13-march-fixed.png) now describes the unlock. Corrected a [valid trip mislabeled as unrelated](cv13-frontier.png) and the [incorrect travel objective](works13-travel-fail.log). The [risk selector](watch13-risk-fail.log) now opens at a watch's minimum risk when selected through For you. Added regressions for [previously looted survey sites](works13-first.log) and [a third seal from the district bonus](works13-edge-fail.log) that the save validator previously rejected. Envoys now remain accessible after losing a faction's last town.
- Second pass. Installed the final build over that candidate mid-expedition. [Alderfall resumed](cv13-final.png). The [next direction](cv13-turnsign.png) routed around blocked ground. Used the stick, [tapped a bridge](cv13-cross.png), took hazard damage, reached [one](cv13-step4.png), [two](cv13-two.png) and [three](cv13-step16.png) markers. The [return receipt](cv13-receipt.png) showed the plan, 30% explored, zero kills and an unfinished local hunt. The [eligible project](cv13-work.png) cost 6 wood, 6 stone and 3 gold. [Construction](cv13-build.png) awarded 50 XP, advanced the hero to level 3 and revealed the next rank. [Jade trim](cv13-jade.png), [stock](cv13-cold.png) and [construction progress](cv13-reopen.png) survived a force-stop and cold launch.
- [Device verification](installed13.log), [certificate match](signer13.log), [zero selected crash or exception matches](crash13.log). This test path was 12.0 to pilot 13.0 to final 13.0. Phone speakers, real heat, vibration, battery cost and vendor-specific gestures remain unmeasured here.

## Replay evidence and open questions

**The 320-hour target is unproven.** I preserved the short opening campaign and optional progression. A veteran can still bypass the new systems. With normal travel the [scripted route](walk13.log#L34) reached chapter 10 after 328.4 seconds with only three upgrades, no research and no mastered buildings. It [persisted victory](walk13.log#L38) after 359.4 seconds. This script knows the solution and uses game-state observations. It is a regression path, not a representative human completion time.

| Simulated Night Watch choices | Unique region, duty, condition triples over 365 successes | Regions | Duty and condition pairs | Same region twice in a row | Longest identical duty run |
| --- | ---: | ---: | ---: | ---: | ---: |
| Always first | 365 | 20 | 30 | 0 | 1 |
| Always second | 365 | 20 | 30 | 0 | 1 |
| Mixed deterministic policy | 349 | 20 | 30 | 0 | 2 |

[Raw counts](run13-4.log#L302) · [Method](../tests/watch13.cjs#L21). Separate checks exercised 365 generated trip states, simulated the requirements and verified restore and payout. These are recombinations of six jobs, five conditions and 20 regions. The simulation does not play 365 full expeditions. The [60 work-stage checks](run13-0.log#L31) used staged positions. [144 companion transitions](run13-2.log#L356), [44 victories to peace](run13-1.log#L357) and [legendary rewards](run13-4.log#L297) use synthetic progress or seeded resources.

The next retention question is whether players voluntarily start another project after the first one, and which goal they remember on returning. Sample at 1, 10, 30, 60, 100, 200 and 320 active hours. Separate deliberate replay from being lost, forced farming, idle time and retrying a failed challenge. Observe fresh and returning players independently. Keep the player's own phone feedback alongside those observations. Never count scripted states as hours.

## Verification

Three parallel implementation agents covered Marches, Companions and legendary equipment. The lead integrated the systems, implemented Great Works and Night Watch, replaced the weather audio, reviewed the UX and delivered two packaged QA rounds. PowerShell used an Android SDK, JDK, Chrome, Node and Playwright. The final stage below was D:\CrownvaleQA-Android\temp\qa13\final13.

| Runnable check | Observed result |
| --- | --- |
| `node tools/pack.cjs`, `./android/build.ps1`, `./tools/stage-apk.ps1 -Destination "$qa/final13"` | [Build](build13.log) 13.0 code 31, v2/v3 signature, target 36, no permissions. [Staged](stage13.log) 174 identical web assets. |
| `node tools/check91.cjs` from each extracted stage | [Pilot 199 passes](13-pilot/run91.csv). [Final 200 passes](checks13.csv) after Night Watch and corrections. Logs [0](run13-0.log), [1](run13-1.log), [2](run13-2.log), [3](run13-3.log), [4](run13-4.log). |
| From stage, `node tests/mobile.cjs --realtime` | [Pilot](real13.log) and [final](walk13.log) used timed routes and real mobile browser controls. The default suite's [shorter route](run13-0.log#L26) advances road time. |
| From stage, `node tests/perf28.cjs --soak` and `node tests/performance.cjs --benchmark` | [180 cycles](soak13.log), 47 geometries and 2 textures at both ends. [Chrome SwiftShader](benchmark13.log) p95 town 22.6 ms, forest 27.2 ms, dungeon 22.1 ms. The [longer route](verified13.log) recorded 20 render gaps above 100 ms with menus open and one in the dungeon. Modal rendering is intermittent. These observations do not establish on-device input latency. |
| `node tests/sound21.cjs` and from stage `node tools/output10.cjs` | [Four loop seams, offline playback and mix](sound21-regression13.log), [16 clips and ending signals](audio13.log). No listening claim. |
| `./android/test.ps1`, `./android/bundle.ps1 -CheckUniversal`, `node ios/prepare.cjs` | [Smoke](smoke13.log), [unsigned AAB](bundle13.log) and [iOS assets](ios13.log). No native iOS build or store submission. |
| `node tools/android12.cjs`, `node --test accounts12/kingdoms.test.cjs`, `node accounts12/roundtrip.cjs "$qa/final13/web/index.html"` | [WebView policy](headers13.log), [12 local protocol tests](local13.log), [guest conflict and cold restore](accounts13-game.log). No live accounts or cloud. |
| `node tools/release13.cjs "$qa/final13/web"` | [Independent artifact and log checks](verified13.log), [APK and ZIP](delivery13.log). |

## Distribution and scope

The previous unverified seasonair recording has been removed from this package. [Weather source](../tools/weather13.cjs#L1) creates four nine-second effects directly from deterministic noise. The offline encoder was @breezystack/lamejs 1.2.7, used only at build time. Two encodes produced the [same hash](weather13.log). The [inventory](rights13-inventory.json) associates 15 sounds with older local source recordings. The synthesized file is intentionally absent from that older WAV collection. Its hash is checked separately in the [release verifier](../tools/release13.cjs#L11).

This remains a private offline build. No monetization was added. [Prior rights and privacy holds](../docs/Rights-12.0.md#L9) remain for the product name, contributor and provider rights, publisher details, countries, audience, public contact and notices. Source association alone does not establish commercial rights. Production signing, production migration, a physical device matrix, unaided user research and native iOS testing remain open. [Account infrastructure](../docs/Accounts-12.0.md#L5) and [networked security review](../docs/Security-12.0.md#L22) remain separate from this offline gameplay release.

