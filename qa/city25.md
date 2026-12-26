# City review for Crownvale 2.5

Read the full 2.4 source of `web/town.js:1-583`, `web/town.css:1-122`, `web/world.js:1-818`, `web/buildings.js:1-1311`, `web/civic.js:1-307` and `web/panorama.js:1-23`. Checked editor integration against game and rules code. No change was necessary in panorama. The following references describe the revised files.

| Reproduction | Correction | Regression |
|---|---|---|
| Pan away from the selected roof, zoom, move, then Cancel, Undo or Back. The camera jumped to the roof. | Restore the prior view after selecting the tool in `web/town.js:19-36,101`. | `tests/city25.cjs:14-23` |
| Juniper paint had no visible effect on early Mine or Siege ranks. | Paint the mine lintel and siege platform in `web/buildings.js:960,1020`. | `tests/city25.cjs:24-37` compares actual coarse vertex colors across all 36 building types at ranks 1, 3, 4 and 12. |
| On battery saver, tap a rebuilt roof before the next render. The ray missed. | Update the full building transform immediately in `web/world.js:118-120`. | `tests/city25.cjs:38-43` |
| Draw a road turning inside a gate. The line was accepted but traffic could not make that turn. | Validate the final gate orientation against both adjacent steps before committing in `web/town.js:390-398`. The other axis can still be tried. | `tests/city25.cjs:44-52` |
| Under reduced motion, inhabitants could stand inside a closed gate. | Initialize workers after gate installation in `web/world.js:617-621` and `web/civic.js:303-305`. | `tests/city25.cjs:64-71` |
| In a 512x256 window totals overlapped the drawer, plans clipped and Defense text overflowed. | Compact small landscape controls in `web/town.css:122-133`. | `tests/city25.cjs:72-94` checks stock, drawer, buttons, camera focus visibility and project/unproject accuracy for five tools, six sizes, three zooms. |
| Switch a high-rank town to battery saver. The previous population and chimney smoke remained active. | `web/game.js:246` now rebuilds the city when graphics change, invoking `web/world.js:617-621` and `web/civic.js:239-245`. | `tests/city25.cjs:53-63` checks both directions immediately. |

## Reproduction commands

PowerShell, from the project root, using installed Chrome and SwiftShader.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node tests/city25.cjs --before
node tests/city25.cjs
foreach ($test in 'build24','editor22','editor23','life22','architecture','facades','performance','touch-city'){Write-Output $test;node "tests/$test.cjs"; if($LASTEXITCODE -ne 0){exit $LASTEXITCODE}}
```

The 2.4 backup reproduced all seven issues. The current city25 suite passed, including both graphics transitions. Eight pre-existing suites passed. Geometry coverage included 432 rank models, 144 style and rotation combinations, and a 108-plot stress town. Gate traversal passed both orientations. Rendering and cache tests covered camera movement, construction, resize, picking and wilderness eviction. Chrome reported a Three.js legacy build warning. This is browser automation with synthetic states and touch input. Device frame pacing, physical multi-touch and Android lifecycle behavior require separate verification. The test does not exhaust every player-authored road network.
