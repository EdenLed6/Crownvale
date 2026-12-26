# Crownvale | Player requests, outstanding work and 200 unique hours

**Decision record against the private Android 13.0 build, version code 31.** The immediate priority is to understand why the Kingdom screen is crowded again. The new target is 200 hours of distinct active play within one connected kingdom. Both can be investigated with the game exactly as it is.

**Scope lock.** This document is the only change. Preserve every system, route, quest, building, reward, cost, unlock, save, control, label and navigation path. No trimming optional content, changing balance, imposing requirements, replacing the APK or shipping 14.0. No implicit approval for a redesign. A future proposal must show what stays accessible and how it would be verified. The former 60/120/200 tiers, arbitrary allocations of hours and suggestions to cut progression are withdrawn.

### How to read the record

1. [The immediate UX problem](#kingdom) gives two reproducible examples.
2. [Request register](#requests) groups the player's instructions by outcome, including corrections, complaints, process requirements and exclusions.
3. [The ten recommendations](#ten) separates evidence of implementation from the usability questions.
4. [Why features accumulated](#origin) distinguishes the player's brief, my solutions and work specifically tied to 320 hours.
5. [The proposed 14.0 list](#fourteen) traces old requests and new interpretations.
6. [The 200-hour standard](#measure) defines a fair count and counterexamples.
7. [Review plan](#plan) gives tests, decision rules and stopping conditions before any development.

This is a deduplicated reading of the available conversation through the latest clarification, cross-checked against design notes, historical reviews, shipped source and retained QA artifacts. Repeated requests increase priority. Approving a release authorizes its proposed implementation at that time. It does not establish that the underlying player problem was solved. Where an earlier answer is only referenced by an approval, its exact wording cannot be recovered from the approval. No reconstructed statement is presented as a verbatim quote.

**Evidence key**

- **Present** means there is identifiable support for the requested capability. A historical test covers its recorded version and sample.
- **Partial** means a concrete part is missing, inconsistent or narrower than requested.
- **Unverified** means the claim needs actual observation, a current retest or other evidence. This is distinct from finding an absent feature.
- **Open** means an unresolved issue, a deliverable still outstanding or a reported experience that remains a problem.
- **Deferred** means intentionally outside current scope. **Proposal** means a possible way forward, with no implementation authority.

<a id="kingdom"></a>
## 1. Why Kingdom feels crowded again

**The player's question is usually "What can I do with my town right now?" The first screen demands knowledge of how several editions of the game were organized.** A player who already understands these systems still has to search through competing controls. Adding explanations to each one would also consume the space needed to see buildings.

| Observed path in 13.0 | What a player has to infer | Evidence |
|---|---|---|
| Kingdom opens a panel called Upgrades. | Whether this is city management, buildings only, or the complete list of improvements. | [web/game.js:120](../web/game.js#L120), [web/hall.js:75](../web/hall.js#L75), [web/hall.js:93](../web/hall.js#L93) |
| Buildings, Districts and Professions share the view with Marches, Companions and Great works. The latter row is attached to the building list. | Which controls change a category, which open other activities, and where to find the same choice after switching category. | [web/kingdom9.js:159](../web/kingdom9.js#L159), [web/works13.js:95](../web/works13.js#L95), [13.0 Android screenshot](../qa/cv13-hall.png) |
| The building screen also carries objectives, upgrade availability, filters and status on individual sites. | Whether the highlighted goal helps this building, another project or an expedition. The cost is attention even when all targets fit. | [web/hall.js:78](../web/hall.js#L78), [web/hall.js:94](../web/hall.js#L94), [web/hall.js:93](../web/hall.js#L93) |
| Great works changes to Works with a tick when evidence is held. Night watch is reached inside Great works. | Whether a tick means materials obtained, ready to build, or already built. Whether a Watch is a construction job. | [web/works13.js:101](../web/works13.js#L101), [plans held](../qa/cv13-plans.png), [qa/Review-13.0.md:14](../qa/Review-13.0.md#L14) |
| The player can return with Hartwalk evidence while the hunt is unfinished. The exit warning concerns lost quest progress. The receipt can report both Unfinished and a project tick. | What was banked, what reset, which objective failed, and what can now be built. This is a valid mixed outcome with a communication problem. | [web/game.js:416](../web/game.js#L416), [web/game.js:272](../web/game.js#L272), [web/works13.js:208](../web/works13.js#L208), [exit](../qa/cv13-return.png), [receipt](../qa/cv13-receipt.png), [work](../qa/cv13-work.png) |

**Concrete diagnosis.** Three failures can look like "too many buttons". The destination name changes, unrelated tasks compete in the same place, and a tick carries more than one plausible meaning. This is a design diagnosis to test. The screenshot demonstrates the hierarchy. It cannot tell us how many people misread it. The player's repeated complaint is enough to keep this open.

**Preservation test for any later idea.** Give one returning player the same save before and after a paper prototype. Ask them to upgrade a specific workshop, explain its next benefit, find Kit, locate the next regional project and return to the same workshop. Test a different starting order with another player. A cleaner first impression that makes an existing action harder to recover fails. No additional hub, tutorial, preset, prescribed route or automatically opened screen is assumed.

<a id="requests"></a>
## 2. Player request register

**Update after 14.0.** The player now wants a meaningful opportunity cost for returning late. [C10 to C12](#return-incentives) update the earlier no-missed-rewards preference in P04. Keep offline play and the 200-hour active-play measure. The examples are open design requests, with no changes to the shipped build.

### 2.1 Identity, control and long-term play

| ID | Player's request or correction | Finding and next proof |
|---|---|---|
| P01 | A complete mobile 3D medieval kingdom RPG. Build a personal city, explore, bring back materials and equipment, make the kingdom stronger. Original story, interactions, visual identity, UI, UX, mechanics and audio. | **Present / quality open.** The city, hero and expedition loops exist. Demonstrate a new player discovering the complete loop unaided and seeing its result in the city. [qa/Review-2.0.md:11](../qa/Review-2.0.md#L11), [qa/Review-13.0.md:21](../qa/Review-13.0.md#L21) |
| P02 | Learn from the examples without copying characters, assets, worlds or presentation. Preserve a record of the creative direction and use it in criticism. | **Present / clearance open.** [docs/Design-2.2.md:5](../docs/Design-2.2.md#L5), [docs/Design-2.2.md:17](../docs/Design-2.2.md#L17), [comparison notes](Competitive-Research.md). Originality intent and publication rights require different evidence. |
| P03 | A connected campaign with handcrafted arcs and replayable expeditions that change the city. Story, personal decisions and consequences should carry across trips. | **Partial.** Frontier arcs, cases and built projects provide connections. The opening can bypass much of city development. Test whether a later decision depends on the particular city the player made. [qa/Review-2.0.md:14](../qa/Review-2.0.md#L14), [web/story11.js:3](../web/story11.js#L3), [qa/Review-13.0.md:28](../qa/Review-13.0.md#L28) |
| P04 | Active offline play, long weekends or weeks away. Originally no calendar gates or missed rewards. Previously a year at 45 to 60 minutes a day, roughly 320 hours. | **Updated after 14.0.** C10 to C12 allow missing a bonus or losing potential production during an absence. Offline play remains important. Test sleeping, clock changes, absence and resuming mid-objective. [web/watch13.js:19](../web/watch13.js#L19), [qa/Review-13.0.md:14](../qa/Review-13.0.md#L14) |
| P05 | Sustained curiosity, tension, achievement and a reason to return without exhausting repetition. Avoid reaching the midpoint, overflowing stocks or maximizing buildings during a short test. | **Open.** Measure reasons for returning, first ten minutes, improvement frequency and repeated actions. No completion-time or enjoyment guarantee follows from automated wins. [qa/Review-13.0.md:28](../qa/Review-13.0.md#L28), [qa/Review-13.0.md:38](../qa/Review-13.0.md#L38) |
| P06 | Let the designer make routine decisions, plan deeply, challenge the plan repeatedly, ask when intent is genuinely unclear, preserve everything built now. | **Current instruction.** This register supersedes any interpretation that a shorter target authorizes cuts or extra dependencies. Development requires a separate decision. |

**Creative references as player tests.** These are interpretations of the player's examples, not claims about the internal design of commercial games. D&D and Baldur's Gate suggest clues, choices, readable equipment and connected abilities. Age of Mythology, Age of Empires and Ikariam suggest a legible economy, defensible streets and visible growth. Skyrim and The Elder Scrolls suggest discovery, equipment identity and tactile locks. Last Day on Earth suggests a material reason to take risks. Isaac suggests progressive discovery with a later explicit objection to box-shaped repetition. The Sims suggests one coherent building workspace. MapleStory suggests immediate orientation at the top of the play area. Preserve the desired action even when the player later rejects a visual pattern.

### 2.2 City, buildings and economy

| ID | Player's request or correction | Finding and next proof |
|---|---|---|
| C01 | Separate normal city life from a clean, empty-looking edit surface. Keep placed structures, remove misleading scenery from the work area. Show actual buildings in the palette. | **Partial.** Historical build controls exist. Recheck preview against final model at every rotation and inspect occupied versus decorative tiles with edit mode on and off. [qa/Review-2.3.md:18](../qa/Review-2.3.md#L18), [docs/Design-2.2.md:5](../docs/Design-2.2.md#L5) |
| C02 | In one building workspace place, move, rotate, recolor, duplicate allowed buildings, lay paths and walls, add props and buy land. | **Present in parts.** Verify each operation without leaving the workspace, including insufficient funds, cancellation, a full plot and reload. [qa/Review-2.0.md:11](../qa/Review-2.0.md#L11), [qa/Review-2.3.md:18](../qa/Review-2.3.md#L18), [web/realm.js:3](../web/realm.js#L3) |
| C03 | Roads, walls, flags and gates should join sensibly. Gates should move. Paths and crossings must be usable. Remove the giant decorative bridge entirely. | **Partial / historical fix.** Preserve intentional playable crossings. Check joins at corners, gate opening, routing and demolition at plot edges. The removed prop and dungeon crossings are different objects. [qa/Review-2.3.md:19](../qa/Review-2.3.md#L19), [qa/Review-3.0.md:10](../qa/Review-3.0.md#L10), [qa/Review-13.0.md:23](../qa/Review-13.0.md#L23) |
| C04 | Finger pinch, zoom and free rotation in both city modes. Touch must select what is actually visible. | **Present / device retest.** Test pinch during placement, release one finger, drag at boundaries and reverse rotation. No ghost purchase or selection. [qa/Review-3.0.md:9](../qa/Review-3.0.md#L9) |
| C05 | Well over 15 buildings and at least ten upgrades per building. Upgrades should matter through tools, production, abilities and choices. | **Numeric threshold evidenced historically.** 36 plans and 11 upgrades per site, 396 funded transitions. **Depth partial.** Incremental ranks and shared specializations exist. For each rank name the changed decision or mark it incremental. [qa/Review-2.0.md:11](../qa/Review-2.0.md#L11), [qa/Review-2.0.md:12](../qa/Review-2.0.md#L12), [web/realm.js:37](../web/realm.js#L37) |
| C06 | See people moving and growth through animation as the city develops. The layout itself should matter. | **Partial.** Civic motion, links, service effects and project details exist. Compare the same camera and route across sparse, developed and crowded cities. Can a player identify what changed without opening a panel? [qa/Review-2.0.md:16](../qa/Review-2.0.md#L16), [qa/Review-11.0.md:23](../qa/Review-11.0.md#L23), [web/works13.js:278](../web/works13.js#L278) |
| C07 | Make each building's product, period, permanent benefit, capacity, dependency and next upgrade understandable. | **Partial.** Some show a five-minute batch. Test a producer, passive benefit, capped store, broken link and research lock. Ask what is gained and when before spending. [web/hall.js:82](../web/hall.js#L82), [web/hall.js:85](../web/hall.js#L85), [qa/Review-11.0.md:23](../qa/Review-11.0.md#L23) |
| C08 | More demanding upgrades, slower accumulation, important resources earned through difficult quests. Waiting alone should not buy success. | **Partial.** Resource gates, capped production and field rewards are documented. Compare idle, easy-repeat, difficult and varied routes from matched saves before proposing any price changes. [web/rules.js:90](../web/rules.js#L90), [web/rules.js:171](../web/rules.js#L171), [qa/Review-2.0.md:13](../qa/Review-2.0.md#L13) |
| C09 | A real progression game across buildings, crafting, equipment and research. QA must actually purchase, equip, study and observe effects. | **Partial.** Synthetic funding verifies mechanics. Demonstrate self-funded progress and a later expedition changed by each purchase. The current opening regression cannot prove this. [qa/Review-2.8.md:25](../qa/Review-2.8.md#L25), [qa/Review-13.0.md:28](../qa/Review-13.0.md#L28) |

<a id="return-incentives"></a>
### 2.2.1 Return incentives, storage and worker time

| ID | Player request | Status and acceptance check |
|---|---|---|
| C10 | Offer a daily gift that improves with consecutive daily visits. Missing a day should have a noticeable cost. | **Open.** Show today's gift, the next reward and what a missed day costs before the deadline. Decide whether a missed day resets the streak or drops it one tier. Test consecutive days, repeat visits on the same day, missed days and offline restarts. |
| C11 | Give each resource-producing building its own storage limit. Accumulate while away until full, then stop until collected. Example capacities are 30 or 50 units per building. | **Partial.** The five timed producer types currently cap at three five-minute batches, each worth the building level [web/rules.js:168](../web/rules.js#L168). Show stored / capacity and time to full. Test two identical buildings separately, a long absence and collection from just one. No overflow should be paid retroactively. |
| C12 | Make construction, upgrades and research take time. Set the base duration by building or study and target level. Assigning more workers to a job should shorten it. | **Open.** Preview worker count and completion time before committing. Verify that two workers beat one on the same job, no worker is double-booked, reassignment preserves completed work, and a job completes exactly once across closing and reopening the game. |

**Player's example timings.** A simple house takes 5 minutes, a basic level 1 building takes 10 minutes, and a level 5 building takes 3 hours. These are balancing examples. The reference crew size, speedup curve and research durations remain undecided.

**Confirmed offline requirement (C11 and C12).** Production continues up to each building's capacity. Construction, upgrades and research advance even when the game is fully closed and the device has no internet connection. Reopen in airplane mode before and after a deadline to verify the remaining time, completed jobs and released workers. Reopening again must never duplicate output or completion rewards.

**Design recommendation.** Limit losses to missed bonuses and production that could have been earned after storage filled. Keep banked resources, buildings and story progress safe. Leave expeditions available while workers are busy. Exclude passive waiting from the 200 unique hours.

### 2.3 Navigation, character and tools

| ID | Player's request or correction | Finding and next proof |
|---|---|---|
| U01 | Less reading, recognizable icons, short labels and motion. Every screen must make the active goal and available progress intelligible. Stop adding tactical preferences to simple interactions. | **Open.** A simplification pass happened in 9.1. Kingdom again competes with multiple progress systems. Ask players to predict an action before tapping. Count wrong turns, words needed and unintended changes. [qa/Review-9.1.md:13](../qa/Review-9.1.md#L13), [Kingdom evidence](#kingdom) |
| U02 | Independent screens. No surprising jumps. Closing a map overlay, using Android Back or dismissing a detail should preserve the map, selection and zoom. | **Partial.** Historical World fix. Check each nested overlay with Back and close, including cancel during a trip, and verify return to the invoking state. [qa/Review-2.3.md:17](../qa/Review-2.3.md#L17), [qa/Review-3.1.md:13](../qa/Review-3.1.md#L13) |
| U03 | Combine the oversized hero portrait and resource readout. Show more than the four basic resources. Retain playable space on phones. | **Present / coverage partial.** Two rows recorded for timber, stone, food, gold, starsteel, ore, ingots and insight. Check other inventories, long totals, landscape, font scaling and camera obstruction. [qa/Review-4.0.md:9](../qa/Review-4.0.md#L9) |
| U04 | Make rank, upgrade location, cost, prerequisites and actual payoff evident. Avoid adding another layer of explanation. | **Partial.** Building roles and comparisons exist. Have players distinguish role, hero level, weapon mastery and project rank by predicting an effect and any switching charge. [qa/Review-3.0.md:13](../qa/Review-3.0.md#L13), [qa/Review-9.0.md:9](../qa/Review-9.0.md#L9), [web/regalia13.js:3](../web/regalia13.js#L3) |
| U05 | Bag manages gear. Potions and specialist actions belong to their buildings. Later request for one Craft button showing everything creatable. | **Partial.** Interpret together as a catalog with workshop ownership and clear requirements. Central recipes include gear and tonic. Some modifications remain station-specific. Trace every recipe and service from discovery through payment, without requiring a Bag detour. [qa/Review-2.3.md:17](../qa/Review-2.3.md#L17), [qa/Review-3.1.md:15](../qa/Review-3.1.md#L15), [qa/Review-11.0.md:21](../qa/Review-11.0.md#L21) |
| U06 | A dedicated Research button and a connected, navigable network of meaningful schools. | **Present / understanding unverified.** Six schools and linked choices. Ask players to trace prerequisites and say how tomorrow's route changes before buying. [qa/Review-3.1.md:10](../qa/Review-3.1.md#L10), [qa/Review-11.0.md:22](../qa/Review-11.0.md#L22) |
| U07 | Equip real items by drag onto body or slot, with useful differences beyond identical HP bonuses. Show the same worn gear in portrait, hero and every visible context. | **Partial.** Drag, equipment identities, stats and previews exist. Compare equip, swap, wrong slot, tap fallback, reload, field, travel, mount, small portrait and ending for every family. Full visual parity remains unverified. [qa/Review-4.0.md:10](../qa/Review-4.0.md#L10), [web/hero.js:44](../web/hero.js#L44), [web/gear4.js:60](../web/gear4.js#L60) |
| U08 | Recognizable 3D bows, blades and armor in Craft and on the hero. Shape and behavior should make the item identifiable at phone size. | **Partial.** 45 weapons, 105 wearables, six weapon families, paired previews and later family motions. Related shapes can be subtle. Run a silhouette matching task with color hidden. [qa/Review-12.0.md:9](../qa/Review-12.0.md#L9), [web/atelier12.js:48](../web/atelier12.js#L48), [web/regalia13.js:55](../web/regalia13.js#L55) |
| U09 | Explain what Party does, which goal it affects and what a player gains by using it. | **Open.** Earlier household members and later personal stories coexist. Check whether players can name the active helper, predict the benefit and distinguish personal progress from the hunt. [web/companions6.js:4](../web/companions6.js#L4), [web/bonds13.js:98](../web/bonds13.js#L98), [qa/Review-4.0.md:12](../qa/Review-4.0.md#L12) |

### 2.4 World, maps, clues and quests

| ID | Player's request or correction | Finding and next proof |
|---|---|---|
| W01 | Distinct city and large world maps. Select a real place on continuous illustrated terrain by distance, risk, purpose and likely yield. Avoid isolated islands and instruction pages. | **Partial.** Continuous terrain and destination previews exist. Ask players to compare two destinations and explain why one advances their specific goal without opening a series of pages. [qa/Review-4.0.md:12](../qa/Review-4.0.md#L12), [web/wayfinder11.js:134](../web/wayfinder11.js#L134) |
| W02 | Close easy routes and remote dangerous ones. Animate the actual character departing across the map with travel time. Preserve the chosen hybrid of discovery and faster revisits. | **Present in parts.** Travel uses the 3D terrain and route rather than free steering during the journey. Check departure continuity, walking, horse, revisit benefit, interruption and arrival. [qa/Review-2.3.md:11](../qa/Review-2.3.md#L11), [docs/Design-2.2.md:5](../docs/Design-2.2.md#L5), [qa/Review-11.0.md:25](../qa/Review-11.0.md#L25) |
| W03 | Dark forests, open terrain with limited vision, varied interiors, corridors, stairs and progressive discovery. End the small square-room and floating-island feel. | **Partial.** Irregular spaces exist alongside linked areas. Check branching, sightlines, navigation and viable approaches with names and surface colors hidden. [qa/Review-4.0.md:13](../qa/Review-4.0.md#L13), [qa/Review-4.1.md:14](../qa/Review-4.1.md#L14), [web/sites41.js:91](../web/sites41.js#L91) |
| W04 | At least 20 distinct map styles, variable risk, unpredictable search and combat, unique loot per place. | **Count present / distinct play partial.** Twenty terrain profiles and named relics, with shared tasks and rewards. Give each region a blind test for its navigation rule, threat and reason to revisit. [web/expanse.js:3](../web/expanse.js#L3), [qa/Review-2.3.md:12](../qa/Review-2.3.md#L12), [qa/Review-2.3.md:14](../qa/Review-2.3.md#L14) |
| W05 | At least 50 different enemies per map, appropriate to region and difficulty. | **Literal depth unmet.** The cited roster provides five base enemies with ten forms each and two wardens per region. Shared bodies and patterns make variant count an inadequate measure. Audit behavior, counterplay and silhouette separately. [web/bestiary.js:4](../web/bestiary.js#L4), [qa/Review-2.3.md:13](../qa/Review-2.3.md#L13) |
| W06 | No room spoilers, brown question-mark tiles or advance labels revealing hidden doors. Discover visually. | **Historical correction.** 2.3 still described question marks. 3.0 changed exploration to open arches. Check old and new route types before and after reveal and reload. [qa/Review-2.3.md:15](../qa/Review-2.3.md#L15), [qa/Review-3.0.md:11](../qa/Review-3.0.md#L11) |
| W07 | Indoor loot should fit its source. No growing forest pickups in a castle. Distinct bakery, alchemist, inn, quarry and workshop spaces. | **Partial.** Salvage, local props and special supplies exist. Inspect source, model, label and payout together in every interior, including repeat visits. [qa/Review-3.0.md:12](../qa/Review-3.0.md#L12), [web/sites41.js:66](../web/sites41.js#L66), [qa/Review-4.1.md:14](../qa/Review-4.1.md#L14) |
| W08 | A better adventure chart and top minimap. The red control only acts in context, including fighting, gathering or following tracks. | **Historical correction.** Check orientation, stale markers, visibility, hit targets at corners and no accidental map or return on an empty action. [qa/Review-3.2.md:9](../qa/Review-3.2.md#L9), [qa/Review-3.2.md:17](../qa/Review-3.2.md#L17) |
| W09 | Clearly distinguish iron, ore, steel, costs, possible drops and guaranteed rewards. Make the difference between trip types and the reason to go obvious. | **Partial.** Find and predicted yields exist. Check forecast versus inventory after first clear, lower difficulty, repeat, retreat and death. Ask the player before leaving what they expect to earn. [web/wayfinder11.js:18](../web/wayfinder11.js#L18), [web/wayfinder11.js:190](../web/wayfinder11.js#L190), [qa/Review-11.0.md:20](../qa/Review-11.0.md#L20) |
| Q01 | A separate illustrated quest journal that leaves the solution to the player. Later requests for stronger hints, tracking and a visible indication of the correct journey. | **Partial.** Preserve the distinction between a clue, an eligible route marker and revealing a solution. Check that selecting a clue changes no screen, starts no trip and shows enough to make a choice. [qa/Review-2.2.md:20](../qa/Review-2.2.md#L20), [qa/Review-3.1.md:12](../qa/Review-3.1.md#L12), [web/quests4.js:62](../web/quests4.js#L62) |
| Q02 | Tracking a goal then clearing four unrelated dungeons should never feel like lost progress. State the objective, qualifying target, risk, credit, XP and extras. | **Open clarity issue.** Compare Pale King to a near-match, then test simultaneous hunt and project. Ask the player to predict advancement and explain a zero. [qa/Review-4.0.md:11](../qa/Review-4.0.md#L11), [qa/Review-11.0.md:17](../qa/Review-11.0.md#L17), [receipt](../qa/cv13-receipt.png) |
| Q03 | Break huge same-place quest chains into short choices. Take several in parallel, switch focus and progress through varied places. | **Partial.** One focus plus two additional orders and permanent seals exist. The older four verbs can still repeat. Audit which activities can truly progress together and whether changing focus loses anything. [qa/Review-4.1.md:13](../qa/Review-4.1.md#L13), [docs/Design-4.3.md:3](../docs/Design-4.3.md#L3), [web/watch13.js:38](../web/watch13.js#L38) |
| Q04 | Investigate people and places, for example an inn, clues and a child missing from bed. Resolve mysteries by inference with lasting effects. | **Partial.** There are authored investigations, a missing child story and local cases. The exact playable sequence of entering an inn, following witnesses and rescuing the child needs an end-to-end trace. Twenty incidents share five recurring rules. [qa/Review-4.0.md:14](../qa/Review-4.0.md#L14), [web/campaign9.js:5](../web/campaign9.js#L5), [web/campaign9.js:271](../web/campaign9.js#L271), [qa/Review-11.0.md:24](../qa/Review-11.0.md#L24) |
| Q05 | Complex animated puzzles with minimal words and clear stakes. Replace opaque diamond games and random chest rolls with a tactile lock at several difficulties. | **Partial.** Boards, purpose cues, hints and lock control exist. Test whether first-time players infer goal, cost and failure, including Auto's tradeoff for basic chest loot. [qa/Review-2.0.md:16](../qa/Review-2.0.md#L16), [qa/Review-2.3.md:16](../qa/Review-2.3.md#L16), [qa/Review-3.2.md:12](../qa/Review-3.2.md#L12), [qa/Review-4.1.md:10](../qa/Review-4.1.md#L10) |

### 2.5 Combat, movement and endings

| ID | Player's request or correction | Finding and next proof |
|---|---|---|
| F01 | Fix the Pale King wolf trip where the shadow moved without the hero, and gray flicker and lag especially on horseback. | **Historical fix / handset recurrence unverified.** Replay the exact hunt on foot and mounted. Capture body, shadow, camera and timing together across background and resume. [qa/Review-2.9.md:7](../qa/Review-2.9.md#L7), [qa/Review-2.9.md:42](../qa/Review-2.9.md#L42) |
| F02 | Auto should gather, navigate obstacles and doors, fight, resume after combat, loot chests and avoid walking endlessly into walls. | **Partial.** A route sample recorded five safe stops. Bosses and puzzles can require control. Test narrow corners, lost targets, interruption and recovery. A safe stop is different from successful completion. [qa/Review-4.1.md:9](../qa/Review-4.1.md#L9), [qa/Review-9.1.md:11](../qa/Review-9.1.md#L11) |
| F03 | Auto must take damage and allow defeat. Avoid unnecessary preference and tactics setup. Preserve achievement through meaningful intervention. | **Bug reproduced and corrected historically.** Recorded 108 to 94 to 80 HP and matched hit tests. Recheck manual, Auto, Assist, interruption, explicit dodge and a lethal hit from identical states. [qa/Review-9.1.md:9](../qa/Review-9.1.md#L9), [qa/Review-11.0.md:18](../qa/Review-11.0.md#L18) |
| F04 | Enemies should challenge the player. Bosses should require more than attacking and have identifiable objectives and reactions. | **Partial.** Boss-specific counters, danger cues and a manual handoff exist. Test whether a player changes their response on the second encounter and explains why. [qa/Review-4.1.md:11](../qa/Review-4.1.md#L11), [qa/Review-11.0.md:19](../qa/Review-11.0.md#L19) |
| F05 | When a site is fully explored and looted, show Return Home. Permit a deliberate earlier return. | **Present with conditions.** The documented check includes the objective, exploration, supplies and chests. Optional secrets are excluded. Test a missed chest, last pickup via Auto, cleared site with failed hunt and final reload. [qa/Review-4.1.md:12](../qa/Review-4.1.md#L12) |
| F06 | Meaningful death, recovery, success and music. Fanfare should correspond to completing the stated quest. | **Partial.** Ending cues and recovery exist. Test objective only, side objective only, full clear, defeat, escape, mute and overlapping goals. A completed project and a failed hunt need distinguishable feedback. [qa/Review-3.0.md:14](../qa/Review-3.0.md#L14), [qa/Review-3.0.md:16](../qa/Review-3.0.md#L16), [qa/Review-13.0.md:49](../qa/Review-13.0.md#L49) |

### 2.6 Verification, ownership and distribution

| ID | Player's request or correction | Finding and next proof |
|---|---|---|
| R01 | Audit movement, every map, screen, button, function and unexpected transition personally. Address the 198 functions and 670 uncovered lines explicitly. | **Historical follow-ups recorded.** 2.6 addressed 198 entries. 2.7 reports manual review of 12,544 source lines and 670 traceable rows. That coverage cannot be carried over to all subsequent code. A 13.0 line-by-line audit remains unverified. [qa/Review-2.6.md:50](../qa/Review-2.6.md#L50), [qa/Review-2.7.md:9](../qa/Review-2.7.md#L9), [qa/Review-2.7.md:11](../qa/Review-2.7.md#L11) |
| R02 | Plan first, criticize in rounds, use parallel work and appropriate tools, fix regressions, manually play like a real player and verify the actual deliverable. | **Partial.** 13.0 records two packaged rounds and 200 final checks, emulator touch and update testing. The player's own phone tests across releases count. Separate those from emulator use, scripts and independent first-time testing. [qa/Review-13.0.md:19](../qa/Review-13.0.md#L19), [qa/Review-13.0.md:40](../qa/Review-13.0.md#L40), [qa/Review-13.0.md:47](../qa/Review-13.0.md#L47) |
| R03 | Smooth performance including riding, walking, city growth, menus, fights and long sessions. High-quality sound, music, mix and feedback. | **Partial.** 180 cycles and software-rendered frame samples exist. One trace logged 20 gaps over 100 ms with menus open and one in a dungeon. These may include intermittent modal rendering. Audio signal checks cover 16 clips. Measure physical input-to-display, sustained heat, interruptions and listening separately. [qa/Review-13.0.md:49](../qa/Review-13.0.md#L49), [qa/Review-13.0.md:50](../qa/Review-13.0.md#L50) |
| R04 | Installable private Android APK, practical download and update path, working saves. The early installer complaint was subsequently reported resolved. | **Present for 13.0.** Existing APK and ZIP, upgrade with the same signer and mid-trip restore recorded. Preserve backup, export, restore, package identity and signer in future releases. Do not uninstall a live save as a troubleshooting step. [qa/Review-13.0.md:3](../qa/Review-13.0.md#L3), [qa/Review-13.0.md:21](../qa/Review-13.0.md#L21), [qa/Review-13.0.md:23](../qa/Review-13.0.md#L23) |
| R05 | Professional store readiness. Google Play first, plus iOS readiness. | **Open.** A private build, unsigned bundle check and iOS assets exist. Publisher identity, listing, declarations, release signing, hardware verification, native iOS build and submission are separate milestones. [qa/Review-13.0.md:51](../qa/Review-13.0.md#L51), [docs/Rights-12.0.md:19](../docs/Rights-12.0.md#L19) |
| R06 | Research copyright, international data protection and security. Use original or cleared materials. | **Partial.** Prior work flagged title clearance, asset provenance, contacts, territories, ages and physical data checks. The earlier unverified weather recording was replaced in 13.0. Do not reopen that exact finding or infer clearance for all assets. This records existing release holds, without making a fresh legal assessment. [docs/Rights-12.0.md:13](../docs/Rights-12.0.md#L13), [docs/Rights-12.0.md:15](../docs/Rights-12.0.md#L15), [qa/Review-13.0.md:57](../qa/Review-13.0.md#L57) |
| R07 | Registration, personal account access and continuity of one's own kingdom. Keep offline guest play. | **Open for live users.** Local protocol and conflict/restore tests exist. A deployed sign-in service, production recovery, deletion, sync, access separation, operational ownership and network review remain separate. [docs/Accounts-12.0.md:5](../docs/Accounts-12.0.md#L5), [docs/Security-12.0.md:22](../docs/Security-12.0.md#L22), [qa/Review-13.0.md:52](../qa/Review-13.0.md#L52) |
| R08 | Consider profitability, then explicitly defer monetization. | **Deferred by the player.** Keep the [business research](Business-12.0.md) separate. No payment, advertising, scarcity or retention monetization is part of the 200-hour decision. [qa/Review-13.0.md:59](../qa/Review-13.0.md#L59) |
| R09 | Research comparable mobile games and motivation. Produce ten actionable recommendations as a Markdown prompt, implement and audit the gaps. | **Documented / outcomes partial.** [Implementation prompt](Crownvale-10.0-Implementation-Prompt.md) and the following reconciliation. Avoid treating time spent, compulsory returns or difficulty alone as evidence of enjoyment. |

<a id="ten"></a>
## 3. The ten earlier recommendations still have acceptance tests

These are the ten workstreams from the earlier research prompt. The right column carries forward the unresolved player test from 11.0 and applies it to 13.0. A pass for one mechanic does not close its whole row.

| # | Delivered evidence | What would close the remaining question |
|---|---|---|
| 01 | [Controls and small layouts](../qa/Review-11.0.md#L16) | Repeat critical gestures 30 times per test layout, both hands, including cutouts, enlarged text, rotation, canceled drag and touch takeover. Record unintended spends and lost inputs. |
| 02 | [Trip objective and result](../qa/Review-11.0.md#L17) | At least 8 of 10 uncoached players predict eligible progress and explain a mixed return correctly. Include Hartwalk with an unfinished hunt. |
| 03 | [Auto, danger stops and damage](../qa/Review-11.0.md#L18) | Test incoming damage, cancel, manual takeover, boss handoff and intentional stops. Distinguish blocked navigation from a clearly explained pause. |
| 04 | [Learnable danger](../qa/Review-11.0.md#L19) | Players identify the cue, choose a counter on the next attempt and know what death cost. Test sound, vibration, muted play and reduced motion. |
| 05 | [Purposeful gathering](../qa/Review-11.0.md#L20) | Compare forecast with inventory on ten live samples per tested category. Record special conditions, repeat, retreat, defeat and a capped store. |
| 06 | [Craft and station eligibility](../qa/Review-11.0.md#L21) | Ten returning players try to find a recipe and explain its requirement within 20 seconds. Confirm the last ingredient is charged once only, including cancel and stale orders. |
| 07 | [Research forks](../qa/Review-11.0.md#L22) | Predict both routes before payment and use the purchased alternative. Compare against a save where no branch is purchased. |
| 08 | [City design and visible payoff](../qa/Review-11.0.md#L23) | Diagnose zero output unaided. Restore the road or supply and point out what visibly and economically changed. |
| 09 | [Place-based investigations](../qa/Review-11.0.md#L24) | Recognize an earlier verdict from the place itself on return. Separate scenery, service availability and a new playable consequence. |
| 10 | [Campaign variety](../qa/Review-11.0.md#L25) | Identify a different strategy, consequence or inference in a later trip. Explain voluntary repeats independently of the unique-hour count. |

<a id="origin"></a>
## 4. What I added in pursuit of 320 hours

**The player asked for depth first.** A year of play was originally a description of ambition. The later 320-hour number gave me a planning horizon. I increasingly used additional progress tracks and combinations as proxies for variety. That was my design choice. The conversation does not establish a unique motive for every change.

### A. Direct requests that would still exist without the number

City ownership, more than 15 structures, at least ten upgrades per building, meaningful prices, hard-earned materials, exploration, investigations, tactile puzzles, varied enemies and places, equipment, visible growth, offline progression and clear controls all have specific player requests. So do a living world in broad terms, a linked campaign, optional replay that changes the city, repeated QA and later account research. None should be described as excess caused by a number.

### B. Evidence specifically tied to the time target

| Historical evidence | What was created or measured | What it actually establishes |
|---|---|---|
| [qa/Review-2.0.md:22](../qa/Review-2.0.md#L22), [qa/Review-2.1.md:41](../qa/Review-2.1.md#L41), [qa/Review-2.1.md:47](../qa/Review-2.1.md#L47) | Annual progression models and estimates per stage. A modeled builder needed a median 159 extra funding runs. First-completion supplies were added. | The model revealed an economic problem and a reason to reduce repeat funding. Its assumptions cannot tell us how long a human finds the game interesting. |
| [qa/Review-2.8.md:16](../qa/Review-2.8.md#L16), [qa/Review-2.8.md:22](../qa/Review-2.8.md#L22), [qa/Review-2.8.md:23](../qa/Review-2.8.md#L23) | A 320-hour movement and combat stress simulation. First clears reached 816 at 21.05 simulated hours. At 320 there were still 816, plus 48,364 repeat wins. | An old route could keep running and saving. It supplied puzzle solutions and omitted ordinary player decisions. Neither 21.05 nor 320 measures today's unique content. |
| [docs/Design-4.3.md:3](../docs/Design-4.3.md#L3), [docs/Design-5.0.md:13](../docs/Design-5.0.md#L13) | A critique of 336 field orders based on four verbs, then 365 sessions, eight eras, milestone hypotheses and observation diaries. | The schedules are planning tools. They do not require players to wait for dates. |
| [docs/Design-6.0.md:15](../docs/Design-6.0.md#L15), [docs/Design-7.0.md:20](../docs/Design-7.0.md#L20), [docs/Design-8.0.md:21](../docs/Design-8.0.md#L21), [docs/Design-9.0.md:13](../docs/Design-9.0.md#L13) | Recurring plans to compare play styles and find points where new decisions stop appearing. | Useful questions survive. The old schedule is historical context, with no quota carried into the new measure. |
| [qa/Review-13.0.md:30](../qa/Review-13.0.md#L30), [qa/Review-13.0.md:36](../qa/Review-13.0.md#L36) | Three simulated Watch selection policies produced 365, 365 and 349 distinct combinations in 365 successes each. | Six duties, five conditions and 20 regions recombine. Generated states, staged project checks, companion transitions and synthetic wins are engineering evidence. They earn zero measured human minutes. |

### C. My proposed solutions to longevity, approved in version plans

These are likely influenced by the long-play brief. The **specific form, number and packaging** are my choices unless a player request above says otherwise. Later approvals matter. I cannot attribute the entire feature to the 320-hour target alone.

| Layer | Player need it was meant to serve | What I added and the cost to check |
|---|---|---|
| 2.x to 4.3 | A substantial campaign and freedom from one huge quest | Frontier chapters, recurring contracts, seals, city projects, linked-region goals and alternate activities. Multiple kinds of progress can advance separately. [qa/Review-2.0.md:14](../qa/Review-2.0.md#L14), [qa/Review-4.1.md:13](../qa/Review-4.1.md#L13), [qa/Review-4.2.md:11](../qa/Review-4.2.md#L11), [docs/Design-4.3.md:3](../docs/Design-4.3.md#L3) |
| 5.0 and 6.0 | A world that remembers, people worth caring about, changing locations | Callings, seasons, three courts, border actions, the original Household, settlement shafts and runes. The relationship between courts, personal stories and an expedition became harder to infer. [qa/Review-5.0.md:9](../qa/Review-5.0.md#L9), [qa/Review-5.0.md:13](../qa/Review-5.0.md#L13), [qa/Review-6.0.md:9](../qa/Review-6.0.md#L9), [qa/Review-6.0.md:12](../qa/Review-6.0.md#L12) |
| 7.0 and 8.0 | Later strategic decisions beyond larger numbers | Wards, masterworks, Stolen River, styles, sea, paths, heirs, illustrated chapters and contract types. Selecting tactics had an explicit usability cost for this player. [qa/Review-7.0.md:9](../qa/Review-7.0.md#L9), [qa/Review-7.0.md:12](../qa/Review-7.0.md#L12), [qa/Review-8.0.md:9](../qa/Review-8.0.md#L9), [qa/Review-8.0.md:12](../qa/Review-8.0.md#L12) |
| 9.0 to 11.0 | Better clarity and reasons to revisit | Stock views, weapon growth, Kingdom tabs, recommendations, local cases, school pairs and connected lamp challenges. Some answer direct UX requests. More concurrent goals make credit harder to interpret. [qa/Review-9.0.md:9](../qa/Review-9.0.md#L9), [qa/Review-9.0.md:11](../qa/Review-9.0.md#L11), [qa/Review-11.0.md:22](../qa/Review-11.0.md#L22), [qa/Review-11.0.md:25](../qa/Review-11.0.md#L25) |
| 12.0 | Recognizable equipment and responsible release preparation | Model previews, rights review and offline account prototype trace directly to the player's equipment and publishing requests. **No basis to label these hour padding.** [qa/Review-12.0.md:9](../qa/Review-12.0.md#L9), [docs/Accounts-12.0.md:5](../docs/Accounts-12.0.md#L5) |
| 13.0 Great works | Expeditions visibly develop the city | 20 sites with three ranks each and shared district powers. Site, risk, evidence, building, research and construction can be separate conditions. The number 60 counts stages. [web/works13.js:3](../web/works13.js#L3), [web/works13.js:27](../web/works13.js#L27), [web/works13.js:72](../web/works13.js#L72), [web/works13.js:278](../web/works13.js#L278) |
| 13.0 Companions | Character relationships and consequences | Kit, Ona and Tern already existed. A six-stage personal arc for each, leadership and effects add another way to encounter the same people. Check whether players can relate the two histories. [web/companions6.js:4](../web/companions6.js#L4), [web/bonds13.js:4](../web/bonds13.js#L4), [web/bonds13.js:98](../web/bonds13.js#L98), [web/bonds13.js:118](../web/bonds13.js#L118) |
| 13.0 Marches | A living political world | Six towns, treaties, specialization, trade, pressure and peace on top of earlier border politics. The older council was already playable. Check that a player can predict which decision affects which territory. [qa/Review-5.0.md:13](../qa/Review-5.0.md#L13), [web/living6.js:260](../web/living6.js#L260), [web/council13.js:20](../web/council13.js#L20), [web/council13.js:63](../web/council13.js#L63) |
| 13.0 Night watch and awakenings | Voluntary late play and mastery | Rotating work with competing focus, plus nine late weapons tied to family practice. A new tactical response can count. A new combination or rank alone earns no unique minutes. [web/watch13.js:3](../web/watch13.js#L3), [web/watch13.js:19](../web/watch13.js#L19), [web/regalia13.js:3](../web/regalia13.js#L3) |

**Three conclusions after challenging this interpretation.** First, the quantity of options may be valuable to a player who enjoys city planning. A navigation failure does not justify deleting them. Second, a short opening could be intentional. In a scripted route, chapter 10 was reached at 328.4 seconds with three upgrades, zero research and no mastered buildings. That establishes a bypass in the opening only. It does not measure a human campaign or justify forcing upgrades [qa/Review-13.0.md:28](../qa/Review-13.0.md#L28). Third, a player can enjoy a familiar hunt repeatedly. That pleasure matters even when the repeat contributes zero unique minutes.

<a id="fourteen"></a>
## 5. Reclassifying the 14.0 proposal

The earlier proposal mixed unfinished requests with new solutions. This crosswalk is a review of that proposal, not a backlog approved for implementation.

| Earlier proposal | Origin and existing overlap | What is genuinely outstanding |
|---|---|---|
| 1. Autonomous rulers and a living world | **Earlier outcome, proposed extension.** P03, W04. Courts, seasonal consequences, Marches and treaties already exist. An attack check is tied to every third eligible turn until peace [web/council13.js:54](../web/council13.js#L54). | Can the player see a cause, anticipate danger and observe a consequence without reading an extra report? Independent ruler simulation is a design option. Never punish time away. |
| 2. Armies, formations, sieges and defending the city | **Mixed.** C03 and F04 ask for meaningful walls and challenge. Border pressure and siege contracts exist [qa/Review-6.0.md:9](../qa/Review-6.0.md#L9), [qa/Review-8.0.md:12](../qa/Review-8.0.md#L12). | Direct army command and a battle on the player's exact street layout have not been established. These are extensions I suggested. First test whether existing defenses visibly affect a decision. |
| 3. Walkable settlements, conversations, recruits and mysteries | **Earlier request plus extension.** Q04 and U09. Inns, local cases and companions already exist [web/sites41.js:67](../web/sites41.js#L67), [web/story11.js:3](../web/story11.js#L3), [web/bonds13.js:4](../web/bonds13.js#L4). | Follow one chain from meeting a person to using a clue, making a decision and seeing a later consequence. A universal recruitment system was my extrapolation. |
| 4. Tie chapters to kingdom development | **Earlier goal, proposed mechanism.** P03, C09. Projects have local prerequisites while the opening can bypass development [web/works13.js:72](../web/works13.js#L72), [qa/Review-13.0.md:28](../qa/Review-13.0.md#L28). | Demonstrate a player choosing an upgrade because it changes the next expedition. Mandatory chapter locks are an unapproved mechanism that could undermine freedom. |
| 5. Handcrafted connected spaces | **Earlier request.** W01 to W07. Stairs, procedural changes, local rooms and terrain profiles are already present [qa/Review-4.0.md:13](../qa/Review-4.0.md#L13), [qa/Review-4.1.md:14](../qa/Review-4.1.md#L14). | Show distinctive spatial reasoning across locations. A new visual skin, room angle or prop alone cannot close this. |
| 6. Simplify the entire interface | **Repeated unresolved request.** U01 to U09 and Q01 to Q03. It predates the expansion. | First priority. Test terminology, competing goals, return state, discoverability and mixed feedback on the unchanged build. Preserve access to everything. |
| 7. Rebalance progression at checkpoints | **Earlier pacing concern, proposed intervention.** P05, C08 and C09. Past models addressed funding [qa/Review-2.1.md:41](../qa/Review-2.1.md#L41). | Find actual plateaus and runaway resources across play styles. Do not adjust prices, health or duration from a simulated completion time. |
| 8. Art, animation and visible equipment | **Earlier request.** C06, U08 and F01. Equipment variants and family poses exist [qa/Review-12.0.md:10](../qa/Review-12.0.md#L10), [web/regalia13.js:55](../web/regalia13.js#L55). | Can players recognize the item, notice the changed city and read threats in motion on a small phone? |
| 9. Bosses, enemies and Auto | **Earlier request.** W05, F02 to F04. Counters and corrected damage have evidence [qa/Review-9.1.md:9](../qa/Review-9.1.md#L9), [qa/Review-11.0.md:19](../qa/Review-11.0.md#L19). | Distinct counterplay, manual takeover, no unexplained stalls, credible difficulty and fair consequences across map families remain live tests. |
| 10. Full regression, QA and package | **Repeated delivery requirement.** R01 to R05. Version 13.0 is a private tested baseline [qa/Review-13.0.md:46](../qa/Review-13.0.md#L46). | Recheck changed areas in a future candidate, then actual devices and upgrade paths. There is no candidate or new APK in this work. |

<a id="measure"></a>
## 6. New success criterion | 200 unique active hours

**Proposed operational definition.** A player can experience at least 12,000 non-overlapping minutes of distinct active play in one continuous offline kingdom, including chosen side stories and city design. Count what the player actually experiences on that route. Keep the existing amount of playable content open-ended. The target is a standard for evidence, without a timer, a finish gate or a change to the campaign.

### What qualifies

A unit begins when the player encounters meaningfully new information, a constraint or an opportunity. It ends when the novel decision, discovery or challenge is resolved, abandoned or becomes routine. Include the active observation, reasoning, creative work and execution needed for that unit. Split long trips whenever they become familiar or introduce another new problem.

To qualify, record a concrete answer to at least one of these questions and a comparison with the closest earlier experience.

1. **Discovery.** What new story fact, relationship or spatial clue changed what the player understood or could infer?
2. **Decision.** Which viable alternative, opportunity cost or consequence was materially different?
3. **Mastery.** What action, timing, counter or route did the player need to learn or combine differently?
4. **Creation.** What new design problem did the player solve in the kingdom, and what visibly or functionally changed?

A change of name, color, quantity, reward tier, enemy health or seed alone fails the test. Include a previously used mechanic when the new context genuinely changes the solution or meaning. Reading a new consequential letter can qualify. Looking for a button or rereading an unclear instruction cannot.

| Situation | Credit | Keep separate |
|---|---|---|
| Hunt, Hartwalk and Kit share one journey | Credit a new clue or choice, a new traversal problem and a newly consequential return once each, with no overlapping seconds. | Three progress meters do not triple the trip. Walking an already known road, Auto cleanup and hunting for the right panel get no credit. |
| A bakery and a quarry both offer a pickup | A new supply constraint changes what to recover or how to exit. A unique clue changes the mystery. | A different loot label with identical collection and consequence. |
| A familiar boss appears in fog | A genuinely different way to read or evade the attack. | A longer health bar, identical retries, unattended combat or a familiar solution applied again. |
| A city district loses its supply | Understanding a new dependency and redesigning the street or economy. Record creative layout time separately. | Repainting the same block, duplicating a standard route, waiting for production or repeatedly paying the same upgrade. |
| A verdict closes a route | The observed choice, later discovery and different response. | The unseen alternative ending, a second save or hypothetical branches. |
| An old hunt is still fun | Only a demonstrable new tactic, discovery or decision. | Record happy replay separately. Enjoyment of familiar play is a positive result in its own right. |

**Accounting.** Give every interval one primary time category and any number of descriptive tags. Use active unique, enjoyable familiar, compulsory repetition, retry, navigation friction, passive travel, idle or uncertain. Mark novel portions of retries separately. Merge overlaps before summing. Exclude idle from active time. Report uncertain intervals separately until reviewed. Do not add concurrent objectives, all players' minutes or mutually exclusive routes to reach the target.

**Illustrative example only.** In a 50-minute session, 11 minutes of new clues, 8 of new boss counterplay and 9 of a first district redesign give 28 unique minutes. Another 10 of favorite hunts, 5 of familiar supply runs, 4 of menu confusion and 3 of passive travel give no additional unique time. An enjoyable 50-minute session can still reveal a navigation problem.

**Scale.** At 45 to 60 minutes per sitting, 200 unique hours require at least 200 to 267 sessions if every minute qualifies. Across the earlier 365-session reference that averages 32.9 unique minutes per session. Across 320 total hours it would mean 62.5% unique time. These are conversions, not a daily quota, pacing requirement, completion cap or proposed 37.5% reduction in the game.

**Current answer.** The 13.0 total is unknown. There is no defensible remaining-hours estimate. The new definition is stricter about repeats than the old duration goal. It could prove harder to meet. A single documented route can establish possibility. Broad claims about typical players need independent routes, including those who quit or prefer building, exploration and Auto.

<a id="plan"></a>
## 7. Deep review plan without changing the baseline

### Round 1. Reproduce the player's friction first

Use private copies of existing saves or separate test profiles. Keep the original save and device untouched. Compare fresh, returning, developed and late kingdoms. Use the current build with no additional instructions, tutorials, telemetry or prompts inside the game. Record observations externally with permission. A moderator states the goal, then stays silent until the player finishes or asks for help.

| Task given to the player | Watch for | Success evidence |
|---|---|---|
| "Improve this workshop and tell me what I will get." | Kingdom versus Upgrades, hidden requirements, passive versus timed output. | Correct cost, effect, timing and first intended action. No unrelated destination or accidental purchase. |
| "I need a tonic and a better bow. Where would you look?" | Bag versus Craft versus station. Does the model communicate the change? | Identify both recipes, station and missing supply. Equip by touch, verify appearance and actual benefit. |
| "Choose a study that will change this expedition." | Buying based on color or rank and being surprised by the result. | Explain the choice before spending. Demonstrate the new action or route. |
| "Find a trip that will advance the wolf hunt." | Four plausible but unrelated dungeons, confusion between resources and rewards. | Predict credit, locate a qualifying trip without a revealed solution and return to the same map after closing a detail. |
| "Can you bring home evidence even if the hunt is unfinished?" | Confusing partial credit, lost proof, project tick and victory music. | Predict what survives, return, reload, find the proof and use it. Repeat with defeat and a full victory. |
| "Show me who is helping and what happens in the border towns after this trip." | Confusing Household, Companions, councils, Marches and project goals. | Name the actual helper effect, current stake, expected change and how to see it after returning. |
| "Redesign this street, then go back to the building you started with." | Gesture collisions, hidden gates, mistaken purchases, context loss. | Reconnect supply, observe traffic, retain choices, verify orientation and costs after reload. |
| "Continue where you left off." | After an interruption or voluntary break, can the player remember the current goal? | Resume the correct objective and state what changed without relying on an external guide. |

**Proposed acceptance thresholds for a future study.** Use ten fresh players and ten returning players for the first comprehension pass, reporting each group separately. Vary task order to avoid teaching answers. Aim for at least 8 of 10 in each group predicting the objective and return correctly, and at least 8 of 10 returning players finding and explaining a recipe in 20 seconds. Track first correct tap, time, detours, accidental navigation, request for help and confidence per task. Zero unintended irreversible purchases, lost saves or duplicated payouts in the tested sample. These are proposed criteria, not observed results or statistical guarantees.

### Round 2. Challenge the diagnosis before designing UI

- **Crowding versus labeling.** Compare the current screenshot to paper variants changing only hierarchy or only the names. Preserve every action. Ask where a player would look before they tap. If changing a label alone solves the task, a structural rewrite lacks justification.
- **Discoverability versus independence.** Test locating Craft, finding a building service and returning from World. A quick path that starts a trip, solves a clue or throws the player into a different menu fails the autonomy requirement.
- **Depth versus duplication.** Give the same player a border decision, companion decision and project. Ask what changes on the next outing. Separate real dependencies from systems that only award parallel ticks.
- **Brevity versus meaning.** Compare an icon alone with an icon and a short stable label. Check color-independent recognition and enlarged text. Avoid a blanket word-count target.
- **Agency versus pacing.** Compare a veteran's direct path with a builder's voluntary detours. Fast progress can be intentional. Document why each chose the route before deciding that either is broken.

Keep a paper concept only if comprehension improves without losing any previously reachable action, increasing unintended spending or making high-frequency actions harder. No concept is applied to the game under this plan.

### Round 3. Inventory the actual content before assigning hours

1. Enumerate playable locations, authored cases, chapter steps, companion branches, regional projects, Watch conditions, enemy families, weapons, research forks and building milestones. Record the available versions of each system and the dependencies between them.
2. For each, record the player verb, information available, spatial constraint, meaningful alternative, new skill, consequence, closest prior example and what persists on a later visit. Group equivalent experiences even if their labels differ.
3. Keep a separate visual audit for the 20 regions and enemy variants. Compare silhouettes, route geometry, counterplay and local rewards with labels hidden. Record a variant and a genuinely new experience in separate columns.
4. Trace a feasible single-save route through mutually compatible content. Include one manual explorer, one builder, one combat-oriented and one Auto-heavy route as separate comparisons. Do not add their totals together.
5. Challenge the inventory twice. First remove duplicate time claims while retaining every in-game feature. Then restore any genuine new consequence overlooked because it reused a mechanic. Keep unresolved intervals uncredited.

**Recording format for future observations**

| Session and save | Interval | Task and prior equivalent | What changed for this player | Evidence | Primary category | Seconds credited | Confidence |
|---|---|---|---|---|---|---|---|
| Example only, same kingdom | 08:00 to 10:00 | Revisit a known site | New witness contradicts the previous account and changes the player's destination | Player explanation and observed route choice | Active unique, discovery | 120 | Illustrative |
| Same example | 10:00 to 12:00 | Already learned route | Familiar Auto collection during two tracked jobs | No intervention or new decision | Familiar repetition | 0 | Illustrative |

Keep real names, private recovery codes and personal account material out of the observation log. An external diary is sufficient. The study requires no network dependency or change to offline saves.

### Round 4. Measure long-term play and look for failure early

Use total active hours as observation points, then report unique minutes independently. Continue past 200 active hours when measurement requires it and the player wants to continue. No scheduled attendance, rewards or penalties.

| Observation point | Main question | Evidence to retain |
|---|---|---|
| First 10 minutes and first session | Does the player understand the loop and choose a worthwhile next action? | Stocks, purchases, voluntary next goal, one confusion and recovery. |
| 5 and 10 active hours | Do areas change the solution, and do crafted items or research influence a trip? | Two contrasted routes and an actual consequence in the city. |
| 25 and 50 | Does development create a new decision or another payment for the same solution? | Upgrade sequence, repeated verbs, unmet materials, unaided resume and reasons for repeats. |
| 100 and 150 | Which earlier choice still matters? Can the player predict outcomes without learning another menu? | Returning area, changed relationship or service, new response and ten-session repetition trend. |
| 200 and beyond | How much unique time is evidenced on this same save? Would the player choose to continue? | Cumulative verified and uncertain minutes, voluntary replay, grind, friction, stop reasons and remaining reachable content. |

Independently review a sample of at least one in five recorded sessions, plus disputed categories. Keep both judgments and the reason for resolving the difference. Report per-route totals, spread, time to first repeated solution, long runs with no new decision, and the most recent voluntary reason to return. Record departures and boredom directly. A player who never returns is relevant evidence. Never extrapolate a short session's novelty rate across the rest of the game.

### Round 5. Technical and release checks for any later candidate

- Preserve a recoverable copy, signer and upgrade path. Exercise fresh install on a test device, update over a previous version, mid-trip resume, low-memory restart, offline cold start, export, cancellation, restore and conflict handling. Confirm balances, gear, locations, tracked goals and banked proof.
- Pair manual and Auto routes across risk tiers. Trace touch, damage, pauses, loss, recovery, reward and save state. Include the Pale King, horse travel, narrow gates, canceled lock input, late cities and overlapping objectives.
- On physical low-, mid- and higher-capability Android devices, record sustained frame times, memory trend, heat, input delay and gray artifacts through a 45 to 60 minute session. Separate idle modal frames from delayed input. Listen on speaker and headphones, mute and resume, interrupt audio and check result cues.
- For a reproducible bug, record starting state and failing case before any future fix. Verify the targeted regression, affected suite and final packaged build. Keep remaining risks and tested versions explicit. Never use passing scripts as a substitute for real-world play.
- Public release, title clearance, production accounts and security review have their own gates in R05 to R07. Monetization remains deferred. These tasks receive zero gameplay-hour credit.

### Decision order

1. **First resolve the evidence gap on Kingdom, trip choice and return feedback.** The oldest recurring usability requests stay visible even when there is a newer feature to discuss.
2. **Then quantify actual variety.** If the primary issue is time spent searching menus, classify it as friction. If it is repeated solutions despite different art, name the missing decision. If players voluntarily replay, protect what they enjoy.
3. **Only then propose a bounded change for review.** A proposal must name the original request ID, observed failure, options considered, player-visible benefit, preserved paths and regression test. New systems must show why existing ones cannot deliver the outcome.
4. **Keep two independent conclusions.** One is whether people enjoy and understand their kingdom. The other is whether a route has 12,000 verified distinct minutes. Either can succeed while the other remains open.

### Baseline verification for this record

The read-only check below matched the existing 13.0 release against the archived logs, device and package records, 174 web assets and weather digest. The 200 checks are recorded test results. This audit did not rerun the entire suite, play a new handset session or change the game.

~~~powershell
node tools/release13.cjs 'D:\CrownvaleQA-Android\temp\qa13\final13\web'
Get-FileHash .\Crownvale-13.0.apk -Algorithm SHA256
~~~

The verifier reported PASS for 200 checks and logs. SHA256 `4122724373626374026822BB921C0E8127EE2E18C6EB05C66B5200910BA43BFE`.
