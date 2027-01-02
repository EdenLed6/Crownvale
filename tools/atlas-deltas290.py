"""Report differences from the historical comparison, retaining its strict result."""
import csv
import json
import math
from pathlib import Path
import sys
from PIL import Image, ImageChops, ImageDraw

root = Path(sys.argv[1])
rows = []
for old in sorted(root.glob('26-*.json')):
    new = old.with_name('281' + old.name[2:])  # historical script labels the candidate 281
    a, b = [json.loads(path.read_text(encoding='utf8')) for path in (old, new)]
    assert a['view'] == b['view'], old.name
    assert [x[:2] for x in a['buttons']] == [x[:2] for x in b['buttons']], old.name
    names = [x[0] for x, y in zip(a['buttons'], b['buttons']) if x != y]
    pair = [Image.open(path.with_suffix('.png')).convert('RGB') for path in (old, new)]
    diff = ImageChops.difference(*pair)
    for rect in a['bounds'] + b['bounds']:
        if rect:
            x, y, r, t = rect
            ImageDraw.Draw(diff).rectangle((math.floor(x)-2, math.floor(y)-5, math.ceil(r)+2, math.ceil(t)+2), fill='black')
    rows.append([old.stem[3:], len(a['buttons']), ' '.join(names), diff.getbbox() or 'none'])
with (root/'deltas.csv').open('w', newline='', encoding='utf8') as file:
    writer = csv.writer(file, lineterminator='\n')
    writer.writerow(['Scene', 'MatchingButtonIDsAndStates', 'ChangedButtonTextOrARIA', 'PixelBoundsOutsideFooterToolsAndInn'])
    writer.writerows(rows)
print(len(rows), 'matching views and button sequences')
assert len(rows) == 48
assert all(set(row[2].split()) <= {'sagaCrew', 'enter219'} and row[3] == 'none' for row in rows), [row for row in rows if set(row[2].split()) - {'sagaCrew','enter219'} or row[3] != 'none']
