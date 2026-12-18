// The keepsake changes hands twice. Same binding, old pencil marks and illustration.
function leaf(x,y,body='',rotation=0,scale=1){
  const base=box(-310,-199,620,421,'#924d42',18)+box(-305,-207,610,420,'#d69a5f',15)+
    box(-305,-216,610,419,'#fff1cb',12)+repeat(11,i=>line('M-241 '+(-166+33*i)+'h514','#d7c4a9',1.5))+
    repeat(7,i=>line('M-320 '+(-168+i*54)+'h49','#4c5570',9)+dot(-268,-168+i*54,9,'#775846'))+flower(263,-169,17,pink)
  return at(x,y,base+body,scale,rotation)
}
function flipLeaf(t){
 const f=clamp(t)
 return at(0,0,path('M-301-215Q'+(315-161*f)+' '+(-215-73*f)+' 303-210V199H-301Z','#fff7d9','#cfac72',2),1,0,1-ease(f))
}
function pagePicture(t,married=false){
 if(married)return at(0,-37,actor('muc',-102,126,{size:.56,groom:true,mood:'smile',hand:[117,-157],hold:'greens'})+
  actor('linh',102,126,{size:.56,dir:-1,bride:true,mood:'laugh',hand:[88,-132]})+line('M-138 76H138','#926956',8)+noodles(-49,56,1,false,.55)+noodles(49,56,1,true,.55)+
  path('M0-69C-42-92-17-124 0-104C17-124 42-92 0-69Z',pink))
 const d=t-.45,pose=d<2.32?paperRun(d):null,reach=ease((d-1.97)/.5)
 const x=(pose?pose.x:560)*.40-260
 const route=travel(0,0,1,x,x+42.4,1)
 const scoop=gesture(d,3.13,3.72,4.47),move=ease((d-3.54)/.92),drop=ease((d-4.64)/.33)
 const arm=[78+51*move,-148-71*scoop]
 const handX=x+.4*arm[0],handY=111+.4*arm[1]
 const boy=actor('muc',x,111,{size:.4,pose,route,hand:arm,reach,lean:14*move,tilt:9*reach,mood:drop?'smile':''})
 const tipX=27+79*move,tipY=79-36*scoop
 const chop=at(handX,handY,line('M0 0l'+(tipX-handX)+' '+(tipY-handY)+'M3-4L'+(tipX-handX)+' '+(tipY-handY-3),'#814738',3),1,0,reach)
 return line('M-252 112H254','#866447',4)+'<clipPath id="in-page"><rect x="-247" y="-184" width="502" height="317"/></clipPath><g clip-path="url(#in-page)">'+boy+'</g>'+noodles(28,89,1,d<3.2,.65)+noodles(113,89,1,drop>.74,.65)+chop+
  (d>3.2?scallion(tipX,tipY+4*drop,.82):'')
}
function bookView(content,f=1,turn=0,z=1.24){
  return shot('home',leaf(640,326,content+(f<1?flipLeaf(f):''),turn),z,640,335)
}
function promisePage(f=0){
 return txt(0,-90,'Sau này…',34,'#9d4d49')+txt(0,-17,'bà ăn phở với tui',42,navy)+txt(0,51,'cả đời được không?',42,navy)+
  at(0,0,line('M-136 86Q-14 99 149 82',ruby,5),1,0,f)+flower(0,151,22,melon)
}
function meetingPage(){
 return pagePicture(0,true)+txt(0,133,'00:00',37,'#bb4b48',800)+txt(0,178,'HẸN ÔNG Ở BẾP',33,ink,900)
}
