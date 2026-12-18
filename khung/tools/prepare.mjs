import fs from 'node:fs'
import {scenes,beats,duration,jobs} from './story.mjs'
for(const dir of ['assets','out'])fs.mkdirSync(dir,{recursive:true})
fs.copyFileSync('node_modules/gsap/dist/gsap.min.js','assets/gsap.min.js')
// Sample each dry line before music and effects, one mouth pose per video frame.
for(const [j,b] of beats.entries()){
 const wav=fs.readFileSync(jobs[j].file)
 const data=wav.indexOf('data')+8, samples=wav.readUInt32LE(24)/30
 let last=0
 b.levels=Array.from({length:b.frames},(_,i)=>{
   let sum=0
   for(let k=0;k<samples;k+=5){
     const pt=data+2*(i*samples+k)
     if(pt+2<wav.length)sum+=Math.abs(wav.readInt16LE(pt))
   }
   last=Math.min(9,sum*5/samples/450)*.82+last*.18
   return Math.round(last)
 }).join('')
}
const files=['src/art.js','src/motion.js','src/stage.js','src/edit.js','src/sets.js','src/family.js',...scenes.map(s=>'scenes/'+s.id+'.js'),'src/play.js']
fs.writeFileSync('assets/film.js','const filmDuration='+duration+',film='+JSON.stringify(scenes)+';\n'+files.map(f=>'// '+f+'\n'+fs.readFileSync(f,'utf8')).join('\n'))
const stamp=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
fs.writeFileSync('out/tap-moi.srt',beats.map((b,i)=>[i+1,stamp(b.start)+' --> '+stamp(b.start+(b.captionFrames??b.frames)/30),b.text,''].join('\n')).join('\n'))
// HyperFrames requires literal clip durations in the entry HTML.
const index=fs.readFileSync('index.html','utf8')
const next=index.replace(/data-duration="[\d.]+"/g,'data-duration="'+duration+'"')
if(index!==next)fs.writeFileSync('index.html',next)

const preview=fs.readFileSync('xem-thu.html','utf8')
const time=stamp(duration).slice(3,8)
const updated=preview.replace(/<small>\d+ cảnh/,"<small>"+scenes.length+" cảnh").replace(/id="(total|end)">[0-9:]+/g,'id="$1">'+time).replace(/max="[0-9.]+"/,'max="'+duration+'"')
if(updated!==preview)fs.writeFileSync('xem-thu.html',updated)

// Local file previews cannot fetch WAV bytes with fetch(). Supply signed PCM
// for sample-accurate Web Audio playback without running a server.
const sound=fs.readFileSync('assets/mix.wav')
const data=sound.indexOf('data')+8
if(sound.readUInt32LE(24)!==24000||sound.length-data!==Math.round(duration*24000)*2)throw Error('Chạy npm run audio trước')
fs.writeFileSync('assets/preview-audio.js','window.previewPCM="'+sound.subarray(data).toString('base64')+'"')
