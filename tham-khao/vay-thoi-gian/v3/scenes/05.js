// Two pulses for a request. Three for an answer. Same sound and hand motion in 13.
function squeeze(x,y,t,n,k=1,sore=false){
 const c=n===2?pink:teal
 const h=repeat(n,i=>{
   const d=t-.34*i,f=ease(d/.39)
   return (d>=0?at(0,0,line('M-31-14l-8-7m69 10 10-8',c,5),1+.86*f,0,1-f):'')+
    (d>=0?dot((i-(n-1)/2)*24,-51,7,c):'')
 })
 const close=Array.from({length:n},(_,i)=>gesture(t,.34*i-.08,.34*i+.04,.34*i+.23)).reduce((a,b)=>a+b,0)
 return at(x,y,glow(0,0,75,sore?ruby:c,sore?.74:.22)+dot(-10,0,15,navy,12,ice,2)+
  at(8-close*4,0,dot(0,0,16,sore?'#77334a':'#343e60',14,ice,2)+line('M-9-7l4 14m2-15 4 13',sore?melon:'#879ec0',3),1,-11*close)+h,k)
}
function wedding(z=1.25,s='',p=0,u=0){
 const young=s&&s<'05.04',late=s>='05.08',ring=s>='05.06'
 const t=s==='05.02'?u-.13:s==='05.03'?u-.11:s==='05.04'?u-1.1:s==='05.11'?u-.36:s==='05.06'?u%1.3-.19:-1
 const n=s==='05.03'||s==='05.11'?3:2
 const guest=late?seat(185)+fixedSeat(1077):young?'':actor('chop',179,567,{hold:'camera',hand:[81,-214],tilt:7*sin(time*5)})+
  actor('mom',1053,560,{dir:-1,hand:[60,-190],tilt:7,mood:'smile'})
 return shot(young?'gate':late?'late':'party',guest+
  dad(528,561,{groom:!young,hand:[112,-161],tilt:late?17:6,mood:late?'sad':'smile',talk:s==='05.09'})+
  actor('linh',752,561,{bride:!young,dir:-1,mood:s==='05.11'&&p>.52?'cry':young?'smile':'sad',talk:s==='05.10',tilt:6+11*p,tear:ring?.68:0,hand:[112,-161],
   left:[-40+55*p,-148-89*(s==='05.11'?p:0)]})+
  squeeze(640,400,t,n,1,late)+(ring?line('M612 393v15m55 0v-15',gold,6)+star(668,396,10,cream):''),
  z,s==='05.10'?742:s==='05.09'?522:640,z>2?391:342)
}
directors['05']=({s,u,p})=>{
 if(s==='05.02'||s==='05.03')return wedding(3.08+.21*p,s,p,u)+badge(640,157,s==='05.02'?'EM SỢ':'CÓ ANH ĐÂY',s==='05.02'?pink:teal,37)
 if(s==='05.11'&&u<1.36)return wedding(3.12,s,p,u)
 const z={'05.01':1.25,'05.04':1.37,'05.05':1.15,'05.06':1.31,'05.07':1.43,'05.08':.99,'05.09':1.95,'05.10':1.72,'05.11':1.87}[s]
 return wedding(z+.04*p,s,p,u)
}
