# Combat and vault checks for 2.7

**Result** - In Chrome at 360 x 780 with mobile touch enabled, the original 2.6 scripts failed nine assertions. The revised scripts passed all 684 assertions. The fixture drives game actions and controlled combat states in the real page. It uses a software renderer and does not claim to be physical touch testing.

## Reproduce

Run each command from the project root with Playwright on NODE_PATH. Leave NODE_OPTIONS empty when exercising the archived version to preserve the current trace.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node tests/hero27.cjs backup-v2.6/web/index.html
$env:NODE_OPTIONS='--require=./tools/coverage27.cjs'
node tests/hero27.cjs
node --expose-internals tools/misses27.cjs hero,bestiary,hunt,dungeon,legends,vaults
```

- **Drift tiles** - Seeds 20299 and 778061 returned a solved board without any player moves. The second seed occurs after 7,541 vault solves. The UI offered a claim and the model credited insight. The revised shuffle leaves a legal puzzle on these seeds. The test follows legal hints to completion and verifies reproducibility. [Vault code](../web/vaults.js#L16), [regression](../tests/hero27.cjs#L17).
- **Slam** - With 0.03 s left on an enemy windup and a 0.05 s update, immunity lasting 0.03 s or 0.031 s blocked damage but failed to expose the attacker. The corrected recovery uses the same protection instant as the damage decision. Checks include a 0.029 s expiry, a parry and simultaneous protection. [Impact](../web/hunt.js#L141), [recovery](../web/hero.js#L276), [regression](../tests/hero27.cjs#L140).

## Coverage

The [isolated browser trace](v8-27/hero27.cjs-0.json) exercised all 208 previously unobserved statement positions in the six assigned files. The exact-text matcher initially flagged the changed condition at [hero.js line 284](../web/hero.js#L284). I independently checked the trace with the explicit translation from `d>=n.range||j.immune>0` to `d>=n.range||protectedAtImpact`. No other translation was needed in this group.

| Module | Prior positions | Checked outcomes |
|---|---:|---|
| [Hero](../web/hero.js#L165) | 137 | Kits, forge ownership, gem costs, salvage, skill dependencies, 14 arts, stamina, 36 attack styles, elite abilities and six weapon families |
| [Bestiary](../web/bestiary.js#L126) | 25 | [315 ray comparisons](../tests/hero27.cjs#L234) against warning meshes, attack effects, alarms, counters, healing, ambush, leap and projectile animation |
| [Hunt](../web/hunt.js#L27) | 8 | Delayed bow and staff hits, travel restrictions, legacy wolf objective, invalid harvest and motion |
| [Dungeon](../web/dungeon.js#L63) | 12 | Closed paths, tracks, blessings, warmth, room completion, used traps, steel convoy and arrival |
| [Legends](../web/legends.js#L25) | 2 | Locked hunt and out-of-range chest |
| [Vaults](../web/vaults.js#L47) | 24 | All 12 boards, invalid and fixed tiles, hint, reset, undo, board replay, award and gate resume |

The retired view fallback, old wolf quest and warm final camp use deliberate fixtures. A successful fallback test does not mean the corresponding state is normally reachable through a fresh save.
