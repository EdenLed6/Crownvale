# 18.9 provincial relief and district review

## Player route

- Open Frontiers after a regional win, charter landmark or local case contribution. Expand **Relief**, choose either promise, or tap it again to clear. Normal and chartered surface trips carry the selection. Vault runs leave it pending. The province ribbon outlines selected promises. See [offer](189/realm-offer.png) and [preview controls](../web/realm189.js#L87).
- The [field map](189/realm-map.png) shows progress and a route bearing. A successful return advances that province, changes the visible faction and cuts lanes in its next terrain. Death grants no relief payment. A failed attempt provides limited first-hit aid on the retry. Time only runs during active field play. See [field rules](../web/realm189.js#L220), [return](../web/realm189.js#L261), [terrain](../web/realm189.js#L291) and [aftermath](189/realm-aftermath.png).
- [Districts](189/realm-quarters.png) activate from six pairs within seven tiles. Benefits cover training, trade, vision, courier time, ore and parley. See [pair rules](../web/realm189.js#L39), [building cards](../web/town179.js#L47) and [siege roster](../web/assault16.js#L120).

## Verification

Run in the checkout with Playwright and Chrome available.

```powershell
$env:NODE_PATH = Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'
$env:SHOTS189 = 'qa/189'
node tests/realm189.cjs
foreach ($test in 'roads179','town179','front16','assault16','expanse23','lands42','seasons5') {
  node "tests/$test.cjs"
  if ($LASTEXITCODE) { throw "$test failed" }
}
```

- Passed [touch and branch checks](../tests/realm189.cjs#L12) in Chrome mobile emulation. Selecting the offer, departing, reloading, consulting the map, parley payment and cancellation use touch controls. Viewports include 320x480, 360x780, 568x320 and 390x844. The first reload failed when validation required a whole kingdom during isolated journey checks. Fixed in [validation](../web/realm189.js#L142).
- Passed 200 combinations across 20 regions, five risk levels and two options. Compared with the same seed, 187 layouts changed after faction control. All remained connected. The test injects progress for some objectives and positions the hero directly. It checks invalid coordinates, stale choices, death, duplicate settlement, missed deadlines, escort damage, pacifism and district boundaries. All seven adjacent suites passed.
- [Balance fixtures](../tests/realm189.cjs#L92) isolate **extra relief income** over 60 successful side objectives per strategy. These are synthetic payouts with all district perks, excluding base adventure loot, input costs and elapsed time. Initial tests found 120 ore even on trivial retreats. [Revised rewards](../web/realm189.js#L82) reserve artisan ore for a risk 3+ victory, cap retreat rewards at risk 1, and reduce payouts for already allied patrons.

| Strategy | Gold | Timber | Stone | Food | Ore | XP |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One region, risk 1 without clear | 324 | 0 | 0 | 0 | 0 | 576 |
| One region, risk 5 without clear | 324 | 0 | 0 | 0 | 0 | 576 |
| One region, risk 5 clears | 612 | 0 | 0 | 0 | 72 | 1200 |
| Rotate 20 regions, risk 5 clears | 288 | 180 | 252 | 180 | 120 | 2400 |

The single-route strategy still favors immediate cash. Variety yields more basic goods, ore and experience until more allies reach their caps. The XP difference narrows once every patron is allied.

| Level 4 keep across all 12 assault plans | Wins | Mean final keep HP | Repairs used |
| --- | ---: | ---: | ---: |
| Starting layout, active commands | 6 | 142 | 23 |
| With barracks, watchtower and forge, active | 10 | 273 | 13 |
| Same district plus Garrison, active | 12 | 319 | 6 |
| Same district plus Garrison, idle | 2 | 90 | 0 |

The scripted defender fires at the first hostile when ready and repairs after losing 80 HP. Extra repair stock alone left the district result at 10 wins and 273 HP. The Garrison now sends a reserve soldier, or improves volley cooldown from 10 to 9 seconds for a full roster. The active result shows strong synergy. Expert defense difficulty for optimized cities remains a playtest target.

## Limits

Twenty incidents rotate through ten underlying objectives. The two choices create different local alliances and routes, but repeat over long play. The tests do not establish 200 unique hours, psychological engagement, or physical Android frame timing. The field map uses the existing discovery rules. Clearing an incident can change paths without changing every seed.
