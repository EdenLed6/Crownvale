# Crownvale 2.5 management and hero audit

## Scope

Reviewed all lines of these web files. Ranges refer to the patched source.

| Files | Lines |
| --- | --- |
| rules.js, progress.js, realm.js | 1-263, 1-91, 1-158 |
| domain-ui.js, hall.js, hero.js | 1-166, 1-188, 1-715 |
| marches.js, guide.js, legends.js, art.js | 1-108, 1-159, 1-44, 1-256 |
| realm.css, hall.css, hero.css | 1-54, 1-94, 1-116 |

Also traced calls into game, hunt, dungeon, archive, atlas, puzzle, vault and town code. The scope above excludes generated bundles and dependencies.

## Findings and changes

| Reproduction | Fix in web |
| --- | --- |
| Back from Licenses or New game skipped a parent. Forge Patterns arrow differed from device Back. | domain-ui.js:110-116, hero.js:489-494 |
| Device Back in a vault or road restart left the station. Selecting a road tile lost the scrolled board in landscape. | domain-ui.js:112-115,137-140,154-161, hall.js:129-148, marches.js:92-101 |
| A weaker Smithy promised a higher shared gear rank despite an existing stronger Smithy. Shared effects now display the best level for Smithy, Herb garden and Granary. | hall.js:48-59 |
| Upgrades repriced older completed batches at the new rate. Completed batches now credit the old amount on successful payment. The production clock retains partial progress. | rules.js:153-160 |
| Corrupted records allowed duplicate Highkeeps, duplicate or missing fixed tablets, disconnected road claims and free camp protection. Repeated scout reveals duplicated tiles. | rules.js:191-194, legends.js:9, marches.js:29-31,44-54 |
| Hunt cue kept asking for tracks after collection. Trials showed success without all seven rooms. | guide.js:130-132 |
| Full health and no-healing oaths showed usable healing arts that the cast would reject. | hero.js:359-370,710 |
| Cartographer squeezed the close control on 320 px phones. | hall.css:49-51 |

## Checks

Run from the workspace root. PowerShell used the installed runtime modules.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node tests/menus25.cjs --baseline
node tests/menus25.cjs
node tests/management24.cjs
node tests/stations23.cjs
node tests/hero-ui.cjs --source
node tests/dominion.cjs
node tests/empire.cjs
node tests/city.cjs
node tests/rules.cjs
node tests/roads.cjs
node tests/hero.cjs
```

The first regression run failed 16 assertions before fixes. The expanded baseline against backup-v2.4/web reproduced 21 failures including two close-button measurements. The current source passed all ten commands following the baseline. The recovery warning in dominion is expected for its intentionally broken primary slot.

The new Chrome test visits 83 views at each of 320x568 and 640x360. Each pass covers the upgrade list, all 36 upgrade and rank pages, and ten services. It checks horizontal overflow, duplicate arrows, button size, visible center interception below headers, and Back. It activates all 24 research recipes and verifies exact input and output deltas. Additional coverage includes touch controls, direct state checks, mixed hardware-style Back and screen Back, 396 upgrades, 120 studies, 48 minimum-strength roads and save migration.

## Limits

Chrome emulation uses scripted fixtures and SwiftShader. It cannot confirm Android system gestures, real GPU behavior or 320 hours of pacing. Visible center checks sample the current viewport. They do not exercise every possible scroll offset. Road validation checks connectivity and ownership, without reconstructing the full resource history of old saves. APK build and device tests belong to the integration pass.
