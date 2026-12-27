# Crownvale 15.0 | UX implementation review

Android test build, version code 33. This register maps all IDs in the [original audit](../14.0/UX-Audit/Crownvale-14-UX-Audit.md). Locations are relative to web unless specified. The rows describe implementation, sometimes with a different design from the audit proposal. Check further marks 13 specific design or validation gaps. The other 194 are implementation notes, not user research results.

## What still needs a player

- Can a newcomer identify both the threatened town and selected town, predict a swap, then resume the same wave?
- Can someone tell the wolf missions apart, understand the victory prompt and predict what withdrawal forfeits without reading the guide?
- Physical phone coverage needs cold launch, packed pickups, accessibility services, audio mix and sustained frame pacing.
- This pass does not establish 200 unique hours, store readiness or an official support contact. No store submission, purchase flow or live account service was added.

## QA evidence

- First APK, 218 registered entries with 11 failures. The second run covered 52 entries including all 11 and one new story test. A cache test needed isolation from the new sawmill thumbnail. It passed with the original assertion plus a new render assertion. A third APK covered 19 focused suites including the context recovery regression.
- The automated offline campaign reached chapter 10 and persisted victory in 271.6 seconds on candidate 2. The script used 28 dodge taps. This is an accelerated test. See [results by build](checks15.csv).
- Android emulator, 1080 x 2340. Installed 14.0 over the emulator's existing game, then 15.0. Visible level 2, chapter 2 objective and eight stocks survived. A blank Craft preview was observed on candidate 2. A simulated loss of both 2D canvas buffers failed and then passed after adding restoration handlers. First open and rotation were visible on candidate 3. That test does not prove the original cause.
- The deterministic rules for 12 defense scenarios produced the same JSON digest as the audit. The preview is separate from the action that applies damage.
- [City](city15.md), [Hero](hero15.md), [World](world15.md), [comparison gallery](Comparison-15.html).
- Commands used across builds include `node tools/pack.cjs`, `./android/test.ps1`, `./android/build.ps1`, `./tools/stage-apk.ps1 -Destination <fresh-directory>` and `node tools/check91.cjs` from the staged directory. Follow-ups by suite are in the CSV. The existing Android signer stays off GitHub.

## Finding register

| ID | Scope | Change and source |
|---|---|---|
| D-01 | Changed | Border towns shield and unlock chapter. works13.js:95 |
| D-02 | Changed | Direct selected-town defense above Trade, Town and Pact. council13.js:236 |
| D-03 | Changed | Forecast selects threatened town. Defense names the actual target. council13.js:191, siege14.js:109 |
| D-04 | Changed | Active versus stored raid reserves. siege14.js:105-115 |
| D-05 | Changed | Give and Get with both stocks before and after. council13.js:212 |
| D-06 | Changed | Claim cost, missing seals, Highkeep or resource at order. council13.js:196-217 |
| D-07 | Changed | Trust, envoy, remaining orders and alliance benefits. council13.js:223 |
| D-08 | Changed | Rank progression and required proof road. council13.js:218 |
| D-09 | Changed | Recent road and seal status on enrolled journeys. travel.js:24 |
| D-10 | Changed | Home plan, three sectors, linked gates and placement feedback. siege14.js:20-48,117-128 |
| D-11 | Changed | Wall segments and lane coverage. siege14.js:142 |
| D-12 | Changed | Current and next waves and unit art. siege14.js:128-150 |
| D-13 | Changed | Numbered adjacent swaps and Hold preview before Resolve. siege14.js:147,206 |
| D-14 | Changed | Resulting formation, per-lane damage and remaining wall. siege14.js:137-151 |
| D-15 | Changed | Saved wave, named resume and withdrawal. siege14.js:109,186 |
| D-16 | Changed | Final lane losses, practice and remaining blocks. siege14.js:178-198 |
| D-17 | Changed | Short landscape board splits troops and resolution. player15.css:16-33 |
| A-01 | Changed | Sawmill on Build, bookmark on Journal with no forced navigation. game.js:116, guide.js:91 |
| A-02 | Changed | Different building, upgrade and defense entries. game.js:120, works13.js:95 |
| A-03 | Changed | Tapped resource highlighted with source, quantity and use. player15.js:92, quests4.js:20 |
| A-04 | Changed | Chest badge, next output when empty and gain markers. city15.js:3-28 |
| A-05 | Check further | Roof pin and wider nameplate. Center is still a reticle. player15.js:75, player15.css:58 |
| A-06 | Changed | Final cost at placement and reward in Journal. town.js:565, guide.js:148 |
| A-07 | Check further | Chapter receipt and next ribbon separated. The receipt is transient. endings.js:50, guide.js:91 |
| A-08 | Changed | New marker after unlock, dismissed on first view. player15.js:77-90 |
| C.01 | Changed | Count, zero timer, Stores chevron. city15.js:3, city15.css:8. Frames 01-04. |
| C.02 | Changed | Windmill and Bazaar models. Ready, site count and rates stay separate from holdings. quests4.js:24, economy10.js:132. Frame 04. |
| C.03 | Changed | Pin clusters pay exactly the displayed group. Roof actions stay individual. Timers, resource gains and collect receipt. city15.js:13,111. Frames 03 and 28. |
| C.04 | Changed | Full map and My city with gesture hint. Streets matches its destination. travel.js:136. |
| C.05 | Changed | Objective crest, owned count and next model partially visible. town.js:515. Frame 05. |
| C.06 | Changed | Expanded costs, trigger icons, guarding range and roof count preview. town.js:506,550 and economy10.js:204. |
| C.07 | Changed | Place shows price. Valid plot, Save city and undo receipt. town.js:118,182,546. Frames 06-07. |
| C.08 | Changed | Ring, copy number, named swatches, labeled blocker and highlighted neighbor. town.js:176,537, economy10.js:243. |
| C.09 | Changed | Last copy protected, production, jobs and protection delta, Cancel move, discard count and Restore. city15.js:31, town.js:39,537. Count is undo steps, not unique roofs. |
| C.10 | Changed | Selected parcel, lock, edge dots, Buy land, balance and retained boundary. town.js:120,186,528. Frame 10. |
| C.11 | Changed | Gate and Flag start in tile mode. Mark eligible walls. town.js:77,186,357. |
| C.12 | Changed | The preview uses the same path validation and turn fallback as placement. Water and blocked square marked. One undo per stroke. town.js:374, city15.js:61. Frame 08. |
| C.13 | Changed | Raised flags and erase target names preserve layers. town.js:374, city15.js:61. Frame 09. |
| C.14 | Changed | Missing goods, story prerequisite and upgrade recovery from empty filter. hall.js:82. Frames 11-12. |
| C.15 | Changed | Pin in Kingdom, named replacement, lock plus missing goods. hall.js:137. Frames 13-14. |
| C.16 | Changed | Animated upgrade receipt, double-tap lockout and direct free Roles action. hall.js:54. |
| C.17 | Changed | First choice and switch price, host name and active path. domain-ui.js:171. Frame 19. |
| C.18 | Changed | Recipe verbs, costs and outputs, including locked recipes. hall.js:234, domain-ui.js:141. Frame 18. |
| C.19 | Changed | Both 10 and 50 use explicit paid actions with post-trade balances. Retained direct comparison to avoid an extra tap. city15.js:52. Frame 15. |
| C.20 | Changed | Shared gear, Improve actions, picks and Equipment separated. hall.js:198,217. Frame 16. |
| C.21 | Changed | Foundry jump, shortfall, batch totals and remaining ore. hall.js:217. Frame 17. |
| C.22 | Changed | Relic ownership and district requirement handled with Hero. wards7.js:210,233. |
| C.23 | Changed | Bag quantity, Brew 1, healing, unlocked and future recipes. hall.js:198. Frame 18. |
| C.24 | Changed | Idle and total workers, per-worker effects, aggregate, timing and seals. domain-ui.js:159. Frame 20. |
| C.25 | Changed | Saga routes, street links and projected income, morale sources. domain-ui.js:298,318, town.js:357, city15.js:61. |
| C.26 | Changed | Points, art lock conditions and slot actions handled with Hero. hero15.js:52. |
| C.27 | Changed | Active perk separate from rank, free switch and five route marks. paths8.js:55. |
| C.28 | Changed | Immediate sale, gold and mark payout, restock condition. paths8.js:55. |
| C.29 | Changed | Local connection, named trade, first supply requirement, win yield and crates. kingdom9.js:136, wards7.js:118. |
| C.30 | Changed | Forecast respects earlier imports, no-output state, Aid and family risk. economy10.js:193, wards7.js:118. |
| C.31 | Changed | Explicit review, Keep and Replace with exact costs, stars, family and dependents. wards7.js:107,143. Frame 26. Regression reproduced before fix. |
| C.32 | Changed | Owned versus one shipped, growth, XP, next victory and destination on all tabs. kingdom9.js:79. |
| C.33 | Changed | Dormant status and zero benefit, confirm or Keep house. Active talents remain direct. kingdom9.js:79,102. Frame 27. Regression reproduced before fix. |
| C.34 | Changed | Story crest, available projects count and claim receipt. town.js:598. Frame 21. |
| C.35 | Changed | Active pair, repeat vs change, trust and collapsed milestones. people43.js:95. |
| C.36 | Changed | Pack then Ship with both costs, Unpack and focus restoration. city42.js:263,284. |
| C.37 | Changed | Inspection separated from order costs, trust forecast and ally action. realms5.js:260. Frame 22. |
| C.38 | Changed | Free formation preview, unknown defense, local Spy, distinct Start war and stale replay guard. realms5.js:287,325. Frames 23-24. |
| C.39 | Changed | Need markers, benefit, exact cost, goodwill and shortfall preview. realms5.js:269. Frame 25. |
| C.40 | Changed | Crises, singular turn, ruler duration and supply. living6.js:260, realms5.js:266. |
| C.41 | Changed | Collapsed upstream navigation, itinerary, destination, aid vs forced danger and cost. realms5.js:267, dominions7.js:655,730. Frame 29. |
| C.42 | Changed | Protected parties, duration, spy requirements and progress for chronicles. dominions7.js:717,730. |
| K-01 | Changed | Next companion action and leader pennant. bonds13.js:185,216 |
| K-02 | Changed | Timeline pairs outing and promise with separate skill. bonds13.js:192,209 |
| K-03 | Changed | Portrait, qualifying departure and return-ready status. travel.js:28, bonds13.js:118 |
| K-04 | Changed | Animated legal first hose segments, static reduced motion. bonds13.js:176, player15.css:92 |
| K-05 | Changed | Survey, bring home and build chain. works13.js:266 |
| K-06 | Changed | Secured plan separated from outstanding requirements. works13.js:266 |
| K-07 | Changed | Replace or keep an existing survey or watch. works13.js:108-130, watch13.js:55 |
| K-08 | Changed | Watch, duty, risk floor and reward. watch13.js:37-45 |
| H.01 | Changed | Protected Masterworks have no salvage control. Attempts at the action boundary also fail. web/hero.js:235,669,760 and tests/hero15-protection.cjs |
| H.02 | Changed | Starter and cosmetic helm use outlines. Empty slots identify the source and a plus signals available gear. web/hero.js:553-569,593 |
| H.03 | Changed | A blue bolt denotes stamina in stats, Arts and the battle meter. Embers retain their flame. web/hero15.js:4 and web/hero.js:629,710,788 |
| H.04 | Changed | Try-on, in-bag, compare and worn states stay distinct. A second equip cannot remove gear. web/atelier12.js:291 and web/hero.js:644-657,735 |
| H.05 | Changed | The active kit carries a check and weapon. The row shows filled arts, relics and runes with switch undo. web/hero15.js:5 and web/hero.js:769 |
| H.06 | Changed | Slot and all-gear names, search, favorites, crests and expandable supplies near the rack. web/hero.js:572,586-605 and web/gear4.js:296 |
| H.07 | Changed | Paths and Heirlooms list equipped choices and capacities above their tabs. Locked entries lead with effects and include source clues. web/campaign5.js:90-111 |
| H.08 | Changed | Weapon mastery shows trip marks, three starting pips, choices after rank-up and applicable awakening targets. web/shell9.js:39-48 |
| H.09 | Changed | Fitted families, owned families and partners appear before folded Discoveries. Risk requirements and lost pair mode are visible. web/combat42.js:106-126 |
| H.10 | Changed | Ready has an eligible count. Show locked recovers filtered matches without changing group or query. Misspellings get a different reset. web/hall.js:343,388 |
| H.11 | Changed | Selected recipe, facility, research and expandable shortages share one panel. A blocked action names the blocker. web/hall.js:283-310 and web/hero15.js:75 |
| H.12 | Changed | Yield labels, stepper, total output, independent bookmark and favorite controls. web/shell9.js:58 and web/economy10.js:148-154 |
| H.13 | Changed | Explicit brew actions and costs for workshop tonics. The city work covers workshop confirmation and local stock. web/hall.js:198-210 and city QA |
| H.14 | Changed | Shared upgrades, wearable equipment and materials are separate. The city work covers workshop labeling. web/hall.js:217-229 and city QA |
| H.15 | Changed | Slot and ownership filters preserve search. Foundry shows held ingots and shortages. web/hero15.js:16, web/hero.js:586 and web/hall.js:217-224 |
| H.16 | Changed | Modifier taps preview the affected item, kits, stat changes and price. Apply commits once. web/hero15.js:19-53 and web/hero.js:738-744 |
| H.17 | Changed | A special selection owns the purchase area. The normal action is blocked while open. The prior selection returns on close. web/hero15.js:84, web/hero15.css:33-39, web/hall.js:355 and tests/hero15-ui.cjs:28-47 |
| H.18 | Changed | Runes show both named sites and fitted sockets. District pieces show star, ownership and active pair separately. web/craft6.js:61-75 and web/wards7.js:233-247 |
| H.19 | Changed | Training shows XP and level points with paid and next rank. Talents show victory points and their earning rule. web/progress.js:15-23 and web/hero.js:690-696 |
| H.20 | Changed | Named schools, locks, highlighted prerequisites, active skills, effects and assigned slots. web/hero.js:683-703 and web/hero15.js:59 |
| H.21 | Changed | Numbered combat slots preview swaps, highlight changes and name the art being unequipped. web/hero.js:705-718 |
| H.22 | Changed | Retrain shows the actual refund count, all three kits, default actions and cost before confirmation. web/hero15.js:54 and tests/hero15-ui.cjs:64-68 |
| H.23 | Changed | Research links products by icon, output and workshop. Permanent health is distinct from income per victory. web/domain-ui.js:134-147 |
| H.24 | Changed | Two branches show side-by-side costs, effects, lock and shared merge. The acquired node flashes. web/hero15.js:97 and web/domain-ui.js:22-23 |
| H.25 | Changed | Fit is separate from recentering. Short phones collapse the school selector. Pinned nodes persist through Academy and standalone Research. web/domain-ui.js:18-23,47,76 and tests/hero15-ui.cjs:69-78 |
| H.26 | Changed | Vaults sits in the Academy header. Switching tabs clears both temporary controls. web/domain-ui.js:17 and web/hall.js:175 |
| WU01 | Changed | Royal spoils are marked On completion and show XP. Completed chapters replace this preview with Claim reward. web/guide.js:124 |
| WU02 | Changed | Royal progress counts goals. Individual incomplete tasks keep their own fraction. web/guide.js:91, web/jobs41.js:141 |
| WU03 | Changed | One primary and two explicitly counted secondary slots. Also track, Full, Unpin and Focus. Promoting a pin preserves the previous primary. Selecting an unrelated primary can replace it. web/jobs41.js:125 |
| WU04 | Changed | Current objective stays above new Stories, Projects and History shortcuts. Groups collapse independently. History opens the ledger directly. Every visible summary measured at least 44 px at 360x740. web/guide.js:124, web/world15.css:4 |
| WU05 | Changed | Immediate delivery shows held quantity before and after. Other rows specify This trip. web/jobs41.js:141 |
| WU06 | Changed | Separate Pale King button, regular Pack Leader goal, and regular-only versus matching order badges. web/world15.js:33, web/wayfinder11.js:97 |
| WU07 | Changed | New receipts store mission, trip XP, clear state and matched order success. At most three order IDs per entry, at most 32 entries. Old receipts show only known fields. web/wayfinder11.js:43 |
| WU08 | Changed | Same map tools in Realm, Wild lands and Frontiers. web/atlas.js:34 |
| WU09 | Changed | Distinct Fort and Wilds labels, locked previews show royal progress without departure. web/atlas.js:5,104 |
| WU10 | Changed | Overview de-emphasis, lowest danger tint, home direction at zoom, walk time and road/danger label in details. web/atlas.js:32,135,545 |
| WU11 | Changed | Finder cards label why a lead appeared. Town-only objectives mention optional travel. web/world15.js:11, web/wayfinder11.js:195 |
| WU12 | Changed | Starsteel, ore and insight in Finder show held amounts, purposes, guaranteed and overlapping goods. Common price strips use starsteel. web/wayfinder11.js:142,195, web/game.js:33 |
| WU13 | Changed | Finder marks missing versus owned keepsakes and Highkeep use, with a separate alternate hunt button. Leaf, tide drop and sun emblems fill when owned. Finder names the hunt bonus separately from first-clear XP. web/wayfinder11.js:149,219, web/atlas.js:120 |
| WU14 | Changed | At home and field headers. Available inn and pennant previews appear alongside the case when reading from Stories. web/wayfinder11.js:89,136,163 |
| WU15 | Changed | Credit warnings precede the tier selector and relabel the preparation action. Players can still elect the alternate run. web/atlas.js:132 |
| WU16 | Changed | Each selected danger shows a foe attack preview and ore. Minimum tier for tracked tasks has a separate marker. web/world15.js:3 |
| WU17 | Changed | Guaranteed goods grouped before the optional pennant preview. Jobs, stories and relic or season details expand separately. At 360x740 the optional bonus is visible without expansion in the tested repeat visit. More complex previews scroll vertically. web/atlas.js:125 |
| WU18 | Changed | Prepare trip precedes the separate Walk or Ride choice. web/atlas.js:138, web/travel.js:65 |
| WU19 | Changed | Horse artwork and mode-specific resume, route timing detail on pause. web/travel.js:27,74,115 |
| WU20 | Changed | Oath cancellation refunds 18 food until the first movement only. Verified before movement, after reload, after movement and on a normal trip. web/progress.js:95, web/travel.js:106 |
| WU21 | Changed | Each crossing compares time and exact HP or stock. A lethal shortcut shows its minimum requirement. web/travel.js:65 |
| WU22 | Changed | Case venue and title on evidence and destination cards. Hearth Inn has a quilt, the Red Inn a painted sign and Cedar mill a wheel. These illustrations recur in their dossiers or case notes, selection and resolution views. web/quests4.js:228, web/tales14.js:219 |
| WU23 | Changed | Two room totals, grouped clue slots, first clue emphasis and full-case count. web/quests4.js:239 |
| WU24 | Changed | Evidence is selectable with on-screen feedback. web/quests4.js:250 |
| WU25 | Changed | Compare, select, seal. Also applied to Orrek. Selecting a judgment alone changes no persistent verdict. web/quests4.js:263, web/guide.js:96 |
| WU26 | Changed | Row and column, ghost digit and undo. puzzles.js:111, player15.js:21 |
| WU27 | Changed | Renamed River investigations and identified evidence separately. See the city report for the Charter timeline. web/mysteries7.js:512 |
| WU28 | Changed | Wet path highlighting and inspect-clues wording. See the city report for the Charter timeline. web/mysteries7.js:214, web/story10.js:172 |
| WU29 | Changed | Map pin, clue count and any two plus safe return badge, prioritised below the destination. web/campaign9.js:174,221, web/atlas.js:134 |
| WU30 | Changed | Lantern task, return requirement, and paired ride times with rounding via routeInfo. Preview assumes both roads are charted. web/wayfinder11.js:112, web/world15.js:25 |
| WU31 | Changed | Venue and pennant routes distinguish story threads and permanent benefits. Inn sign and silver pennant artwork distinguish entries. The inn preview includes the parent story alongside the current stage. web/story11.js:66, web/tales14.js:219 |
| WU32 | Changed | Case resolution identifies the named Personal stories follow-up. web/quests4.js:236, web/stories5.js:196 |
| WU33 | Changed | Physical ring/post selection, valid destinations, undo and reset confirmation. web/stories5.js:188,228 |
| WU34 | Changed | Numbered scenes, cross affected-cell emphasis on pointer or focus. web/echo43.js:193,238 |
| WU35 | Changed | Surface count on activities and a separate star legend. web/fieldbook5.js:49 |
| WU36 | Changed | Regular boss, Pale King and oath previews distinguish travel from enemy HP, damage or elite modifiers. web/wayfinder11.js:97,154, web/progress.js:91 |
| WU37 | Changed | Provisions purchase appears only when eligible and under 18 food. web/progress.js:91 |
| WU38 | Changed | Bell trial previews show tier HP and damage growth, seven rooms and the one-trip condition. web/progress.js:26 |
| WU39 | Changed | Informational royal and keep gates, no false task-completion link. web/sagas.js:775 |
| WU40 | Changed | Sagas, Regions, Episodes separated from royal chapters. web/sagas.js:787 |
| WU41 | Changed | Single seal requirement and acceptable alternatives next to the next episode. web/sagas.js:795 |
| WU42 | Changed | All regions appear once, with the next gate. Locked regions show an inspectable prologue. web/sagas.js:817 |
| WU43 | Changed | Typed briefs, stage counts, benefit and prerequisite explanations. web/sagas.js:827,856 |
| WU44 | Changed | Story hook, victory goods and deferred restoration summary. web/sagas.js:856 |
| WU45 | Changed | Standard, Outdoors and Wager preview choices and one departure action, including HP, road, faction and replay terms. web/sagas.js:866 |
| WU46 | Changed | Previews for policy effects and final decision. No vote recorded on selection or departure. web/sagas.js:445,885 |
| WU47 | Changed | Recruit progress, portrait and next named errand in region and roster. web/sagas.js:762,783,901 |
| WU48 | Changed | Bench, compare and swap seats. Exchanging allies preserves bond progression. web/sagas.js:901,995 |
| WU49 | Changed | Current and projected leading faction, explicit tie order and final vote consequence. web/sagas.js:847 |
| WU50 | Changed | Story complete, optional epilogue and earned versus earnable permanent gifts. web/sagas.js:269,797 |
| F-01 | Changed | Pale King and ordinary pack hunt differentiated. guide.js:154-170 |
| F-02 | Check further | Wider supply targets. Overlap arbitration still needs device checks. player15.css:58 |
| F-03 | Check further | Health and tonic action separated. Objective still shares map view. game.js:449 |
| F-04 | Changed | Early frontier bounds, player focus, out-of-bounds tap rejection and saved zoom. charts.js:338-406 |
| F-05 | Changed | Find, enemy and loot symbols at zoom controls. Local trails fold. charts.js:330, expanse.js:294 |
| F-06 | Check further | Stamina in combat orders. Styles still under Pause. battle5.js:209 |
| F-07 | Check further | Optional Side job label. Post-by-post feedback needs field testing. field9.js:7 |
| F-08 | Changed | Preview attack and real healing at camp. guide.js:177 |
| F-09 | Changed | Separate run, gather, stop and scope. gather.js:4, hall.js:135 |
| F-10 | Changed | First target and chest policy separated. path42.js:13 |
| F-11 | Changed | Stop threshold, tonic and manual takeover. gather.js:10, path42.js:41 |
| F-12 | Changed | Practice star before engaging a boss. journey41.js:73 |
| F-13 | Check further | Impact and stamina feedback. Action-specific anticipation for Charge and Parry remains partial. battle5.js:209, hunt.js:202 |
| F-14 | Changed | Target marker, hit, miss, evasion and parry. game.js:211, hunt.js:188-202 |
| F-15 | Changed | Return on victory before optional cleanup. journey41.js:210 |
| F-16 | Changed | Pending objective, supplies retained and reset conditions. game.js:444 |
| F-17 | Changed | Defeat separates found, kept and recoverable at named destination. endings.js:27 |
| F-18 | Check further | Level and XP first. Delivered total can still fall below long side receipts. endings.js:29-49 |
| P-01 | Changed | Preview replacement and future effect. seasons5.js:227,265 |
| P-02 | Changed | Mosaic neighbor highlighting clipped at edges. player15.js:48-63 |
| P-03 | Changed | Boat, current and two-step steering footprint. seasons5.js:241 |
| P-04 | Changed | Separate Wait action and patrol warnings. seasons5.js:251 |
| P-05 | Changed | Entry, alternate exits, cargo and payout condition. expeditions6.js:179 |
| P-06 | Changed | Remaining cargo, shaft direction and rope consequences. expanse.js:260, expeditions6.js:218 |
| P-07 | Changed | Stage, rooms and current task separated. Terrain rule beside the objective, optional detour collapsed. web/sagas.js:940 |
| P-08 | Changed | Detour choice previews require a separate Choose button. Leaving camp closes the opportunity. web/sagas.js:928,965 |
| P-09 | Changed | Actual capped HP gain and resulting HP, plus sharpening duration. web/sagas.js:979 |
| L-01 | Changed | Gold, breakage and tonic outcomes. legends.js:117 |
| L-02 | Check further | Resistance changes the turn button to Release. The pick is still rigid. legends.js:215 |
| L-03 | Changed | Affected braziers preview on contact. player15.js:51 |
| L-04 | Changed | Adjacent versus ordered clues and sky symbols. puzzles.js:70 |
| L-05 | Changed | Row and column, ghost digit and undo. puzzles.js:111, player15.js:21 |
| V-01 | Changed | Clockwise and next face. player15.js:62 |
| V-02 | Changed | Linked mirror orientations. player15.js:62 |
| V-03 | Changed | Pair count and mismatch without hidden face spoilers. vaults.js:114,156 |
| V-04 | Changed | Affected cross using real turn rules. player15.js:62 |
| V-05 | Changed | Next ordinal and reset feedback. vaults.js:132,157 |
| V-06 | Changed | Channel stencils matching actual win condition. vaults.js:124 |
| V-07 | Changed | Replayable beat sequence and count. vaults.js:130 |
| V-08 | Changed | Inset space, slide direction and invalid move feedback. player15.js:71 |
| V-09 | Changed | Fixed queen, threatened cells and conflicts. player15.js:70 |
| V-10 | Changed | Only affected vanes preview their new direction. player15.js:62 |
| V-11 | Changed | Reflection visibility and corner marks. vaults.js:115, player15.css:41,87 |
| V-12 | Changed | Changed cells and cycle preview. player15.js:62 |
| V-13 | Changed | Coordinates, state and action labels across twelve boards. player15.js:26 |
| S-01 | Check further | Section headings and early shortcuts. Settings still requires vertical scrolling. game.js:284 |
| S-02 | Changed | Range and victory or defeat samples. game.js:288,509 |
| S-03 | Changed | Assist percentage before enabling it. game.js:287 |
| S-04 | Check further | Larger labels and accessibility controls. The preview omits some busy field controls. player15.css:55, game.js:290 |
| S-05 | Changed | Inert background, keyboard cycling and connected opener focus. player15.js:3 |
| S-06 | Check further | Guide uses real control names. Gesture illustrations remain limited. hall.js:129 |
| S-07 | Changed | Local diaries grouped under optional feedback. game.js:292, paths8.js:97 |
| S-08 | Check further | License index and transfer limitations. Public support address absent. game.js:297, guide.js:225 |
| S-09 | Changed | Separate export, blank import and clear. archive.js:110 |
| S-10 | Changed | Current versus incoming progress before replacement. archive.js:134 |
| S-11 | Changed | New game separated, backup offered before erase. game.js:294, archive.js:110 |
