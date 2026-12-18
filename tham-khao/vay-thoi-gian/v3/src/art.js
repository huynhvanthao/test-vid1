// The fixed stage is 1280 × 720. All animation is sampled from film time.
const navy='#141b30',teal='#29e6ca',pink='#ff769d',gold='#ffc667',blue='#65caff',purple='#b195ff'
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,u)=>a+(b-a)*u
const {sin,cos,PI}=Math
const g=(transform,inside,alpha=1)=>`<g transform="${transform}" opacity="${clamp(alpha)}">${inside}</g>`
const at=(x,y,inside,s=1,r=0,a=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,inside,a)
const path=(d,fill='none',stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const line=(d,c,w=4)=>path(d,'none',c,w)
const box=(x,y,w,h,c,r=0,s='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`
const dot=(x,y,r,c,ry=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${c}"/>`
const txt=(x,y,str,size,c='white',weight=700)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${weight}" text-anchor="middle">${str}</text>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const glow=(x,y,r,c,opacity=.32)=>at(x,y,`<circle r="${r}" fill="url(#g${c.slice(1)})"/>`,1,0,opacity)
const star=(x,y,r,c)=>at(x,y,path('M0-1Q.12-.1 1 0Q.12.1 0 1Q-.12.1-1 0Q-.12-.1 0-1',c),r)
const defs=`<defs>
<clipPath id="memory-frame"><rect width="1280" height="720" rx="18"/></clipPath>
${[teal,blue,gold,purple,'#060918','#ff6579','#ffca64','#59ffe0','#ff9551','#5366b5','#317baf','#cbd9ff'].map(c=>`<radialGradient id="g${c.slice(1)}"><stop stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}
<linearGradient id="night" x2="0" y2="1"><stop stop-color="#060918"/><stop offset=".7" stop-color="#213652"/><stop offset="1" stop-color="#070d20"/></linearGradient>
<linearGradient id="wood" x2=".1" y2="1"><stop stop-color="#935044"/><stop offset="1" stop-color="#331f30"/></linearGradient>
<linearGradient id="shade" x2="0" y2="1"><stop stop-color="#030612" stop-opacity="0"/><stop offset="1" stop-color="#030612"/></linearGradient>
<radialGradient id="vignette"><stop offset=".5" stop-color="#03040c" stop-opacity="0"/><stop offset="1" stop-color="#03040c" stop-opacity=".65"/></radialGradient>
</defs>`
let time=0,mouthLevel=0
const colors={bong:gold,dad:'#89b9e5',uncle:'#fcc767',muc:teal,chop:'#ffc327',tach:'#45baff',dao:pink,la:'#96e777',sao:purple,linh:'#c9a0ff',mom:'#ffae68',old:'#edd5ad',guard:blue,wife:'#ff9891',rich:gold}
function head(id,mood,angle,back=false,o={}){
  const c=o.auto?'#56627b':colors[id],hair='#262340'
  let top='',rear='',face=''
  if(id==='muc'){
    if(!o.groom){
      rear=line('M-68 0v-10a68 68 0 0 1 136 0V0',navy,11)+line('M-63-37a70 70 0 0 1 126 0',c,6)
      top=[-68,65].map(x=>box(x-14,-21,28,54,c,13,navy,5)+line('M'+x+' -4v19',navy,4)).join('')
    }
  }else if(id==='chop'){
    rear=path('M-51-23Q-86-47-124-29L-88-19-112 0-50-9Z',c,navy,4)
    top=path('M-65-36Q0-45 64-33L65-12Q0-22-65-12Z',c,navy,4)+path('M-29-46l-16 28 14-4-7 22 29-34-15 4 9-18Z','white',navy,3)
  }else if(id==='tach'){
    top=path('M-63-27Q-55-95 0-90Q50-91 62-31Z',c,navy,5)+box(-72,-41,141,27,blue,8,navy,5)+box(22,-36,26,19,navy,3)+line('M28-24l6-6 7 6','white',3)
  }else if(id==='dao'||id==='bong'){
    rear=[-1,1].map(k=>dot(k*56,-54,29,navy)+line('M'+(k*35)+' -55l'+(24*k)+' 25',c,10)).join('')
    top=repeat(5,i=>dot(37+10*cos(i*1.257),-38+10*sin(i*1.257),8,c))+dot(37,-38,5,'white')
  }else if(id==='la'||id==='guard'){
    top=path('M-79-25L-58-39-45-78Q0-88 45-78L58-39 79-25Q0-32-79-25Z',c,navy,4)+line('M-55-54H55',navy,11)+star(9,-54,10,'white')
  }else if(id==='sao'){
    top=path('M-83-23L-54-34-3-89-36-100Q22-114 39-73L57-35 82-24Q0-33-83-23Z',c,navy,5)+star(14,-66,14,'white')
  }else if(id==='linh'){
    rear=at(-54,-23,path('M0 0Q-60 2-51 84Q-34 104-59 117Q-5 132 0 75Z',hair,navy,4)+dot(-8,7,16,c),1,sin(time*3)*4)
    top=path('M-60 3Q-75-51-23-63Q35-79 58-27Q18-18 3-38Q-10-22-60 3',hair)+line('M-44-28l12 11m-2-19 12 11',c,6)
      if(o.bride){
      rear=path('M-36-47Q-123 10-108 130Q-83 147-61 131T-12 130L-13-26Z','#e9ebffb8','#fff3dc',3)+rear
      top+=at(-39,-48,flower(0,0,11,'#fff7e4')+flower(19,-12,9,'#ffc3d6')+flower(-13,14,8,'#fff7e4'))
    }
  }else if(id==='uncle'||id==='dad'){
    top=path('M-61-15Q-61-74 9-64L55-47 60-17Q32-11 5-39Q-35-21-61-15',id==='dad'?'#526281':'#39364d')+
     (id==='dad'?line('M-22 4a16 16 0 1 0 32 0a16 16 0 1 0-32 0M15 4a16 16 0 1 0 32 0a16 16 0 1 0-32 0',c,3):line('M-4 28q16-11 33 0','#8e6954',6))
  }else if(id==='rich'){
    top=path('M-60-16Q-64-69 4-63L50-80Q75-46 30-37Z',navy)+line('M-10-43l40-10',c,4)
  }else{
    let h=id==='old'?'#aeaec7':hair
    rear=dot(-47,-51,28,h)+line('M-61-26l29-22',c,9)
    top=path('M-59 6Q-83-37-30-61Q30-82 61-23Q34-21 9-42Q-10-18-59 6',h)+line('M-47-17Q-25-36-21-45',c,4)+dot(-49,21,6,c)
    if(id==='old')top+=line('M-21 6a16 16 0 1 0 32 0a16 16 0 1 0-32 0M17 6a16 16 0 1 0 32 0a16 16 0 1 0-32 0',c,3)
  }
  if(!back){
    const blink=!o.auto&&(time+id.charCodeAt(0)*.19)%3.9<.108
    face=[-4,28].map(x=>line(mood==='laugh'?`M${x-8} 9q8-15 16 0`:blink||mood==='cry'?`M${x-6} 6q6 4 12 0`:`M${x} -5v${mood==='sad'?12:19}`,'#fff',9)).join('')
    if(['smile','laugh','mask'].includes(mood))face+=line('M2 26q12 12 24 0','white',4)
    if(mood==='cry')face+=repeat(2,i=>dot(i*33-5,15+((time*37+i*18)%57),3,blue,6))
    if(mood==='sad'||mood==='mask')face+=line('M-14-14l12-5m26 0 12 5',c,3)
  }
  if(!back){
    if(mood==='angry')face+=line('M-18-20l23 8m12 0 23-8',c,5)
    if(mood==='shock')face+=dot(13,30,8,'#fff',11)
    if(mood==='sleep')face=line('M-14 5q8 7 16 0m14 0q8 7 16 0','white',5)
    if(o.talk&&mouthLevel>.09)face+=dot(13,29,11,navy)+dot(13,29,8,'white',1+8*mouthLevel)
    if(o.tear)face+=at(-6,15+o.tear*30,dot(0,0,3.6,ice,6),1,0,Math.min(1,3*o.tear))
    if(o.sweat)face+=path('M-33-33Q-49-6-33-9Q-24-10-33-33',blue)
    if(o.chew)face+=dot(12,29,7,'#ffe2ac',3+sin(13*time)*1.7)
    if(o.helmet)top+=path('M-73-10Q-72-94 0-90Q78-86 74-7L-72-7Z',gold,navy,6)+line('M-70-5H81',navy,9)+line('M-23-25V-78',ice,9)+line('M-49-4Q-49 59 11 61L54-4','#465775',5)
    if(o.lid)top+=at(0,-53,potLid(),.87,-8)
    if(o.blink)face=line('M-14 5h17m16 0h17',ice,5)
    if(o.auto)face=box(-14,-11,16,27,'#ff6471',2)+box(20,-11,16,27,'#ff6471',2)+line('M-6 26Q12 43 30 26',ice,5)
    if(o.look)face=at(o.look,0,face)
  }
  return at(0,0,rear+dot(0,0,62,navy)+face+top,1,angle)
}
function prop(kind){
  switch(kind){
    case 'tea':return line('M5 -18L13-51',pink,6)+path('M-20-24h40l-6 52h-28Z','#ffc781',navy,3)+repeat(6,i=>dot(i%3*9-9,11+Math.floor(i/3)*9,3,navy))+line('M-21-24H21','white',5)
    case 'gift':return box(-36,-23,72,55,'#eb527b',5)+box(-40,-33,80,15,pink,4)+line('M0 31V-34q-29-32-29-11t29 11q29-32 29-11t-29 11',gold,8)
    case 'phone':return box(-16,-40,32,58,navy,5,teal,3)+box(-11,-34,22,38,'#53bfc5',2)+glow(0,-20,79,teal)
    case 'bag':return box(-31,6,62,67,'#efba7a',5)+line('M-18 16v-13a18 18 0 0 1 36 0v13','#ac6142',5)+star(0,42,14,'#fff6de')
    case 'wallet':return box(-35,-29,65,40,'#86d09a',3)+box(-40,-19,80,49,'#b76243',7,gold,3)+box(10,-4,34,18,'#703645',4)+dot(20,5,4,gold)
    case 'sticks':return line('M-10-10l69 45m-64-51 67 46',gold,4)
    case 'camera':return box(-41,-22,82,47,navy,6,blue,5)+dot(0,0,19,blue)+dot(0,0,14,navy)+dot(-5,-6,4,'white')
    default:return items[kind]?.()||''
  }
}
function skyline(){
  return repeat(27,i=>{
    let h=82+(i*167)%227,x=i*69-260
    return box(x,464-h,65,h,'#10192d')+repeat(12,j=>box(x+8+j%3*18,472-h+Math.floor(j/3)*21,7,10,(i+j*7)%4?'#253752':'#c98b5777',1))
  })
}
function lamp(x,y){
  return line(`M${x} -180V${y}`,'#4a3c46',5)+dot(x,y+17,21,gold)+path(`M${x-53} ${y+16}q53-87 106 0Z`,'#965852')+line(`M${x-50} ${y+17}h100`,gold,4)+glow(x,y+52,201,gold,.27)
}
function plant(x,y){
  return at(x,y,repeat(7,i=>at(0,-23,dot(0,-31,11,'#376c64',44),1,i*23-69))+path('M-30-40H30L20 0H-20Z','#995347'))
}
function backdrop(place,warm=.8,pan=0){
  let bg=box(-300,-220,1900,1200,'url(#night)')
  const indoor=['home','bed','mirror','cafe'].includes(place)
  if(indoor){
    bg+=box(-300,-240,1950,1180,'#121323')+glow(646,276,680,'#ff9551',.63*warm)
    bg+=box(81,83,295,314,'#372d3d',12,'#896051',6)+box(94,96,269,288,'url(#night)',5)
    bg+=dot(278,155,30,'#ffe7b1')+glow(278,155,83,gold)+repeat(9,i=>box(96+i*29,244+(i*63)%92,28,139-i*63%92,'#141a31'))+line('M229 94v290M95 255h268','#774b46',8)
    bg+=box(960,142,289,309,'#332330',9,'#8d5447',7)+box(982,161,245,278,'#492d38',4)+dot(1009,330,8,gold)
    if(place==='home'||place==='cafe'){
      bg+=lamp(640,66)+line('M556 221h158','#81483e',10)+repeat(3,i=>box(571+i%3*46,175+i%3*6,31,42-i%3*6,['#cb8a5b','#ca6864','#7e9e99'][i%3],7))
      if(place==='cafe'){
        bg+=lamp(215,96)+lamp(1060,96)
        bg+=line('M-160 103Q614 312 1420 104','#251927',4)
        bg+=repeat(17,i=>{
          const x=i*100-160,y=103+105*(1-((x-630)/790)**2)
          return glow(x,y,35,gold,.43)+dot(x,y,5,'#ffdfa2')
        })
      }
    }
    if(place==='home'||place==='cafe')bg+=plant(1117,462)
    bg+=box(-260,458,1820,460,'#181525')+line('M-260 458h1820','#453244',6)+repeat(11,i=>line(`M${i*159-148} 461l${(i-5)*66} 330`,'#282133',1.8))+plant(165,503)+glow(620,490,560,gold,.19*warm)
  }else{
    bg+=glow(660,355,630,place==='park'?'#5366b5':'#317baf',.49)
    bg+=repeat(48,i=>dot((i*293)%1280,(i*191)%320,1+i%3*.4,'#dfeeff77'))+g('translate('+pan+' 0)',skyline())
    bg+=box(-280,457,1920,460,'#10182b')+line('M-260 459h1820','#2b3c59',4)
    if(place==='park'){
      bg+=dot(942,108,41,'#fff1c8')+glow(942,108,144,'#cbd9ff')
      for(let x of [0,140,1130,1240]){
        bg+=line(`M${x} 495l17-322`,'#0c1525',33)+repeat(7,i=>dot(x+cos(i*2.4)*94,118+sin(i*2.4)*100,95,'#0c1c2a'))
      }
      bg+=line('M266 517V147','#0a1120',13)+dot(266,145,25,'#ffe6a6')+glow(266,145,158,gold,.54)
      bg+=repeat(11,i=>at((time*29+i*149)%1300,190+((time*21+i*39)%315),dot(0,0,8,'#e0a667',3),1,time*49+i*45,.55))
    }else{
      bg+=repeat(9,i=>box(i*205-145,594,127,7,'#354762',3))
      for(const x of [54,1214]){
        bg+=line(`M${x} 455v-263q0-29 29-29h37`,'#0a1326',12)
        bg+=glow(x+62,166,142,blue,.43)+box(x+38,159,54,10,'#abedff',4)
      }
    }
  }
  return bg+repeat(26,i=>dot((i*183+time*7)%1280,535-(i*71+time*9)%500,1+i%3,'#ffdc993b'))
}
