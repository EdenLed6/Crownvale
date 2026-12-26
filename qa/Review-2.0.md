# Crownvale 2.0 | Private Android release review

**Ready for private playtesting. Public release remains on hold.** The Android test build is version 2.0, code 5, signed with the project's existing test identity. No external submission or account changes were made.

[Interactive review of all 63 previous findings](../Crownvale-2.0-Review.html) · [Test output](verification20.log) · [Release and Apple checklist](../docs/RELEASE.md)

## What a player can do

| Player request | Implementation and evidence |
| --- | --- |
| Build a personal medieval kingdom in 3D | 36 building plans, 12 levels from a newly built site through 11 upgrades, 8 districts, color, orientation, relocation, removal of duplicates, 7 decoration types, connected roads. The paid-upgrade test supplies ample materials and validates 396 transitions and a 100-building save. web/realm.js:1-23, web/town.js:59-150, verification20.log:15 |
| Give upgrades mechanical value | Workers, morale, coverage by defensive structures, adjacent granaries and windmills, specialized sites, refining, equipment and research. Each of 6 schools has 20 discoveries. Many ranks add incremental bonuses. Specialization milestones share the merchant and sentry paths across buildings. web/realm.js:24-153, web/domain-ui.js:4-95 |
| Seek out valuable resources | Combat and expedition progress yield steel, insight, ore, patterns and embers. Ingots are needed beyond level 5. Village production has a three-batch limit. Finishing a public work opens a playable logistics map. All 48 maps were solved under minimum starting stats. web/rules.js:56-95, web/marches.js:2-79, verification20.log:17 |
| Explore changing terrain with fog | Twelve field locations, a growing map, climate-dependent routes and limited sight. The extra wilderness journeys share some mechanics. The frontier graph test covers 10,000 distinct layouts of 8 to 24 rooms. web/wild.js:16-131, web/sagas.js:352-551, verification20.log:18,41-42 |
| Meaningful story and choices | The original ten missions introduce the game. Twelve frontier arcs add 96 chapters, 96 companion stories, 48 challenges, 48 city projects, 120 contract sites with 4 variants each and 4 endings. There are ten recurring objective types. Story and encounters reuse systems. web/sagas.js:4-345, verification20.log:19,44 |
| Hero depth and dangerous enemies | 150 gear patterns, 8 slots, 3 loadouts, gems, enchantment, salvage, 90 talents, 14 arts, 6 weapon families, 36 enemies, 18 elite variants and 12 finale bosses. web/hero.js:4-413, verification20.log:20,28-36,45 |
| Minimal puzzle text and animation | Twelve additional board types, legal hints, undo, restart, saved moves and first-solve rewards. 10,000 seeded boards tested. Some share tile transformations. Town construction, mobile figures, weapon effects and puzzle feedback include motion. web/vaults.js:1-144, web/civic.js:21-72, verification20.log:16,39-40,43 |
| Mobile usability and controls | Five main destinations, current objectives, cost comparisons, filtered plans, searchable equipment, navigation history, visual feedback and reduced motion support. Physical reach, complete screen-reader access and non-English localization are open. tests/layout.cjs, tests/hero-ui.cjs, tests/realm-ui.cjs |
| Return without losing progress | Offline single-player, no account or calendar gate. Save validation, rolling local backups and a preview before replacing the kingdom. Export a private text code from Settings before changing phones. web/archive.js:1-66, tests/dominion.cjs |
| Original audio and store preparation | Existing cues remain. The generated Sound track could not be transferred into the workspace. Additional soundtrack, regional ambience and separate music mixing remain incomplete. Store assets are drafts. See store20.log, store/LISTING.md and docs/RELEASE.md. |

## Measuring the target of a year

**320 active hours are unverified.** At 365 sessions this is 52.6 minutes a day. Time away from the game is excluded. There is no timer preventing a faster finish.

- The 1,000 economic profiles are deterministic simulations in five strategies with different spending, quest order and territory decisions. The fixture begins after the prologue with an established level-three town. It assumes successful adventures and ten legacy trial stars. All reach chapter 96, Highkeep 12 and 120 discoveries. It does not measure actual session time or failure tolerance. See tests/year.cjs and verification20.log:21-27.
- Fastest modeled route requires 672 victories over 1,054 stages. A builder buying aggressive upgrades used a median 159 extra funding replays. Most other routes needed zero or two. This is the main risk for a player who wants to maximize every site immediately.
- If city decisions take 20% of the target hours, each stage needs about 12.2 to 14.6 minutes on average across the profiles. There is no evidence yet that players will spend that long. This is the required pace, not a forecast.
- The combat rehearsal used the actual attack, damage, movement and defensive rules. It substituted ideal navigation, supplied puzzle solutions and staged city builds. It logged 4,851 fights and 60,042 simulated fighting seconds, about 16.7 hours. Holding Strike alone lost every regional finale. See tests/hero-balance.cjs:1-87. This is combat time only.
- The prologue test drives the offline mobile UI from a fresh save. The saga navigation test substitutes combat victories and puzzle solutions. The touch test plays one frontier chapter with veteran gear. These are different tests and cannot be added together to estimate total hours.

## Engagement and remaining release work

Offer both short-term mastery and longer goals. A vault grants three insight on its first solution, immediately useful for research. Saving a road charter creates a durable economic benefit. Players can change their build, revisit a region and take optional risks. The design borrows the general motivation principles of [choice and competence](https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/) and uses [balance measurements](https://www.gdcvault.com/play/1025731) alongside player feedback. No penalty for missing a day.

For the first human study, invite new players, strategy veterans and action players. Observe an unguided first session, then collect voluntary feedback after days 7 and 30. Record the first upgrade, first gear change, first discovery, confusion, failed attempts, longest repetitive segment, reason for stopping and what players want to return to. Compare progression by active hours. Investigate a bottleneck before increasing rewards. Investigate boredom before increasing costs. No players were recruited or contacted in this build.

## Offline Android acceptance

- On an Android 16 virtual phone with airplane mode enabled, `adb install -r release/android/Crownvale.apk` updated 1.3 code 4 to 2.0 code 5. The [old town](v20-before.png) and [updated town](v20-update.png) show chapter 2, level 2, the green garden, 65 timber, 54 stone, 55 food and 35 coins.
- Assigned a forester, solved [Star Trail](v20-solved.png), claimed three insight and bought [Seed Bank](v20-tech-bought.png) for one insight and three coins. After a force-stop and cold launch, [the worker](v20-worker.png), [two insight and the discovery](v20-restored.png) and [32 coins](v20-restart.png) remained.
- The software emulator showed 248 janky frames out of 265, median 89 ms in a short sample during concurrent browser QA. This is a performance risk. Test real lower-end and current phones for sustained frame pacing and temperature. No physical device, Play Console, 7-day or 30-day user study or iOS binary was verified.


## Evidence for the delivered build

- APK SHA-256 is `31E328EF250E181CE05F512D10D0285E45663F8F50C831DBA9D0FBA139AD3155`. The same binary was installed on the Android emulator. It requests no Android permissions. The bundle is unsigned.
- `./verify.ps1` completed. The offline royal prologue route took 257.9 seconds with 39 dodge taps. The player made three building upgrades, forged a rank-two sword, equipped one earned item and bought one discovery. See verification20.log:85-86 and tests/mobile.cjs:227-237. This fast opening remains a pacing risk.
- `node tests/capital20.cjs` staged a later [capital and chapter 81](Empire.png) with 37 structures of 36 types, 341 decorations and 78 discoveries. This fixture verifies visuals and reloads, not earned progression. See [research, puzzles and logistics](Crownvale-2.0.png) for the touch flow.
- `node tests/review20.cjs` checked the interactive review at 360 pixels. It lists 38 implemented findings, 21 review items and four gates including the separate iOS milestone.

