# 23.5 to 23.7 | Reading the world by playing

## What changed

| Player question | Interaction | Evidence |
| --- | --- | --- |
| Where is my hunt? | A dotted road traces the primary quest on the actual travel curves. Terrain around locked destinations carries mist. Travel times and danger stay attached to the place. Ordinary layer switches retain their own cameras while the atlas is open. | [Map](evidence/23.9/field-hunt.png), [camera and roads](../web/field239.js#L3-L44), [projection](../web/atlas.js#L607-L615) |
| Which trip counts? | Compare the lantern, hunt and dungeon in one place. The primary hunt keeps the dungeon offers folded. Dungeon previews put the clear reward with the goal, separate from room finds. | [Hunt](evidence/23.9/field-options.png), [dungeon](evidence/23.9/field-reward.png), [selection](../web/field239.js#L53-L87) |
| Is the inn a hunt? | The Lantern Road appears under Story in the available journal. Its lantern matches the Briarwood ribbon and story entrance. Adventures, Kingdom and Challenges retain independent filters. An accepted quest remains in Active. No solution links were added. | [Story](evidence/23.9/field-story.png), [groups](../web/vale189.js#L49-L64), [letters](../web/court219.js#L147-L176) |
| What am I following? | The active quest artwork follows a matching destination into the portrait objective and return receipt. Progress still uses the trip's original eligibility snapshot. Compact landscape prioritizes objective text. | [Hunt objective](evidence/23.9/field-tracks.png), [field and receipt](../web/trail161.js#L26-L74) |
| What did my move do? | A tap marks the actual bowls flipped by that move. Board conflicts emphasize Undo. Successful matches and resets have distinct feedback. Optional hints remain separate. Move-limit warnings emphasize Undo on the supporting boards. | [Flames](evidence/23.9/field-flames.png), [responses](../web/field239.js#L88-L114), [board integration](../web/puzzles.js#L16-L30), [dead ends](../web/field229.js#L85-L90) |
| When do I release the lock? | A bend changes the hold button to Release with a contrasting surface and a metal click. Rehearsal uses the existing optional haptic setting and returns to aiming without wear. | [Practice](evidence/23.9/field-bind.png), [pick interaction](../web/legends.js#L159-L184) |

## Verification

- The initial run of `node tests/field239.cjs` against 22.9 lost zoom after comparing layers. Expected 1.4, observed 1. After the camera correction a visual review found a partially covered label on the small phone. A bounding-box regression reproduced it at 320 px. The corrected marker passed.
- `$env:FIELD239=(Resolve-Path ../run239); node tests/field239.cjs` passed in the working checkout. Omit the environment variable to run without screenshots. The test covers 320x480, 360x740, 412x915 and 568x320, including taps, risk values, actual travel curves, a wrong-board move, Undo, reset and no-wear rehearsal.
- The release matrix found hidden primary captions in 21 route and viewport combinations across two compact layouts. Comparing atlas layers could restore an old camera when changing quests. A focused test reproduced the hidden caption before correction. Restricting camera reuse to explicit layer taps fixed the regression. `node tools/mapmatrix175.cjs` passed all 164 route and viewport combinations, with no clipped, covered or hidden primary captions. `node tests/field239.cjs` passed the new quest-switch check and the original zoom check.
- Additional source checks passed with `node tests/<name>.cjs` for field229, atlas175, atlas161, trips17, trail161, puzzles, combat151, locks32, vale189, court219, atlas4, atlas22, atlas7, atlas179, focus17, way14, journal161, world15-trips, map31, combat26, city151, bonds13, echo43, companions6 and mysteries7. These checks were run across development passes. See the combined release review for final staged results.

The [additional input check](../tools/input239.cjs) passed on the final extracted APK assets with `node tools/input239.cjs`. It exercised hover, Enter, Space, tab order, Back and the enabled and disabled vibration preference through a simulated Android bridge.

## Limits

The screenshots use Chromium with mobile touch emulation and prepared saves. The mist marks locked destinations only. The overlay follows a primary quest with a road, never a hidden puzzle solution. Camera state lasts for the atlas session. Other journal entries and location-specific boards still use their own artwork and hints. Physical haptic strength, speaker audibility and first-time recognition need human observation. Ask a player to find the Pale King, contrast the two rewards, and release a bent pick without coaching. Measure first correct input and wrong trips separately.
