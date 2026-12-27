const fs=require("node:fs"),a=require("node:assert/strict"),cp=require("node:child_process");
const read=f=>fs.readFileSync(f,'utf8');
const audit=[...read('qa/Review-15.0.md').matchAll(/^\| ([A-Z]+-\d+) \| Check further/gm)].map(m=>m[1]);
const done=[...read('qa/Review-15.1.md').matchAll(/^\| ([A-Z]+-\d+) \|/gm)].map(m=>m[1]);
a.equal(audit.length,13);a.deepEqual(audit,done);
const matrix=read('qa/checks151.csv').trim().split(/\r?\n/).slice(1);
a.equal(matrix.length,223);a(matrix.every(line=>line.endsWith('"PASS"')));
for(const m of read('qa/Review-15.1.md').matchAll(/\]\(([^)]+)\)/g))a(fs.existsSync("qa/"+m[1]),m[1]);
for(const f of fs.readdirSync('web',{recursive:true}))if(fs.statSync('web/'+f).isFile())a(fs.readFileSync('web/'+f).equals(fs.readFileSync('../checks/rc3/web/'+f)),f);
const git=(...args)=>cp.execFileSync('git',args,{encoding:'utf8'}).trim();
for(const f of ['Crownvale.apk','Crownvale-15.1.apk','release/android/Crownvale.apk'])a.equal(git('rev-parse',':'+f),git('hash-object','../checks/rc3/Crownvale.apk'));
console.log('PASS 13/13 findings, 223 latest results, QA links, all web files, three staged APKs match RC3')
