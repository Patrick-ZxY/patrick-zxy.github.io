const app = document.querySelector('#app');
const params = new URLSearchParams(location.search);
let locale = params.get('lang') === 'en' ? 'en' : 'zh';
let data;
const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateText=s=>esc(locale==='en'?s.replace(/至今/g,'Present'):s);
const t = value => typeof value === 'string' ? value : value?.[locale] || '';
const text = (zh,en) => locale === 'zh' ? zh : en;
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const safeLink = url => {try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
function projectDetails(value) {
  return value.split('\n\n').map(block => {
    const [heading, ...lines] = block.split('\n');
    if (!lines.length || heading.length > 60 || heading.startsWith('•')) return esc(block);
    return `<strong>${esc(heading)}</strong>\n${esc(lines.join('\n'))}`;
  }).join('\n\n');
}
function render(){
  document.documentElement.lang=locale==='zh'?'zh-CN':'en';
  document.title=`${t(data.profile.name)} · ${text('个人主页','Portfolio')}`;
  const p=data.profile;
  const projects=data.items.filter(i=>i.type==='project');
  const rows=type=>data.items.filter(i=>i.type===type).map(i=>`<article class="timeline-row"><div class="timeline-date">${dateText(i.date)}</div><div class="timeline-content"><h3>${esc(t(i.title))}</h3><div class="subtitle">${esc(t(i.subtitle))}</div><p>${esc(t(i.description))}</p></div></article>`).join('');
  const section=(type,zh,en,num)=>data.items.some(i=>i.type===type)?`<section class="section" id="${type}"><div class="section-heading"><h2>${text(zh,en)}</h2><span class="index">${num}</span></div>${rows(type)}</section>`:'';
  app.innerHTML=`<header class="topbar"><nav class="shell nav" aria-label="${text('主导航','Main navigation')}"><a class="brand" href="#">${esc(t(p.name))}<b>．</b></a><div class="navlinks">${projects.length?`<a href="#projects">${text('精选项目','Work')}</a>`:''}<a href="#experience">${text('个人经历','Experience')}</a><a href="#contact">${text('联系','Contact')}</a></div><button class="language" id="lang" aria-label="${text('Switch to English','切换到中文')}">${locale==='zh'?'<strong>中</strong><span>/</span>EN':'中<span>/</span><strong>EN</strong>'}</button></nav></header>
  <main id="main" class="shell"><section class="hero"><div><p class="eyebrow">${esc(t(p.eyebrow))}</p><h1>${esc(t(p.headline))}</h1><p class="bio">${esc(t(p.bio))}</p><div class="hero-actions">${projects.length?`<a class="button" href="#projects">${text('探索我的作品','Explore my work')} ${arrow}</a>`:''}${data.pdf?`<a class="text-link" href="${esc(data.pdf)}" download>${text('下载简历','Download résumé')} ↓</a>`:''}</div>${data.sample?`<p class="sample-note">${text('框架预览 · 此页为示例内容，待填入你的真实经历。','FRAMEWORK PREVIEW · Sample content, ready for your story.')}</p>`:''}</div><div class="hero-avatar">${p.avatar&&/^data:image\/(png|jpeg|webp);base64,/.test(p.avatar)?`<img src="${p.avatar}" alt="${esc(t(p.name))}">`:`<span class="avatar-initial" aria-hidden="true">${locale==='zh'?'你':'Y'}</span><span class="avatar-label">${text('头像位置','PORTRAIT')}</span>`}</div></section>
  <div class="meta-strip"><span>${esc(t(p.location)||text('关注方向','Current interests'))}</span><div class="skill-list">${p.skills.map(s=>`<span>${esc(s)}</span>`).join('')}</div></div>
  ${projects.length?`<section class="section" id="projects"><div class="section-heading"><h2>${text('精选项目','Selected work')}</h2><span class="index">01 / SELECTED WORK</span></div><div class="project-grid">${projects.map((i,n)=>`<article class="project-card"><div class="project-visual ${n%2?'alt':''}" aria-hidden="true"><span class="project-number">${String(n+1).padStart(2,'0')}</span><span class="visual-label">${esc(i.tags.join(' / ').toUpperCase())}</span></div><div class="project-body"><p class="eyebrow">${esc(t(i.subtitle))}</p><h3>${esc(t(i.title))}</h3><p>${esc(t(i.description))}</p><div class="project-bottom"><div class="tags">${i.tags.map(tag=>`<span class="tag">${esc(tag)}</span>`).join('')}</div><button class="round-button" data-project="${esc(i.id)}" aria-label="${text('查看项目：','View project: ')}${esc(t(i.title))}">${arrow}</button></div></div></article>`).join('')}</div></section>`:''}
  ${section('experience','经历与探索','Experience & exploration','02 / JOURNEY')}<div class="lower-grid">${section('education','教育背景','Education','03 / EDUCATION')}${section('award','荣誉与认可','Recognition','04 / RECOGNITION')}</div>
  <section class="contact" id="contact"><div><h2>${text('让下一次交流，从这里开始。','The next conversation starts here.')}</h2><p>${text('感谢你花时间了解我的经历。','Thank you for taking a look at my work.')}</p></div>${p.email?`<a class="button light" href="mailto:${esc(p.email)}">${text('联系我','Get in touch')} ${arrow}</a>`:''}</section></main><footer class="shell footer"><span>© ${new Date().getFullYear()} ${esc(t(p.name))}</span><span>${esc(t(data.label))} · ${text('保持好奇，持续探索','Stay curious. Keep exploring.')}</span></footer><dialog class="modal" id="project-dialog" aria-labelledby="project-title"></dialog>`;
  if(params.has('preview'))document.querySelector('.hero-actions').insertAdjacentHTML('afterend',`<p class="sample-note">${text('本机草稿 · 尚未发布，内容待确认。','LOCAL DRAFT · Not published. Content awaiting review.')}</p>`);
  document.querySelector('#lang').onclick=()=>{locale=locale==='zh'?'en':'zh';params.set('lang',locale);history.replaceState(null,'',`${location.pathname}?${params}${location.hash}`);render();document.querySelector('#lang').focus({preventScroll:true})};
  document.querySelectorAll('[data-project]').forEach(b=>b.onclick=()=>{const i=data.items.find(i=>i.id===b.dataset.project);const dialog=document.querySelector('#project-dialog');dialog.innerHTML=`<button class="round-button close" aria-label="${text('关闭','Close')}">×</button><p class="eyebrow">${dateText(i.date)}</p><h2 id="project-title">${esc(t(i.title))}</h2><p>${esc(t(i.description))}</p><p class="details">${projectDetails(t(i.details))}</p>${safeLink(i.link)?`<a class="button light" href="${esc(safeLink(i.link))}" target="_blank" rel="noopener noreferrer">${text('访问项目','Visit project')} ${arrow}</a>`:''}`;dialog.querySelector('button').onclick=()=>dialog.close();dialog.showModal();dialog.scrollTop=0});
}
try{
  const token=params.get('v');
  const preview=params.get('preview');
  const url=preview?`/api/preview/${encodeURIComponent(preview)}`:token&&/^[a-zA-Z0-9_-]{12,80}$/.test(token)?`./versions/${token}.json`:token?'./versions/invalid.json':'./data.json';
  const response=await fetch(url,{cache:'no-store'});if(!response.ok)throw Error();data=await response.json();render();
}catch{app.innerHTML='<main class="empty-page"><p class="eyebrow">PORTFOLIO</p><h1>此页面暂不可用</h1><p>This page is unavailable.</p><p>请联系分享者确认链接是否有效。<br>Please ask the sender for an updated link.</p></main>'}
