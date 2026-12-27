from upload import *
import json,urllib.request,subprocess,sys
def git(*cmd):return subprocess.check_output(['git','-C',dest,*cmd])
def remote(resource):
 req=urllib.request.Request('https://api.github.com/repos/EdenLed6/Crownvale/'+resource,headers={'User-Agent':'CrownvaleQA'})
 with urllib.request.urlopen(req,timeout=90) as r:return json.load(r)
rev=git('rev-parse','HEAD').decode().strip()
actual=git('ls-remote','origin','refs/heads/main').decode().split()[0]
assert rev==actual,(rev,actual)
result=remote('git/trees/'+rev+'?recursive=1')
assert not result['truncated']
entries={v['path']:v for v in result['tree'] if v['type']=='blob'}
blobs={}
for obj in git('ls-tree','-rz','HEAD').split(b'\0'):
 if not obj:continue
 record,p=obj.split(b'\t',1)
 mode,kind,oid=record.decode().split()
 assert kind=='blob'
 blobs[p.decode()]=oid
assert set(entries)==set(blobs)
for name,oid in blobs.items():
 assert not danger.search(name),name
 assert entries[name]['sha']==oid, name
 assert (dest/name).stat().st_size==entries[name]['size'],name
print('Verified',rev,len(blobs),'remote Git objects',sum(k.startswith('qa/') for k in blobs),'QA files',sum(v['size'] for v in entries.values()),'bytes',flush=True)
assets=remote('releases/tags/historical-archives')['assets']
checks={f.split('  ')[1]:f.split('  ')[0] for f in (dest/'docs/Archive-checksums.sha256').read_text().splitlines()}
assert {a['name']:a['digest'].removeprefix('sha256:') for a in assets if a['state']=='uploaded'}==checks
print('Verified',len(assets),'remote release digests',sum(a['size'] for a in assets),'bytes',flush=True)
for path in ['README.md','qa/Comparison-15.md','qa/Review-15.0.md']:
 links=re.findall(r'\]\(([^)]+)\)',(dest/path).read_text(encoding='utf8'))
 missing=[]
 for ref in links:
  if ref.startswith('https:'):continue
  link=(dest/path).parent/ref
  if not link.exists():missing.append(ref)
 if missing:print(path,'missing',missing[:5])
print('Playtest SHA256',digest((dest/'Crownvale-15.0.apk').read_bytes()))
