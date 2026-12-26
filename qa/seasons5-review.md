# Crownvale 5.0 frontier verification

The new activities, projects and wildlife migration apply to the 20 surface Frontiers. Underground and the three Wild lands retain their own encounter systems. Dungeon, Wild and Frontier wins each advance the season counter, including clears underground. Every three wins the next departure changes season. Existing saves without seasonal history start tracking each frontier on its next surface clear. See web/seasons5.js:21, web/expanse.js:95 and web/seasons5.js:81.

- A settlement remembers terrain and its latest building. New patrols, caches, hazards and changing activities vary each visit. Two regular foes belong to the season's local species. Surface changes are visible in the atlas forecast and the field map. See web/atlas.js:106, web/expanse.js:38, web/expanse.js:101, web/lands42.js:121 and web/seasons5.js:385.
- Follow hoofprints, reconstruct a mosaic, steer a boat or time a patrol crossing. The action button changes near the site. Choose a shelter, watchpost or smithy. Clearing the frontier banks the project and 20 XP. The player can also finish the activity after securing the frontier. A shelter heals on the first marked gate, a watchpost extends sight, and the smithy grants ore on subsequent clears. See web/game.js:482, web/seasons5.js:81, web/seasons5.js:127, web/seasons5.js:223, web/lands42.js:95.
- A Ranger reveals more ground, a Scholar sees one shard, and the lantern opens a ford outside winter. Haven and school choices affect health and XP respectively. See web/seasons5.js:45, web/seasons5.js:91 and web/seasons5.js:235.

## Reproduction

Run from the project root in PowerShell.

```powershell
. ./tools/node.ps1
$exe = Find-CrownvaleNode
$env:NODE_PATH = Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
& $exe tests/seasons5.cjs --shots
foreach ($case in 'lands42','frontier43','under43','atlas4','expanse23','field25','edges28') {
    & $exe "tests/$case.cjs"
    if ($LASTEXITCODE) { throw $case }
}
```

- All eight scripts passed. Output is in qa/seasons5-test.log and qa/seasons5-*.log.
- The seasonal test generated 800 layouts, covering four seasons, five risk levels and 20 regions. It crossed 200 winter passages with the movement code and tested corrupted state, absent weather state, an inactive clock and species variation. See tests/seasons5.cjs:14.
- All four activities ran with Playwright touch controls at 360 x 780. The 320 x 568 pass completed the hardest sailing and patrol boards. The test also checked a failed dig, retry, move replay through save deserialization, project selection, later returns and GPU error state. See tests/seasons5.cjs:79 and tests/seasons5.cjs:198.
- The model checks solved 720 boards, ran 120 repeated visits, and exercised two story modifiers. See tests/seasons5.cjs:148. Test fixtures place characters at activities and supply completed boss and objective state for payment checks. These particular fixtures do not measure player skill, difficulty, or full expedition duration.
- Screenshot review led to visible danger tiles even beyond movement range, a shorter steering hint, and visible hoofprints before the fawn. See qa/seasons5-small10.png, qa/seasons5-small6.png and qa/seasons5-terrain0.png.

## Remaining human checks

Physical Android GPU performance and enjoyment over months require separate evidence. Use human sessions to assess whether the rotating activities, which reuse four rulesets, still affect route and project decisions after repeated clears. Compare voluntary replays and project changes with the frequency of skipping a site. A large generated-board count by itself cannot establish 320 hours of sustained interest.
