directors['12']=info=>{
 const {s,u,p}=info,open=s==='12.03'?ease((u-.1)/.64):s>'12.03'?1:0
 const last=s>='12.05',f=last?ease((time-starts['12.05'])/4):0
 const grandma=s==='12.02',page=s==='12.03'
 const close=s==='12.05'&&u>1.2&&u<3.96
 return ward(info,{z:close?2.12:page?2.04:grandma?1.86:last?1.73+.22*f:s==='12.04'?1.8:1.29+.2*p,x:close?633:grandma?486:page?837:776,y:close?339:page?364:364,mom:'sad',
   kid:{mood:s==='12.04'?'smile':'sad',hand:[106,-131],tilt:11-23*f-10*gesture(u,.3,1,1.8),look:7*f,tear:.23*f},
   extra:at(834,454,g('scale('+Math.abs(1-2*open)+' 1)',notePage(11,open>.5)),.81,6-12*open)})
}
