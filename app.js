(function(){
const A=PortfolioAPI,E=A.escape,U=A.safeUrl;
const $=x=>document.getElementById(x);
let portfolio,filter='All';
const text=(id,value)=>{$(id).textContent=value||''};
const symbolFor={Laravel:['L','#f43a2d'],PHP:['php','#777bb4'],MySQL:['My','#00658a'],Tailwind:['〜','#0ea5e9'],HTML:['5','#f06529'],CSS:['3','#1463c5'],JavaScript:['JS','#b79500'],Excel:['X','#237a45'],Word:['W','#2759a5'],GitHub:['GH','#222']};
function preview(p){
 const image=U(p.image,true);
 if(image)return '<div class="project-art"><img src="'+E(image)+'" alt="'+E(p.title)+' project thumbnail" loading="lazy"></div>';
 let inner='';
 if(p.theme==='pos')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>Rainy Wash POS</span></div><div class="mini-content"><div class="mini-side"><strong>RAINY</strong><span>Dashboard</span><span>Transactions</span><span>Customers</span><span>Reports</span></div><div class="mini-main"><strong>Dashboard overview</strong><div class="mini-stats"><i></i><i></i><i></i></div><div class="mini-line"></div><div class="mini-line"></div><div class="mini-line"></div><div class="mini-line"></div></div></div></div>';
 else if(p.theme==='travel')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>JOSJIS TRAVEL</span></div><div class="mini-travel"><strong>Explore more.</strong><span>Find your next adventure</span></div></div>';
 else if(p.theme==='fmr')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>FMR GROUP</span></div><div class="mini-fmr"><strong>FMR GROUP</strong><small>BUILDING THE ROAD AHEAD</small></div></div>';
 else if(p.theme==='letters')inner='<div class="mini-browser"><div class="mini-top"><b></b><b></b><b></b><span>RJ LETTERS</span></div><div class="mini-letter"><em>❀</em><small>YOU ARE INVITED</small><strong>A special day.</strong><em>❀</em></div></div>';
 else inner='<div class="mini-generic">'+E(p.title)+'</div>';
 return '<div class="project-art art-'+E(['pos','travel','fmr','letters'].includes(p.theme)?p.theme:'generic')+'">'+inner+'<span class="concept-label">Illustrative preview</span></div>';
}
const stacks=p=>'<div class="stacks">'+String(p.stack||'').split(',').filter(x=>x.trim()).map(x=>'<span>'+E(x.trim())+'</span>').join('')+'</div>';
function renderProjects(){
 const categories=['All',...new Set(portfolio.projects.map(p=>p.category).filter(Boolean))];
 if(!categories.includes(filter))filter='All';
 $('filters').innerHTML=categories.map(c=>'<button class="filter '+(c===filter?'active':'')+'" aria-pressed="'+(c===filter)+'" data-category="'+E(c)+'">'+E(c)+'</button>').join('');
 const projects=portfolio.projects.filter(p=>filter==='All'||p.category===filter).sort((a,b)=>(a.order||0)-(b.order||0));
 $('project-grid').innerHTML=projects.map(p=>'<button class="project-card" data-id="'+E(p.id)+'" aria-label="View '+E(p.title)+' project">'+preview(p)+'<div class="project-body"><div class="project-row"><span class="pill">'+E(p.category)+'</span><span class="launch-icon">↗</span></div><h3>'+E(p.title)+'</h3><p>'+E(p.description)+'</p>'+stacks(p)+'</div></button>').join('');
 $('empty-projects').hidden=!!projects.length;
}
function render(data){
 portfolio=data;const p=data.profile;
 const name=p.name||'Rakha Firdaus';$('hero-name').innerHTML=E(name.toUpperCase()).replace(/\s+(?=\S+$)/,'<br>')+'<span class="dot">.</span>';
 text('hero-role',p.role);text('hero-bio',p.bio);text('about-text',p.about);text('about-extra',p.extra);
 const photo=U(p.photo,true)||'assets/raka.webp';$('hero-photo').src=photo;$('about-photo').src=photo;
 $('interests').innerHTML=String(p.interests||'').split(',').filter(x=>x.trim()).map(x=>'<span class="chip">'+E(x.trim())+'</span>').join('');
 text('project-count',data.projects.length);
 $('timeline').innerHTML=(p.journey||[]).map(j=>'<article class="timeline-item"><div><h3>'+E(j.title)+'</h3><p>'+E(j.organization)+'</p><p class="detail">'+E(j.detail)+'</p></div><div class="timeline-meta"><span>'+E(j.date)+'</span><span class="pill">'+E(j.label)+'</span></div></article>').join('');
 $('business-list').innerHTML=(p.businesses||[]).map(b=>{const link=U(b.link);const tag=link?'a':'div';return '<'+tag+' class="business-item" '+(link?'href="'+E(link)+'" target="_blank" rel="noopener"':'')+'><span class="business-symbol">'+E(b.symbol||b.name.slice(0,2).toUpperCase())+'</span><div><strong>'+E(b.name)+'</strong><small>'+E(b.detail)+'</small></div>'+(link?'<span class="external">↗</span>':'')+'</'+tag+'>'}).join('');
 $('skills').innerHTML=(p.skills||[]).map(s=>{const icon=symbolFor[s]||[s.slice(0,2).toUpperCase(),'#292929'];return '<div class="skill"><span class="skill-icon" style="color:'+icon[1]+'">'+E(icon[0])+'</span><span>'+E(s)+'</span></div>'}).join('');
 const cv=U(p.cv);if(cv){['header-cv','hero-cv'].forEach(id=>{$(id).href=cv;$(id).target='_blank';$(id).rel='noopener';$(id).textContent='↓ Download CV'})}
 const email=String(p.email||'').trim();let contacts='';
 if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))contacts+='<a class="btn btn-lime" href="mailto:'+E(email)+'">Contact me</a>';
 else contacts+='<button id="contact-button" class="btn btn-lime">Contact me</button>';
 for(const key of ['instagram','linkedin','github']){const url=U(p[key]);if(url)contacts+='<a class="social-link" href="'+E(url)+'" target="_blank" rel="noopener">'+key[0].toUpperCase()+key.slice(1)+'</a>'}
 $('contact-actions').innerHTML=contacts;
 $('contact-button')?.addEventListener('click',()=>$('contact-dialog').showModal());
 renderProjects()
}
$('filters').addEventListener('click',ev=>{const target=ev.target.closest('button[data-category]');if(target){filter=target.dataset.category;renderProjects()}});
$('project-grid').addEventListener('click',ev=>{
 const button=ev.target.closest('button[data-id]');if(!button)return;const p=portfolio.projects.find(p=>p.id===button.dataset.id);if(!p)return;
 const links=[['Live demo',p.demo],['GitHub',p.github]].map(([label,url])=>U(url)?'<a class="btn btn-lime" target="_blank" rel="noopener" href="'+E(U(url))+'">'+label+'</a>':'').join('');
 $('dialog-content').innerHTML='<div class="dialog-inner"><div class="eyebrow"><i></i>'+E(p.category)+'</div><h2>'+E(p.title)+'<span class="dot">.</span></h2><div class="dialog-meta">'+E([p.stage,p.year].filter(Boolean).join(' · '))+'</div>'+preview(p)+'<p>'+E(p.details||p.description)+'</p>'+stacks(p)+(links?'<div class="actions">'+links+'</div>':'<p class="dialog-meta">Project links have not been added yet.</p>')+'</div>';
 $('project-dialog').showModal();
});
document.querySelectorAll('.project-dialog').forEach(d=>{d.querySelector('.close-dialog').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})});
$('menu-toggle').addEventListener('click',()=>{let open=$('nav').classList.toggle('open');$('menu-toggle').setAttribute('aria-expanded',String(open));$('menu-toggle').setAttribute('aria-label',open?'Close menu':'Open menu')});
$('nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('nav').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').setAttribute('aria-label','Open menu')}));

const obs=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))},{rootMargin:'-18% 0px -60% 0px'});['home','about','journey','projects','business','contact'].forEach(id=>obs.observe($(id)));
function clock(){text('jakarta-time',new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' WIB')}clock();setInterval(clock,15000);
A.getData().then(render).catch(()=>render({profile:DEFAULT_PORTFOLIO.profile,projects:DEFAULT_PORTFOLIO.projects.filter(p=>p.status==='published')}));
})();
