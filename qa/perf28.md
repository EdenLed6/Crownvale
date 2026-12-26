# Crownvale 2.8 | Rendering and map input

I used Chrome, a mobile viewport and SwiftShader with one test browser at a time. The comparison uses [2.7](perf28-comparison.log) and [2.8](perf28-comparison-pass.log) with the same warm-up. See also the [rendering suite](perf28-verified.log). Chrome's test source was web/index.html. Other play sessions were running on the host, so exact timings vary.

| Case | Before | After |
|---|---:|---:|
| [Atlas drag](../web/atlas.js#L53) left after real pointer capture loss | 1 | 0 |
| [Shadow framebuffer](../web/world.js#L221) width after toggling saver | 2048 | 0 |
| Width after restoring graphics | 2048 | 2048 |
| [Map batching](../web/world.js#L38) numeric triple appends into arrays of at least 2,048 values | 529,144 | 0 |
| Vertices on the 20-region atlas | 263,838 | 263,838 |

[Mesh creation](../web/world.js#L25) reuses exact-size typed attribute storage. [The fixture](../tests/perf28.cjs#L32) independently verifies positions and colors for indexed and unindexed geometry, rotated parents, coarse detail filtering and an empty group. The append probe counts operations rather than bytes. JS heap size varies with JIT compilation and garbage collection.

Each 36-cycle comparison exercised three world maps, a dungeon, a forest, a town and a thumbnail render. Median synchronous time in milliseconds after the first cycle follows. This is CPU-side construction and render submission time, including thumbnail readback. It excludes full display presentation and player decision time.

| Scene | 2.7 | 2.8 |
|---|---:|---:|
| Realm | 11.6 | 8.4 |
| Wild lands | 20.2 | 12.6 |
| Frontiers | 30.3 | 18.8 |
| Dungeon | 39.4 | 29.6 |
| Forest | 54.0 | 46.0 |
| Town | 36.1 | 25.4 |
| Thumbnail | 10.3 | 8.1 |

The separate frame benchmark sampled p95 frame times of 24.1 ms in town, 22.0 ms in a capital, 25.1 ms in the forest, 22.2 ms in a dungeon and 35.7 ms in saver mode. These values apply to the host and software renderer only. A forest transition can still exceed a 33 ms frame budget.

## Commands

From the project root using local Playwright and Chrome. The first check expects a 2.7 source folder in backup-v2.7/web. It failed on all three regressions and the changing retained resource count. The subsequent eight checks passed.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node tests/perf28.cjs --before --extended
node tests/perf28.cjs --extended
node tests/performance.cjs --benchmark
node tests/architecture.cjs
node tests/world27.cjs
node tests/sweep25.cjs
node tests/wild26.cjs
node tests/maps25.cjs
node tests/context26.cjs
```

## Repeated scene stress

`node tests/perf28.cjs --soak` passed [180 cycles](perf28-warm.log) with 1,260 scripted scene or thumbnail actions. The first extended run exposed a measurement problem. The [static terrain pass](../web/world.js#L720) can initialize between two samples after several stationary frames, adding one geometry and two shader programs once. The final harness [warms this cache](../tests/perf28.cjs#L73) before collecting data. Both builds use the same warm-up and exact equality check.

Each sampled return from cycle 2 through 180 retained 49 geometries, one texture, 14 shader programs, 274 palette entries and five building templates. Six CDP samples showed 389 DOM nodes and 30 JS event listeners. Backing storage grew by 14 bytes. Post-GC JS heap rose from 6.29 MB to 7.66 MB, including 0.054 MB in the last 36 cycles. This trend does not establish a permanent plateau. Check longer real-device sessions for sustained growth or thermal throttling. The direct scene fixtures skip navigation, combat and travel to isolate allocation behavior.
