function candle(x,y,lit,k=1){
 return at(x,y,box(-5,-1,10,24,cream,4)+txt(0,0,'5',62,pink,900)+
  (lit?glow(0,-64,55,gold,.58)+dot(0,-60,7,gold,11+2*sin(time*21)):'') ,k)
}
function cap(x,y,r=0){
 return at(x,y,path('M-33 10L0-55 33 10Z','#9d69df',ice,3)+dot(0,-55,8,gold)+line('M-18-14l30-9',pink,7),1,r)
}
directors['07']=({s,p,u,b})=>{
 const late=s>='07.08',sleep=s==='07.11',lone=s==='07.08'||s==='07.09',d=s==='07.08'?ease((u-.25)/1.36):0
 const reach=s==='07.08'?gesture(u,.33,.94,1.83):0
 const x=lone?689:745,y=562
 const hand=s==='07.08'?[82,-48-125*d]:sleep?[76,-179]:[82,-163-35*p]
 const seated=sleep||s==="07.10"
 const girl=(seated?at(x,y,fixedSeat(0,0),.71):"")+kid(x,y,{dir:-1,size:.71,sit:seated?1:0,hand,tilt:sleep?65:late?14:8,lean:sleep?32:10+26*reach,
   mood:sleep?'sleep':s<'07.03'?'laugh':'sad',talk:b.role==='Bông',tear:s==='07.09'?.4*p:0})
 if(s==='07.08')return shot('home',seat(268)+fixedSeat(938)+girl+
   cap(365,543,13)+cap(867,548,-55)+cap(631,532-89*d,-32+35*d)+
   desk(1098,437,210)+box(1025,395,128,39,cream,11),1.21+.31*p,622,377)
 const cake=at(late?520:613,431,box(-79,-58,158,64,'#f19094',18,cream,3)+dot(0,-52,79,cream,17)+
  repeat(4,i=>box(-52+i*33,-92,7,37,'#5da1d1',2)+(late?'':dot(-49+i*33,-100,5,gold,10)))+
  (late?'':candle(0,-78,true,.86)),late?.72:.86)
 return shot('home',fairy(-61,167)+(late?'':repeat(5,i=>at(191+219*i,172+20*sin(time*3+i),[cap(0,0,-10),star(0,0,28,gold)][i%2])))+
  (lone?'':seat(466)+dad(466,562,{sit:1,hand:[98,-170],lean:13,mood:late?'sad':'smile',tilt:16,tear:sleep?p:0}))+
  (!late?actor('linh',877,562,{dir:-1,lean:27,tilt:7,hand:[105,-143],mood:s<'07.03'?'smile':'sad',talk:s==='07.04'}):'')+
  girl+desk(635,439,523)+cake+(late?candle(x-hand[0]*.71,562+hand[1]*.71-11,false,.91):'')+
  (s==='07.01'||s==='07.10'?watch(640,125,late?'22:00':'18:00',ice,.82):''),sleep?1.84+.22*p:lone?1.78:1.15+.11*p,sleep?711:lone?614:655,late?380:356)
}
