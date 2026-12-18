function baby(x,y,f=0){
 return at(x,y,box(-47,-36,94,137,'#ffe7b5',35)+dot(0,0,37,navy)+line('M-20 0q6 5 12 0m12 0q6 5 12 0',ice,4)+
  line('M-9-33q-6-24 11-15t0 9',navy,6)+dot(0,16,4+f*5,cream,3+f*7)+path('M-44 35L38 89Q-46 133-44 35Z','#ffc795'),1,14)
}
directors['06']=({s,u,p})=>{
 if(s>='06.07')return device(box(-150,-185,300,355,'#654451',19)+baby(0,-57,gesture(u,.43,1,1.55))+
  line('M-11 186L17 50',navy,34)+dot(14,58,16,'#a86162')+line('M60 17Q85 83 13 60',navy,17)+dot(15,59,12,navy)+
  badge(0,-169,'▶  00:03',ice)+watch(0,192,'00:0'+Math.floor(2+p*1.5),teal,.68),1.09+.18*p)
 const n=s>='06.04',a=balance(time).seconds
 if(s==='06.06')return shot('bed',seat(521)+dad(521,562,{sit:1,mood:'sad',hand:[97,-164],hold:'phone',tilt:18,tear:p})+
  fixedSeat(764)+actor('mom',764,562,{dir:-1,sit:1,hand:[131,-165],lean:18,tilt:15,mood:'smile'})+
  glow(609,389,161,teal)+repeat(3,i=>at(645+i*17,378,line('M0-19q16 19 0 38',ice,3),.7+i*.28,0,.52+.38*sin(time*6+i))),1.6)
 return shot('ward',actor('mom',316,559,{hold:'phone',hand:[85,-204],mood:'smile',tilt:-8})+
  fixedSeat(864)+actor('linh',864,562,{sit:1,dir:-1,lean:13,tilt:14,mood:'smile'})+
  dad(578,562,{hand:[71,-161],left:[58,-146],mood:n?'shock':'smile',talk:s==='06.03'||s==='06.04',tilt:14})+
  (n||a?baby(653,344):baby(808,353)),a?1.12:n?1.62:1.13+.08*p,622,336)
}
