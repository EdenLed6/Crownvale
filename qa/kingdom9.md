# Crownvale 9.0 | Kingdom review

## How to play

- In Upgrades, Buildings shows the next gate or missing material and five-minute production on each site. Inspect for both models, stock and cost, capacity, effects and level progress. See web/hall.js:50-94.
- Districts shows the city from above. Tap an outer trade badge to preview a land price. A lock means unpurchased. The center contains actual houses and the seven-tile proximity radius for the selected workshop. Nearby homes improve output. See web/kingdom9.js:129-166 and web/wards7.js:29-43,104-146.
- Professions tracks marks left to rank up and the current bonus. Switching remains free. See web/paths8.js:60-76.
- Build keeps a visible scroll guide. Discard restores the original city immediately. Restore recovers the edits until the HUD is redrawn. See web/town.js:38-46,438-446,553 and web/kingdom9.js:168-199.

## Optional settlements

Found a trade, keep it supplied for three expeditions to earn a star, then open Settlements. The first offers cover all five trades. Spend one crate on a single voyage. Cargo waits through defeat. A successful expedition advances a house by one or two growth points, trading off 24 versus 16 XP. At twelve growth choose a successor. Each of the three settlements has two heirs with different home trade requirements and rewards. Keep that starred trade operating for the bonus on each win. Subsequent houses vary the requested pair of trades. See web/kingdom9.js:3-95 and web/wards7.js:63-92.

## Review and corrections

1. A distant workshop masked a valid local production bonus. The new regression failed on that case before the proximity search changed. A narrow landscape card clipped another control. The first carousel frame also left the rightmost plan blank. Constrained the card widths by viewport, excluded estates and prioritized visible models at the scrolled edge.
2. The initial district design detached nine identical buttons from a small map. Replaced it with aligned, labeled trade pins directly on the geography. A locked cargo option originally looked ready. Port selection now prefers a possible shipment. A malformed cargo index within the ordinary numeric range passed import validation. The new regression reproduced that issue and passed after checking the exact offer. Successor bonuses now depend on stable named trades, independent of the next rotating shipment.

## Verification

PowerShell environment for local Playwright runs

```powershell
$env:TEMP=$env:TMP='D:/CrownvaleQA-Android/temp'
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'
node tests/kingdom9.cjs --shots
```

Passed touch navigation, expansion preview, send and heir selection across reloads, editor recovery, duplicate and invalid actions, death and save checks. Checked tab layout at 320x480, 360x740, 390x844, 430x932 and 740x360. The 360-voyage simulation produced 43 successions with staged districts and replenished cargo. It exercises state transitions. It cannot establish natural pacing, economic balance or human enjoyment over 320 hours.

Affected suites that passed during iteration, run as `node tests/<name>.cjs`

- wards7, paths8, linked-year7. The last checked 1,095 save validations over three linked histories.
- menus25, city27, town26, editor22, editor23, camera30, build24, city25. Both previously failing build24 and city25 passed after the targeted carousel fixes.

Chrome mobile emulation only for this module. APK-level checks belong to the release report. The three trading settlements are illustrated economic partners. They share a voyage mechanic with rotating requirements and visible growth, without their own navigable city editors. Remaining design risk is that repeated optimized trading routes may become routine.

## Phone evidence

[Buildings](kingdom9-sites.png) | [Districts](kingdom9-ward.png) | [Professions](kingdom9-trades.png) | [First voyage](kingdom9-charter.png) | [Heir](kingdom9-heir.png) | [Build](kingdom9-build.png)
