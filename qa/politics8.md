# Crownvale 8.0 | Ports, heirs and surveys

## Player route

Open Highkeep > Charters > Border council > Sea. New campaigns unlock the restored assembly on signing the sixth law. A 7.0 save past that law can finish its existing storm first. No offline time advances the council. [Transition](../web/dominions7.js#L472) and [migration test](../tests/politics8.cjs#L26).

- [A crossing vote](politics8-vote.png) redraws links between two harbors. Canals boost trade, causeways defend against rival fleets. Either also opens a route for an invading fleet. Eight basins can be revisited and redirected. Force marches can burn a port until aid, rebuilding or a frontier victory. [Routes](../web/dominions7.js#L25), [decrees](../web/dominions7.js#L421), [chart](../web/dominions7.js#L625).
- [A foreign capital](politics8-heir.png) offers two heirs. Backing a trader or commander costs eight gold, grants an alliance and biases the vote. The mandate ends on deposition, breaking the alliance or the next two-storm term boundary. [Sponsor](../web/dominions7.js#L66), [immediate cancellation](../web/realms5.js#L231).
- [Legacy](politics8-scroll7.png) tracks eight surveys. Visit either corresponding frontier and win to chart the basin for 45 XP. Each win discovers at most one basin. All eight reduce regular escort cost to one wood. [Map hint and reward](../web/dominions7.js#L592).
- Twelve extra route rules enter the eight-rule deck. The 20-voyage sequence changes after a complete deck based on controlling houses, crossings, damage, contract and storm number. Only completed voyages change geometry. [Deck and viability](../web/dominions7.js#L359).

## Reviews and regression checks

1. The first uninterrupted peaceful path gave four territorial patterns in its final 100 paid turns. Newly elected fleets could be displaced on the same turn. [Reproduction](../tests/politics8.cjs#L42) failed before [temporary protection](../web/dominions7.js#L315). [Fresh occupation](../web/dominions7.js#L263) also prevents two fleets exchanging the same port in one tick.
2. The linked military path held all eleven non-capitals for much of the last 100 victories. Crownvale was exempt from term limits. [Regression](../tests/politics8.cjs#L53) failed before [majority rule](../web/dominions7.js#L270). Eight or more holdings now trigger the same renewal limits as foreign courts. Contracts and escorts protect the charter. [Ceding a port](../web/dominions7.js#L540) obtains an alliance. A separate regression caught the prior holder's term carrying over to an annexation. [Transfers now clear it](../web/dominions7.js#L133).
3. [Survey checks](../tests/politics8.cjs#L88) cover defeat, duplicate redemption, forged state, persistence and all eight visits. [Touch checks](../tests/politics8.cjs#L155) cover 320x568, 360x780, 430x840 and 740x360. Inspected vote, heir and legacy screenshots in Chrome. The tap sequence selected a crossing, installed a Myr commander and reloaded the result.

## Reproduce in PowerShell

~~~powershell
. ./tools/node.ps1
$exe=Find-CrownvaleNode
$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
foreach($t in 'politics8','linked-year7','dominions7','realms5','living6'){ & $exe "tests/$t.cjs" --shots:off; if($LASTEXITCODE){throw $t} }
~~~

All five passed in the source workspace. Use `& $exe tests/politics8.cjs --shots` for images. Politics traversed 74,798 terminal routes across sampled boards and three 64-storm paths. Some routes coincide. Peace, force and mixed paths saw 23/23/24 distinct coast configurations and 11/22/33 late ownership patterns. The separate linked 365-win paths saw 9/9/14 late patterns. Existing tests covered 25,568 legacy terminal routes and 3,600 maritime turns, 1,200 border turns and 7,800 living-world turns.

This remains a 15-port strategic map linked to existing 3D frontier regions. Chart changes alter connectivity and consequences. The 20 route rules and eight surveys are finite. Counts measure simulated changes and solvability on sampled boards. Extended enjoyment, device rendering and human comprehension require separate playtests.
