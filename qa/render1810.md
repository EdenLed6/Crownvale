# 18.10 rendering checks

## Outcome

In Chrome at 360 x 780, the same 16 city pans sent 105,456 bytes of floor indices to WebGL instead of 820,224. All eight automated reference images matched the corresponding full geometry renders. The hero, enemy and ground shadow still moved together during reveal tests.

| Deterministic workload | 18.9 renderer | Updated renderer |
| --- | ---: | ---: |
| Frustum box checks over 60 stationary camera updates | 24,240 | 0 |
| Frustum box checks over 32 rapid camera changes | 12,928 | 11,072 |
| Floor triangles submitted over 16 pan frames | 32,592 | 17,576 |
| Floor index upload bytes over those frames | 820,224 | 105,456 |
| Hidden actor and effect transform updates on a frontier entry | 78 | 0 |
| Scene transform updates including hidden actors at entry | 189 | 111 |

These are scoped work counts. Actual battery life, frame times, heat, stutter and GPU driver behavior require physical device measurements. Floor triangles account for only one part of each frame. Water, the rest of the city, and visible units still render.

## Decisions and checks

- [Floor geometry and camera](../web/world.js#L165-L215) group neighboring tile pairs in small cells. Distant outskirts use larger cells. Previously long strips wrapped between rows and spanned invisible ground. A matching projection and view matrix now reuses visibility. A new floor owns a fresh stamp. Two quick movements before a draw produce only one upload of the final active index range.
- [Field actors](../web/world.js#L707-L711) opt out of hidden transform work [only on standard models and markers](../web/world.js#L770-L776). The hero retains normal updates. Visible foes and effects resume world matrix updates when revealed. Visibility, sight range and game simulation remain independent.
- [Regression](../tests/render1810.cjs#L9-L81) instruments actual WebGL index uploads and Three.js transformation calls. The prior implementation failed the stationary view check. After camera caching and partial uploads, 32,592 pan triangles still failed the pan budget. The first spatial grouping test then found an empty draw range before camera initialization. The final version initializes the full range and checks every vertex appears once.
- `node tests/render1810.cjs` passed with the values above. `node tests/perf174.cjs` passed 8 image comparisons, 55,772 triangles per pan frame across the entire scene, 5,267 idle, 18,604 on horseback, and no GL error. A separate in-memory expansion of that reference test compared 48 rotated town views at zoom 0.52, 0.74, 1 and 1.75 plus four mounted views. All 52 pairs matched. The original test file was unchanged.
- Also passed `node tests/render17.cjs`, `node tests/life22.cjs`, `node tests/camera30.cjs`, `node tests/camera-edge30.cjs`, `node tests/flicker29.cjs`, `node tests/combat174.cjs`, `node tests/art16.cjs` and `node tests/field151.cjs`. The first source-only gesture run lacked the standalone HTML. In a separate scratch copy, `node tools/pack.cjs` followed by `node tests/gestures27.cjs` passed with zero gesture faults.
