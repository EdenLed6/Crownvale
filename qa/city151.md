# Crownvale 15.1 | City gestures, Journal and returns

## Audit checks

| Finding | Applied | Evidence |
| --- | --- | --- |
| A-05 | The home control shows a house inside framing marks. The Highkeep label retains its small plaque inside a 46px touch area. Existing touch capture handles city swipes, pinch and rotation. | web/game.js:28,118 and web/guide.js:238, web/city151.css:1. tests/city151.cjs:16 covers pan, rotation, pinch, reset and a tap in the upper margin. tests/city151.cjs:25 checks three adjacent buildings and touch cancellation. |
| A-07 | The Journal remembers the latest paid chapter in the save until dismissed or replaced. The ribbon shows the old title, 45 XP and goods, including the final restoration grant as it stood at claim time. The next objective has its own heading. Reopening never invokes the payout. | web/game.js:236,478, web/endings.js:59, web/city151.css:6. tests/city151.cjs:32 checks a reload and dismissal without a second grant. tests/city151.cjs:47 matches all four final chapter quantities to the actual balance changes. [Journal](city151-claim.png) |
| F-18 | Victory shows the main objective, level, XP and delivered goods before secondary outcomes. Defeat preserves the cause and pack loss, then lists retained resources. Journal, Town and Hero changes use labelled emblems. An incomplete wolf hunt names the target that escaped. | web/game.js:287,292, web/endings.js:3,29,32,38 and web/crown10.js:45. tests/city151.cjs:54,57,74,85 covers an early exit, reduced motion, Back, a level 89 to 90 fixture, and retained resources after defeat. [320](city151-return320.png) [390](city151-return390.png) [Landscape](city151-return640.png) [High level](city151-high.png) |

## Checks run at the repository root

- `node tests/city151.cjs` passed. Before the change the short hit area, missing home symbol, lost receipt, payout priority, and missing zero-credit reason failed.
- `node tests/ceremony30.cjs` passed 24 outcomes, interrupted celebrations, geometry release, reduced motion, early and final chapters, and bells.
- `node tests/consequences30.cjs` passed defeat, reload, recovery and 15 return layouts.
- `node tests/returns10.cjs` passed saved returns and route recommendations.
- `node tests/focus11.cjs` passed selected tale continuity through return.
- `node tests/hall14.cjs` passed five layouts, Kingdom navigation and partial return.
- `node tests/world15-trips.cjs` passed map toolbars, route details, hunt, trial and ledger.

## Limits

Chrome mobile emulation used touch events and controlled states for the reward boundaries. The victory flags and high-level amounts are fixtures. No real-device frame timing or human comprehension result is implied. The existing low-height and zoom thresholds for hiding city labels remain in web/game.js:203. Legacy saves without a chapter receipt remain valid and get one at the next claim.
