import {cp, mkdir, readdir, readFile, rm, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'dist');
const pages=process.env.GITHUB_PAGES==='true';
const repo=(process.env.GITHUB_REPOSITORY||'').split('/')[1]||'future-prep';
const base=pages?`/${repo}`:'';
const textExt=new Set(['.html','.js','.mjs','.css','.json','.svg','.md','.txt']);
const version=String(process.env.GITHUB_SHA||process.env.APP_VERSION||Date.now());

await rm(out,{recursive:true,force:true});
await mkdir(out);
await cp(path.join(root,'index.html'),path.join(out,'index.html'));
await cp(path.join(root,'src'),path.join(out,'src'),{recursive:true});
await cp(path.join(root,'public/assets'),path.join(out,'assets'),{recursive:true});
await writeFile(path.join(out,'version.json'),JSON.stringify({version})+'\n');
await writeFile(path.join(out,'.nojekyll'),'');
await stampHtml(path.join(out,'index.html'),version);

if(base){
 await rewriteTree(out,base);
 await writeFile(path.join(out,'404.html'),await readFile(path.join(out,'index.html')));
}

console.log(pages
 ? `GitHub Pages output: dist/ — served from ${base}/`
 : 'Static production output: dist/ — deploy to a root-path static host.');

async function rewriteTree(dir,prefix){
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const file=path.join(dir,entry.name);
  if(entry.isDirectory()){
   await rewriteTree(file,prefix);
   continue;
  }
  if(!textExt.has(path.extname(entry.name)))continue;
  const original=await readFile(file,'utf8');
  const next=prefixRootPaths(original,prefix);
  if(next!==original)await writeFile(file,next);
 }
}

async function stampHtml(file,version){
 const html=await readFile(file,'utf8');
 const next=html
  .replace('/src/version-check.js','/src/version-check.js?v='+version)
  .replace('/src/app.js','/src/app.js?v='+version)
  .replace('/src/styles.css','/src/styles.css?v='+version)
  .replace('/src/ui-kit/components.css','/src/ui-kit/components.css?v='+version);
 if(next!==html)await writeFile(file,next);
}

function prefixRootPaths(text,prefix){
 return text
  .replaceAll('"/assets/','"'+prefix+'/assets/')
  .replaceAll("'/assets/","'"+prefix+"/assets/")
  .replaceAll('`/assets/`','`'+prefix+'/assets/`')
  .replaceAll('"/src/','"'+prefix+'/src/')
  .replaceAll("'/src/","'"+prefix+"/src/")
  .replaceAll('`/src/`','`'+prefix+'/src/`');
}
