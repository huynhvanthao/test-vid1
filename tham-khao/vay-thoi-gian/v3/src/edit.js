const ice='#d5f6ff',ink='#091225',melon='#ff8970',cream='#fff2d0',ruby='#ff6579'
function badge(x,y,text,c=teal,size=24){
  const w=Math.max(size*3,text.length*size*.62+36)
  return at(x,y,box(-w/2,-size,w,size*1.68,ink,size*.53,c,2)+txt(0,size*.2,text,size,c))
}
function rays(f,c,n=11){
  return repeat(n,i=>at(0,0,line('M0 '+(55+f*126)+'v'+(12+i%3*14),c,5),1,i*360/n,1-f))
}
function sparkles(x,y,f,c=gold){
  return repeat(26,i=>at(x+sin(72*i)*f*(80+i*4),y+cos(i*47)*f*179-f*f*93,star(0,0,5+i%6,c),1,117*f,1-f))
}
const seat=(x,y=562)=>at(x,y,box(-65,-192,33,194,'#703f3f',7)+box(-65,-103,125,14,'#ca845a',6)+box(37,-92,19,92,'#804740',5))
const desk=(x,y,w)=>at(x,y,line('M'+(-w/2+22)+' 0v189m'+(w-44)+'-189v189','#693c41',21)+box(-w/2,-3,w,26,'url(#wood)',6,'#ecac80',3))
function device(inside,z=1,t=0){
  return shot('bed',at(640,338,box(-183,-268,366,536,ink,38,'#7389a7',7)+box(-51,-252,102,9,'#425679',6)+box(-46,242,92,6,ice,3)+inside,1,t),z,640,341,.13)
}
// Hold the scene clock for subjects caught in a time loan. The lead remains live.
function pinned(t,paint){
  const before=time
  try{time=t;return paint()}finally{time=before}
}
function flower(x,y,r,c){
  return at(x,y,repeat(5,i=>dot(7*cos(i*1.257),7*sin(i*1.257),6,c))+dot(0,0,4,gold),r/12)
}
function potLid(){
  return path('M-79 0Q-66-35 0-32Q62-32 79 0Z','#8c9fbc',navy,5)+line('M-79 0H79M-17-31Q0-58 17-31',ice,7)
}
const items={
  key:()=>line('M0 6v40h11m-11-11h8',gold,6)+dot(0,0,12,navy)+line('M0-12a12 12 0 1 0 .01 0',gold,4),
  pen:()=>line('M-22 30L19-35','#f8bc41',8)+line('M-26 36l5-7',ink,4)+line('M18-33l4-8',pink,8),
  menu:()=>box(-39,-55,78,104,cream,4)+line('M-25-38h42M-25-26h51M-25-14h28M-25 0h39M-25 12h35','#74819a',4)+line('M-30-18l57-18M-28 18L26-7',ruby,3),
  booklet:()=>box(-45,-36,90,75,'#cf864d',5)+box(-45,-42,90,73,cream,5)+line('M-35-38v64','#e4a35a',5)+flower(2,-4,18,pink),
  mic:()=>line('M0 16L0-29','#596581',11)+dot(0,-34,15,ink)+line('M-11-32h22',ice,4),
  ladle:()=>line('M0 22V-44',ice,8)+dot(0,-52,23,'#77879f',19)+line('M-16-55q13-16 29-4',ice,5),
  sandal:()=>path('M-10 22Q-42-66 1-72Q41-79 10 22Q0 30-10 22',melon,cream,4)+line('M-17-33L0-51 18-32',navy,5),
  dough:()=>box(-8,-20,16,54,'#d58230',7,cream,2)+line('M-2-12v30',gold,6),
  bouquet:()=>path('M-39-42L0 26 42-42Z',cream)+repeat(8,i=>flower(28*cos(i*2.3),-44+16*sin(i*2.3),14,i%2?pink:melon))+line('M-11 1h22',teal,7),
  greens:()=>prop('sticks')+scallion(66,43)
}
function scallion(x,y,k=1){
  return at(x,y,line('M-1-6q-5 24 10 21M3-5L17 6','#7ee951',6)+dot(11,15,4,'#d3f98c'),k)
}
function noodles(x,y,amount=1,green=true,size=1){
  return at(x,y,dot(0,29,61,'#040c244d',8)+dot(0,-4,60,cream,16)+dot(0,-5,54,amount?'#c57a45':'#e2d6c6',11)+
    at(0,0,repeat(8,i=>line('M'+(-38+i*9)+' -7q5-7 12 1t10 3',i%2?cream:gold,3))+
      (green?repeat(5,i=>dot(-26+i*13,-11+4*sin(i*7),6,'#75c951',4)):'')+
      repeat(3,i=>line('M'+(i*24-26)+' -30q'+(sin(3*time+i)*10)+' -14 0 -28','#fff7d377',3)),1,0,amount)+
    path('M-60-4Q0 17 60-4Q53 33 0 33Q-55 33-60-4','#fdf1dc')+line('M-54 6Q0 24 54 6','#4b85ad',5)+box(-21,29,42,5,'#acc8d9',2),size)
}
const two=n=>String(n).padStart(2,'0')
function watch(x,y,label,c=teal,size=1){
  return at(x,y,box(-119,-32,238,65,'#060d20',15,c,2)+
    '<text text-anchor="middle" fill="'+c+'" y="14" font-family="Menlo,monospace" font-size="40" font-weight="bold">'+label+'</text>',size)
}
function dial(x,y,r,f,c=teal){
  return at(x,y,repeat(48,i=>at(0,0,line('M0-93v'+(i%4?7:16),i/48<f?c:'#364561',i%4?3:5),1,i*7.5))+
    at(0,0,line('M0 10V-67',c,5),1,f*360)+dot(0,0,8,c),r/100)
}
function phoneLoan(n,from,f,confirm=0){
  return device(txt(0,-175,'VAY THỜI GIAN',30,ice)+dial(0,-65,77,f)+
    txt(0,63,n+' PHÚT',39,teal)+txt(0,107,from,25,'#d3d7ed',500)+
    at(0,174,box(-144,-35,288,70,teal,16)+txt(0,11,'VAY',31,ink),1-.06*confirm)+
    dot(78,174,26*confirm,'#ffffff88'),1.1)
}
function paperDate(x,y,day,scale=1,desc='',active=false){
  return at(x,y,box(-142,-154,284,322,'#925743',16)+box(-142,-162,284,318,cream,16)+
    box(-142,-162,284,58,active?ruby:'#e77e58',14)+[-79,79].map(z=>box(z-7,-177,14,44,ink,7,ice,3)).join('')+
    txt(0,-120,'THÁNG SÁU',22,cream)+txt(0,38,day,107,ink,900)+txt(0,109,desc,23,'#974a4c'),scale)
}
function fixedSeat(x,y=562){return at(x,y,g('scale(-1 1)',seat(0,0)))}
