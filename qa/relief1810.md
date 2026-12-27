# Returning to the provinces

## Play

After completing a provincial promise, return to the same Frontiers region and expand Relief. New objectives alternate with established ones. On the next cycle of twenty incidents, the assignment flips. Previously selected and in-progress 18.9 promises keep their original rules. [Schedule and jobs](../web/realm189.js#L27-L55) · [Selection](../web/realm189.js#L93-L141) · [Save checks](../web/realm189.js#L151-L186)

| New job | Decision in the field |
| --- | --- |
| Trading post | Gather different cache types and reach the flag |
| Shield wall | Defeat two foes before opening a cache |
| Kiln watch | Defend two positions for three seconds each. Leaving or taking damage resets the current hold |
| Safe passage | Meet the scout, then avoid all kills on the second leg |
| Dispatch | Race through three posts. Each detected hit consumes eight seconds |
| Safe conduct | Meet the envoy. Pay three food or reveal 30% of the map. The Envoys district waives the payment |
| Bodyguard | Meet the scout, then withstand at most one hit on the escort leg |
| Survey crew | Advance the local objective twice and reveal 35% |
| Signal code | At the flag open the map and repeat a three-crest sequence. A mistake resets only the sequence |
| Seed vault | Leave caches sealed and hold the flag for five seconds |

[HUD and progress](../web/realm189.js#L201-L266) · [Field rules](../web/realm189.js#L276-L327) · [Touch actions](../web/realm189.js#L335-L371) · [Return payouts](../web/realm189.js#L372-L392) · [Scout and marker](../web/realm189.js#L422)

A depleted map could leave a promise impossible even after full exploration. The regression failed on the original code. For each unavailable cache or distinct supply type, reveal 15% instead. The offer shows the fallback before departure. This does not restore consumed loot.

## Verification

`node tests/relief1810.cjs` passed [1,600 offer comparisons](../tests/relief1810.cjs#L10-L34), [80 journeys at risks one and five](../tests/relief1810.cjs#L35-L97), 64 scripted completions, 40 adverse cases and [touch checks](../tests/relief1810.cjs#L98) for four layouts, reload, stale and incorrect signals, and paid and free treaties.

`node tests/realm189.cjs` passed the original 200 branches, district and payout fixtures. The previous four 60-trip scenarios retained their reward totals.

The tests position the hero and inject some progress. They verify rules and touch controls in Chrome. They cannot establish real traversal difficulty, physical phone response or 200 distinct hours. These activities reuse twenty incident stories. The signal task is a short matching exercise, and the schedule repeats after forty local completions.
