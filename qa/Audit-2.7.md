# Crownvale 2.7 source inventory

Each line range links to first-party source. The JSON holds individual line signatures, static findings, function ranges, contributing V8 traces and exact statement positions. A hit means the start of a statement fell inside a positive V8 range. It does not prove each branch, gesture or result. Only matching source hashes are included. Browser traces include source-backed scripts and the verified embedded audio module. Service worker events ran against a Node harness. Android play and other Node simulations are outside these counts.

12544 game source lines inventoried. 1476 / 1476 JavaScript functions and 11568 / 11568 statement starts observed. The broader inventory covers 20026 lines across 164 files including dependencies, tests and build scripts.

| File | Lines | Function bodies seen / parsed | Statement starts seen / parsed |
|---|---:|---:|---:|
| [android/AndroidManifest.xml](../android/AndroidManifest.xml#L1) | 1-24 |  |  |
| [android/RealmActivity.java](../android/RealmActivity.java#L1) | 1-290 |  |  |
| [android/res/drawable/crown.xml](../android/res/drawable/crown.xml#L1) | 1-20 |  |  |
| [android/res/values/theme.xml](../android/res/values/theme.xml#L1) | 1-9 |  |  |
| [web/archive.js](../web/archive.js#L1) | 1-108 | 7 / 7 | 127 / 127 |
| [web/art.js](../web/art.js#L1) | 1-256 | 12 / 12 | 17 / 17 |
| [web/atlas.css](../web/atlas.css#L1) | 1-41 |  |  |
| [web/atlas.js](../web/atlas.js#L1) | 1-239 | 38 / 38 | 314 / 314 |
| [web/audio.js](../web/audio.js#L1) | 1-96 | 22 / 22 | 131 / 131 |
| [web/bestiary.js](../web/bestiary.js#L1) | 1-481 | 21 / 21 | 479 / 479 |
| [web/biomes.js](../web/biomes.js#L1) | 1-594 | 43 / 43 | 673 / 673 |
| [web/buildings.js](../web/buildings.js#L1) | 1-1311 | 53 / 53 | 1289 / 1289 |
| [web/chambers.js](../web/chambers.js#L1) | 1-484 | 18 / 18 | 559 / 559 |
| [web/civic.js](../web/civic.js#L1) | 1-305 | 27 / 27 | 328 / 328 |
| [web/domain-ui.js](../web/domain-ui.js#L1) | 1-166 | 32 / 32 | 180 / 180 |
| [web/dungeon.js](../web/dungeon.js#L1) | 1-180 | 34 / 34 | 227 / 227 |
| [web/expanse.js](../web/expanse.js#L1) | 1-455 | 78 / 78 | 498 / 498 |
| [web/game.css](../web/game.css#L1) | 1-245 |  |  |
| [web/game.js](../web/game.js#L1) | 1-632 | 103 / 103 | 980 / 980 |
| [web/game.webmanifest](../web/game.webmanifest#L1) | 1-12 |  |  |
| [web/guide.js](../web/guide.js#L1) | 1-159 | 34 / 34 | 134 / 134 |
| [web/hall.css](../web/hall.css#L1) | 1-95 |  |  |
| [web/hall.js](../web/hall.js#L1) | 1-188 | 46 / 46 | 131 / 131 |
| [web/hero.css](../web/hero.css#L1) | 1-116 |  |  |
| [web/hero.js](../web/hero.js#L1) | 1-715 | 116 / 116 | 717 / 717 |
| [web/horizon.js](../web/horizon.js#L1) | 1-265 | 47 / 47 | 237 / 237 |
| [web/hunt.js](../web/hunt.js#L1) | 1-166 | 17 / 17 | 219 / 219 |
| [web/index.html](../web/index.html#L1) | 1-48 |  |  |
| [web/landmarks.js](../web/landmarks.js#L1) | 1-315 | 18 / 18 | 288 / 288 |
| [web/legends.js](../web/legends.js#L1) | 1-44 | 13 / 13 | 38 / 38 |
| [web/marches.js](../web/marches.js#L1) | 1-108 | 32 / 32 | 116 / 116 |
| [web/panorama.js](../web/panorama.js#L1) | 1-23 | 14 / 14 | 13 / 13 |
| [web/progress.js](../web/progress.js#L1) | 1-91 | 22 / 22 | 82 / 82 |
| [web/puzzles.css](../web/puzzles.css#L1) | 1-136 |  |  |
| [web/puzzles.js](../web/puzzles.js#L1) | 1-137 | 43 / 43 | 99 / 99 |
| [web/realm.css](../web/realm.css#L1) | 1-54 |  |  |
| [web/realm.js](../web/realm.js#L1) | 1-163 | 43 / 43 | 158 / 158 |
| [web/roaming.css](../web/roaming.css#L1) | 1-18 |  |  |
| [web/rules.js](../web/rules.js#L1) | 1-263 | 120 / 120 | 231 / 231 |
| [web/sagas.css](../web/sagas.css#L1) | 1-102 |  |  |
| [web/sagas.js](../web/sagas.js#L1) | 1-1059 | 147 / 147 | 860 / 860 |
| [web/sw.js](../web/sw.js#L1) | 1-7 | 11 / 11 | 7 / 7 |
| [web/town.css](../web/town.css#L1) | 1-135 |  |  |
| [web/town.js](../web/town.js#L1) | 1-593 | 92 / 92 | 699 / 699 |
| [web/travel.css](../web/travel.css#L1) | 1-25 |  |  |
| [web/travel.js](../web/travel.js#L1) | 1-147 | 18 / 18 | 151 / 151 |
| [web/vaults.js](../web/vaults.js#L1) | 1-158 | 30 / 30 | 224 / 224 |
| [web/wild.js](../web/wild.js#L1) | 1-444 | 72 / 72 | 447 / 447 |
| [web/world.js](../web/world.js#L1) | 1-822 | 53 / 53 | 915 / 915 |
