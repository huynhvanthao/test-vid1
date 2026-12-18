directors['03']=({s,u,p})=>{
 if(s<='03.03'){
   const f=s==='03.01'?0:s==='03.02'?0:ease(u/.57)
   const t=s==='03.01'?Math.min(.65,u):.65
   const back=pinned(t,()=>actor('old',956,533,{dir:-1,hand:[95,-231]})+actor('chop',277,551,{sit:1,hold:'pen',tilt:14})+desk(307,432,241))
   if(s==='03.03')return shot('school',at(638,339,box(-262,-185,524,356,cream,9)+txt(-142,-104,'x = ?',46,ink)+
    at(0,28,path('M-141-24Q-9-92 22 9T162-48Q168 107 38 104Q-52 93-51 28Q-56-8-142 18Z','#69b78a',ink,5)+
     path('M-111-36l11-44 19 33 21-38 15 41',gold,ink,4)+dot(-113,-4,8,ink)+repeat(Math.floor(9*p),i=>at(-16+i*15,13+42*sin(i*.32),line('M-9 0q9 17 18 0',ink,3)))+txt(173,-63,'?',57,ruby),f),1,-6),1.43)
   return shot('school',back+seat(550)+actor('muc',550,562,{sit:1,lean:21,hand:[105,-157+Math.sin(time*23)*5],hold:s==='03.01'?'phone':'pen',sweat:true,tilt:23})+desk(641,443,361)+box(583,425,152,12,cream),1.16+.23*p)
 }
 if(s<='03.05'){
   const k=s==='03.04'?Math.min(1.24,u):1.24
   return shot('home',pinned(k,()=>actor('mom',847,563,{dir:-1,hand:[85,-189],hold:'sticks',mood:'angry',tilt:12})+repeat(5,i=>noodles(776,394-i*9,0)))+
    seat(463)+actor('muc',463,562,{sit:1,hold:'pad',hand:[69,-169+7*sin(time*14)],left:[33,-169],mood:'laugh',tilt:9*sin(time*4)})+
    desk(658,436,558)+at(589,381,box(-14,-63,32,120,ink,9,ice,4)+glow(-19,0,173,blue),1,8),1.37)
 }
 const wait=s==='03.06',interrupt=s==='03.08'
 const girl=()=>actor('linh',789,558,{dir:-1,mood:interrupt||s==='03.09'?'laugh':'smile',talk:interrupt,tilt:interrupt?12*p:6,hand:[75,-141],hold:'bag'})
 return shot('gate',actor('muc',493,558,{tilt:wait?14*sin(u*6):-9,talk:s==='03.07',mood:s==='03.09'?'shock':'',sweat:true,
  hand:[75,-164-56*(wait?gesture(u,0,1.3,2.3):p)],hold:wait?'phone':''})+(wait?pinned(.4,girl):girl()),wait?1.15:1.61,interrupt?723:583,336)
}
