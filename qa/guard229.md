# Crownvale 22.4 | Defending the keep

## What a player should see

1. Tap [Highkeep](evidence/22.9/guard-keep.png) and choose **Defend Highkeep**. Try the free drill before joining the council. With the council, choose a border town and its attack. **Kingdom > Defend** still leads to the border board. The additional [town shield](../web/town229.js#L57-L60) appears for an early drill or damage. It is an invitation, never a countdown.
2. The [red tracks](evidence/22.9/guard-approach360.png) trace the incoming squads. Tap **Post here** or any open space, check the [blue rally circle](evidence/22.9/guard-posted.png) and tap **Start defense**. The attack approaches from above in portrait or from the [left in landscape](evidence/22.9/guard-approach568.png). [Blue dashed rings](evidence/22.9/guard-range.png) show the firing radius of towers and fortresses in preparation.
3. In battle, tap the ground to rally. Select [Volley](evidence/22.9/guard-aim.png) and tap a highlighted enemy group. Choose [Repair](evidence/22.9/guard-repair.png) and tap a damaged building. Guard movement, volley cooldown and builder dispatch give immediate feedback. If the last valid target disappears, aim releases.
4. A [breach](evidence/22.9/guard-breach.png) identifies the final blow and suggests a counter. A damaged keep can be repaired from town for three stone or restored through an expedition victory. Shortfalls show the missing quantity.
5. On the separate [turn-based formation board](evidence/22.9/guard-formation.png), tap a flank to preview trading places with the center. Tap it again or tap the center to hold. Check the wall cost, then **Resolve wave**. An unconfirmed preview never spends a turn.

## Audit and evidence

| Problem observed | Implementation |
| --- | --- |
| Highkeep did not explain how to defend itself. A player who dismissed a loss could miss repair. | [Highkeep, stable, barracks and tower entry](../web/guard229.js#L3-L21), [Kingdom navigation](../web/works13.js#L100-L108) |
| Spawn circles gave no indication of where squads might cross. Units could be hard to see against the castle. | [Preview from the attacker's route field](../web/assault16.js#L97-L116), [camera projection](../web/assaultArt16.js#L15-L38), [post and targeting](../web/guard229.js#L35-L108) |
| A selected volley could linger after the last enemy died. The first draft could suggest repairs after the supply ran out. | [Order recovery](../web/front16.js#L181-L214), [conditional hint](../web/guard229.js#L92-L107) |
| A direction and wave number did not explain a loss. | [Strike attribution](../web/assault16.js#L254-L258), [fire attribution](../web/assault16.js#L332-L342), [counter advice](../web/guard229.js#L22-L33) |
| Formation changes required interpreting numbered arrows. | [Tap a unit and compare consequences](../web/siege14.js#L132-L152), [stale input protection](../web/siege14.js#L199-L219) |

## Checks and limits

- `node tests/guard229.cjs` passed. The regression checks first failed for missing keep access, noninteractive troops, visually narrow targets, stale aim, missing stone deficit and invalid repair advice. The updated test covers 320 by 480, 568 by 320, 512 by 256 and 360 by 780. It exercises touch, camera projection, orders, save and reload, repair affordability and swapping. The loss simulation advances battle time directly.
- Related suites passed in the development checkout or an isolated staged copy. These included `front16`, `assault16`, `defense1810`, `focus17`, `art16`, `siege14`, `player15`, `council13`, `city151`, `hall21`, `menus25` and `kingdom9`.
- The forecast stops at the first obstruction. Moving defenders, attack range and fallen walls can change actual routes. Posting moves the existing squad together. Towers still fire automatically. Guard orders and civilian worker assignments remain separate. Final-blow information is transient and does not change existing saves.
- Browser screenshots and scripted taps cannot establish first-time comprehension. On a phone, observe a newcomer finding defense, identifying the threat, posting guards and explaining a breach without instructions.
