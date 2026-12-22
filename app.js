(function(){
const A=PortfolioAPI,E=A.escape,U=A.safeUrl;
const $=x=>document.getElementById(x);
let portfolio,filter='Semua';
const text=(id,value)=>{$(id).textContent=value||''};
const symbolFor={Laravel:['L','#f43a2d'],PHP:['php','#777bb4'],MySQL:['My','#00658a'],Tailwind:['〜','#0ea5e9'],HTML:['5','#f06529'],CSS:['3','#1463c5'],JavaScript:['JS','#b79500'],Excel:['X','#237a45'],Word:['W','#2759a5'],GitHub:['GH','#222']};
// Brand icons are loaded as images, not glyphs or icon fonts.
// Devicon (MIT) and selfh.st/icons (CC BY 4.0); marks belong to their owners.
const devLogo=(slug)=>[
 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'+slug+'/'+slug+'-original.svg',
 'https://api.iconify.design/devicon/'+slug+'.svg'
];
const selfLogo=(slug)=>[
 'https://api.iconify.design/selfhst/'+slug+'.svg',
 'https://cdn.jsdelivr.net/gh/selfhst/icons@main/svg/'+slug+'.svg'
];
const skillLogos={
 laravel:devLogo('laravel'),php:devLogo('php'),mysql:devLogo('mysql'),
 tailwind:devLogo('tailwindcss'),tailwindcss:devLogo('tailwindcss'),
 html:devLogo('html5'),html5:devLogo('html5'),css:devLogo('css3'),css3:devLogo('css3'),
 javascript:devLogo('javascript'),js:devLogo('javascript'),github:devLogo('github'),
 excel:selfLogo('microsoft-excel'),microsoftexcel:selfLogo('microsoft-excel'),msexcel:selfLogo('microsoft-excel'),
 word:selfLogo('microsoft-word'),microsoftword:selfLogo('microsoft-word'),msword:selfLogo('microsoft-word'),
 canva:devLogo('canva'),metaads:selfLogo('meta'),meta:selfLogo('meta'),facebookads:selfLogo('meta'),
 photoshop:devLogo('photoshop'),adobephotoshop:devLogo('photoshop'),capcut:selfLogo('capcut'),vscode:devLogo('vscode')
};
function skillCard(skill){
 const name=String(skill||'').trim(),key=name.toLowerCase().replace(/[^a-z0-9]/g,'');
 const mark=symbolFor[name]||[name.slice(0,2).toUpperCase(),'#292929'];
 const urls=skillLogos[key];
 const icon=urls?'<img class="skill-logo-image" src="'+E(urls[0])+'" data-alt-src="'+E(urls[1])+'" data-letter="'+E(mark[0])+'" alt="" width="34" height="34" style="display:block;width:34px;height:34px;object-fit:contain" decoding="async" referrerpolicy="no-referrer">':E(mark[0]);
 return '<div class="skill"><span class="skill-icon" aria-hidden="true" style="color:'+mark[1]+'">'+icon+'</span><span>'+E(name)+'</span></div>';
}
function bindSkillFallbacks(){
 $('skills').querySelectorAll('.skill-logo-image').forEach(img=>{
  const onError=()=>{
   if(img.dataset.altSrc){const fallback=img.dataset.altSrc;img.removeAttribute('data-alt-src');img.src=fallback}
   else if(img.parentElement)img.parentElement.textContent=img.dataset.letter||'';
  };
  img.addEventListener('error',onError);
  if(img.complete&&!img.naturalWidth)onError();
 });
}
function preview(p){
 const image=U(p.image,true);
 if(image)return '<div class="project-art"><img src="'+E(image)+'" alt="'+E(p.title)+' gambar proyek" loading="lazy"></div>';
 let inner='';
 if(p.theme==='pos')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>Rainy Wash POS</span></div><div class="mini-content"><div class="mini-side"><strong>RAINY</strong><span>Dashboard</span><span>Transaksi</span><span>Pelanggan</span><span>Laporan</span></div><div class="mini-main"><strong>Ringkasan kasir</strong><div class="mini-stats"><i></i><i></i><i></i></div><div class="mini-line"></div><div class="mini-line"></div><div class="mini-line"></div><div class="mini-line"></div></div></div></div>';
 else if(p.theme==='travel')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>JOSJIS TRAVEL</span></div><div class="mini-travel"><strong>Jelajah lebih jauh.</strong><span>Temukan petualanganmu</span></div></div>';
 else if(p.theme==='fmr')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>FMR GROUP</span></div><div class="mini-fmr"><strong>FMR GROUP</strong><small>SOLUSI OTOMOTIF</small></div></div>';
 else if(p.theme==='letters')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>RJ LETTERS</span></div><div class="mini-letter"><em>❀</em><small>ANDA DIUNDANG</small><strong>Hari istimewa.</strong><em>❀</em></div></div>';
 else inner='<div class="mini-generic">'+E(p.title)+'</div>';
 return '<div class="project-art art-'+E(['pos','travel','fmr','letters'].includes(p.theme)?p.theme:'generic')+'">'+inner+'<span class="concept-label">Ilustrasi</span></div>';
}
const stacks=p=>'<div class="stacks">'+String(p.stack||'').split(',').filter(x=>x.trim()).map(x=>'<span>'+E(x.trim())+'</span>').join('')+'</div>';
function renderProjects(){
 const categories=['Semua',...new Set(portfolio.projects.map(p=>p.category).filter(Boolean))];
 if(!categories.includes(filter))filter='Semua';
 $('filters').innerHTML=categories.map(c=>'<button class="filter '+(c===filter?'active':'')+'" aria-pressed="'+(c===filter)+'" data-category="'+E(c)+'">'+E(c)+'</button>').join('');
 const projects=portfolio.projects.filter(p=>filter==='Semua'||p.category===filter).sort((a,b)=>(a.order||0)-(b.order||0));
 $('project-grid').innerHTML=projects.map(p=>'<button class="project-card" data-id="'+E(p.id)+'" aria-label="Lihat '+E(p.title)+' proyek">'+preview(p)+'<div class="project-body"><div class="project-row"><span class="pill">'+E(p.category)+'</span><span class="launch-icon">↗</span></div><h3>'+E(p.title)+'</h3><p>'+E(p.description)+'</p>'+stacks(p)+'</div></button>').join('');
 $('empty-projects').hidden=!!projects.length;
}
function render(data){
 portfolio=data;const p=data.profile;
 const name=p.name||'Rakha Firdaus';$('hero-name').innerHTML=E(name.toUpperCase()).replace(/\s+(?=\S+$)/,'<br>')+'<span class="dot">.</span>';
 text('hero-role',p.role);text('hero-bio',p.bio);text('about-text',p.about);text('about-extra',p.extra);
 const photo=U(p.photo,true)||'assets/raka.webp';$('hero-photo').src=photo;$('about-photo').src=photo;
 $('interests').innerHTML=String(p.interests||'').split(',').filter(x=>x.trim()).map(x=>'<span class="chip">'+E(x.trim())+'</span>').join('');
 
 $('timeline').innerHTML=(p.journey||[]).map(j=>'<article class="timeline-item"><div><h3>'+E(j.title)+'</h3><p>'+E(j.organization)+'</p><p class="detail">'+E(j.detail)+'</p></div><div class="timeline-meta"><span>'+E(j.date)+'</span><span class="pill">'+E(j.label)+'</span></div></article>').join('');
 $('business-list').innerHTML=(p.businesses||[]).map(b=>{const link=U(b.link);const logo=U(b.logo,true);const tag=link?'a':'div';return '<'+tag+' class="business-item" '+(link?'href="'+E(link)+'" target="_blank" rel="noopener"':'')+'><span class="business-symbol'+(logo?' has-logo':'')+'">'+(logo?'<img src="'+E(logo)+'" alt="" loading="lazy">':E(b.symbol||String(b.name||'').slice(0,2).toUpperCase()))+'</span><div><strong>'+E(b.name)+'</strong><small>'+E(b.detail)+'</small></div>'+(link?'<span class="external">↗</span>':'')+'</'+tag+'>'}).join('');
 $('skills').innerHTML=(p.skills||[]).map(skillCard).join('');bindSkillFallbacks();
 const cv=U(p.cv);if(cv){['header-cv','hero-cv'].forEach(id=>{$(id).href=cv;$(id).target='_blank';$(id).rel='noopener';$(id).textContent='↓ Unduh CV'})}
 const email=String(p.email||'').trim();const instagram=U(p.instagram);let contacts='';
 if(instagram)contacts+='<a class="btn btn-lime" href="'+E(instagram)+'" target="_blank" rel="noopener">Hubungi via Instagram</a>';
 else if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))contacts+='<a class="btn btn-lime" href="mailto:'+E(email)+'">Hubungi saya</a>';
 else contacts+='<button id="contact-button" class="btn btn-lime">Hubungi saya</button>';
 if(instagram&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))contacts+='<a class="social-link" href="mailto:'+E(email)+'">Email</a>';
 for(const key of ['linkedin','github']){const url=U(p[key]);if(url)contacts+='<a class="social-link" href="'+E(url)+'" target="_blank" rel="noopener">'+key[0].toUpperCase()+key.slice(1)+'</a>'}
 $('contact-actions').innerHTML=contacts;
 $('contact-button')?.addEventListener('click',()=>$('contact-dialog').showModal());
 renderProjects();
 window.PORTFOLIO_MUSIC=Array.isArray(p.playlist)?p.playlist:DEFAULT_PORTFOLIO.profile.playlist;window.dispatchEvent(new CustomEvent('portfolio-music-ready'));
}
$('filters').addEventListener('click',ev=>{const target=ev.target.closest('button[data-category]');if(target){filter=target.dataset.category;renderProjects()}});
$('project-grid').addEventListener('click',ev=>{
 const button=ev.target.closest('button[data-id]');if(!button)return;const p=portfolio.projects.find(p=>p.id===button.dataset.id);if(!p)return;
 const links=[['Demo website',p.demo],['GitHub',p.github]].map(([label,url])=>U(url)?'<a class="btn btn-lime" target="_blank" rel="noopener" href="'+E(U(url))+'">'+label+'</a>':'').join('');
 $('dialog-content').innerHTML='<div class="dialog-inner"><div class="eyebrow"><i></i>'+E(p.category)+'</div><h2>'+E(p.title)+'<span class="dot">.</span></h2><div class="dialog-meta">'+E([p.stage,p.year].filter(Boolean).join(' · '))+'</div>'+preview(p)+'<p>'+E(p.details||p.description)+'</p>'+stacks(p)+(links?'<div class="actions">'+links+'</div>':'<p class="dialog-meta">Tautan proyek belum ditambahkan.</p>')+'</div>';
 $('project-dialog').showModal();
});
document.querySelectorAll('.project-dialog').forEach(d=>{d.querySelector('.close-dialog').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})});
$('menu-toggle').addEventListener('click',()=>{let open=$('nav').classList.toggle('open');$('menu-toggle').setAttribute('aria-expanded',String(open));$('menu-toggle').setAttribute('aria-label',open?'Tutup menu':'Buka menu')});
$('nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('nav').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').setAttribute('aria-label','Buka menu')}));

const obs=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))},{rootMargin:'-18% 0px -60% 0px'});['home','about','journey','projects','business','fun','contact'].forEach(id=>obs.observe($(id)));
function clock(){text('jakarta-time',new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' WIB')}clock();setInterval(clock,15000);
A.getData().then(render).catch(()=>render(A.normalizeData({profile:DEFAULT_PORTFOLIO.profile,projects:DEFAULT_PORTFOLIO.projects.filter(p=>p.status==='published')})));
})();
