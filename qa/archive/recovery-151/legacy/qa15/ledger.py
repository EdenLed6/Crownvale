from upload import *
import csv
rows={}
for part in ('city','hero','world'):
 for line in (root/f'qa/{part}15.md').read_text(encoding='utf-8-sig').splitlines():
  if re.match(r'^\| (?:C\.|H\.|WU|P-)\d\d ',line):
   cells=[s.strip() for s in line.strip('|').split('|')]
   rows[cells[0]]=' '.join(cells[1:])
def put(k,block):
 for i,item in enumerate(block.strip().splitlines(),1):rows[f'{k}-{i:02}']=item.strip()
put('A',"""
Sawmill on Build, bookmark on Journal with no forced navigation. game.js:116, guide.js:91
Different building, upgrade and defense entries. game.js:120, works13.js:95
Tapped resource highlighted with source, quantity and use. player15.js:92, quests4.js:20
Chest badge, next output when empty and gain markers. city15.js:3-28
Roof pin and wider nameplate. Center is still a reticle. player15.js:75, player15.css:58
Final cost at placement and reward in Journal. town.js:565, guide.js:148
Chapter receipt and next ribbon separated. The receipt is transient. endings.js:50, guide.js:91
New marker after unlock, dismissed on first view. player15.js:77-90
""")
put('D',"""
Border towns shield and unlock chapter. works13.js:95
Direct selected-town defense above Trade, Town and Pact. council13.js:236
Forecast selects threatened town. Defense names the actual target. council13.js:191, siege14.js:109
Active versus stored raid reserves. siege14.js:105-115
Give and Get with both stocks before and after. council13.js:212
Claim cost, missing seals, Highkeep or resource at order. council13.js:196-217
Trust, envoy, remaining orders and alliance benefits. council13.js:223
Rank progression and required proof road. council13.js:218
Recent road and seal status on enrolled journeys. travel.js:24
Home plan, three sectors, linked gates and placement feedback. siege14.js:20-48,117-128
Wall segments and lane coverage. siege14.js:142
Current and next waves and unit art. siege14.js:128-150
Numbered adjacent swaps and Hold preview before Resolve. siege14.js:147,206
Resulting formation, per-lane damage and remaining wall. siege14.js:137-151
Saved wave, named resume and withdrawal. siege14.js:109,186
Final lane losses, practice and remaining blocks. siege14.js:178-198
Short landscape board splits troops and resolution. player15.css:16-33
""")
put('K',"""
Next companion action and leader pennant. bonds13.js:185,216
Timeline pairs outing and promise with separate skill. bonds13.js:192,209
Portrait, qualifying departure and return-ready status. travel.js:28, bonds13.js:118
Animated legal first hose segments, static reduced motion. bonds13.js:176, player15.css:92
Survey, bring home and build chain. works13.js:266
Secured plan separated from outstanding requirements. works13.js:266
Replace or keep an existing survey or watch. works13.js:108-130, watch13.js:55
Watch, duty, risk floor and reward. watch13.js:37-45
""")
put('F',"""
Pale King and ordinary pack hunt differentiated. guide.js:154-170
Wider supply targets. Overlap arbitration still needs device checks. player15.css:58
Health and tonic action separated. Objective still shares map view. game.js:449
Early frontier bounds, player focus, out-of-bounds tap rejection and saved zoom. charts.js:338-406
Find, enemy and loot symbols at zoom controls. Local trails fold. charts.js:330, expanse.js:294
Stamina in combat orders. Styles still under Pause. battle5.js:209
Optional Side job label. Post-by-post feedback needs field testing. field9.js:7
Preview attack and real healing at camp. guide.js:177
Separate run, gather, stop and scope. gather.js:4, hall.js:135
First target and chest policy separated. path42.js:13
Stop threshold, tonic and manual takeover. gather.js:10, path42.js:41
Practice star before engaging a boss. journey41.js:73
Impact and stamina feedback. Action-specific anticipation for Charge and Parry remains partial. battle5.js:209, hunt.js:202
Target marker, hit, miss, evasion and parry. game.js:211, hunt.js:188-202
Return on victory before optional cleanup. journey41.js:210
Pending objective, supplies retained and reset conditions. game.js:444
Defeat separates found, kept and recoverable at named destination. endings.js:27
Level and XP first. Delivered total can still fall below long side receipts. endings.js:29-49
""")
put('P',"""
Preview replacement and future effect. seasons5.js:227,265
Mosaic neighbor highlighting clipped at edges. player15.js:48-63
Boat, current and two-step steering footprint. seasons5.js:241
Separate Wait action and patrol warnings. seasons5.js:251
Entry, alternate exits, cargo and payout condition. expeditions6.js:179
Remaining cargo, shaft direction and rope consequences. expanse.js:260, expeditions6.js:218
""")
put('L',"""
Gold, breakage and tonic outcomes. legends.js:117
Resistance changes the turn button to Release. The pick is still rigid. legends.js:215
Affected braziers preview on contact. player15.js:51
Adjacent versus ordered clues and sky symbols. puzzles.js:70
Row and column, ghost digit and undo. puzzles.js:111, player15.js:21
""")
put('V',"""
Clockwise and next face. player15.js:62
Linked mirror orientations. player15.js:62
Pair count and mismatch without hidden face spoilers. vaults.js:114,156
Affected cross using real turn rules. player15.js:62
Next ordinal and reset feedback. vaults.js:132,157
Channel stencils matching actual win condition. vaults.js:124
Replayable beat sequence and count. vaults.js:130
Inset space, slide direction and invalid move feedback. player15.js:71
Fixed queen, threatened cells and conflicts. player15.js:70
Only affected vanes preview their new direction. player15.js:62
Reflection visibility and corner marks. vaults.js:115, player15.css:41,87
Changed cells and cycle preview. player15.js:62
Coordinates, state and action labels across twelve boards. player15.js:26
""")
put('S',"""
Section headings and early shortcuts. Settings still requires vertical scrolling. game.js:284
Range and victory or defeat samples. game.js:288,509
Assist percentage before enabling it. game.js:287
Larger labels and accessibility controls. The preview omits some busy field controls. player15.css:55, game.js:290
Inert background, keyboard cycling and connected opener focus. player15.js:3
Guide uses real control names. Gesture illustrations remain limited. hall.js:129
Local diaries grouped under optional feedback. game.js:292, paths8.js:97
License index and transfer limitations. Public support address absent. game.js:297, guide.js:225
Separate export, blank import and clear. archive.js:110
Current versus incoming progress before replacement. archive.js:134
New game separated, backup offered before erase. game.js:294, archive.js:110
""")
rows['WU26']=rows['L-05']
rows['WU12']=rows['WU12'].replace('Common price strips belong to the integration owner.','Common price strips use starsteel.')
for k in ['WU27','WU28']: rows[k]=rows[k].replace('Charter timeline belongs to city scope.','See the city report for the Charter timeline.')
orig=(release/'14.0/UX-Audit/Crownvale-14-UX-Audit.md').read_text(encoding='utf-8-sig')
codes=re.findall(r'^(?:\| |#### |\d+\. \*\*)((?:[ADFKLPVS]-|[HC]\.|WU)\d\d)\b',orig,re.M)
print(len(codes),len(rows),set(codes)-set(rows),set(rows)-set(codes))
assert len(set(codes))==len(codes)==len(rows)==207 and not set(codes)-set(rows)
partial=set('A-05 A-07 F-02 F-03 F-06 F-07 F-13 F-18 L-02 S-01 S-04 S-06 S-08'.split())

head="""# Crownvale 15.0 | UX implementation review

Android test build, version code 33. This register maps all IDs in the [original audit](UX-Audit-14/Crownvale-14-UX-Audit.md). Locations are relative to web unless specified. The rows describe implementation, sometimes with a different design from the audit proposal. Check further marks 13 specific design or validation gaps. The other 194 are implementation notes, not user research results.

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
- [City](city15.md), [Hero](hero15.md), [World](world15.md), [comparison gallery](Comparison-15.md).
- Commands used across builds include `node tools/pack.cjs`, `./android/test.ps1`, `./android/build.ps1`, `./tools/stage-apk.ps1 -Destination <fresh-directory>` and `node tools/check91.cjs` from the staged directory. Follow-ups by suite are in the CSV. The existing Android signer stays off GitHub.

## Finding register

| ID | Scope | Change and source |
|---|---|---|
"""
report=head+''.join(f'| {c} | {"Check further" if c in partial else "Changed"} | {rows[c]} |\n' for c in codes)
report=report.replace('\u2014','-').replace('\u2013','-')
(root/'qa/Review-15.0.md').write_text(report,encoding='utf-8')
tests={}
for k,f in [(1,'rc1-test/run91.csv'),(2,'rc2-test/batch2.csv'),(2,'rc2-test/retry91.csv'),(3,'rc3-test/retry91.csv')]:
 for r in csv.DictReader((Q/f).read_text(encoding='utf-8-sig').splitlines()):
  a=tests.setdefault(r['Test'],['','',''])
  a[k-1]=(a[k-1]+' then ' if a[k-1] else '')+r['Result']
registered=set(re.findall(r"'tests/([\w-]+)\.cjs'",(root/'verify.ps1').read_text(encoding='utf-8-sig')))
print('registered',len(registered),'tested',len(tests))
assert registered==set(tests) and all(''.join(a).endswith('PASS') for a in tests.values())
with (root/'qa/checks15.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['Suite','Candidate 1','Candidate 2','Candidate 3'])
 for s in sorted(tests):w.writerow([s]+tests[s])
