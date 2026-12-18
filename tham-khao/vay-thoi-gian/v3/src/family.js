// One ledger drives the face, the overhead timer and the six collections.
let autoAnchor=null,autoScreen=null
const starts=Object.fromEntries(film.flatMap(v=>v.beats.map(b=>[b.code,b.start])))
const atCue=(code,offset=0)=>starts[code]+offset
const borrowTimes=[atCue('02.03',.18),atCue('03.01',.65),atCue('03.04',1.24),atCue('03.06',.25)]
const collections=[['05.05',0,'05.08'],['06.03',2.32,'06.04'],['07.03',0,'07.10'],['08.03',.62,'08.08'],['08.11',.32,'08.18'],['09.06',.94,'13.01']]
const collectTimes=collections.map(([code,offset])=>atCue(code,offset))
const wakes=collections.map(([, ,code])=>starts[code])
function clockState(t){
 const frame=Math.floor((t-starts['11.01'])*30+.0001)
 if(frame<0||frame>=1290)return null
 return {frame,remaining:43-Math.floor(frame/30)}
}
function balance(t){
 const n=t+.000005,paid=wakes.filter(a=>a<=n).length
 const count=borrowTimes.filter(a=>a<=n).length
 const loans=count+Math.round(92*ease((n-starts['04.01'])/(starts['04.02']-starts['04.01'])))
 const clock=clockState(t)
 let seconds=0
 if(clock)seconds=clock.remaining
 else if(n>=collectTimes[paid]){
   const first=collectTimes[paid]
   if(paid===5){
     const points=[[first,14400],[starts['10.01'],14392],[starts['10.05'],7200],[starts['10.05']+1.62,1800],[starts['10.06'],46],[starts['11.01'],43]]
     const i=points.findLastIndex(a=>n>=a[0])
     const [a,b]=points[i],[c,d]=points[i+1]||points[i]
     seconds=Math.max(44,Math.ceil(lerp(b,d,clamp((t-a)/(c-a)))-.00001))
   }else seconds=Math.max(1,Math.ceil(14400*(1-ease((t-first-.48)/(wakes[paid]-first-.48)))))
 }
 return {loans,paid,clock,seconds,debt:15*loans-240*paid}
}
function ledger(x,y,loans,paid,scale=1){
 const due=15*loans-paid*240,done=paid===6,c=done?teal:gold
 const label=done?'ĐÃ TRẢ ĐỦ':(paid?'CÒN NỢ ':'NỢ ')+(due%60?due+' PHÚT':due/60+' GIỜ')
 return '<g data-debt="'+due+'">'+at(x,y,box(-158,-55,316,110,'#080f23',21,c,2)+txt(0,-12,label,30,c,900)+
 (loans<96?txt(0,31,loans+' LẦN × 15 PHÚT',23,ice):repeat(6,i=>at(-115+i*46,21,
 box(-21,-17,42,34,i<paid?'#23354c':gold,7)+txt(0,7,i<paid?'✓':'4h',21,i<paid?teal:ink)))),scale)+'</g>'
}
function overlay({s,u}){
 const {seconds,paid,loans,clock}=balance(time)
 const right=['08.11','08.12','10.01','10.05','10.06','11.02','11.04','11.06','12.01','12.03','12.04','12.05','12.06','13.02','13.03'].includes(s)
 let art=loans&&s<'13.04'&&!['04.01','04.02','04.03'].includes(s)?ledger(right?1095:189,84,loans,paid,.94):''
 if(s==='13.09')art+=ledger(640,114,96,6)
 if(seconds){
   const away=!autoScreen
   if(away)autoScreen=[1070,129]
   const [xx,yy]=autoScreen,x=Math.max(136,Math.min(1144,xx)),y=Math.max(48,yy-49)
   const label=(seconds>=3600?two(Math.floor(seconds/3600))+':':'')+two(Math.floor(seconds/60)%60)+':'+two(seconds%60)
   art+='<g id="auto" data-seconds="'+seconds+'"'+(clock?' data-frame="'+clock.frame+'"':'')+'>'+
     at(x,y,glow(0,0,181,ruby,.38)+(away?'':path('M-14 25L0 43 14 25','#de2345'))+
     box(-143,-31,286,62,'#bc1434',14,'#ffb3bc',3)+txt(0,11,'AUTO · '+label,32,'white',900))+'</g>'
   if(s==='05.05')art+=badge(640,527,'MỰC ĐANG MẤT 4 GIỜ',ruby,32)
 }
 if(s==='13.01'&&u<.78)art+=at(640,85,watch(0,0,'00:00',teal),1,0,1-ease((u-.38)/.4))
 if(wakes.some(t=>time>=t&&time<t+.95)&&s!=='13.01')art+=badge(189,172,'ĐÃ TRẢ 4 GIỜ',teal,23)
 return art
}
function accents({s,u}){
 const a=collectTimes.find(t=>time>=t&&time<t+.29),w=wakes.find(t=>time>=t&&time<t+.37)
 if(a)return at(0,0,repeat(17,i=>box((i*317)%900,42*i,450,8,i%2?ruby:ice)),1,0,.4*(1-ease((time-a)/.29)))
 if(w)return at(0,0,box(0,0,1280,720,teal),1,0,.26*(1-ease((time-w)/.37)))+sparkles(647,198,ease((time-w)/.37),teal)

 return ''
}
function dad(x,y,o={}){
 const {seconds,paid}=balance(time),a=!!seconds
 const dt=time-wakes[paid-1],blink=dt<.085||dt>.17&&dt<.26
 const phase=(time-collectTimes[paid])%1.52
 const nod=paid===2?gesture(time-starts['07.06'],0,.35,.79):paid===5?['10.02','10.05','10.06'].reduce((v,key)=>v+gesture(time-starts[key],.02,.32,.63),0):gesture(phase,.11,.31,.51)
 return actor('muc',x,y,{...o,blink,auto:a,...(a?{talk:false,mood:'smile',tilt:16*nod,lean:4+8*nod,look:0}: {})})
}
function scenery(place){
 if(place==='gate')return box(-400,-300,2200,1300,'#739cbb')+dot(951,140,77,cream)+box(80,99,1109,372,'#d99664')+
  repeat(9,i=>box(127+i*119,184,82,202,ink,7,cream,7))+box(-400,421,2200,600,'#48506a')+plant(220,433)+plant(1110,440)
 if(place==='concert')return box(-440,-300,2200,1300,'#321e44')+glow(630,318,566,purple,.62)+
  repeat(2,i=>at(i?1210:70,0,repeat(8,j=>box(-420+j*72,-190,87,760,j%2?'#71203e':'#902442',37))))+
  path('M569-21L262 566H1040L715-21Z','#fff1c11a')+fairy(-20,129)+
  repeat(10,i=>star(340+i*67,169+(i*173)%201,6+i%6,cream))+box(-420,505,2200,550,'#4a2940')+line('M-400 515H1800',gold,7)
 return box(-400,-300,2200,1300,'#162942')+box(461,29,669,382,'url(#night)',9,'#536e90',10)+
  dot(962,112,42,cream)+glow(952,126,235,blue)+repeat(14,i=>box(470+i*46,225+(i*76)%106,44,190,'#26395a'))+
  line('M787 29V414M461 186H1130','#516885',11)+repeat(5,i=>box(1079+i*60,-100,68,650,i%2?'#255069':'#36627c',32))+
  box(-390,446,2200,620,'#17213b')+glow(425,302,513,'#ff9551',.39)+lamp(269,161)+
  box(56,236,154,111,ink,14,'#8ba1b5',6)+line('M71 293h27l11-13 8 33 11-51 11 31h53',teal,4)+dot(191,254,5,teal)
}
function notePage(n=0,front=false){
 return box(-51,-68,102,136,cream,4,'#c68f68',3)+line('M0-68V68M-51 0H51','#d6b990',1)+
 (front?txt(0,-19,'♫',39,'#b93d5a')+repeat(4,i=>line('M-36 '+(7+i*12)+'h'+(i===3?45:71),'#5476a1',3)):
 repeat(n,i=>line('M'+(-37+i%4*22)+' '+(-48+Math.floor(i/4)*37)+'l6 24','#a12d49',5)))
}
items.song=()=>notePage(0,true)
items.paper=()=>notePage()
items.apple=()=>dot(0,0,21,ruby)+line('M0-13l-5-18',ink,4)+dot(6,-21,11,teal,5)
items.pad=()=>box(-45,-19,90,40,'#596986',15,ice,4)+line('M-29 0h20m-10-10v20',ink,6)+dot(22,-3,6,ruby)
function kid(x,y,o={}){return actor('bong',x,y,{size:.74,...o})}
function songSheet(x,y,n,k=1,front=false){return at(x,y,notePage(n,front),k,-5)}
