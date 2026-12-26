# Crownvale 2.6 combat and campaign checks

The 2.5 function report had 62 unobserved entries in hero, bestiary, hunt, dungeon, progress, sagas, vaults and legends. Restricting the V8 trace input to combat26.cjs alone left zero of those 62 unobserved. Function entry does not establish full branch coverage.

## Reproduction

From the project directory in PowerShell with Chrome, Playwright and the 2.5 local backup available.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node tests/combat26.cjs backup-v2.5/web/index.html
$env:NODE_OPTIONS='--require=./tools/coverage26.cjs'
node tests/combat26.cjs
node --expose-internals tools/gaps26.cjs '^(hero|bestiary|hunt|dungeon|progress|sagas|vaults|legends)$'
```

The expanded 2.5 baseline failed five of 73 assertions. The new browser run passed 73 of 73.

| Case | Previous result | Correction |
|---|---|---|
| Trap lands 30 ms into a 50 ms step. Immunity lasts 40 ms or exactly 30 ms. | Both protected hits removed health. | Use the protection duration before advancing the clock. [hunt.js:123-128](../web/hunt.js#L123), [dungeon.js:117-127](../web/dungeon.js#L117). A 20 ms protection still allows the hit. |
| A trap lands at 3 HP. | Reported 14 damage. | Report the 3 HP lost. [dungeon.js:125](../web/dungeon.js#L125). |
| Camp blessing called after lethal damage. | A stale command could restore health. | Reject the action outside a live expedition. [dungeon.js:130-133](../web/dungeon.js#L130). This was reproduced as a direct function call. |
| Natural 20, chest also contains a gold reserve. | The player got nine gold and two potions but saw the failed lockpick message. | Determine success from the die and level. [legends.js:37-43](../web/legends.js#L37). A failed roll with a reserve remains a failed roll. |

## Additional scenarios

- [combat26.cjs:39-58](../tests/combat26.cjs#L39) checks repeated claims, the ninth stone, training caps, prerequisites shown on the locked talent screen, forging costs and equipped kit protection.
- [combat26.cjs:59-74](../tests/combat26.cjs#L59) checks room passage, blessings, trial medals, missing guards, convoy and oath payout.
- [combat26.cjs:75-103](../tests/combat26.cjs#L75) covers neighboring brace protection, staggered windups, parries, damage mitigation, 12 boss omens, knockback, stamina, silence and one seeded frontier fight.
- [combat26.cjs:104-140](../tests/combat26.cjs#L104) checks available faction work, risk contracts, the vault hint chain through claim, encounters, second floors, duplicate claims, repeated endings and new equipment in a nonempty inventory.

The test runs the live scripts in mobile Chrome emulation. Fixtures assign positions and progression, override two dice rolls and a frontier seed, simulate some cleared rooms and exercise handlers directly. No physical touchscreen, human campaign duration or Android behavior is inferred from these results.
