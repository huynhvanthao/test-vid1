directors['04']=({s,u,p})=>{
 const count=balance(time).loans
 if(s==='04.01'||s==='04.02'){
  const icons=[box(-40,-27,80,54,cream,14),items.pen(),items.pad(),path('M0 23C-69-16-24-44 0-17C24-44 69-16 0 23Z',ruby)]
  return shot('bed',box(219,130,842,403,ink,27,ice,3)+
   repeat(96,i=>box(265+i%16*48,304+Math.floor(i/16)*36,38,27,i<count?gold:'#33425d',6))+
   at(327,218,icons[count%4],1.24)+txt(690,241,count+' LẦN × 15 PHÚT',59,cream),1.19+.05*p)
 }
 if(s==='04.03'||s==='04.04')return shot('bed',txt(640,197,'96 × 15 PHÚT',45,ice)+txt(640,338,'24 GIỜ',110,gold,900)+
  repeat(6,i=>at(346+i*118,439,box(-50,-37,100,74,gold,15)+txt(0,12,'4h',36,ink),s==='04.04'?1:ease((u-.68-i*.19)/.24))),1.25)
 if(s==='04.05')return device(txt(0,-150,'NỢ 24 GIỜ',37,gold)+
  ['Thu vào những lúc','bạn muốn được','sống lại nhất.'].map((l,i)=>txt(0,-31+i*51,l,31,i===2?teal:ice)).join('')+line('M-103 87h206',ruby,4),1.14+.04*p)
 if(s==='04.08'&&u>1.1)return wedding(1.13+.34*p)
 const shy=s==='04.06',duck=s==='04.07'?gesture(u,0,.21,1.16):0
 return pair('pho',{mood:duck?'shock':'smile',tilt:-25*duck,lean:5-46*duck,talk:!shy},
  {talk:shy,mood:duck?'laugh':'smile',hand:[101,-205],tilt:11*p},
  {z:1.38+.28*duck,front:sticksTo(703,357,666-104*(shy?p:1),364,true)})
}
