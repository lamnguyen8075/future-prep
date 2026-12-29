import {readdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const base=fileURLToPath(new URL('../public/assets/',import.meta.url));
const rows=[];
for(const group of (await readdir(base,{withFileTypes:true})).filter(e=>e.isDirectory()&&e.name!=='logos').sort((a,b)=>a.name.localeCompare(b.name))){
 for(const name of (await readdir(path.join(base,group.name))).filter(n=>n.endsWith('.png')).sort()){
   const file=path.join(group.name,name),buf=await readFile(path.join(base,file));
   const ref=name.includes('-reference')||group.name==='brand';
   const kind=group.name==='originals'?'Original UI concept':group.name==='atlases'?'Clean generated atlas':ref?'Reference screenshot crop':group.name==='buildings'?'Landmark scene crop':['gears.png','calendar.png','id.png','discussion.png'].includes(name)?'Reference screenshot crop':'Clean generated artwork';
   rows.push({name:name.replace(/\.png$/,'').replace(/-/g,' '),path:file.replaceAll(path.sep,'/'),category:group.name,kind,width:buf.readUInt32BE(16),height:buf.readUInt32BE(20),bytes:buf.length});
 }
}
await writeFile(path.join(base,'manifest.json'),JSON.stringify(rows,null,2)+'\n');
await writeFile(path.join(base,'manifest.csv'),'path,category,kind,width,height,bytes\n'+rows.map(r=>[r.path,r.category,r.kind,r.width,r.height,r.bytes].join(',')).join('\n')+'\n');
console.log(rows.length+' graphics in manifest');
