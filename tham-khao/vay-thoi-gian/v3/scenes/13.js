directors['13']=info=>{
 const {s,u,p}=info
 if(s==='13.07'||s==='13.08'){
   const mom=s==='13.07'
   return ward(info,{z:2.48,x:537,y:379,hide:true,extra:squeeze(535,387,u-(mom?.88:.03),mom?2:3,1.09)})
 }
 if(s>='13.11'){
   const child=info.b.role==='Bông',f=s==='13.15'?gesture(u,.02,.55,2.49):0
   const move=s==='13.15'?ease((u-.4)/1.5):0
   const a=467+76*move,c=803-62*move
   return shot('ward',glow(780,244,544,gold,.43)+seat(a)+fixedSeat(c)+
    dad(a,562,{sit:1,talk:!child,lean:16+21*f,hand:[98+7*move,-161-11*move],left:[-67,-144-45*f],tilt:7-13*f,mood:s==='13.11'?'sad':'smile'})+
    kid(c,562,{dir:-1,sit:1,size:.84,talk:child,hold:'song',propSize:.72*(1-move),hand:[99+12*move,-144-61*move],tilt:-8+9*p,tear:.47*p,mood:s>='13.14'?'laugh':'smile'}),
    (s==='13.12'||s==='13.14'?2.06:1.57)+.09*p,child?748:569+71*move,372)
 }
 const sing=s>='13.06',cry=s==='13.02'||s==='13.03'
 const chair=ease((time-starts['13.07'])/2)
 const extra=s>='13.07'?fixedSeat(1113-50*chair)+actor('linh',1113-50*chair,562,{sit:1,dir:-1,mood:'smile',hold:'phone',hand:[80,-210+80*chair],tilt:8}):''
 return ward(info,{extra,z:s>='13.07'?1.01:cry?2.06:s==='13.05'?1.87:1.36,x:s>='13.07'?704:cry?831:679,y:371,rest:s>='13.07',
  dad:{dir:1,hand:[73,-165],left:[535-(644-34*ease((time-starts['13.04'])/.95)),-175],tilt:s==='13.01'?-21*gesture(u,0,.21,.91):8*sin(time*3),mood:s==='13.01'?'shock':'smile'},
  kid:{hold:'song',propSize:.8,hand:[104,-122],tear:cry?.54+.44*p:0,mood:cry?'cry':sing?'smile':'sad',tilt:sing?8*sin(time*4):-6,
  extra:({hx,neck})=>sing&&s<'13.08'?at(84,-312-17*sin(time*4),txt(0,0,'♪',45,gold),1,12)+at(hx+14,neck+30,dot(0,0,10,navy)+dot(0,0,7,cream,6+4*sin(14*time))):''}})
}
