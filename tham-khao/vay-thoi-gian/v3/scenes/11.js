directors['11']=info=>{
 const {s,u,p,b}=info,child=b.role==='Bông'
 const lift=gesture(u,.19,.82,1.77)
 const wide=s==='11.03'||s==='11.07'&&u>2
 const close=s==='11.02'&&u>3.14
 return ward(info,{z:wide?1.14+.09*p:close?1.99:1.81+.18*p,x:wide?650:close?625:child?797:472,y:364,hide:!wide&&!child,
   mom:s==='11.05'||s==='11.02'?'sad':'smile',
   kid:{lean:8+8*lift,look:child?8:2,tilt:-8+7*lift,hold:'paper',propSize:.86,hand:[89,-116-28*lift],left:[35,-205],leftReach:s==='11.02'?lift:0,tear:s==='11.02'?.48*p:0}})
}
