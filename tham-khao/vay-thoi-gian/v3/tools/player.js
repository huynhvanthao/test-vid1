// Keep timing independent of HTMLMediaElement throttling in long previews.
function makePlayer(){
 const ctx=new AudioContext({sampleRate:24000})
 const bytes=Uint8Array.from(atob(window.previewPCM),c=>c.charCodeAt(0))
 delete window.previewPCM
 const pcm=new Int16Array(bytes.buffer)
 const buffer=ctx.createBuffer(1,pcm.length,24000)
 const channel=buffer.getChannelData(0)
 for(let i=0;i<pcm.length;i++)channel[i]=pcm[i]/32768
 let track=null,position=0,anchor=0,stopAt=buffer.duration
 function stop(){
   if(!track)return
   track.onended=null
   track.stop()
   track.disconnect()
   track=null
 }
 function start(){
   stop()
   track=ctx.createBufferSource()
   track.buffer=buffer
   track.connect(ctx.destination)
   stopAt=focus43?film[12].start:buffer.duration
   anchor=ctx.currentTime
   track.onended=()=>{
     position=stopAt
     stop()
     audio.onpause?.()
     sync(true)
     if(position>=buffer.duration)audio.onended?.()
   }
   track.start(anchor,position,Math.max(0,stopAt-position))
 }
 return {
  duration:buffer.duration,readyState:4,
  get paused(){return !track},
  get currentTime(){return track?Math.min(stopAt,position+(ctx.currentTime-anchor)):position},
  set currentTime(t){
    position=Math.round(Math.max(0,Math.min(t,buffer.duration))*24000)/24000
    if(track)start()
  },
  async play(){
    if(position>=buffer.duration)position=0
    const ready=ctx.resume()
    start();this.onplay?.()
    await ready
  },
  pause(){position=this.currentTime;stop();this.onpause?.()},
  reschedule(){this.currentTime=this.currentTime}
 }
}
