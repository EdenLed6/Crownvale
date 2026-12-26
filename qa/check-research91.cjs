'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const names = ['Competitive-Research', 'Player-Psychology', 'Crownvale-9.1-Critical-Audit', 'Crownvale-10.0-Implementation-Prompt']
const read = file => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '')
const documents = names.map(name => read('docs/' + name + '.md'))
const external = new Set()
let local = 0
for (const [i, content] of documents.entries()) {
  const label = names[i]
  assert.equal((content.match(/^# /gm) || []).length, 1, label)
  assert(!/[\u2013\u2014]/.test(content), label + ' typography')
  assert.equal((content.match(/^```/gm) || []).length % 2, 0, label + ' fences')
  let columns = 0
  for (const line of content.split('\n')) {
    if (!line.startsWith('|')) { columns = 0; continue }
    columns ||= line.split('|').length
    assert.equal(line.split('|').length, columns, line)
  }
  for (const [, url] of content.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (url.startsWith('https://')) {
      external.add(new URL(url).href)
      continue
    }
    const [relative, anchor] = url.split('#')
    const file = path.resolve('docs', relative)
    assert(fs.existsSync(file), label + ' missing ' + url)
    local++
    if (!anchor) continue
    const lines = read(file).split('\n')
    const range = anchor.match(/^L(\d+)(?:-L(\d+))?$/)
    if (range) {
      const start = Number(range[1]), end = Number(range[2] || range[1])
      assert(start <= end && lines[start - 1]?.trim() && lines[end - 1]?.trim(), label + ' bad lines ' + url)
    } else {
      const headings = lines.filter(s => /^#+ /.test(s)).map(s => s.toLowerCase().replace(/^#+ /, '').replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-'))
      assert(headings.includes(anchor), label + ' bad section ' + url)
    }
  }
}
const games = [...documents[0].matchAll(/^### (.+?) \| /gm)].map(m => m[1])
assert.equal(new Set(games).size, 16)
const ids = [...documents[3].matchAll(/^## (\d\d)\. /gm)].map(m => +m[1])
assert.deepEqual(ids, Array.from({length: 10}, (_, i) => i + 1))
assert.equal((documents[3].match(/^\*\*Acceptance\.\*\*/gm) || []).length, 10)
for (const hour of [1, 10, 30, 60, 100, 200, 320]) assert(documents[3].includes('| ' + hour + ' |'))
console.log('PASS 4 reports, 16 games, 10 recommendations with acceptance tests, 7 checkpoints, ' + local + ' local links, ' + external.size + ' distinct external URLs (syntax only)')
