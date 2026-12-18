import fs from 'node:fs'
import {createHash} from 'node:crypto'
let total=0
export const jobs=[]
export const scenes=Array.from({length:13},(_,i)=>{
  const id=String(i+1).padStart(2,'0')
  const s=JSON.parse(fs.readFileSync('scenes/'+id+'.json','utf8'))
  if(s.id!==id || !s.beats.length) throw Error('Cảnh '+id)
  s.start=total/30
  let frame=0,motion=0
  for(const [j,b] of s.beats.entries()){
    b.code=id+'.'+String(j+1).padStart(2,'0')
    if(!b.text||!b.shot||!Number.isInteger(b.frames)||b.frames<=0)throw Error(b.code)
    const text=b.read||b.text.replace(/[“”]/g,'').replace(/…/g,',').replace(/[, ]+$/,'.')
    const voice='Hải Đăng'
    const hash=createHash('sha256').update(voice+text).digest('hex').slice(0,14)
    jobs.push({row:b.code,voice,text,file:'voice/'+hash+'.wav'})
    b.at=frame/30
    b.start=(total+frame)/30
    b.motionAt=motion/30
    frame+=b.frames
    motion+=b.motionFrames??b.frames
    b.end=frame/30
    b.motionEnd=motion/30
  }
  total+=frame
  s.duration=frame/30
  s.motionDuration=motion/30
  return s
})
export const beats=scenes.flatMap(s=>s.beats)
export const duration=total/30

// These two scenes share one continuous clock. Never stretch them when editing a line.
for(const [i,frames] of [[10,690],[11,600]]){
  const s=scenes[i]
  if(s.duration*30!==frames||s.beats.some(b=>b.frames!==b.motionFrames))
    throw Error('Cảnh '+s.id+' phải giữ '+frames+' khung ở tốc độ thật')
}
