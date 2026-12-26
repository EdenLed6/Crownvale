# Crownvale 9.0 | Android private test build 26

[Install APK](../Crownvale-9.0.apk) | [ZIP with the same APK](../Crownvale-9.0-Android.zip) | [31 phone captures](Inside-9.0.html) | [Design and human study](../docs/Design-9.0.md)

Install over the existing private app. Keep it installed. Export a backup under Settings > Save transfer & recovery first. The [8.0 and 9.0 signers match](signer90.log). The [installed app](installed90.log) and [ZIP entry](zip90.log) have SHA-256 0BE25B47CD55EA848161622919E005218577F4753AFCB18BC0418BE1497BC62B.

## What to try

- Tap a material in town. [Stores](UX90-stock.png) puts the selected material first with its source and use. Craft groups production amounts and accepts starred equipment and recipes. The Hero page shares equipment favorites. Research traces prerequisites and remembers the current node while playing. [Implementation](../web/shell9.js#L49) and [touch tests](../tests/shell9.cjs#L13).
- Win an expedition with at least one kill. New territory relative to your previous victory with this weapon and risk 4 or 5 earn extra marks. At three marks choose one of two bonuses. Six weapon types each have five ranks. [Training](../web/shell9.js#L3).
- In Kingdom, check Buildings, Districts and Professions. Build a supplied trade and earn its first star. Send a crate and win a trip. Diversify to meet changing orders. Choose an heir at 12 growth. [Kingdom QA](kingdom9.md) and [settlement logic](../web/kingdom9.js#L24).
- In Journal, follow a frontier case after the second opening quest. Collect two of three clues. A ruling changes a second region. Additional courier work rotates among eight tasks. [Campaign QA](campaign9.md) and [ruling effects](../web/campaign9.js#L122).
- On a fresh frontier visit open Jobs, select a contract and reach a post. Try Arm, Dash and Safe. Watch the cue on a boss trial. [Field QA](field9.md) and [combat](../web/field9.js#L44).
- Try the mirrored action preview, control size, vibration and softer sounds in [Settings](UX90-settings.png). The coastal score and town workshop ambience are new original clips. [Playback](../web/audio.js#L101).

## Manual Android evidence

Airplane mode was on throughout the Android 16 emulator check. I upgraded an [8.0 save](android90-before.png) in place to the [first 9.0 package](android90-upgrade.png), with the same Alderfall objective, map and 9% surveyed. I opened [Plan](android90-plan.png), verified Rescue at 53 m, resumed and moved via joystick to [47 m](android90-walk.png). The [revised APK](install90-verified.log) restored [14% mapped](android90-final.png). This was a two-step update using the same app data.

I confirmed [return](android90-leaving.png), checked the [receipt](android90-homecoming.png) and switched between [Buildings](android90-buildings.png), [Districts](android90-district.png) and [Professions](android90-profession.png). I [starred a pick](android90-favorite.png), [forged one](android90-forged.png) and force-stopped the app. [After restart](android90-retained.png) the star and one pick remained. Timber, stone and gold went from 19/62/83 to 16/60/79. [Installed package](installed90.log) recorded zero matching crash-buffer lines at the check. The emulator had audio output disabled.

## Review rounds

1. Parallel development and touch review exposed repeated courier tasks, poor contrast, missing interview credit, a stale siege warning, ambiguous Visit and 40px combat controls. Each subsystem has its own evidence above.
2. Integration reproduced a broken Hero favorite, wrapped Off labels and invalid artificial audio test state. Fixed the handler and labels, and launched a real frontier in the audio check.
3. [First full run](first90.csv) had six failures. Two HUD suites found a four-ability overlap. Narrow portrait now uses a two-column grid. The expanded field check covers 72 combinations. Closed training buttons now have explicit hidden state. Lock contacts bypass the warning throttle. Two crafting tests now target the purchase button specifically because the new favorite button is also present. The header expectation follows the renamed Hero page. No suite was dropped.
4. Rebuilt, reinstalled, re-extracted and repeated the full suite. **169 of 169 passed** in the [final index](checks90.csv). The [offline campaign](run90-0.log) reached all ten chapters, completed 28 dodge taps and persisted victory in 271.4 seconds under acceleration. [Worker 1](run90-1.log), [worker 2](run90-2.log), [worker 3](run90-3.log), [worker 4](run90-4.log). Three parallel agents contributed alongside the integration lead.

## Pacing and performance

[Three linked histories](combined90.log) tested 1,095 synthetic wins and 123 defeat checks with save validation and regular reloads. A first route cycled risks 1 to 5 and left two investigations unfinished in one history. The final route uses risks 2 to 5 and simulated field evidence. Each history resolved 20 frontier cases and 24 river cases. The three runs finished 40, 40 and 45 courier jobs. All reached top weapon rank on win 35. This is a progression risk if players stick with one weapon.

The [orchard-only comparison](orchard90.log) produced one shipment per history. The two diversified histories reached 362 dispatches and 60 successions each with staged buildings and abundant resources. There were 9, 9 and 14 territorial patterns in the last 100 wins, the same counts as the [8.0 simulation](combined80.log). Additional choices have not established better long-term retention. The scripted [test](../tests/linked-year7.cjs#L34) supplies inventory, victories, exploration and solver actions. [Human diary](Playtest-9.0.csv) is empty. No 320-hour claim is supported.

[Isolated SwiftShader benchmark](benchmark90.log) versus [8.0](benchmark80.log) in milliseconds at p95. Town 23.2 vs 24.9, capital 21.9 vs 22.1, forest 26.4 vs 26.4, dungeon 22.3 vs 21.8, saver 28.8 vs 28.9. All five scenes passed with zero measured resource growth. This does not predict phone frame pacing, battery use, heat or mounted flicker on other GPUs.

## Reproduce

PowerShell with Node, Playwright, Chrome, Android SDK and the existing private test signing setup. Use a fresh staging folder.

```powershell
. ./tools/node.ps1
$exe=Find-CrownvaleNode
$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
& $exe tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
$dir=Join-Path $env:TEMP ([guid]::NewGuid().ToString())
./tools/stage-apk.ps1 -Destination $dir
Push-Location $dir
node tools/check9.cjs
node tests/linked-year7.cjs --combined9
node tests/performance.cjs --benchmark
Pop-Location
node store/capture9.cjs
```

[148 assets and 75 JS checks](syntax90.log), [signature and alignment](build90-verified.log), [repeatable smoke fixtures](smoke90.log), [unsigned bundle and universal APK validation](bundle90.log), [eight staged store captures](store90.log), [iOS structural validation](ios90.log).

## Remaining work

The existing 20 regional maps, recurring objectives and shared fight structures remain. The new settlements are illustrated trade partners. Early kit and relic controls, a separate workshop hub, deeper regional terrain, a complete score replacement and a personal line audit of all historical code remain open. A beta needs physical handset tests for small targets, heat, accessibility, haptics, riding, speakers and extended play. [Store checklist](../docs/RELEASE.md) covers publishing credentials, privacy contact, closed tests and Apple native validation. No store upload or public release.
