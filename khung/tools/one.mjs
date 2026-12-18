import {spawnSync} from 'node:child_process'
import {scenes} from './story.mjs'
const s=scenes.find(v=>v.id===String(process.argv[2]).padStart(2,'0'))
if(!s)throw Error('Chọn mã cảnh hợp lệ')
const end=Math.round((s.start+s.duration)*30)/30
const output='out/canh-'+s.id+'.mp4'
for(const args of [['run','audio'],['run','check'],['exec','--','hyperframes','render','.','--fps','30','--workers','4','--strict','--start',String(s.start),'--end',String(end),'--output',output]]){
 const r=spawnSync('npm',args,{stdio:'inherit'})
 if(r.status!==0)process.exit(1)
}
