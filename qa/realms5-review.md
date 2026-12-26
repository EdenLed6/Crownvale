# Border council | Crownvale 5.0

## Player path

At chapter 2, open Highkeep > Charters > Border council. The first order starts the simulation at the current victory total. Existing saves receive no retroactive payouts. Borders change on earned victories, charters and verdicts. Three orders start the session, then one per event up to four. Closing the app and spending time away have no effect. See web/realms5.js lines 38-68 and 98-140.

- **Border** displays six settlements and three rulers. A shield marks the current owner. Select a ruler to exchange goods, improve trust, ally, buy a disputed holding or spy. The season, local stock, neighbors and equipment affect deals.
- **War table** offers three formations. A scout reveals the opposition and forecast. Attack to hold that land or spend the report to weaken them in a raid. Hostile rulers close the market unless the player wears the Wayfarer seal. A truce restores trust. Defending a holding yields one resource per victory or verdict.
- **People** allows one response per service in each round of eight. Each service offers two rotating requests. Funding reduces shortages. Nearby buildings and the season also affect demand. The selected service displays the effect of meeting the need. Highkeep flags reflect relations and new families add walkers up to the city performance limit.

See web/realms5.js lines 75-96, 142-222 and 249-346, web/civic.js lines 230-234 and 274, web/city42.js line 279 and web/domain-ui.js line 168.

## Verification

Run from the project root in PowerShell.

```powershell
. ./tools/node.ps1
$exe=Find-CrownvaleNode
$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
& $exe --check web/realms5.js
& $exe tests/realms5.cjs --shots
```

Both commands passed. The scripted mature realm earned 83 successful captures and 16 distinct ownership patterns across 1,200 simulated turns. tests/realms5.cjs lines 3-102 exercise migration behavior with absent state, transaction replay, stale events, malformed records, seasons, hero paths, winter costs, garrisons, calls for aid, direct and peaceful claims, raids and eight service benefits. Lines 105-151 exercise real Chrome touch controls at 320x568, 360x780, 412x860 and 720x360 and reload a saved council. See realms5-court.png, realms5-battle.png, realms5-spy.png, realms5-homes.png and realms5-city.png.

The first integration sweep of people43, city42, menus25, briefs25, sagas, life22 and architecture passed before the last service and raid changes. The full release regression runs separately.

## Critique

1. Earlier versions allowed malformed ownership and replaying a stale turn. The validator now requires garrisons to match ownership and checks the active-event cursor and action counts. A save with an absent steel field can receive a special exchange.
2. A forced appeal queue reduced agency. Players can now choose among eight local services. Alliance handovers offer an alternative to forced capture, while a spy report can fund a raid or guide a formation.
3. A stable alliance network can still reduce border pressure. The mature simulation used generated resources and a repeating policy. Its counts measure state transitions only. Human testing should examine whether the situation still changes meaningfully after a player can hold the entire border and fund all eight services. This test cannot establish 320 hours of enjoyment or physical handset performance.

