const directors={}
function shot(place,objects,zoom=1,x=640,y=352,warm=.8,pan=0){
  // Keep hands, props and floors in one coordinate system. The distant set
  // moves more slowly than the actors as the camera tracks across it.
  const lens=.79+.08*ease((zoom-1.1)/.54)
  if(autoAnchor)autoScreen=[640+(autoAnchor[0]-x)*lens*zoom,352+(autoAnchor[1]-y)*lens*zoom]
  const bgZoom=.97+(zoom-1)*.53
  const background=g(`translate(640 348) scale(${bgZoom}) translate(${-640-(x-640)*.53} ${-352-(y-352)*.53})`,locationArt(place,warm,pan))
  return background+g(`translate(640 352) scale(${zoom*lens}) translate(${-x} ${-y})`,objects)
}
// 07.02 • Mực chạy trên cuốn giấy lật. Tọa độ tính từ mặt sàn, trước khi máy quay di chuyển.
function paperRun(t){
  // Phanh từ bước thứ tư. Tích phân tốc độ để hông dừng đúng x=560.
  const dt=clamp((t-1.11)/.86)
  const x=t<1.11?366.5+450*(t-1.11):366.5+387*(dt-dt**3+.5*dt**4)
  const phase=(t-.15)/.32
  const drive=1-ease((t-1.26)/.68)
  const settle=1-ease((t-1.78)/.54)
  const dip=gesture(t,1.65,1.84,2.19)
  const bob=9.5*cos(2*PI*(phase-.31))*drive
  const hip=-124+bob+dip*10
  const lean=drive*(21+2*sin(2*PI*(phase-.08)))-5*gesture(t,1.38,1.63,1.84)+dip*9
  function leg(k){
    // Bước cuối ngắn hơn. Chân xa dừng sau hông, chân gần dừng trước hông.
    const parity=k>0?1:0
    const i=Math.min(4+parity,2*Math.floor((phase-parity)/2)+parity)
    const mark=j=>j===4?507:j===5?613:-36+144*j
    const h=t-(.15+.32*i),base=mark(i)
    const contact=i>=4?Infinity:.215
    let ax=base,ay=-18,angle=0,pivot='sole'
    if(h<.048){
      angle=-9*(1-ease(h/.048))
      pivot='heel'
    }else if(h>contact-.09&&h<=contact){
      angle=39*ease((h-contact+.09)/.09)
      pivot='toe'
    }
    if(pivot!=='sole'){
      // Khóa điểm tiếp xúc khi xoay giày quanh gót hoặc mũi.
      const a=angle*PI/180,edge=pivot==='heel'?-11:39
      ax+=edge*(1-cos(a))+15*sin(a)
      ay=-3-15*cos(a)-edge*sin(a)
    }
    if(h>contact){
      pivot='air'
      const u=clamp((h-contact)/(.64-contact))
      const toe=39*PI/180,heel=-9*PI/180
      const launch=base+39*(1-cos(toe))+15*sin(toe)
      const land=mark(i+2)-11*(1-cos(heel))+15*sin(heel)
      const tuck=sin(PI*u)**2*(1+.42*cos(PI*u))
      const lift=i===3?.59:i===2?.86:1
      ax=lerp(launch,land,ease(u))-(i<3?22:10)*sin(PI*u)**2
      ay=lerp(-3-15*cos(toe)-39*sin(toe),-3-15*cos(heel)+11*sin(heel),ease(u))-61*lift*tuck
      angle=lerp(39,-9,ease(u))+37*lift*tuck
    }
    // Dựng khớp gối từ hông và cổ chân với chiều dài hai đoạn bằng nhau.
    const dx=ax-x,dy=ay-hip,d=Math.hypot(dx,dy)
    const bend=Math.sqrt(Math.max(0,60*60-d*d/4))
    const knee=[dx/2+dy*bend/d,hip+dy/2-dx*bend/d]
    return {dx,ay,angle,knee,pivot,base}
  }
  function arm(k){
    // Tay đối diện đánh tới trước khi chân chạm sàn, cổ tay theo khuỷu.
    const pump=k*cos(PI*(phase+.17))*(1-.82*ease((t-1.35)/.47))
    const theta=-.39+1.08*pump
    const forearm=theta+1.53-.14*k*sin(PI*(phase+.17))*drive-.53*(1-drive)
    const rootX=lean+8*pump,rootY=hip-75-3*pump
    const elbow=[rootX+52*sin(theta),rootY+52*cos(theta)]
    const hand=[elbow[0]+50*sin(forearm),elbow[1]+50*cos(forearm)]
    return {rootX,rootY,elbow,hand}
  }
  return {x,hip,settle,lean,bob,leg,arm,drive}
}

