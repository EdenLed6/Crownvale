# Crownvale 2.5 source inventory

Each line range links to first-party source. The JSON holds individual line signatures, static findings, function ranges, contributing browser traces and exact statement positions. A hit means the start of a statement fell inside a positive V8 range. It does not prove each branch, gesture or result. Only matching source hashes are included. Inline bundles, worker threads, manual Android sessions and Node simulations are excluded from the coverage counts.

12427 game source lines inventoried. 1275 / 1473 JavaScript functions and 9455 / 11458 statement starts observed. The broader inventory covers 17712 lines across 141 files including dependencies, tests and build scripts.

| File | Lines | Function bodies seen / parsed | Statement starts seen / parsed |
|---|---:|---:|---:|
| [android/AndroidManifest.xml](../android/AndroidManifest.xml#L1) | 1-24 |  |  |
| [android/RealmActivity.java](../android/RealmActivity.java#L1) | 1-250 |  |  |
| [android/res/drawable/crown.xml](../android/res/drawable/crown.xml#L1) | 1-20 |  |  |
| [android/res/values/theme.xml](../android/res/values/theme.xml#L1) | 1-9 |  |  |
| [web/archive.js](../web/archive.js#L1) | 1-70 | 6 / 6 | 64 / 86 |
| [web/art.js](../web/art.js#L1) | 1-256 | 12 / 12 | 17 / 17 |
| [web/atlas.css](../web/atlas.css#L1) | 1-41 |  |  |
| [web/atlas.js](../web/atlas.js#L1) | 1-239 | 36 / 38 | 294 / 314 |
| [web/audio.js](../web/audio.js#L1) | 1-87 | 19 / 22 | 105 / 117 |
| [web/bestiary.js](../web/bestiary.js#L1) | 1-481 | 19 / 21 | 357 / 479 |
| [web/biomes.js](../web/biomes.js#L1) | 1-594 | 43 / 43 | 670 / 673 |
| [web/buildings.js](../web/buildings.js#L1) | 1-1311 | 53 / 53 | 1286 / 1289 |
| [web/chambers.js](../web/chambers.js#L1) | 1-484 | 18 / 18 | 512 / 559 |
| [web/civic.js](../web/civic.js#L1) | 1-305 | 27 / 27 | 325 / 328 |
| [web/domain-ui.js](../web/domain-ui.js#L1) | 1-166 | 29 / 32 | 104 / 180 |
| [web/dungeon.js](../web/dungeon.js#L1) | 1-179 | 24 / 34 | 147 / 226 |
| [web/expanse.js](../web/expanse.js#L1) | 1-454 | 78 / 78 | 484 / 498 |
| [web/game.css](../web/game.css#L1) | 1-245 |  |  |
| [web/game.js](../web/game.js#L1) | 1-618 | 84 / 102 | 575 / 948 |
| [web/game.webmanifest](../web/game.webmanifest#L1) | 1-12 |  |  |
| [web/guide.js](../web/guide.js#L1) | 1-159 | 24 / 34 | 97 / 135 |
| [web/hall.css](../web/hall.css#L1) | 1-94 |  |  |
| [web/hall.js](../web/hall.js#L1) | 1-188 | 43 / 46 | 118 / 131 |
| [web/hero.css](../web/hero.css#L1) | 1-116 |  |  |
| [web/hero.js](../web/hero.js#L1) | 1-715 | 98 / 116 | 438 / 717 |
| [web/horizon.js](../web/horizon.js#L1) | 1-265 | 30 / 47 | 190 / 237 |
| [web/hunt.js](../web/hunt.js#L1) | 1-166 | 16 / 17 | 173 / 219 |
| [web/index.html](../web/index.html#L1) | 1-48 |  |  |
| [web/landmarks.js](../web/landmarks.js#L1) | 1-315 | 18 / 18 | 287 / 288 |
| [web/legends.js](../web/legends.js#L1) | 1-44 | 5 / 13 | 16 / 38 |
| [web/marches.js](../web/marches.js#L1) | 1-108 | 29 / 32 | 78 / 116 |
| [web/panorama.js](../web/panorama.js#L1) | 1-23 | 0 / 14 | 1 / 13 |
| [web/progress.js](../web/progress.js#L1) | 1-91 | 16 / 22 | 52 / 82 |
| [web/puzzles.css](../web/puzzles.css#L1) | 1-135 |  |  |
| [web/puzzles.js](../web/puzzles.js#L1) | 1-136 | 42 / 42 | 96 / 98 |
| [web/realm.css](../web/realm.css#L1) | 1-54 |  |  |
| [web/realm.js](../web/realm.js#L1) | 1-158 | 33 / 44 | 87 / 148 |
| [web/roaming.css](../web/roaming.css#L1) | 1-18 |  |  |
| [web/rules.js](../web/rules.js#L1) | 1-263 | 105 / 120 | 184 / 231 |
| [web/sagas.css](../web/sagas.css#L1) | 1-102 |  |  |
| [web/sagas.js](../web/sagas.js#L1) | 1-1055 | 130 / 146 | 711 / 855 |
| [web/sw.js](../web/sw.js#L1) | 1-7 | 0 / 11 | 0 / 7 |
| [web/town.css](../web/town.css#L1) | 1-135 |  |  |
| [web/town.js](../web/town.js#L1) | 1-593 | 77 / 92 | 543 / 699 |
| [web/travel.css](../web/travel.css#L1) | 1-25 |  |  |
| [web/travel.js](../web/travel.js#L1) | 1-147 | 17 / 18 | 142 / 151 |
| [web/vaults.js](../web/vaults.js#L1) | 1-156 | 29 / 30 | 177 / 218 |
| [web/wild.js](../web/wild.js#L1) | 1-444 | 65 / 72 | 349 / 446 |
| [web/world.js](../web/world.js#L1) | 1-822 | 50 / 53 | 776 / 915 |
