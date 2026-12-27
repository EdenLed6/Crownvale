import re,sys,hashlib,shutil,io,zipfile,collections,pathlib,os
P=pathlib.Path
Q=P(__file__).parent
root=P.cwd()
dest=Q/'publish'
release=P('release')
large=Q/'large'
large.mkdir(exist_ok=True)
danger=re.compile(r'(?i)(?:^|/)(?:\.git|\.build|node_modules|\.env(?:\..*)?|debug\.keystore)(?:$|/)|\.(?:pem|pfx|p12|jks|keystore|key|sqlite|db|kdbx)$|(?:^|/)(?:credentials?|secrets?|token)\.json$')
secret=re.compile(rb'(?i)(?:-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,}|AKIA[A-Z0-9]{16}|sk-(?:proj-)?[\w-]{34,}|AIza[0-9a-z_-]{35}|xox[bpra]-[a-z0-9-]{20,}|eyJ[a-z0-9_-]{10,}\.eyJ[a-z0-9_-]{9,}\.|(?:authorization:\s*(?:basic|bearer)|access_token=)\s*[a-z0-9_.+-]{15,})')
contacts=collections.Counter()
paths=collections.Counter()
skip=[]
cache={}
def digest(b):return hashlib.sha256(b).hexdigest()
def scan(b,n):
 h=digest(b)
 if h in cache:return cache[h]
 ext=P(n).suffix.lower()
 if b[:4]==b'PK\x03\x04':
  with zipfile.ZipFile(io.BytesIO(b)) as z:
   for i in z.infolist():
    if i.is_dir():continue
    if danger.search(i.filename) or '..' in i.filename.split('/'):
     skip.append((n,'embedded '+i.filename))
    else:scan(z.read(i),n+'!'+i.filename)
 elif ext not in {'.png','.mp3','.webp','.dat','.wav','.woff2','.dex','.class'}:
  if secret.search(b):skip.append((n,'credential pattern'))
  for x in re.findall(rb'[\w.-]{1,36}@[\w.-]+\.[a-zA-Z]{2,10}\b',b):contacts[x.split(b'@')[-1].decode('ascii','replace')]+=1
  for x in re.findall(rb'(?i)[A-Z]:[\\/]+users[\\/]+([a-zA-Z0-9_.-]+)',b):paths[digest(x.lower())[:6]]+=1
 cache[h]=True
def copy(f,r):
 if danger.search(r):return
 if f.is_symlink():raise Exception('symlink '+r)
 out=dest/r
 if f.stat().st_size>40*1024**2:
  if f.suffix!='.zip':raise Exception(r)
  out=large/r.replace('/','-')
 if out.exists() and f.stat().st_mtime_ns==out.stat().st_mtime_ns and f.stat().st_size==out.stat().st_size:return
 b=f.read_bytes()
 scan(b,r)
 out.parent.mkdir(parents=True,exist_ok=True)
 if f.suffix in ['.log','.err','.txt','.json','.jsonl','.md','.csv','.psv'] or (f.suffix=='.html' and 'Audit' in r):
  c=b.replace(str(root).replace('\\','/').encode(),b'.').replace(str(root).replace('\\','\\\\').encode(),b'.').replace(str(root).encode(),b'.')
  if c!=b:out.write_bytes(c);return
 shutil.copy2(f,out)
def tree(base,r,keep=lambda f:True):
 for f in base.rglob('*'):
  if f.is_file() and keep(f):copy(f,r+f.relative_to(base).as_posix())
if __name__=='__main__':
 tree(root,'')
 tree(release/'14.0/UX-Audit','qa/UX-Audit-14/')
 tree(Q.parent/'qa14/usability','qa/UX-Audit-14/raw/')
 tree(Q.parent.parent/'audio9','audio-originals/session9/')
 for v in range(10,16):
  base=Q.parent/f'qa{v}'
  for f in base.iterdir():
   if f.is_file() and f.suffix in ['.png','.mp3','.apk']:copy(f,f'qa/evidence/{v}/'+f.name)
   if f.is_dir() and (v<15 or f.name in ['rc1-test','rc2-test','rc3-test','city15','pilot','quick']):
    for g in f.glob('*'):
     if g.is_file() and g.suffix in ['.png','.csv','.log'] and not g.name.startswith(('boot','emu')):copy(g,f'qa/evidence/{v}/{f.name}/'+g.name)
    if (f/'qa').exists():tree(f/'qa',f'qa/evidence/{v}/{f.name}/qa/',lambda g:g.suffix in ['.png','.csv','.log','.md','.json','.jsonl','.html'] and (not(root/'qa'/g.name).exists() or digest(g.read_bytes())!=digest((root/'qa'/g.name).read_bytes())))
 for f in [*Q.glob('world15-*.log'),*Q.glob('rc?.log'),Q/'Defense15.json']:copy(f,'qa/evidence/15/'+f.name)
 print('flags',len(skip),skip[:12], 'email domains',contacts.most_common(12),'profile hashes',paths.most_common(6),'unique scanned',len(cache),flush=True)
 for folder in [dest,large]:
  files=[f for f in folder.rglob('*') if f.is_file()]
  print(folder.name,len(files),sum(f.stat().st_size for f in files)//2**20,flush=True)
