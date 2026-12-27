from upload import *
import csv
folder=dest/'qa/archive'
findings=[]
table={}
bad=[]
for file in folder.rglob('*'):
 if not file.is_file(): continue
 path=file.relative_to(dest).as_posix()
 assert not danger.search(path) and file.stat().st_size<40*1024**2,path
 if file.suffix in ('.png','.wav','.mp3','.apk'):continue
 data=file.read_bytes()
 flags=list(secret.finditer(data))
 if flags:findings.append(path)
 for m in flags:
  if not re.search(rb'[A-Za-z0-9+/]{14}$',data[max(0,m.start()-17):m.start()]) or not re.match(rb'[A-Za-z0-9+/]{14}',data[m.end():m.end()+16]):bad.append((path,m.start(),len(m.group())))
for entry in csv.DictReader((folder/'index.csv').open()):
 name=entry['Repository copy']
 if not (dest/name).is_file():raise Exception(name)
 table[name]=True
print('Files with base64 hits',len(findings),'exceptions',len(bad),bad[:3],'valid destinations',len(table),flush=True)
print('Types',collections.Counter(P(n).suffix for n in findings),flush=True)
