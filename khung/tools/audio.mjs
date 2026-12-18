import {beats,jobs,scenes,duration} from './story.mjs'
import {spawnSync} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
const local=os.homedir()+'/Tools/VieNeu-TTS/.venv/bin/python'
const python=process.env.WHATIF_PYTHON||(fs.existsSync(local)?local:'python3')
for(const dir of ['assets','voice'])fs.mkdirSync(dir,{recursive:true})
function run(script,data){
  const result=spawnSync(python,['tools/'+script+'.py'],{input:JSON.stringify(data),stdio:['pipe','inherit','inherit']})
  if(result.error)throw result.error
  if(result.status)throw Error(script)
}
const missing=[...new Map(jobs.filter(j=>!fs.existsSync(j.file)).map(j=>[j.file,j])).values()]
if(missing.length)run('voice',missing)
run('mix',{beats,jobs,scenes,duration})
