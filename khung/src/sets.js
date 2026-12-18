// Extra sets use the episode 01 lens in shot(). x,y are floor-space coordinates.
function flowers(x,y,scale=1){
  return at(x,y,repeat(7,i=>at(0,0,dot(0,-15,7,'#4c866a',18),1,i*51))+
    repeat(5,i=>flower(16*cos(i*2.4),17*sin(i*2.4),11,[cream,pink,melon][i%3])),scale)
}
function fairy(y,curve){
  return line('M-180 '+y+'Q640 '+(y+curve*2)+' 1460 '+y,'#392b41',4)+repeat(21,i=>{
    const x=i*80-160,cy=y+curve*(1-((x-640)/820)**2)
    return line('M'+x+' '+cy+'v15','#514557',3)+dot(x,cy+16,6,'#ffe3a4')+glow(x,cy+18,37,gold,.36)
  })
}
function banquet(night){
  const c=night?'#19233e':'#56384c'
  return box(-350,-260,2000,1240,c)+glow(648,300,751,'#ff9551',night?.29:.8)+
    box(372,-130,536,598,'#35253e',9)+path('M430 470V232a210 192 0 0 1 420 0v238Z','url(#night)','#dda667',6)+
    glow(644,256,305,purple,.31)+repeat(23,i=>star(459+(i*47)%359,97+(i*59)%328,3+i%5,cream))+
    [0,1].map(i=>g(i?'translate(1280 0) scale(-1 1)':'',path('M-250-182H607Q560 219 306 270Q359 351 380 493H-250Z',night?'#40263d':'#933e51')+
      repeat(6,j=>line('M'+(421-61*j)+' -92Q'+(341-j*43)+' 96 '+(169-49*j)+' 259L'+(276-j*61)+' 498','#e2a19a35',16))+
      line('M313 258q51 25 69 1',gold,7)+lamp(168,153)+
      repeat(6,k=>flowers(418+22*cos(k*2),445-k*64,1.09-k*.044)))).join('')+
    repeat(11,k=>flowers(640+218*cos(k*PI/10),216-174*sin(k*PI/10),1.09))+
    fairy(-51,116)+box(-300,470,1900,462,night?'#19192b':'#342338')+
    line('M-290 472h1890','#99654f',5)+glow(640,503,655,gold,night?.13:.38,234)+
    repeat(34,i=>at((i*153+24)%1340,485+(i*57)%130,box(-4,-3,10,5,i%2?pink:gold),1,79*i,.58))
}
function locationArt(place,warm,pan){
  if(place==='ward'||place==='concert'||place==='gate')return scenery(place)
  if(place==='party'||place==='late')return banquet(place==='late')
  if(place==='school')return box(-300,-300,2000,1190,'#354a61')+box(212,31,873,353,'#083e40',7,'#e2bd84',12)+
    line('M246 116h801M241 340h810','#d5fded45',3)+txt(632,97,'KIỂM TRA  45 PHÚT',35,cream)+
    txt(499,203,'x²  −  5x  +  6  =  0',36,'#caeedd',400)+txt(692,289,'Tìm x',26,'#caeedd',400)+
    box(-300,445,2000,500,'#272538')+plant(133,474)+glow(636,338,690,gold,.16)
  if(place==='pho')return box(-300,-300,2000,1220,'#612e31')+box(57,60,1156,365,'#25435c',18,'#ac6441',10)+
    dot(917,168,78,'#ffddac')+glow(916,184,240,gold,.77)+
    repeat(18,i=>box(65+i*63,229+(i*93)%75,59,178-(i*93)%75,'#203348'))+
    repeat(20,i=>box(i*82-166,-20,82,135,i%2?'#e78b61':'#ffe1ab',22))+
    box(466,44,348,101,'#933435',18,gold,5)+txt(640,113,'PHỞ  •  06',51,cream,900)+
    box(-300,436,2000,512,'#241b2a')+plant(190,456)+plant(1117,466)+glow(590,453,567,'#ff9551',.28)
  if(place==='stop')return box(-420,-270,2200,1100,'#294970')+glow(716,258,813,'#ff9551',.79)+dot(925,266,75,'#ffda95')+
    repeat(15,i=>box(-135+i*117,291+i*43%72,111,185,'#26334d'))+box(-380,415,2100,516,'#20273d')+
    line('M-300 463h1880','#627189',13)+line('M226 465V62',ink,16)+box(129,73,197,87,'#1f5982',11,ice,4)+txt(228,125,'ĐÀ NẴNG',28,ice)+
    repeat(24,i=>dot(-95+i*62,10+54*cos(i*3),73,i%3?'#b34b48':'#923449'))
  return backdrop(place,warm,pan)
}
function bus(x){
  return at(x,451,box(-405,-279,810,260,'#efa440',32,ink,7)+box(-404,-77,809,23,'#f97454')+
   repeat(6,i=>box(-381+i*128,-250,115,128,'#18344b',12,cream,4)+line('M'+(-342+i*128)+' -218l-17 35','#557a96',7))+
   [-277,277].map(x=>dot(x,-34,46,ink)+dot(x,-34,24,'#678095')).join('')+box(-401,-63,56,20,cream,8)+glow(-385,-55,89,gold))
}
function stopView(t,freeze=false,xBus=1326){
  return bus(xBus)+repeat(16,i=>at((i*149+t*39)%1390,59+(i*49+t*116)%432,flower(0,0,6+i%5,melon),1,t*161+i*14))+
    box(821,411,126,144,'#c9674c',13,cream,4)+line('M856 411v-57h52v57',ice,6)+flower(880,476,21,cream)+dot(847,560,9,ink)+dot(921,560,9,ink)
}
function platter(venue,empty=false,bowl=749,tilt=0){
  const wed=venue!=='pho'
  return desk(640,448,508)+(wed?path('M381 443H899V510Q775 486 640 515Q482 484 381 510Z','#f5dfcf','#dfb88a',3)+line('M386 461h508',gold,5):'')+
    at(531-9*tilt,412-6*tilt,noodles(0,0,empty?0:1,false,.91),1,-15*tilt)+noodles(bowl,412,1,true,.91)+
    (wed?flowers(644,425,.77):box(621,399,35,45,'#c44533',8)+box(620,393,37,12,cream,4))
}
function pair(place,a={},b={},o={}){
  const {z=1.09,x=640,y=345,front='',back='',empty=false,table=true}=o
  const wedding=['party','late','home'].includes(place)
  const left=actor('muc',476,562,{sit:1,groom:wedding,lean:7,...a})
  const right=actor('linh',804,562,{sit:1,dir:-1,bride:wedding,lean:7,...b})
  return shot(place,back+seat(476)+fixedSeat(804)+left+right+(table?platter(place,empty,o.bowl,o.tiltBowl):'')+front,z,x,y,.97)
}
function rings(x,y,op=1){
 return at(x,y,box(-67,-54,134,96,'#8b2943',11,gold,4)+box(-61,-48,122,50,'#d8919d',8)+box(-60,5,120,33,'#561f3a',5)+
  [-24,24].map(dx=>at(dx,13,line('M0-15a18 18 0 1 1-.01 0',gold,6)+star(11,-9,8,cream),op)).join(''))
}

// Both ends are anchored in table coordinates, including during a close-up.
function sticksTo(x,y,tx,ty,onion=false){
  const a=Math.atan2(ty-y,tx-x),d=Math.hypot(ty-y,tx-x)
  const rod=side=>line('M-15 '+side*6+'L'+d+' '+side*1.8,'#8a4526',7)+
    line('M-15 '+side*6+'L'+d+' '+side*1.8,gold,4)
  return at(x,y,rod(-1)+rod(1),1,a*180/PI)+(onion?scallion(tx-4,ty,1.2):'')
}
// The same small ritual at the first breakfast and after the wedding.
function shareBowl(venue,f,back,z){
 const wedding=venue==='home',lift=sin(PI*f)
 const bowl=749-65*f,tx=541+136*f,ty=395-51*lift
 const hx=566+41*f-29*back,hy=341+8*f-5*lift+11*back
 return pair(venue,{mood:wedding?'laugh':'',chew:wedding,hand:[hx-476,hy-562],lean:8+21*f,tilt:7+8*lift},
   {mood:'laugh',chew:wedding,hand:[804-bowl-41,-147],lean:10+14*f,tilt:10},
   {z,bowl,front:sticksTo(hx,hy,tx-30*back,ty-47*back)+scallion(tx-4,ty)+
   (wedding?'':watch(640,200,'06:00',teal,.75))})
}
