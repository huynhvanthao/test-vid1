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

// 10.01: check the visible sole, including rotation about the heel/toe.
// The boot path runs from -11 to 39 at y=15 with round caps of radius 3.
const support=new Map(),pivots=new Set()
let flightFrames=0,maxDrift=0
for(let i=0;i<=560;i++){
  const t=i/240,pose=ctx.run10(t)
  let airborne=0
  for(const k of [-1,1]){
    const foot=pose.leg(k),a=foot.angle*Math.PI/180
    const edge=foot.pivot==='heel'?-11:39
    const floor=foot.ay+15*Math.cos(a)+3+Math.max(-11*Math.sin(a),39*Math.sin(a))
    assert(floor<1e-6,'Đế xuyên sàn ở '+t)
    if(foot.pivot==='air'){
      support.delete(k)
      airborne++
    }else{
      assert(Math.abs(floor)<1e-6,'Mất tiếp xúc ở '+t)
      const anchor=pose.x+foot.dx+edge*Math.cos(a)-15*Math.sin(a)-edge
      if(!support.has(k))support.set(k,anchor)
      maxDrift=Math.max(maxDrift,Math.abs(anchor-support.get(k)))
      pivots.add(k+foot.pivot)
    }
    const [kx,ky]=foot.knee
    assert(Math.abs(Math.hypot(kx,ky-pose.hip)-60)<1e-5)
    assert(Math.abs(Math.hypot(kx-foot.dx,ky-foot.ay)-60)<1e-5)
    const {rootX,rootY,elbow:[ex,ey],hand:[hx,hy]}=pose.arm(k)
    assert(Math.abs(Math.hypot(rootX-ex,rootY-ey)-52)<1e-5)
    assert(Math.abs(Math.hypot(hx-ex,hy-ey)-50)<1e-5)
    if(t<1.35&&foot.pivot==='heel')assert(hx<pose.arm(-k).hand[0],'Đánh tay cùng chân')
  }
  if(airborne===2)flightFrames++
}
assert(pivots.size===6&&maxDrift<.01&&flightFrames>0)
assert.equal(ctx.run10(2.32).x,560)
console.log('10.01 • Độ trượt lớn nhất của điểm tựa trên sàn:',maxDrift.toFixed(4),'px')

for(const b of beats){
  const cue=ctx.locate(Math.max(0,b.start-.000001))
  assert.equal(cue.b.code,b.code)
  assert.equal(cue.t,b.motionAt)
  assert(Math.abs(b.start*30-Math.round(b.start*30))<1e-6, 'Mốc chưa tròn khung hình '+b.code)
}
const run=beats.find(b=>b.code==='10.01')
assert.equal(ctx.locate(run.start+1.11).t,1.11)
const html=fs.readFileSync('index.html','utf8')
assert.deepEqual([...html.matchAll(/data-duration="([\d.]+)"/g)].map(m=>+m[1]),[duration,duration,duration])
console.log('Các mốc thoại, hình và âm thanh khớp với timeline.')
