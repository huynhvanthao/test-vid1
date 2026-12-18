// In the ward the hands share a single anchor throughout the last collection.
function ward(info,o={}){
 const {s,u,p,b}=info,awake=s>='13.01',near=s>='09.04'
 const pull=awake?ease((time-starts['13.04'])/.95):0
 const x=644-34*pull
 const base=box(242,352,387,170,'#5b7998',20,ice,5)+box(269,495,21,73,ink)+box(572,495,21,73,ink)+
   at(392,327,box(-113,-91,226,183,'#adc9d8',38),1,-15)
 const shake=sin(time*27)*(s==='11.07'?4:1)
 const touch=s==='09.04'?ease(u/.8):near?1:0
 const handX=535+shake,handY=387+shake
 const grandma=actor('old',429,559,{bedridden:true,sit:1,lean:10,tilt:-9+4*sin(time*1.8)+(s==='11.05'?13*gesture(u,.11,.45,1.06):0),look:b.role==='Mẹ'?6:0,hand:[handX-429,handY-559],talk:b.role==='Mẹ',mood:o.rest?'sleep':o.mom||'smile'})
 const blanket=path('M246 398Q346 368 464 413L607 409V524H248Z','#4a7992',ice,4)+line('M260 421Q340 399 465 439','#72aac3',6)
 const m=dad(x,562,{sit:1,dir:-1,tilt:awake?-6:11,lean:13,mood:awake?'smile':'sad',talk:b.role==='Mực',
   hand:[lerp(41,x-handX,touch),lerp(-128,handY-562,touch)],left:[-48,-157],...o.dad})
 const childX=920-70*pull
 const sit=s>='10.03'?ease((time-starts['10.03']-.42)/.97):0
 const chairX=childX+103*clamp(1-(time-starts['10.03'])/.81)
 const girl=(s>='10.03'?at(chairX,560,fixedSeat(0,0),.81):'')+kid(childX,560,{size:.81,sit,dir:-1,lean:8,tilt:-8+5*sin(time*2),talk:b.role==='Bông',mood:'sad',hand:[85,-148],left:[-87,-138],leftReach:s==='10.03'?1-p:0,...o.kid})
 const dawn=awake?ease((time-starts['13.06'])/7):0
 return shot('ward',glow(828,204,658,gold,dawn*.46)+base+grandma+blanket+fixedSeat(x)+m+
  (near?dot(handX-4,handY,11,'#37486a')+line('M'+(handX-5)+' '+(handY-5)+'l5 10',ice,2):'')+
  (o.hide?'':girl)+(o.extra||''),o.z||1.26,o.x||651,o.y||346)
}
directors['09']=info=>{
 const {s,u,p}=info
 if(s==='09.02'){
  const f=(u+.85)%.96
  return ward(info,{hide:true,z:1.54,x:517,mom:f<.54?'angry':'shock',dad:{hold:'apple',hand:[88,-148-55*gesture(f,0,.14,.73)],tilt:17},extra:desk(535,458,241)+noodles(535,426,0)+at(529,411,items.apple(),.75)})
 }
 if(s==='09.03')return ward(info,{z:1.77,x:466,mom:'sad'})
 if(s==='09.04')return ward(info,{z:2.44,x:535,y:382})
 if(s==='09.05')return ward(info,{z:1.48-.26*p,x:565+72*p,dad:{tilt:12+9*p}})
 return ward(info,{z:s==='09.01'?1.04+.14*p:1.23})
}
