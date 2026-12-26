# Frontier cases | 9.0

## What changes on a phone

- The atlas leaves town chores in the journal. A followed case has a map marker and a local clue in the preview. There is no travel button in the case book. See web/atlas.js lines 41 and 114, web/guide.js lines 97-103 and web/campaign9.js lines 172-257.
- Twenty cases share the existing twenty regions. Each has a witness at a named settlement and two field leads. Two pieces of evidence open a ruling. The player can gather all three before choosing. Each verdict awards 60 XP and 2 insight once, charts a post on a linked frontier and adds a resource payment on future victories there. See web/campaign9.js lines 1-108 and 122-168, web/atlas.js line 138 and web/mysteries7.js line 105.
- After a ruling, optional courier work favors regions outside the six latest wins and avoids the three latest completed courier tasks. A fixed bookmark stays put. The eight task types reuse existing gameplay. See web/campaign9.js lines 108-146.

## Verification

Run from the project root in PowerShell with Node, Chrome and Playwright available.

```powershell
$env:TEMP=$env:TMP='D:/CrownvaleQA-Android/temp'
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'
node tests/campaign9.cjs --shots
'atlas4','guide31','map31','jobs41','mysteries7','atlas7','bonds8','world23','expeditions6','routes43','linked-year7','nav41' | ForEach-Object { node ("tests/"+$_+".cjs") }
```

- All 12 adjacent scripts exited 0 in a parallel run. The targeted campaign script passed again after final contrast and receipt changes.
- 60 alternate verdicts across 20 cases passed simulated evidence, invalid state, premature choice, defeat, save round trip, duplicate payout and all linked post checks. Each partner expedition used the actual map generator.
- 1,000 simulated postgame courier wins covered all 20 regions, all eight tasks and 159 of 160 region/task combinations. The first scheduler repeated a task by turn eight. The revised history check caught no repeats inside the tested windows.
- Chrome touch checks covered tracking, interview, ruling, courier, reload and horizontal overflow at 320x480, 360x780, 430x840 and 740x360. The test places the hero at the inn and supplies field evidence. It does not walk the route. The first review caught the town task replacing travel guidance. The second caught dark-on-dark ruling labels and omitted interview credit in the receipt. Each has a regression assertion.
- [Journal](trace9-journal.png) | [Atlas](trace9-atlas.png) | [Preview](trace9-preview.png) | [Witness](trace9-inn.png) | [Decision](trace9-ruling.png)

These are finite story branches and repeatable tasks. The illustrated rooms share a visual template. The test measures variety and state integrity. It cannot establish 320 hours of player enjoyment, route difficulty or device performance.
