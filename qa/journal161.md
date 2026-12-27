# Crownvale 16.1 | Quest journal

## Player flow

- Open Journal to see the current goal. Use **Available** to find tasks and inspect future unlocks under Locked. Track switches the primary quest. Also track adds a secondary marker. Tap a blue row to focus it. The x removes its marker. Previously accepted quests continue in **In progress**. [Visible and background goals](../web/jobs41.js#L84-L161)
- **Completed** shows earned chapters, saga milestones, solved side quests, defense records, field orders and recent expedition results. Records are derived from the kingdom, without granting additional rewards. [Journal view](../web/journal161.js#L43-L106)
- Progress on a field order still requires its specified activity in a single eligible expedition. A legend hunt cannot count as ordinary Briarwood. A matching search in another province cannot be accepted a second time while the first remains outstanding. Deliveries still require an explicit payment. [Eligibility](../web/jobs41.js#L31-L83) · [Credit](../web/quests4.js#L41-L61)

## Regression evidence

Using Chrome with mobile touch emulation, Playwright and the source checkout:

| Command | Result |
| --- | --- |
| `node tests/journal161.cjs` | Initially failed with 0 of 3 tabs. Later checks caught unreadable three-pin rows and duplicate background searches. Passed the final journal, persistence, payment and 12 viewport checks. |
| `node tests/jobs41.cjs` | Four simultaneous visible goals, reload, invalid saves, 96 chapters with simulated deliveries, 336 orders and 72 board layouts passed. The prior two-pin ceiling assertion now exercises the third pin and rejects a fourth. |
| `node tests/guide31.cjs` | Tracking, reload, map routes and 33 layouts passed. |
| `node tests/world15-stories.cjs` | Existing story and history controls and touch sizes passed. |
| `node tests/city151.cjs` | Existing reward replay protection and chapter dismissal passed. |
| `node tests/fieldguide4.cjs` | Correct and unrelated expedition markers passed. |
| `node tests/inquiries4.cjs` | Three investigations, six scenes, 18 clues and reload passed. |
| `node tests/wayfinder11.cjs` | Destination, objective and camera checks passed. |

Set SHOTS161 to an existing folder to capture six journal states. The source checks use fixture states for chapter gates and combat and run in browser emulation. They do not measure comprehension, completion time or physical phone performance.
