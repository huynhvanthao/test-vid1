function bear(x,y,k=1){
 const fur='#ad6441',muzzle='#ffd593'
 return at(x,y,dot(0,-42,52,fur,59)+[-1,1].map(i=>dot(i*45,-147,24,fur)+dot(i*44,-147,15,muzzle)+
  dot(52*i,-49,19,fur,34)+dot(37*i,-1,25,muzzle,21,fur,6)).join('')+
  dot(0,-112,62,fur,58)+dot(-18,-119,6,ink)+dot(18,-119,6,ink)+dot(0,-92,26,muzzle,19)+dot(0,-103,9,ink,6)+
  line('M0-98v9m-12-2q12 12 24 0',ink,3)+path('M-23-67L23-49V-67L-23-49Z',teal),k)
}
function corridor(u,p){
 const r=travel(u,0,2.8,381,829,8)
 const hall=repeat(6,i=>at(90+i*240,0,box(-105,103,210,354,'#213356',8,cream,5)+box(-89,117,178,264,'#40577a',6)+
   line('M0 117V379',cream,6)+badge(0,173,'1'+String.fromCharCode(70-i),gold,24)+dot(75,315,6,gold)))+
   repeat(8,i=>line('M'+(148*i)+' 471l72 174','#9aa9b44f',4))
 return shot('gate',hall+kid(0,562,{route:r,size:.73,mood:'sad',look:-4,tilt:14,hold:'bag',hand:[24,-119]}),1.25,535+175*p,347)
}
directors['08']=({s,p,u,b})=>{
 const child=b.role==='Bông'
 if(s<='08.02')return shot('bed',seat(438)+dad(438,562,{sit:1,hand:[91,-180],mood:'smile',tilt:9})+
   kid(694,559,{dir:-1,talk:child,hand:[100,-128],hold:'bag',tilt:5-12*p})+bear(859,536,.72),1.49+.13*p,618,361)
 if(s<='08.05'){
  const f=s==='08.05'?ease((u-.23)/1.27):0
  return shot('gate',badge(905,172,'LỚP 1A',cream,34)+dad(493,559,{hand:[94,-113],tilt:12,mood:'smile'})+
    kid(673,559,{dir:-1,talk:child,mood:'sad',hand:[116-71*f,-153+33*f],left:[-59,-123],other:'bag',tilt:-9+29*f}),1.21+.2*p,589,351)
 }
 if(s==='08.06')return corridor(u,p)
 if(s<='08.09'){
   const first=s==='08.07'
   return shot('school',box(221,47,838,320,'#104846')+badge(646,162,'1A',gold,32)+(first?'':dad(288,560,{hand:[79,-197],mood:'sad',tilt:-7}))+
    kid(563,560,{talk:child,mood:first?'sad':'smile',hand:[74,-138],tilt:first?14-23*p:9,dir:first?1:-1})+
    seat(824)+actor('dao',824,562,{dir:-1,sit:1,size:.8,mood:'laugh',hand:[92,-182-32*sin(time*6)]})+
    desk(815,465,294)+at(793,452,items.pen(),.64,56),first?1.61:1.19+.15*p,first?683:578,350)
 }
 if(s==='08.10')return shot('school',box(221,47,838,320,'#104846')+badge(640,146,'HÁT CHÍNH',gold,31)+kid(625,554,{size:.91,mood:'laugh',tilt:10*sin(time*6),
    hold:'song',hand:[96,-139-64*p],left:[-86,-242],jump:36*gesture(u,.53,.79,1.08)})+sparkles(629,335,ease((u-.49)/1.45)),1.48+.14*p)
 if(s==='08.13'){
  const route=travel(u,.27,1.97,496,821,6)
  return shot('bed',kid(0,559,{route,hold:'song',propSize:1-.52*ease(u/.48),tilt:21,mood:'sad',hand:[62,-138]})+
   fixedSeat(952)+bear(953,459,.67),1.42,562+165*p,353)
 }
 if(s>='08.14'&&s<='08.17'){
   const swap=s==='08.17'||s==='08.16'&&u>.54,drop=s==='08.14'?ease(u/.88):1
   const chair=swap?467:803,childX=swap?803:467
   const pose=s==='08.17'?gesture(u,0,.63,2.5):0
   if(s==='08.14')return shot('home',fixedSeat(803)+kid(573,554,{size:.84,hand:[113,-147],tilt:12,lean:13})+
    line('M666 431L'+(chair-120*(1-drop)-38)+' '+(410-101*(1-drop)),navy,13)+bear(chair-120*(1-drop),453-101*(1-drop),.91),1.87,712,367)
   return shot('home',seat(467)+fixedSeat(803)+bear(chair-120*(1-drop),453-101*(1-drop),.91)+
     kid(childX,550,{dir:swap?-1:1,sit:1,size:.84,talk:child,mood:child&&p<.82?'laugh':'sad',tilt:swap?-6+10*pose:11,lean:14,
     hand:[86,-159-62*pose],hold:swap?'':'song',propSize:.74,left:[-96,-129-66*pose],tear:swap?.42*p:0})+
     (swap?at(842,476,notePage(0,true),.47,11):''),s==='08.16'?1.11:1.61+.15*p,swap?702:566,372)
 }
 if(s>='08.21'){
   const sing=s==='08.22'
   if(sing&&u<1.48)return shot('concert',seat(619)+dad(619,556,{sit:1,lean:19,mood:'smile',tilt:7*sin(time*5),hand:[86,-204],extra:({hx,neck})=>at(hx+13,neck+30,dot(0,0,10,navy)+dot(0,0,7,ice,6+4*sin(time*18)))})+
    fixedSeat(844)+actor('linh',844,556,{dir:-1,sit:1,mood:'smile',tilt:11}),1.88,630,342)
   return shot('concert',kid(630,480,{talk:false,size:.88,mood:sing?'smile':'sad',hand:[84,-194],hold:'mic',extra:({hx,neck})=>sing?at(hx+13,neck+30,dot(0,0,9,navy)+dot(0,0,7,ice,6+4*sin(time*18)))+txt(85,-284,'♫',37,gold):'',tilt:sing?7*sin(time*6):13,
    extra:({hx,neck})=>sing?at(hx+13,neck+30,dot(0,0,10,navy)+dot(0,0,7,ice,6+4*sin(time*17)))+txt(112,-269,'♪',51,gold):''})+
    at(402,555,head('muc','',-8,true),1.37)+
    at(881,562,head('linh','',-5,true),1.24),1.12+.13*p,622,331)
 }
 const arrive=s==='08.11',knock=s==='08.18'?gesture(u,.27,.52,.88):0
 const route=arrive?travel(u,.05,1.65,927,704,4):null
 return shot('home',box(301,104,260,456,'#543445',6,cream,4)+box(320,119,222,433,ink)+
  dad(437,555,{talk:b.role==='Mực',hand:[85+18*knock,-167-44*knock],mood:s==='08.20'?'sad':'smile',tilt:13})+
  kid(704,555,{dir:-1,route,mood:arrive?'smile':'sad',talk:child,hold:'song',hand:[90,-145],propSize:.74,tilt:arrive?-7:15*p,tear:s==='08.20'?p*.6:0})+
  (s>='08.18'?fixedSeat(937)+bear(931,446,.84):''),s==='08.20'?1.96:1.28+.11*p,s==='08.20'?704:614,356)
}
