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
new vm.Script([fs.readFileSync('assets/film.js','utf8'),...inline].join('\n'))

for(const b of beats){
  const cue=ctx.locate(Math.max(0,b.start-.000001))
  assert.equal(cue.b.code,b.code)
  assert.equal(cue.t,b.motionAt)
  assert(Math.abs(b.start*30-Math.round(b.start*30))<1e-6, 'Mốc chưa tròn khung hình '+b.code)
}
for(const b of beats){
  assert(/^[0-9]+$/.test(b.levels)&&b.levels.length===b.frames,b.code)
  assert((b.captionFrames??b.frames)<=b.frames,b.code)
  for(const spec of b.fx??[])assert(Number(spec.split('@')[1])<b.motionFrames/30,spec)
}

const zero=scenes[10].start
for (const b of [...scenes[10].beats,...scenes[11].beats]){
 assert(['Mẹ','Bông'].includes(b.role),b.code+' có lời kể trong 43 giây')
 assert(!b.fx.some(f=>f.startsWith('borrow@')),b.code+' phát âm vay khi chưa bấm')
}
assert.equal(beats.find(b=>b.code==='12.06').start,zero+41.5)
assert.equal(Math.round((scenes[12].start-zero)*24000),1032000)
assert.equal(ctx.clockState(zero-1/30),null)
for(let f=0;f<1290;f++){
 const t=zero+f/30,q=ctx.clockState(t)
 assert.equal(q.frame,f)
 assert.equal(q.remaining,43-Math.floor(f/30))
 assert.equal(ctx.locate(t).scene.id,f<690?'11':'12')
 const expected='id="auto" data-seconds="'+q.remaining+'" data-frame="'+f+'"'
 assert(ctx.frame(t).includes(expected),expected)
}
assert.equal(ctx.clockState(scenes[12].start),null)
assert(!ctx.frame(scenes[12].start).includes('id="auto"'))
const states=[['02.04',15],['03.02',30],['03.05',45],['03.09',60],['04.06',1440],['05.08',1200],['06.04',960],['07.10',720],['08.08',480],['08.18',240],['13.01',0]]
for(const [code,due] of states)assert(ctx.frame(beats.find(b=>b.code===code).start).includes('data-debt="'+due+'"'),code)
console.log('96 × 15 phút • 24 → 20 → 16 → 12 → 8 → 4 → 0 giờ')
const html=fs.readFileSync('index.html','utf8')
assert.deepEqual([...html.matchAll(/data-duration="([\d.]+)"/g)].map(m=>+m[1]),[duration,duration,duration])
console.log('Các mốc thoại, hình và âm thanh khớp với timeline.')
if(process.argv.includes('--all')){
 const n=Math.round(duration*30)
 for(let i=0;i<n;i++){
   const svg=ctx.frame(i/30)
   const {seconds,debt}=ctx.balance(i/30)
   assert.equal(svg.includes('id="auto"'),seconds>0)
   if(seconds){
    const [ax,ay]=vm.runInContext('autoScreen',ctx)
    assert(ax>=136&&ax<=1144&&ay>76,'Nhãn bị cắt '+[i,ax,ay])
    assert(svg.includes('data-debt="'+debt+'"'))
   }
   assert(!/undefined|NaN|Infinity|\[object Object\]/.test(svg),'Khung '+i)
   assert(!/\b(?:width|height|rx|ry|r)="-/.test(svg),'Kích thước âm tại '+i)
 }
 console.log(n,'khung hình hợp lệ.')
}
