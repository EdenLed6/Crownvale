# 17.0 | Rendering and combat audio

Run `node tests/render17.cjs --benchmark` from the repo root with Chrome and Playwright. The timing sample exercises one seeded expanse at 360 by 780 CSS pixels. It prepares the same 128 geometry batches with 391,152 vertices, including empty and degenerate cases. The median uses 15 runs after five warmups. Measurements exclude navigation, game logic and GPU presentation.

| Check | Baseline at 44a4f82 | Updated source |
| --- | --- | --- |
| Geometry preparation, first benchmark | 5.1 ms | 2.0 ms |
| Hidden actor elevation calls at entry | 15 of 16 | 0 of 1 |
| Hidden actor elevation calls near a foe | 14 of 16 | 0 of 2 |
| Simultaneous gear, dodge, elite alarm and ordinary alarm | Two gain ramps | Four gain ramps |

Additional render measurements during audio testing were 2.1 and 3.6 ms. These are CPU microbenchmarks under variable host load, not an Android FPS estimate. [Geometry preparation](../web/world.js#L25-L43) computes one normal per independent triangle. The [test](../tests/render17.cjs#L12-L75) compares every normal against Three.js, checks enemy reveal height and confirms that a defeated enemy leaves no visible overlay. [Visibility](../web/world.js#L848-L872) is checked before terrain height, with explicit cleanup for detached boss warnings.

The regression first failed on 15 hidden elevation queries. Once corrected, the new [Web Audio test](../tests/render17.cjs#L75-L100) reproduced a separate failure. A pickup and a dodge consumed both enemy warning cooldowns. The recorded gain ramps were 0.19 and 6.9. [Independent cooldowns](../web/audio.js#L16-L18) and [warning routing](../web/audio.js#L205-L228) retained those two ramps and restored 0.3648 and 3.312 for the two alerts. The same windup did not produce a second alarm. No sound recording changed. Gains are scheduling parameters, not measured speaker loudness.

The following individual regression commands all passed on the development checkout. The embedded HTML test used the existing packed copy. Check the final repack separately.

```powershell
node tests/performance.cjs
node tests/boss41.cjs
node tests/duels43.cjs
node tests/frontiers.cjs
node tests/hunt29.cjs
node tests/perf28.cjs
node tests/combat11-ui.cjs
node tests/audio28.cjs
node tests/music30.cjs
node tests/sound42.cjs
node tests/sound21.cjs
node tests/audio26.cjs
```

Outstanding checks include frame pacing under thermal load, audio interruptions from other apps, and perceived warning loudness with phone speakers and headphones.
