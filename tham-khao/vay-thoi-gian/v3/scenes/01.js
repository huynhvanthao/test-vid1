directors['01']=({s,u,p})=>{
 const ward=s>='01.04',ask=s==='01.03'
 const place=ward?'ward':s==='01.01'?'home':'gate'
 const n=ward?Math.min(11,8+Math.floor(u*2)):0
 return shot(place,kid(623,563,{dir:-1,size:.89,tilt:ward?9-14*p:-6+8*p,look:5,talk:ask,
   mood:ward?'sad':ask?'':'smile',hand:[73,-133-25*p],hold:s==='01.04'?'pen':'paper',tear:s==='01.05'?p:0,
   left:[-79,-121-65*gesture(u,.1,.5,1.2)]})+
   (s==='01.04'?songSheet(844,331,n,1.57):''),s==='01.04'?1.45:ask?2.45:ward?2.25+.38*p:1.35+.36*p, s==='01.04'?681:619,ward?357:367)
}
