import { randomBytes } from 'node:crypto';
export const newId=()=>randomBytes(12).toString('hex');
export function validateState(s){
  if(!s||typeof s!=='object'||!s.profile||!Array.isArray(s.items)||!Array.isArray(s.versions)||!Array.isArray(s.resumes))throw Error('资料格式不正确');
  if(s.items.length>500||s.versions.length>100||s.resumes.length>200)throw Error('资料条目过多');
  const str=(v,max=100000)=>{if(typeof v!=='string'||v.length>max)throw Error('文本格式不正确')};
  const bi=v=>{if(!v||typeof v!=='object')throw Error('双语字段不完整');str(v.zh);str(v.en)};
  for(const k of ['name','eyebrow','headline','bio','location'])bi(s.profile[k]);
  str(s.profile.email,300);if(s.profile.email&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s.profile.email))throw Error('邮箱格式不正确');
  str(s.profile.avatar,3000000);if(s.profile.avatar&&!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s.profile.avatar))throw Error('请使用 PNG、JPEG 或 WebP 头像');
  if(!Array.isArray(s.profile.skills))throw Error('技能格式不正确');s.profile.skills.forEach(x=>str(x,100));
  const ids=new Set();for(const i of s.items){str(i.id,80);if(ids.has(i.id))throw Error('重复的内容标识');ids.add(i.id);if(!['project','experience','education','award'].includes(i.type))throw Error('未知内容类型');for(const k of ['title','subtitle','description','details'])bi(i[k]);str(i.date,100);str(i.link,1000);if(i.link&&!/^https?:\/\//.test(i.link))throw Error('项目链接需要以 https:// 开头');if(!Array.isArray(i.tags))throw Error('标签格式不正确');i.tags.forEach(x=>str(x,100))}
  const versionIds=new Set();const tokens=new Set();for(const v of s.versions){str(v.id,80);if(!/^[a-f0-9]{24}$/.test(v.id)||versionIds.has(v.id))throw Error('无效的版本标识');versionIds.add(v.id);str(v.name,200);if(!/^[a-f0-9]{24}$/.test(v.token)||tokens.has(v.token))throw Error('分享标识不正确');tokens.add(v.token);bi(v.headline);if(!Array.isArray(v.itemIds)||v.itemIds.some(id=>!ids.has(id)))throw Error('展示版本引用了不存在的内容');if(!['draft','published','disabled'].includes(v.status))throw Error('版本状态不正确')}
  const resumeIds=new Set();for(const r of s.resumes){str(r.id,80);if(!/^[a-f0-9]{24}$/.test(r.id)||resumeIds.has(r.id))throw Error('无效的简历标识');resumeIds.add(r.id);for(const k of ['name','company','role','jd','summary','body','notes'])str(r[k]);if(!['zh','en'].includes(r.locale))throw Error('简历语言不正确');if(!Array.isArray(r.itemIds)||r.itemIds.some(id=>!ids.has(id)))throw Error('简历引用了不存在的内容')}
  return s;
}
export function snapshot(state,version){
  const pick=(obj,keys)=>Object.fromEntries(keys.map(k=>[k,structuredClone(obj[k])]));
  const p=pick(state.profile,['name','eyebrow','headline','bio','location','email','avatar','skills']);if(version.headline.zh.trim())p.headline.zh=version.headline.zh;if(version.headline.en.trim())p.headline.en=version.headline.en;
  const selected=version.itemIds.map(id=>state.items.find(i=>i.id===id)).filter(Boolean).map(i=>{const publicItem=pick(i,['id','type','date','title','subtitle','description','details','tags','link']);if(i.type!=='project')publicItem.details={zh:'',en:''};return publicItem});
  for(const field of ['name','headline','bio'])if(!p[field].zh.trim()||!p[field].en.trim())throw Error('发布前请填写姓名、标题和简介的中英文内容');
  for(const item of selected)for(const field of ['title','description'])if(!item[field].zh.trim()||!item[field].en.trim())throw Error('所选条目的标题与描述需要同时填写中英文');
  return {version:1,sample:state.sample,label:{zh:version.name,en:'Selected portfolio'},profile:p,items:structuredClone(selected),pdf:null};
}
