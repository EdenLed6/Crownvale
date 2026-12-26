# City audit implementation, 15.0

Applies to City.md from the 14.0 UX audit. References are relative to web/. Evidence uses fresh, disposable Playwright profiles with local Chrome, WebGL and touch emulation. No player save, production account or live purchases were used. Fixtures stage advanced states. Results do not measure first-time comprehension.

| Finding | Implementation and evidence anchor |
|---|---|
| C.01 | Count, zero timer, Stores chevron. city15.js:3, city15.css:8. Frames 01-04. |
| C.02 | Windmill and Bazaar models. Ready, site count and rates stay separate from holdings. quests4.js:24, economy10.js:132. Frame 04. |
| C.03 | Pin clusters pay exactly the displayed group. Roof actions stay individual. Timers, resource gains and collect receipt. city15.js:13,111. Frames 03 and 28. |
| C.04 | Full map and My city with gesture hint. Streets matches its destination. travel.js:136. |
| C.05 | Objective crest, owned count and next model partially visible. town.js:515. Frame 05. |
| C.06 | Expanded costs, trigger icons, guarding range and roof count preview. town.js:506,550 and economy10.js:204. |
| C.07 | Place shows price. Valid plot, Save city and undo receipt. town.js:118,182,546. Frames 06-07. |
| C.08 | Ring, copy number, named swatches, labeled blocker and highlighted neighbor. town.js:176,537, economy10.js:243. |
| C.09 | Last copy protected, production, jobs and protection delta, Cancel move, discard count and Restore. city15.js:31, town.js:39,537. Count is undo steps, not unique roofs. |
| C.10 | Selected parcel, lock, edge dots, Buy land, balance and retained boundary. town.js:120,186,528. Frame 10. |
| C.11 | Gate and Flag start in tile mode. Mark eligible walls. town.js:77,186,357. |
| C.12 | The preview uses the same path validation and turn fallback as placement. Water and blocked square marked. One undo per stroke. town.js:374, city15.js:61. Frame 08. |
| C.13 | Raised flags and erase target names preserve layers. town.js:374, city15.js:61. Frame 09. |
| C.14 | Missing goods, story prerequisite and upgrade recovery from empty filter. hall.js:82. Frames 11-12. |
| C.15 | Pin in Kingdom, named replacement, lock plus missing goods. hall.js:137. Frames 13-14. |
| C.16 | Animated upgrade receipt, double-tap lockout and direct free Roles action. hall.js:54. |
| C.17 | First choice and switch price, host name and active path. domain-ui.js:171. Frame 19. |
| C.18 | Recipe verbs, costs and outputs, including locked recipes. hall.js:234, domain-ui.js:141. Frame 18. |
| C.19 | Both 10 and 50 use explicit paid actions with post-trade balances. Retained direct comparison to avoid an extra tap. city15.js:52. Frame 15. |
| C.20 | Shared gear, Improve actions, picks and Equipment separated. hall.js:198,217. Frame 16. |
| C.21 | Foundry jump, shortfall, batch totals and remaining ore. hall.js:217. Frame 17. |
| C.22 | Relic ownership and district requirement handled with Hero. wards7.js:210,233. |
| C.23 | Bag quantity, Brew 1, healing, unlocked and future recipes. hall.js:198. Frame 18. |
| C.24 | Idle and total workers, per-worker effects, aggregate, timing and seals. domain-ui.js:159. Frame 20. |
| C.25 | Saga routes, street links and projected income, morale sources. domain-ui.js:298,318, town.js:357, city15.js:61. |
| C.26 | Points, art lock conditions and slot actions handled with Hero. hero15.js:52. |
| C.27 | Active perk separate from rank, free switch and five route marks. paths8.js:55. |
| C.28 | Immediate sale, gold and mark payout, restock condition. paths8.js:55. |
| C.29 | Local connection, named trade, first supply requirement, win yield and crates. kingdom9.js:136, wards7.js:118. |
| C.30 | Forecast respects earlier imports, no-output state, Aid and family risk. economy10.js:193, wards7.js:118. |
| C.31 | Explicit review, Keep and Replace with exact costs, stars, family and dependents. wards7.js:107,143. Frame 26. Regression reproduced before fix. |
| C.32 | Owned versus one shipped, growth, XP, next victory and destination on all tabs. kingdom9.js:79. |
| C.33 | Dormant status and zero benefit, confirm or Keep house. Active talents remain direct. kingdom9.js:79,102. Frame 27. Regression reproduced before fix. |
| C.34 | Story crest, available projects count and claim receipt. town.js:598. Frame 21. |
| C.35 | Active pair, repeat vs change, trust and collapsed milestones. people43.js:95. |
| C.36 | Pack then Ship with both costs, Unpack and focus restoration. city42.js:263,284. |
| C.37 | Inspection separated from order costs, trust forecast and ally action. realms5.js:260. Frame 22. |
| C.38 | Free formation preview, unknown defense, local Spy, distinct Start war and stale replay guard. realms5.js:287,325. Frames 23-24. |
| C.39 | Need markers, benefit, exact cost, goodwill and shortfall preview. realms5.js:269. Frame 25. |
| C.40 | Crises, singular turn, ruler duration and supply. living6.js:260, realms5.js:266. |
| C.41 | Collapsed upstream navigation, itinerary, destination, aid vs forced danger and cost. realms5.js:267, dominions7.js:655,730. Frame 29. |
| C.42 | Protected parties, duration, spy requirements and progress for chronicles. dominions7.js:717,730. |
| WU27/28, River Charter | Label, influence, eligible wins and numbered voyage positions. city42.js:206. |

## Evidence

- Before changes, `node tests/city15.cjs` failed because inspection spent resources and reset families or growth. After changes it passed. It checks both cancellations and confirmations, balances, retained crates, reloading and save validation.
- `$env:CITY15_SHOTS="D:/CrownvaleQA-Android/temp/qa15/city15"; node tests/city15-ui.cjs` passed 29 stages, including real control taps, 360 x 780 captures, content width, exact payouts and status checks. The stroke preview is scripted directly. Frame names are local QA references.
- Tests use the project Node installation with `$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) "node_modules"`.
- Physical touch accuracy, TalkBack, comprehension, Android lifecycle and long-term enjoyment require separate human and device evidence. Browser coverage alone cannot establish those outcomes.

## Targeted checks

- Passed in this workstream. `node tests/<name>.cjs` for city15, city15-ui, wards7, kingdom9, editor23, hall14, realms5, economy10, city42, living6, people43, dominions7, city27, build24, camera-edge30, politics8, paths8, editor22 and city25. These were run on the working tree at successive stages. The package gate is separate.
- `node tests/city25.cjs` caught a clipped Last Highkeep action on a 512 x 256 viewport. The retest passed all six layouts and three zoom levels.
- `node tests/management24.cjs` caught the recipe row losing its output summary selector. After correction, the only remaining failure at handoff was “Back from salvage loses item”. The Hero owner received this for independent diagnosis.
- Variations from the audit sketches include two side-by-side trade outcomes per quantity, a named pin replacement button, an edit count based on undoable operations and a receipt in the project header. The implementation preserves existing direct purchase actions. C.22 and C.26 were jointly delivered with the Hero owner. C.37 uses a diamond to mark a paid order. C.41 retains the global station tabs above the compact route section.
- The captures cover selected states, not every combination. Some details use existing icons and text, including the lock and recipe rows. The first active role, optional paid switch, crisis timing and repeated imports need fresh-player validation.

## Packaged hall recheck

- The untouched hall21.cjs check requires fewer than 48 words. The opening hall had 48 after adding “Missing goods”. The chapter abbreviation now reads “Ch.4”, retaining the expanded chapter name in the button's accessible description (hall.js:92-94).
- From a separate copy of web/ under D:/CrownvaleQA-Android/temp/qa15/city15-recheck, ran `node "$src/tools/pack.cjs"` then `node "$src/tests/hall21.cjs"`, with $src set to the repository root. Both exited 0. The checks include purchases, receipt, Back, scroll position, collection, worker allocation, save, lock state and 36 building layouts. The shared release candidate and test sources were untouched.
- The subsequent rc1-test/run91.csv records management24,PASS in run91-4.log after the Hero fix. This clears the salvage finding above.
