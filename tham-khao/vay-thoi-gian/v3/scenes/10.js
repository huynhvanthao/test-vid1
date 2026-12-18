directors['10']=info=>{
 const {s,u,p}=info
 const count=s==='10.01'?0:s==='10.05'?2+Math.floor(8*p):s>='10.06'?11:1
 const close=s==='10.05'||s==='10.06'
 return ward(info,{z:close?1.66:s==='10.01'?1.91:s==='10.07'?1.94:1.23,x:close?760:s==='10.01'?795:640,y:372,kid:{hold:close?'pen':'paper',hand:[82,-126-33*gesture(u,.1,.38,.87)],tilt:-12+14*p},
  extra:close?songSheet(838,459,count,1.14):''})
}
