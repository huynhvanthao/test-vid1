function locate(t){
  // Chrome can report a seek one microsecond before a cue. Snap to the nearest audio sample.
  t=Math.round(t*24000)/24000
  const scene=film.findLast(a=>a.start<=t)
  const local=Math.round((t-scene.start)*24000)/24000,b=scene.beats.findLast(b=>b.at<=local)
  // The audio edit and the original poses have separate clocks. Cue boundaries
  // coincide exactly, so a shot can be retimed without shifting other gestures.
  const elapsed=local-b.at,progress=clamp(elapsed/(b.end-b.at))
  const u=progress*(b.motionEnd-b.motionAt)
  return {scene,b,s:b.shot,t:b.motionAt+u,u,p:ease(progress),elapsed,local}
}
function caption(text){
  const words=text.split(' '),rows=['']
  for(const word of words){
    if((rows.at(-1)+word).length>(text.length>57?Math.ceil(text.length/2)+3:57))rows.push('')
    rows[rows.length-1]+=(rows.at(-1)?' ':'')+word
  }
  return rows.map((l,i)=>txt(640,665-(rows.length-1-i)*40,l.replace(/(\d+|bốn mươi ba giây|mười lăm phút|bốn mươi lăm phút|một tiếng|ba về rồi|ngày cưới|ngày mai|ngày nào|ăn hành|chú rể|mười lăm phút|tự động|đến hạn|cả đời|mười phút|trống trơn|cái tô|nửa đêm|tương lai)/gi,'<tspan fill="#72f9dd">$1</tspan>'),32,'#fff',600)).join('')
}
function frame(seconds){
  time=Math.max(0,Math.min(seconds,filmDuration))
  const info=locate(time),{scene,b,s,t,u}=info
  mouthLevel=Number(b.levels[Math.floor(info.elapsed*30+.00001)]||0)/9
  autoAnchor=autoScreen=null
  const image=directors[scene.id](info)
  const displayClock=overlay(info)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" font-family="Arial,sans-serif" stroke-linecap="round" stroke-linejoin="round">${defs}`+
    box(0,0,1280,720,'#050716')+image+box(0,0,1280,720,'url(#vignette)')+accents(info)+displayClock+
    (info.elapsed>=(b.captionFrames??b.frames)/30?'':box(0,515,1280,205,'url(#shade)')+at(0,5*(1-ease(u*7)),caption(b.text)))+
    at(0,0,box(0,0,1280,720,'#030510'),1,0,ease((time-filmDuration+.44)/.44))+'</svg>'
}
const screenNode=document.querySelector('#screen')
function drawTime(t){screenNode.innerHTML=frame(t)}
drawTime(0)
