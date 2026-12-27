# 17.4 | Town, battle and mounted travel rendering

Compared with ce510af. [The regression](../tests/perf174.cjs) failed before changes with 70,839 triangles per city pan frame. The first map pass also failed. Smaller spherical clusters still sent 22,303 triangles per mounted frame across 34 calls. The final implementation checks each static chunk's full box against the orthographic camera. It keeps the small royal chart in one batch. Splitting that chart regressed the short ride to 23 calls in landscape. The original ride29 test now records 15 in portrait and 14 in landscape with its limit of 16 intact. The comparisons use a 390 x 844 CSS viewport at DPR 3 with the existing sustained-load flag and lowest detail scale.

| Work per frame | 17.0 | 17.4 |
| --- | ---: | ---: |
| City in motion, mean triangles over 12 directions | 70,839 | 56,419 |
| City in motion, mean draw calls | 41 | 46 |
| Small city stationary triangles | 16,971 | 5,027 |
| Mounted, mean triangles over 10 points | 22,654 | 18,604 |
| Mounted, mean draw calls | 22 | 22 |
| Battle drawing buffer under sustained load | 457 x 989 | 390 x 844 |
| Full quality after recovery | 682 x 1,477 | 682 x 1,477 |

[City floor](../web/world.js#L146-L200) retains full geometry and updates a reusable index buffer only when visible strips change. [Riverbank casters](../web/world.js#L455-L464) keep independent shadow culling. [Small settlements](../web/world.js#L806-L817) cache static roofs along with scenery. Flag, worker, wheel and smoke animation remain dynamic. [Overloaded high-DPI devices](../web/world.js#L266-L276) shed remaining supersampling progressively. This can reduce fine texture sharpness before automatic recovery. The HUD layout and touch coordinates are unchanged. [Travel clipping](../web/atlas.js#L580-L600) preserves the horse and non-landmark geometry. Eight 116 x 251 color comparisons against full geometry matched exactly, covering four rotated views and four rider positions.

## Timing

[Optional benchmark](../tools/framebench174.cjs) requires Git history containing ce510af. On the current checkout it substitutes only world.js and atlas.js from that commit, then runs the current scripts twice and the earlier scripts once more. Each scene uses five warmup draws and 20 measured frames. A blocking read of one pixel includes GPU completion. Each cell reports two median times in milliseconds. These measurements exclude gameplay simulation, frame scheduling, Android WebView composition, thermal limits and input latency. They cannot certify an FPS target.

| Chrome environment | Scene | 17.0 | 17.4 |
| --- | --- | ---: | ---: |
| SwiftShader | City pan | 25.8 / 27.7 | 20.6 / 21.8 |
| SwiftShader | City stationary | 9.2 / 9.7 | 2.8 / 3.2 |
| SwiftShader | Ride | 8.6 / 8.5 | 6.5 / 7.2 |
| SwiftShader | Hall | 4.1 / 4.0 | 3.1 / 3.3 |
| Desktop GPU | City pan | 0.6 / 0.6 | 0.6 / 0.6 |
| Desktop GPU | Ride | 0.4 / 0.4 | 0.4 / 0.4 |

Desktop timings varied. An earlier desktop run was 0.6 / 0.6 ms for city pan versus 1.2 / 0.9 ms after the change. Five extra city draw calls can cost CPU time. No desktop speed gain is assumed. Test on a physical midrange Android device under sustained load before judging smoothness.

## Production markers

The upgraded API 36 town slowed down when the first pickups appeared. A [new regression](../tests/perf174.cjs#L10-L28) failed on inline layout updates during a pan. It covers four markers at twelve camera positions, checks their projected centers and bottom edges and taps a visible marker. [Town positioning](../web/game.js#L217-L228) now uses CSS translate while preserving each existing anchor. A WebView without individual transforms keeps left and top positioning. The hint to prepare for moving controls is limited to lists of twenty or fewer pins.

Run `node tools/pinbench174.cjs` for a controlled layout stress test. [Two pairs of runs](evidence/17.4/pinbench.txt) used the same town, four pickups and one nameplate with a forced geometry read for every marker on 48 moves. Chrome reported 240 layouts in the fallback and zero in the translate path. The maximum measured anchor error was below 0.016 CSS pixels. The test intentionally forces synchronous reads to detect invalidation. It does not represent the number of layouts in a real game frame. See [Android samples](Review-17.4.md#frame-time) for whole-app timings.

## Reproduction

Both timing commands completed. The regression and ten related tests passed individually. Use Chrome, Node and Playwright from the repository root.

```powershell
node tools/framebench174.cjs
node tools/framebench174.cjs --default
node tests/perf174.cjs
node tests/performance.cjs
node tests/camera-edge30.cjs
node tests/render17.cjs
node tests/travel-load29.cjs
node tests/routes29.cjs
node tests/art16.cjs
node tests/life22.cjs
node tests/perf28.cjs
node tests/edges27.cjs
node tests/context26.cjs
```
