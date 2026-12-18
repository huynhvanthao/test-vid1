// Seconds are local to each scene. Sampling the same frame never needs previous frames.
const blendPoint=(a,b,f)=>[lerp(a[0],b[0],f),lerp(a[1],b[1],f)]
const gesture=(t,start,peak,end)=>ease((t-start)/(peak-start))*(1-ease((t-peak)/(end-peak)))

// Trapezoidal speed with smooth starts and stops. The stride is measured in stage units.
function travel(t,start,duration,from,to,steps,run=false,lead=0){
  const u=clamp((t-start)/duration),r=run?.14:.17
  const integral=v=>v*v*v*(1-v*.5)
  const d=u<r?r*integral(u/r):u>1-r?1-r-r*integral((1-u)/r):u-r/2
  const progress=d/(1-r)
  const speed=ease(u/r)*ease((1-u)/r)
  return {x:lerp(from,to,progress),dir:Math.sign(to-from)||1,progress,
    gait:{q:steps*progress,stride:Math.abs(to-from)/steps,speed,run,lead}}
}

// Each foot stays planted until push-off. Running includes a short flight phase.
function footPose(gait,k,size){
  const {q,lead,speed,run}=gait
  const stride=gait.stride/size
  const phase=(q+(k<0?1:0)+lead)%2
  const liftAt=1-(run?.30:.035)*speed
  const swing=clamp((phase-liftAt)/(2-liftAt))
  const height=sin(PI*swing)**2
  const x=(.5-phase+2*ease(swing))*stride
  const angle=height*(run?53:27)*cos(PI*swing)
  return [x,-18-height*(run?54:29),angle]
}

function poseLeg(k,hip,sit,gait,size,c,jump,pose){
  const step=pose?.leg(k)
  const [fx,fy,angle]=step?[step.dx,step.ay,step.angle]:gait?footPose(gait,k,size):[k*35,-18,0]
  const x=lerp(fx,49+k*20,sit),y=lerp(fy,-18,sit)-clamp(jump/65)*(k===1?22:11)
  const dy=y-hip
  // Two-link leg. Flex toward the direction of travel, then fold onto the seat.
  const bend=Math.sqrt(Math.max(0,59**2-(x*x+dy*dy)/4))
  const w=gait?gait.speed:clamp(jump/40)
  const d=Math.max(1,Math.hypot(x,dy))
  let kx=lerp(x*.5+lerp(k*3,bend*dy/d,w),x+5,sit)
  let ky=lerp(hip+dy*.5-w*bend*x/d,hip+9,sit)
  if(step)[kx,ky]=blendPoint([kx,ky],step.knee,pose.settle)
  const color=gait&&k===-1?'#24304a':navy
  const boot=path('M-11-5H9Q15 1 27 1Q39 1 39 15H-11Z',color)+line('M-11 15H39',c,6)
  return line(`M0 ${hip}L${kx} ${ky}L${x} ${y}`,color,16)+
    g(`translate(${x} ${y}) rotate(${angle}) scale(${gait||sit||k===1?1:-1} 1)`,boot)
}
function actor(id,x,y=562,o={}){
  const {size=1,mood='',hold='',alpha=1,jump=0,route,pose}=o
  if(route)x=route.x
  const dir=route?.dir??o.dir??1,gait=route?.gait
  const c=o.auto?'#56627b':colors[id],sit=Number(o.sit||0)
  const seed=id.charCodeAt(0)*.57+id.length*1.3
  const cycle=o.auto?1.4:time*(2.05+.11*(id.length%3))+seed
  const breath=sin(cycle),sway=sin(cycle*.62)
  const q=(gait?.q||0)+(gait?.lead||0),speed=gait?.speed||0
  const running=gait?.run, swing=cos(PI*q)*speed
  const bob=speed*(running?9*cos(2*PI*(q-.20)):4*cos(2*PI*(q-.07)))
  const hip=pose?.hip??lerp(-124+bob+(o.crouch||0),-100,sit)
  const lean=(pose?.lean||0)+(o.lean||0)+sway*2.6+speed*(running?23:8)+sin(sit*PI)*13
  const laugh=mood==='laugh'?3*(1+sin(time*10+seed)):0
  const shoulder=hip-77+breath*2.1-laugh
  const neck=shoulder-79-bob*.25-(pose?.bob||0)*.44
  const hx=lean*1.38+sin(cycle-.55)*1.4
  let body=o.bedridden?'':poseLeg(-1,hip,sit,gait,size,c,jump,pose)+poseLeg(1,hip,sit,gait,size,c,jump,pose)
  body+=line(`M0 ${hip} Q${lean*.25} ${hip-48} ${hx} ${neck+43}`,navy,21)
  if(id==='la')body+=at(lean,shoulder,box(-55,-15,42,85,c,10,navy,5)+box(-69,21,20,41,c,6,navy,4),1,swing*6)
  if(id==='rich'||id==='guard')body+=at(lean,shoulder,path('M-8-6H8L5 7 11 41 0 51-9 41-4 7Z',c),1,swing*9)
  if(['mom','linh','wife','old'].includes(id))body+=at(lean,shoulder-8,path('M-21-8Q0 2 21-8L0 18Z',c)+line('M-10 4l-19 32',c,7),1,swing*10+3*sway)

  if(id==='bong')body+=at(lean,shoulder,path('M-21-6Q0 9 21-6L34 71Q2 82-35 71Z',gold,cream,3)+flower(0,32,13,melon))
  if(o.groom)body+=at(lean,shoulder-4,
    path('M-24 0L20 0 24 76 -21 76Z','#263250',ice,2)+path('M-16-1L15-1 0 40Z','#fffae9')+
    path('M-15-5L15 9V-5L-15 9Z',pink,navy,2)+dot(0,2,4,gold)+
    line('M-33-1Q-21 50 31 4',c,6)+[-32,30].map(k=>box(k-8,-12,16,31,c,7,navy,3)).join(''),1,sway*2)
  if(o.bride)body+=at(lean,shoulder,
    path('M-25-2Q-14-13 0 0Q12-13 25-2L20 56Q40 91 68 '+(sit?106:176)+'Q8 '+(sit?119:196)+'-68 '+(sit?106:176)+'Q-42 97-19 56Z','#fff5ed','#b5b4d5',3)+
    line('M-19 52Q0 60 20 52',purple,6)+flower(12,54,7,pink),1,2*sway)
  function arm(k){
    const target=k>0?o.hand||(hold?[94,-172]:null):o.left
    const idle=[lean+k*(42+3*sin(cycle+k)),shoulder+74+2*sin(cycle+.4*k)]
    const rest=blendPoint(idle,k>0?[79,-118+2*breath]:[24,-116+2*sway],sit)
    const swingX=-k*cos(PI*(q-.06))
    const stride=[lean+(running?25:10)+swingX*(running?68:62),
      shoulder+(running?23-31*swingX:87-28*swingX**2-8*swingX)]
    let hand=blendPoint(rest,stride,speed)
    if(target)hand=blendPoint(hand,target,k>0?o.reach??1:o.leftReach??1)
    if(o.rub)hand=blendPoint(hand,[hx+(k>0?28:-7),neck+9+4*sin(17*time+k)],Number(o.rub))
    let [u,v]=hand
    const elbow=blendPoint([(lean+u)/2+k*(17+sit*8),(shoulder+v)/2+11],
      [lean-k*43*cos(PI*(q-.08))-(running?25:9),shoulder+43-11*swingX**2],speed*(target?1-(o.reach??1):1))
    let [ex,ey]=elbow
    let sx=lean,sy=shoulder
    if(pose){
      const drive=pose.arm(k),weight=pose.settle*(1-(o.reach||0)*(k>0?1:0))
      ;[sx,sy]=blendPoint([sx,sy],[drive.rootX,drive.rootY],weight)
      ;[ex,ey]=blendPoint([ex,ey],drive.elbow,weight)
      ;[u,v]=blendPoint(hand,drive.hand,weight)
    }
    const armPath=`M${sx} ${sy}L${(sx+ex*4)/5} ${(sy+ey*4)/5}Q${ex} ${ey} ${(u+ex*4)/5} ${(v+ey*4)/5}L${u} ${v}`
    const ink=pose&&k<0?`rgb(${20+20*pose.settle},${27+25*pose.settle},${48+34*pose.settle})`:navy
    const band=k>0&&id==='muc'?dot(u*.81+ex*.19,v*.81+ey*.19,9,o.low?'#ff4d5f':c):''
    return {hand:[u,v],svg:line(armPath,ink,14)+dot(u,v,12,ink)+band}
  }
  const left=arm(-1),right=arm(1)
  const angle=(o.tilt||0)+sin(cycle-.62)*2+swing*2+speed*(running?7:2)
  if(!o.rub)body=pose?left.svg+body+right.svg:body+left.svg+right.svg
  body+=at(hx,neck,head(id,mood,angle,o.back,o))
  if(o.auto)autoAnchor=[x+dir*hx*size,y-jump+(neck-83)*size]
  if(o.rub)body+=g('',left.svg+right.svg).replaceAll(navy,'#2e405c')
  if(hold)body+=at(...right.hand,prop(hold),o.propSize??1,(o.turn||0)+sway*2)
  if(o.other)body+=at(...left.hand,prop(o.other),o.leftSize||1,o.leftTurn||0)
  if(o.extra)body+=o.extra({hx,neck,hip,lean,shoulder,right,left})
  
  return g('',dot(x,y+3,(76-jump*.28)*size,'#05081788',8*size)+
    at(x,y-jump,`<g transform="scale(${dir} 1)" style="filter:drop-shadow(0 0 2.8px #c6ebff)">${body}</g>`,size),alpha)
}
