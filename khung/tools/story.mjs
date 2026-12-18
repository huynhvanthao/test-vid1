import fs from 'node:fs'
import {createHash} from 'node:crypto'
let total=0
export const jobs=[]
const files=fs.readdirSync('scenes').filter(f=>f.endsWith('.json')).sort()
if(!files.length)throw Error('Thiếu cảnh')
export const scenes=files.map((file,i)=>{
  const id=String(i+1).padStart(2,'0')
  if(file!==id+'.json')throw Error('Cần cảnh '+id+'.json')
  const s=JSON.parse(fs.readFileSync('scenes/'+id+'.json','utf8'))
  if(s.id!==id || !s.beats.length) throw Error('Cảnh '+id)
  s.start=total/30
  let frame=0,motion=0
  for(const [j,b] of s.beats.entries()){
    b.code=id+'.'+String(j+1).padStart(2,'0')
    b.motionFrames??=b.frames
    b.captionFrames??=b.frames
    b.fx??=[]
    if(b.shot!==b.code||!Number.isInteger(b.motionFrames)||b.motionFrames<1||!Number.isInteger(b.captionFrames)||b.captionFrames<0||b.captionFrames>b.frames)throw Error('Kiểm tra shot và số khung '+b.code)
    for(const fx of b.fx){
      const [name,at]=fx.split('@')
      if(!name||!(Number(at)>=0&&Number(at)<b.motionFrames/30))throw Error(b.code+' '+fx)
    }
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

