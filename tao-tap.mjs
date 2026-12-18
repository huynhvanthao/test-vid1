import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=path.dirname(fileURLToPath(import.meta.url))
const slug=process.argv[2]||''
if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))throw Error('Ví dụ: node tao-tap.mjs buc-thu-ngay-mai')
const dest=path.join(root,'tap',slug)
fs.mkdirSync(path.dirname(dest),{recursive:true})
if(fs.existsSync(dest))throw Error('Tập đã tồn tại, giữ nguyên '+dest)
fs.mkdirSync(dest)
for(const f of ['src','scenes','tools','voice','package.json','package-lock.json','index.html','xem-thu.html','.gitignore']){
 fs.cpSync(path.join(root,'khung',f),path.join(dest,f),{recursive:true,filter:x=>!['.DS_Store','__pycache__'].includes(path.basename(x))})
}
for(const f of ['kich-ban.md','BAN-GIAO.md','xuat-ban.md']){
 const s=fs.readFileSync(path.join(root,'mau',f),'utf8')
 fs.writeFileSync(path.join(dest,f),s.replaceAll('{{ten-tap}}',slug))
}
for(const f of ['index.html','xem-thu.html']){
 const p=path.join(dest,f)
 fs.writeFileSync(p,fs.readFileSync(p,'utf8').replaceAll('Tập mẫu',slug))
}
console.log('Đã tạo '+dest+' với hai cảnh thử. Thay nội dung trước khi bàn giao.\ncd tap/'+slug+'\nnpm ci && npm run audio && npm run check')
