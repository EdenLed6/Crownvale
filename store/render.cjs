'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const file = p => path.resolve(__dirname,p)
const sharp = require(require.resolve('sharp',{paths:[__dirname,path.resolve(process.execPath,'../..')]}))

// Render at 3x for clean small contours, then give the painted surfaces a fine grain.
async function paint(source,width,height,channels) {
  const raw={width,height,channels}
  const painter=sharp(Buffer.from(source),{density:216,failOn:'warning'}).resize(width,height)
  const rgba=await (channels===4 ? painter.ensureAlpha() : painter.removeAlpha()).raw().toBuffer()
  assert.equal(rgba.length,width*height*channels)
  let seed=212
  const roll=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  for(let i=0;i<rgba.length;i+=channels){
    if(channels===4)assert.equal(rgba[i+3],255)
    const grain=Math.round(7*(roll()-roll()))
    for(let j=i;j<i+3;j++)rgba[j]=Math.max(0,Math.min(255,rgba[j]+grain))
  }
  return sharp(rgba,{raw}).withIccProfile('srgb').png({compressionLevel:9}).toBuffer()
}
async function run(){
  const icon=fs.readFileSync(file('icon.svg'),'utf8')
  const feature=require('./landscape.cjs')
  for(const svg of [icon,feature]){
    const ids=Array.from(svg.matchAll(/ id="([^"]+)"/g),m=>m[1])
    assert.equal(new Set(ids).size,ids.length)
    for(const match of svg.matchAll(/(?:url\(#|href="#)([\w-]+)/g))assert(ids.includes(match[1]),match[1])
    assert(!/<image|<text|<script|undefined|NaN|href="(?!#)/.test(svg))
  }
  const [big,small,banner]=await Promise.all([paint(icon,512,512,4),paint(icon,192,192,4),paint(feature,1024,500,3)])
  const files=[
    ['feature.svg',Buffer.from(feature)],
    ['feature.png',banner,1024,500,3],
    ['icon.png',big,512,512,4],
    ['../web/icon.png',big,512,512,4],
    ['../web/small.png',small,192,192,4]
  ]
  const check=process.argv.includes('--check')
  for(const [name,data,width,height,channels] of files){
    if(width){
      const m=await sharp(data).metadata()
      assert.equal(m.format,'png')
      assert.deepEqual([m.width,m.height,m.channels,m.depth,m.space,m.hasProfile],[width,height,channels,'uchar','srgb',true])
      assert.equal(data[24],8)
      assert.equal(data[25],channels===4?6:2)
      if(channels===4)assert(data.length<=1024*1024)
    }
    if(!check)fs.writeFileSync(file(name),data)
    assert(fs.readFileSync(file(name)).equals(data),name+' differs from generated asset')
    console.log('PASS',name,width?width+'x'+height+' '+channels*8+'-bit sRGB':'SVG',data.length+' bytes')
  }
}
run().catch(error=>{console.error(error);process.exitCode=1})

