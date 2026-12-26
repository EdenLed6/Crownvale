'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process')
const file=n=>path.join(__dirname,n)
const read=n=>fs.readFileSync(file(n),'utf8')
const md=read('Crownvale-14-UX-Audit.md'),gallery=read('Gallery.html'),html=read('Crownvale-14-UX-Audit.html')
const refs=new Set(),frames=fs.readdirSync(file('frames')).filter(x=>x.endsWith('.png'))
assert.equal(frames.length,383)
for(const f of frames){
 const img=fs.readFileSync(file('frames/'+f))
 assert(img.toString('ascii',1,4)==='PNG'&&img.readUInt32BE(16)>0&&img.readUInt32BE(20)>0,f)
 assert(gallery.includes('src="frames/'+f+'"'),f)
}
const records=[...md.matchAll(/(?:\| ([ADKFLVSP]-\d\d|C\.\d\d) (P[0-3]) \||### (H\.\d\d) \| (P[0-3]) \||\*\*(WU\d\d) (P[0-3]) \|)/g)]
assert.equal(records.length,207)
assert.equal(new Set(records.map(x=>x[1]||x[3]||x[5])).size,207)
assert.deepEqual([0,1,2,3].map(i=>records.filter(x=>(x[2]||x[4]||x[6])==='P'+i).length),[4,128,74,1])
for(const [,t] of md.matchAll(/\]\(([^)]+)\)/g)){
 if(t.startsWith('C:')){
  const [f,k]=t.split('/web/')[1].split('#L')
  assert(fs.readFileSync(path.join('web',f),'utf8').split('\n').length>=Number(k),t)
  refs.add(t)
 }else if(t.startsWith('#'))assert(html.includes('id="'+t.slice(1)+'"'),t)
 else assert(fs.existsSync(file(t)),t)
}
assert.equal(refs.size,407)
const data=JSON.parse(cp.execFileSync(process.execPath,[file('Defense-check.cjs'),'web/siege14.js'],{encoding:'utf8'}))
assert.deepEqual(data,JSON.parse(read('Defense-matrix.json')))
assert.equal(data.data.length,12)
assert.equal(data.data.filter(v=>v.open.ambiguities>0).length,10)
console.log('PASS 207 findings, 383 captures, 407 source locations, report links, 12 Defense scenarios')
