# Crownvale 12.0 | Private Android playtest

**Install over 11.0. Keep the current app installed.** Before an update use Settings > Save transfer & recovery > Copy code and store it privately. A different signing key or package cannot be assumed to upgrade in place. Do not uninstall to fix a signature error.

[Direct APK](../Crownvale-12.0.apk) | [ZIP](../Crownvale-12.0-Android.zip) | [Checksums](delivery12.log) | [Model gallery](Armory-12.png)

## What to try

- Craft > Arms > search for bow. Compare Gull Bow, Hazel Arc and Kiln Bow. Swipe the object to inspect the limbs and string. Swipe the hero separately to see how the weapon sits on the body. Try a shield next. [Model generation](../web/atelier12.js#L48), [fitted sample](../web/atelier12.js#L173), [preview controls](../web/atelier12.js#L256), [catalog wiring](../web/hall.js#L276).
- The 15 existing sets contain 45 weapons in six families and 105 wearable items. They retain their [numeric identities, traits and stats](../web/hero.js#L44). These are procedural low-poly variants. Some related pieces differ subtly at phone size. Geometry checks alone cannot establish that players can identify every item at a glance.
- The item rack uses [cached renders](../web/atelier12.js#L209), while a chosen item and [its fitted model](../web/gear4.js#L60) are interactive. The [field hero](../web/world.js#L476) uses the same equipped parts. [Melee and ranged presentation](../web/world.js#L844) varies by family. The [gallery](../tools/lookbook12.cjs#L1) renders 16 examples from the packaged game, with its own display layout.
- Settings > Privacy & credits and Save transfer & recovery explain the [local guest](../web/archive.js#L86) and [data boundary](../web/guide.js#L196). Save codes are readable game data. The APK contains no live account, purchase, cloud service or third-party analytics integration.

## Review and corrections

| Reproduction | Change | Retest |
| --- | --- | --- |
| [No dual 3D preview](before12.log) and then [title overlap](atelier12-fail.log) | Replaced gear glyphs with models, constrained the thumbnail and reserved the name. | [Atelier](../tests/atelier12.cjs#L18) checks 150 distinct item geometry signatures and 150 fitted signatures, visible pixels, rotation, layout, preview state, duplicate craft and inventory. [Small portrait](atelier12-262x534.png), [landscape](atelier12-568x320.png), [rack](atelier12-rack.png). |
| [Canceled restore could still commit](guest12-fail.log) | Clear the pending kingdom when switching [panels](../web/game.js#L69) or closing. | [Guest tests](../tests/guest12.cjs#L1) cover cancellation, closure, switching panels, double confirmation and backup. |
| [Missing policy](headers-before12.log) | Move startup to local script. Restrict navigation and add [response headers](../android/RealmActivity.java#L42). | [Contract and browser smoke](headers12.log), offline Android boot and controls. |
| [First package run](12-pilot/run91.csv) failed ceremony30. Geometry count rose from 62 to 92. | Bake the moving arm together so it can be [released with the rig](../web/gear4.js#L182). | [Focused retest](ceremony12.log) held 41 geometries across 24 outcomes. The full packaged suite ran again. |

## Hands-on Android evidence

A dedicated API 36 emulator at 720 x 1560, density 320, airplane mode. Issued real Android taps, back and drag gestures through adb and inspected screenshots. This was not a physical handset or speaker test.

1. [11.0 before update](cv12-before.png) to [12.0 first build](cv12-after.png) with adb install -r. Checked Chapter 2, resources, town and [pinned ingot](cv12-ingot.png). Compared [Gull Bow](cv12-gull.png) and [rotated preview](cv12-spin.png), [Hazel Arc](cv12-hazel.png) and [Rowan Buckler](cv12-shield.png).
2. Installed the rebuilt 12.0 over the first candidate. Checked [town](cv12-final.png), [Kiln Bow](cv12-vault.png), [rotation](cv12-vault-turn.png), [hero front](cv12-hero.png) and [back](cv12-hero-turn.png). Checked Android Back, [settings](cv12-options.png), [privacy](cv12-policy.png), [transfer and clear box](cv12-recovery.png). [Selected log scan](crash12.log) showed zero matching errors and an empty crash buffer. [Installed hash](installed12.log) matches the deliverable and [signer](signer12.log) matches 11.0.

## Reproduction and results

Use PowerShell with Android SDK, JDK, Chrome and Playwright configured. The release run used $qa set to D:\CrownvaleQA-Android\temp\qa12 and a fresh final12 staging directory. For a repeat choose a new empty directory. APK builds can overwrite Crownvale.apk. Archive prior candidates first.

| Command | Evidence |
| --- | --- |
| `node tools/pack.cjs`, `./android/build.ps1`, `./tools/stage-apk.ps1 -Destination "$qa/final12"` | [Build](build12.log) v2 and v3 verified, [extraction](stage12.log) 165 matched assets and identical rebuilt standalone. |
| `Set-Location "$qa/final12"` then `node tools/check91.cjs` | [195 unique passes, zero failures](checks12.csv). [Worker 0](run12-0.log), [1](run12-1.log), [2](run12-2.log), [3](run12-3.log), [4](run12-4.log). Includes [geometry and controls](run12-1.log#L339) and [guest restore](run12-4.log#L496). |
| From stage, `node tests/perf28.cjs --soak`, `node tests/performance.cjs --benchmark` | [180 rounds](soak12.log), 47 geometries, 2 textures, 13 programs at start and end. [SwiftShader frame intervals](benchmark12.log) p95 town 24 ms, forest 26.6 ms, dungeon 22 ms. These software measurements cannot predict phone battery or sustained frame rate. |
| From stage, `node tools/output10.cjs` | [16 clips loaded](audio12.log), nonzero triumph, lament and coronation. Emulator audio disabled. No listening test through a handset. |
| From project root, `./android/test.ps1`, `./android/bundle.ps1 -CheckUniversal`, `node ios/prepare.cjs` | [Reproducible smoke variants](smoke12.log), [unsigned AAB](bundle12.log) universal check, [iOS local staging](ios12.log). No Mac build, App Store or Play publication. |
| `node tools/android12.cjs`, `node --test accounts12/kingdoms.test.cjs`, `node accounts12/roundtrip.cjs "$qa/final12/web/index.html"` | [Host guard](headers12.log), [12 local protocol passes](local12.log), [Alderfall conflict and cold restoration](accounts12-game.log). |
| `node tools/rights12.cjs --audio-source D:\CrownvaleQA-Android\audio9 --web "$qa/final12/web"`, `node qa/rights12-check.cjs`, `node tools/business12.cjs --shots` | [Rights inventory](rights12-final.log), [notices and policy](rights12-verify.log), [4 financial scenarios and layouts](business-final12.log). |
| `node tools/lookbook12.cjs "$qa/final12/web/index.html"` | [16 unique model renders](armory12.log). |

## Commercial decisions

- [Security](../docs/Security-12.0.md) and [accounts](../docs/Accounts-12.0.md). Preserve guest play and optional account backup. Deliver a separate native identity flow and staging service before any public login. Test isolation and deletion with actual providers. The prototype is not an internet service.
- [Rights and privacy](../docs/Rights-12.0.md). Hold the name pending clearance, establish title and license records for all inputs, resolve seasonair.mp3, confirm markets and age audience, identify publisher and publish a policy with real support details. Use production signing and a migration rehearsal.
- [Economics](../docs/Business-12.0.md) and [interactive calculator](../docs/Business-12.0.html). Test a permanent cosmetic set against a substantial optional story. Keep paid acquisition off until measured demand supports it. The example inputs are hypothetical.
- [The automated mobile route](run12-0.log#L23) reached chapter 10 at 243.9 seconds and confirmed persistent victory at 273 seconds. Its [road helper](../tests/follow-road.cjs#L7) advances travel. This measures functional reachability only. It cannot establish natural pacing, enjoyment or 320 hours of varied content. Measure actual play, equipment recognition, next-session return and repeated choices before forecasting retention.

