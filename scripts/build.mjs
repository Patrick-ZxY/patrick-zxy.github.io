import { mkdir, readFile, writeFile, copyFile, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(fileURLToPath(new URL('..',import.meta.url)));
const pub=path.join(root,'public');const dist=path.join(root,'dist');
if(path.dirname(dist)!==root||path.basename(dist)!=='dist')throw Error('Invalid build destination');
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});
for(const f of ['index.html','styles.css','portfolio.js','favicon.svg','data.json'])await copyFile(path.join(pub,f),path.join(dist,f));
await writeFile(path.join(dist,'.nojekyll'),'');
await writeFile(path.join(dist,'robots.txt'),'User-agent: *\nDisallow: /\n');
const assets=new Set();const inspect=data=>{if(data.pdf){if(!/^\.\/assets\/resume-[a-f0-9]{24}\.pdf$/.test(data.pdf))throw Error('Invalid public PDF path');assets.add(data.pdf.slice(2))}if(data.resumes||data.jd||data.notes||data.versions)throw Error('Private data found in public snapshot')};
inspect(JSON.parse(await readFile(path.join(pub,'data.json'),'utf8')));
let versions=[];try{versions=await readdir(path.join(pub,'versions'))}catch(e){if(e.code!=='ENOENT')throw e}
for(const f of versions){if(!/^[a-f0-9]{24}\.json$/.test(f))continue;const data=JSON.parse(await readFile(path.join(pub,'versions',f),'utf8'));inspect(data);await mkdir(path.join(dist,'versions'),{recursive:true});await copyFile(path.join(pub,'versions',f),path.join(dist,'versions',f))}
for(const asset of assets){await mkdir(path.dirname(path.join(dist,asset)),{recursive:true});await copyFile(path.join(pub,asset),path.join(dist,asset))}
console.log(`Built dist: public portfolio, ${versions.length} share versions, ${assets.size} bound PDFs. Local studio and private data excluded.`);
