# Crownvale 3.0 | City camera and river

- Drag one finger to pan. Pinch to zoom from 0.5x to 2.5x. Twist to orbit continuously around the ground midpoint. The target icon resets the view to the current selection or city center. [Gestures](../web/game.js#L515), [camera](../web/world.js#L246), [editor history](../web/town.js#L4) and [editor reset](../web/town.js#L88).
- The fixed bridge, static survey symbol, reserved construction sites and invisible worker crossing have been removed. The river remains. A player can draw a road from bank to bank or place individual bridge tiles. Cart traffic follows player roads. Pedestrians can still walk between accessible buildings before road construction. [Terrain](../web/world.js#L334), [survey](../web/travel.js#L141), [construction](../web/rules.js#L112), [street placement](../web/town.js#L348), [routing](../web/civic.js#L101) and [economy](../web/realm.js#L120).
- The zoomed-out camera rises to keep near terrain visible. Coarser ground extends beyond legal plots. These are camera margins, without extra building rights. [City](camera30-far-final.png) and [street editor](camera30-streets.png).

## Regression and input checks

Use the Playwright module path from [verify.ps1](../verify.ps1#L3).

| Command | Evidence |
| --- | --- |
| node tests/camera30.cjs --before | [2.9 failure](camera30-red.log). Zero rotation, drifting center, fixed crossing and blocked plots. |
| node tests/camera30.cjs | [Passed](camera30-rotated.log). Portrait and landscape, seven states, clockwise and counterclockwise twist, spread and pinch, single-finger pan, canceled input, reset, actual rotated placement and edit preservation. An initial [reset failure](camera30-wait.log) showed that a rapid fling could suppress the next synthetic button click. The target now responds directly on touch release inside its boundary. |
| node tests/camera-edge30.cjs | [Initial failures](camera30-edge-red.log), [toolbar failures](camera30-toolbar-red.log), [pass](camera30-edge-final.log). Starting a gesture on a collection icon, collecting once, 1,024 rotated corner projections with zero sky or clipping, and 35 editor targets across seven screen sizes. [Clipped corner](camera30-limit.png) and [correction](camera30-limit-final.png). |
| node tests/editor22.cjs and node tests/editor23.cjs | [Passed](camera30-editor.log). Draw, undo, cross the river on player-built paths, remove banners separately and approach working gates from either axis. |
| node tests/city27.cjs | [84 checks passed](camera30-city2.log). The former bridge approach is usable. Vertical paths through bridge rails remain blocked. |
| node tests/control26.cjs and node tests/city25.cjs | [Passed](camera30-undo.log) including placement cancellation, camera restoration and six viewport sizes. |
| node tests/life22.cjs and node tests/architecture.cjs | [Passed](camera30-geometry.log). Population animation, gate and wall routing, geometry ownership and a 108-plot stress case with two manually built crossing routes. |
| node tests/performance.cjs | [Passed](camera30-performance.log). At the tested town view, 69,234 initial and 16,971 cached triangles. Resource growth was zero in all five scenes. |

The touch tests use Chrome with mobile emulation and CDP multi-touch input. They do not validate a physical phone digitizer.

## City survey

The [paper map](../web/travel.js#L156) accepts the same gestures. Drag with one finger. Spread two fingers, twist the map or combine both. Tap the compass to reset. Center and All land remain available. The map uses its own view, without changing a pending editor placement. [Center](camera30-survey.png) and [All land](camera30-survey-wide.png).

- `node tests/survey30.cjs --before` reproduced [no map movement](camera30-survey-red.log). `node tests/survey30.cjs` [passed](camera30-survey.log) both scales, a quarter turn combined with a 1.5x spread, pan, reset and an actual home selection.
- `node tests/travel22.cjs` [passed](camera30-travel.log) the prior city map and route flow. `node tests/resume22.cjs` [passed](camera30-resume-final.log) model pixels at four layouts after the Android manifest version changed.
- `node tests/pointer27.cjs` and `node tests/gestures27.cjs` reported [no pointer or gesture faults](camera30-pointers-final.log). `node tests/town26.cjs` and `node tests/touch-city.cjs` [passed](camera30-touch-final.log).
