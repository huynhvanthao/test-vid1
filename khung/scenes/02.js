directors['02']=({u,p})=>{
 const child=false
 const f=gesture(u,.02,.55,child?2:2.49)
 return shot('home',seat(467)+fixedSeat(803)+
  actor('muc',467,562,{sit:1,talk:!child,lean:16+21*f,hand:[98,-161],left:[-67,-144-45*f],tilt:7-13*f,mood:'smile'})+
  kid(803,562,{dir:-1,sit:1,size:.84,talk:child,hold:'song',propSize:.72,hand:[99,-144-28*f],tilt:-8+9*p,mood:'laugh'}),
  (child?1.85:1.51)+.09*p,child?748:615,372)
}
