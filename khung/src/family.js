// Optional episode overlays.
let autoAnchor=null,autoScreen=null
const starts=Object.fromEntries(film.flatMap(v=>v.beats.map(b=>[b.code,b.start])))
const atCue=(code,offset=0)=>starts[code]+offset
function overlay(info){return ''}
function accents(info){return ''}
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
