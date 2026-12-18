function fan(x,y,angle){
  return at(x,y,line('M0 0v131m-53 0h106','#7198ad',14)+dot(0,0,86,'#113552')+
   at(0,0,repeat(3,i=>at(0,0,path('M-4 1Q-53-54 6-74Q55-63 12 2Z','#4fa8b4'),1,120*i)),1,angle)+
   line('M0-86a86 86 0 1 0 .01 0',ice,5)+repeat(10,i=>at(0,0,line('M0 0V-83','#ffffff69',2),1,i*36))+dot(0,0,14,ice))
}
function bug(x,y,t){
 return at(x,y,line('M0 0l24 17m-17-8-9 19m4-18-18 11',ink,3)+dot(-6,1,15,navy,7)+dot(9,4,7,ink)+dot(11,2,2,ice)+
  at(-6,0,dot(-9,-12,6,'#ddeaffc9',15)+dot(5,-14,6,'#efffffca',17),1,32*sin(t*75)))
}
function sleepRoom(t,z,paused,awake=0){
 const a=paused?.42:t
 const hand=paused?1:gesture(t,.03,.45,1.21)
 return (paused?pinned.bind(null,1.2):f=>f())(()=>shot('bed',fan(948,354,a*821)+box(284,367,523,180,'#294668',30,ice,4)+
  dot(393,354,115,cream,44)+at(410,317,head('muc',awake?'shock':'sleep',-37+12*awake),1.09)+
  path('M491 338Q621 272 814 351V519H481Z','#147481',ice,4)+line('M540 337v171','#35b6b1',14)+
  line('M480 361L421 402 283 '+(351+49*hand),navy,18)+dot(283,351+49*hand,16,navy)+desk(213,431,192)+
  at(231+sin(a*44)*3,383,watch(0,0,'06:00',gold,.7)),z,567,339,.2))
}
directors['02']=({s,u,p})=>{
 if(s==='02.01')return sleepRoom(u,1.04+.27*p,false)
 if(s==='02.02')return phoneLoan(15,'Từ tương lai',p,gesture(u,3.1,3.49,3.7))
 if(s==='02.03'){
  const f=Math.min(.18,u)
  return pinned(f,()=>shot('bed',fan(386,328,f*780)+bug(768,288+32*f,f)+
   glow(759,286,90,gold,.27)+line('M900 101v84H845v27',ice,18)+dot(845,231+f*240,11,blue,15)+
   box(771,376,146,102,'#335b86',21,ice,4)+at(613,312,rays(ease((u-.18)/.6),teal),1.5),1.31+.61*p,523+190*p,324))
 }
 if(s==='02.04'){
  const f=gesture(u,.96,1.42,1.94)
  return shot('bed',actor('muc',506,562,{mood:'angry',hand:[98,-158-44*f],left:[98,-250+48*f],lean:11+18*f,tilt:7})+
   (u<1.42?bug(604,360,.18):at(604,360,rays(ease((u-1.42)/.51),gold))),1.97,573,343)
 }
 const t=Math.ceil(898*(1-ease(u/2.1)))
 return sleepRoom(u,1.12,u<2.1)+watch(646,146,two(Math.floor(t/60))+':'+two(t%60),teal)
}
