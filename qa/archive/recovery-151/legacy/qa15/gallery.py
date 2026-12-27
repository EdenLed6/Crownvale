from upload import *
from base64 import b64encode
import html
from zipfile import ZipFile
out=release/'15.0'
pairs=[
 ('City after upgrade','@upgrade14','upgrade15','Same emulator save. Look for the roof pin, Journal bookmark and stock badge.'),
 ('Opening objective','A01','arrival','The Build tab carries the sawmill illustration until construction.'),
 ('Kingdom','A02','kingdom','A separate shortcut for border defense shows the required chapter.'),
 ('Border towns','D02','march','The named defense action stays above the trade options.'),
 ('Incoming attack','D05','deploy','Direction, covered sectors, wall positions and the first win reward.'),
 ('Wave preview','D06','board360','Inspect the formation, then commit the wave.'),
 ('Short phone','D07','board320','The preview and resolve control stay together.'),
 ('Landscape defense','D08','board640','Unit rows and move resolution sit side by side.'),
 ('Building','C04','city15/05-plans','Plan pictures, ownership, duration and costs.'),
 ('Placement','C06','city15/06-place','Cost shown before commitment.'),
 ('Resource stores','C02','city15/04-stock','Capacity, rates and sources.'),
 ('Roads','C12','city15/08-stroke','A separate street editing state.'),
 ('Hero','H01','heroPhone','Positions and equipment states visible around the model.'),
 ('Craft','H04','craft15','The selected item and its appearance on the hero.'),
 ('Research','H08','researchphone','Requirements alongside the selected node.'),
 ('World','W02','worldFinal','Types of journey are separated.'),
 ('World destination','W05','briarFinal','Distinguish chapter progress, first field action and clear reward.'),
 ('Pale King','F08','wolf','The first clue is separate from the ordinary hunt.'),
 ('Frontier map','F18','area','The early view fits the explored area.'),
 ('Ninth Stone','L06','nine','The selected number can be undone.'),
 ('Settings','S01','settings','Help, backup and play settings at the top.'),
 ('Transfer','S07','records','Copy and import are separate.'),
 ('Restore','S08','previewSave','Compare current and incoming town before replacing.')]
intro='The first comparison uses the same Android emulator save. Other pairs compare features from the audit and development checks. They can use different saves, viewports, or candidates. They are not pixel comparisons.'
md='# Crownvale | Version 14 and 15\n\n'+intro+'\n\n'
body='<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Crownvale | Comparison</title><style>body{margin:30px auto;background:#10222d;color:#fff5da;font:17px/1.5 system-ui;max-width:930px;padding:0 16px}h1,h2{font-family:Georgia;color:#ffd288}section{padding:22px 0;border-top:1px solid #50717b}div{display:grid;gap:12px;grid-template-columns:1fr 1fr}img{display:block;width:100%;height:auto;margin-top:9px;max-height:80vh;object-fit:contain;object-position:top}figure{margin:0}</style><h1>Crownvale | 14.0 and 15.0</h1><p>'+intro+'</p>'
for label,old,new,desc in pairs:
 a=dest/'qa'
 f=a/'evidence/15'/(old[1:]+'.png') if old.startswith('@') else next((a/'UX-Audit-14/frames').glob(old+'-*.png'))
 g=a/'evidence/15'/(new+'.png')
 body+='<section><h2>'+label+'</h2><p>'+desc+'</p><div>'
 md+='## '+label+'\n\n'+desc+'\n\n| 14.0 | 15.0 |\n|---|---|\n'
 for i,file in enumerate([f,g]):
  assert file.is_file() and file.stat().st_size>0
  title=label+' '+str(14+i)+'.0'
  md+='| !['+title+']('+file.relative_to(a).as_posix()+') '
  body+='<figure>'+str(14+i)+'.0<img alt="'+title+'" loading="lazy" src="data:image/png;base64,'+b64encode(file.read_bytes()).decode()+'"></figure>'
 md+='|\n\n';body+='</div></section>'
(out/'Comparison-15.html').write_text(body+'</html>',encoding='utf-8')
(root/'qa/Comparison-15.md').write_text(md,encoding='utf-8')
for n in ['Review-15.0.md','checks15.csv','Comparison-15.md']:
 shutil.copy2(root/'qa'/n,dest/'qa'/n)
for n in ['Review-15.0.md','checks15.csv','city15.md','hero15.md','world15.md']:
 shutil.copy2(root/'qa'/n,out/n)
(out/'Review-15.0.md').write_text((out/'Review-15.0.md').read_text(encoding='utf8').replace('Comparison-15.md','Comparison-15.html').replace('UX-Audit-14/','../14.0/UX-Audit/'),encoding='utf8')
with ZipFile(out/'Crownvale-15.0-Android.zip') as z:
 assert z.namelist()==['Crownvale-15.0.apk']
 assert digest(z.read(z.namelist()[0]))==digest((Q/'rc3/Crownvale.apk').read_bytes())
print(len(pairs),'matched pairs. ZIP matches final APK.')
