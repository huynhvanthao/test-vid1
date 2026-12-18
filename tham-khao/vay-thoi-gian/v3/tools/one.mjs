import {spawnSync} from 'node:child_process'
import {scenes} from './story.mjs'
const climax=process.argv[2]==='climax'
const s=climax?scenes[10]:scenes.find(v=>v.id===String(process.argv[2]).padStart(2,'0'))
if(!s)throw Error('Chọn cảnh 01–13. Ví dụ npm run scene -- 07')
const end=climax?scenes[12].start:Math.round((s.start+s.duration)*30)/30
const output=climax?'out/cao-trao-43s-v3.mp4':'out/canh-'+s.id+'-nhanh.mp4'
for(const args of [['run','audio'],['run','check'],['exec','--','hyperframes','render','.','--fps','30','--workers','4','--strict','--start',String(s.start),'--end',String(end),'--output',output]]){
 const r=spawnSync('npm',args,{stdio:'inherit'})
 if(r.status!==0)process.exit(1)
}
