# Crownvale 2.7 | City QA

## Gate regression

A legal route with an eastbound entrance and a southbound exit through one gate granted a link to a remote house, although the route could not carry a cart. The old count added two coins on a saga victory. [Regression fixture](../tests/city27.cjs#L19) builds nine tiles using markPlot and verifies the house only counts after replacing the gate with an ordinary road. [Trade network](../web/realm.js#L120) and [town traffic](../web/civic.js#L120) now share [adjacency rules](../web/civic.js#L95) in the game. [Saga reward](../web/realm.js#L141) uses that network.

## Evidence

Run from the project root with the local 2.6 backup for the first command, Node, Playwright and Chrome installed.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node tests/city27.cjs --before
$env:NODE_OPTIONS='--require=./tools/coverage27.cjs'
node tests/city27.cjs
node --expose-internals tools/misses27.cjs town,domain-ui,realm,hall,rules,progress,civic,buildings
```

- Baseline exit 1 before adding the later filter geometry test. The original failed assertion was "Trading bonus crossed the solid side of a gate".
- Updated source exit 0. 83 fixture checks passed. [Touch actions](../tests/city27.cjs#L178) also passed in 320x568 and 844x390 Chromium mobile viewports. These included Back from a filtered building, pin replacement, market transactions, research, removal cancellation, actual removal and reload.
- 144 historical statement positions, 0 unobserved across the eight scripts. The same result held when restricting the coverage input to city27 traces. At [realm.js:148](../web/realm.js#L148) and [realm.js:153](../web/realm.js#L153) similar failure clauses can confuse nearest-text matching. [Ore refusal](../tests/city27.cjs#L93) and [ingot refusal](../tests/city27.cjs#L50) were asserted independently.
- [Fixture checks](../tests/city27.cjs#L29) include missing sites, route barriers, prestige requirements, high-rank resource gates, staffing constraints, undo bounds, brush idempotence and thumbnail eviction. Some scenarios use direct function calls and controlled states to isolate defensive code. These results do not measure physical touch latency or validate all game branches.
