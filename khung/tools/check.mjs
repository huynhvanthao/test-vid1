import './prepare.mjs'
import fs from 'node:fs'
import vm from 'node:vm'
import {beats,scenes,duration} from './story.mjs'
import assert from 'node:assert/strict'
const screen={}
const ctx=vm.createContext({document:{querySelector:()=>screen}})
vm.runInContext(fs.readFileSync('assets/film.js','utf8'),ctx)
for(const b of beats)for(let d of [0,.5,.999]){
 const t=b.start+(b.end-b.at)*d
 const frame=ctx.frame(t)
 assert(!/undefined|NaN|Infinity/.test(frame),b.code)
 assert.equal(ctx.locate(t).b.code,b.code)
 assert.equal(ctx.frame(t),frame)
}
assert.equal(fs.statSync('assets/mix.wav').size,Math.round(duration*24000)*2+44)
assert.equal(ctx.locate(duration).b.code,beats.at(-1).code)
console.log(scenes.length,'cảnh,',beats.length,'đoạn,',duration,'giây')
// Verify the planted foot stays fixed, including mirrored walks and scaled actors.
for (const [from,to,count,run,size] of [[-76,560,6,true,1],[375,-121,5,true,1],[901,750,3,false,.82],[255,663,6,false,1]]){
 const last=new Map()
 let contacts=0,flight=0
 for(let i=0;i<=240;i++){
   const {x,dir,gait}=ctx.travel(i/120,0,2,from,to,count,run)
   if(i===0)assert.equal(x,from)
   if(i===240)assert.equal(x,to)
   let grounded=0
   for(const k of [-1,1]){
     const [dx,dy]=ctx.footPose(gait,k,size)
     assert(dy<=-18)
     if(dy < -18.000001){last.delete(k);continue}
     grounded++
     const pos=x+dx*dir*size
     if(last.has(k))assert(Math.abs(pos-last.get(k))<.001,'Trượt chân')
     else contacts++
     last.set(k,pos)
   }
   if(!grounded)flight++
 }
 assert(contacts>=count)
 if(run)assert(flight>0)
}
console.log('Kiểm tra chân trụ, pha chạy và điểm dừng đạt.')
// Compile the preview and film in the same scope so naming conflicts fail before playback.
const preview=fs.readFileSync('xem-thu.html','utf8')
const inline=[...preview.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
new vm.Script([fs.readFileSync('assets/film.js','utf8'),fs.readFileSync('tools/player.js','utf8'),...inline].join('\n'))
if(process.argv.includes('--all')){
 const n=Math.round(duration*30)
 for(let i=0;i<n;i++){
   const svg=ctx.frame(i/30)
   assert(!/undefined|NaN|Infinity|\[object Object\]/.test(svg),'Khung '+i)
   assert(!/\b(?:width|height|rx|ry|r)="-/.test(svg),'Kích thước âm tại '+i)
 }
 console.log(n,'khung hình hợp lệ.')
}
