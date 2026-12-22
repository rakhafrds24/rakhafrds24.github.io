/* RAKA portfolio refresh.
   Keep this filename because existing index.html already loads certificates.js.
   No certification feature is created. This file only enhances projects and contact. */
(function () {
'use strict';
if (document.getElementById('raka-layout-refresh')) return;
const style=document.createElement('style');
style.id='raka-layout-refresh';
style.textContent=`
/* Project carousel: one horizontal row on every screen. */
#projects .project-grid.raka-project-track{
  display:flex;flex-wrap:nowrap;align-items:stretch;gap:16px;
  width:100%;max-width:100%;min-width:0;overflow-x:auto;overflow-y:hidden;
  padding:7px 4px 12px;scroll-padding-inline:4px;scroll-snap-type:x mandatory;
  overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#aeb49a transparent;
}
#projects .raka-project-track::-webkit-scrollbar{height:6px}
#projects .raka-project-track::-webkit-scrollbar-thumb{background:#b3b8a0;border-radius:99px}
#projects .raka-project-track::-webkit-scrollbar-track{background:transparent}
#projects .raka-project-track>.project-card{
  flex:0 0 calc((100% - 48px)/4);min-width:0;width:auto;max-width:none;
  border:1px solid var(--ink,#161616);border-radius:24px;scroll-snap-align:start;
  overflow:hidden;background:var(--white,#fffdfa);color:var(--ink,#161616);
  box-shadow:0 3px 0 #dcdacf;text-align:left;
  transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease;
}
#projects .raka-project-track>.project-card:hover{
  transform:translateY(-3px);box-shadow:0 5px 0 var(--lime,#d5fa33);
  border-color:#6b840c;
}
#projects .raka-project-track>.project-card:focus-visible{
  outline:3px solid #789c0c;outline-offset:-3px;
}
#projects .raka-project-track .project-art{
  flex:none;width:100%;height:auto;aspect-ratio:1.72;overflow:hidden;
  border-bottom:1px solid var(--line,#d7d3c9);padding:10px;
  border-radius:23px 23px 0 0;min-height:0;
}
#projects .raka-project-track .project-art>img{
  width:100%;height:100%;min-height:0;max-height:100%;object-fit:cover;
  border-radius:14px;display:block;
}
#projects .raka-project-track .mini-browser{height:100%;min-height:0;border-radius:14px}
#projects .raka-project-track .project-body{padding:17px;min-width:0;width:100%}
#projects .raka-project-track .project-body h3{
  line-height:1.2;overflow-wrap:anywhere;letter-spacing:-.025em
}
#projects .raka-project-track .project-body p{overflow-wrap:anywhere}
#projects .raka-project-track .project-row .pill{
  max-width:100%;white-space:normal;overflow-wrap:anywhere
}
#projects .raka-project-nav{
  display:flex;align-items:center;gap:14px;margin-top:12px;
}
#projects .raka-project-nav[hidden]{display:none!important}
#projects .raka-project-position{
  font-size:13px;color:var(--muted,#62625b);font-weight:700;white-space:nowrap
}
#projects .raka-project-progress{
  height:4px;border-radius:99px;background:#dcdacf;position:relative;
  overflow:hidden;flex:1;min-width:20px;
}
#projects .raka-project-progress>span{
  position:absolute;inset:0 auto 0 0;min-width:6px;background:#789218;border-radius:99px
}
#projects .raka-project-arrows{display:flex;gap:8px}
#projects .raka-project-arrow{
  width:42px;height:42px;display:grid;place-items:center;padding:0;
  border:1px solid var(--ink,#161616);border-radius:50%;color:var(--ink,#161616);
  background:var(--lime,#d5fa33);transition:background .18s,opacity .18s;
}
#projects .raka-project-arrow:hover:not(:disabled){background:#e6f7a0}
#projects .raka-project-arrow:disabled{opacity:.4;cursor:default;background:var(--white,#fffdfa)}
#projects .raka-project-arrow svg{width:19px;height:19px;display:block}
#project-dialog{border-radius:25px}
#project-dialog .project-art{border-radius:18px;overflow:hidden}
#project-dialog .project-art img{border-radius:12px}
/* Contact: balanced copy and a compact icon-button group. */
#contact .contact-card.raka-contact-card{
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);
  grid-template-areas:"heading actions" "copy actions";align-items:center;
  column-gap:clamp(26px,5vw,76px);row-gap:14px;padding:clamp(24px,4vw,46px);
  border-radius:28px;background:#181818;color:#fff;
}
#contact .raka-contact-card>div:first-child{grid-area:heading;align-self:end}
#contact .raka-contact-card>p{
  grid-area:copy;align-self:start;max-width:510px;font-size:15px;line-height:1.6;
  margin:0;color:#d5d5d5;
}
#contact .raka-contact-card h2{font-size:clamp(2.25rem,4.6vw,3.7rem);line-height:1.02}
#contact .raka-contact-card #contact-actions{
  grid-area:actions;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
  align-content:center;gap:10px;width:100%;min-width:0;
}
#contact .raka-contact-card #contact-actions>.raka-contact-link{
  display:flex;align-items:center;justify-content:flex-start;gap:11px;
  width:100%;min-width:0;min-height:58px;padding:11px 16px;
  border-radius:16px;border:1px solid #666;background:#252525;
  color:#fff;box-shadow:none;font-size:15px;font-weight:700;text-align:left;
  transition:background .18s,transform .18s,border-color .18s;
}
#contact .raka-contact-card #contact-actions>.raka-contact-link.raka-primary{
  background:var(--lime,#d5fa33);border-color:var(--lime,#d5fa33);color:#171717;
}
#contact .raka-contact-card #contact-actions>.raka-contact-link:hover{
  background:#3a3a3a;border-color:#a5a5a5;transform:translateY(-2px);box-shadow:none;
}
#contact .raka-contact-card #contact-actions>.raka-contact-link.raka-primary:hover{
  background:#e5ff71;border-color:#e5ff71;
}
#contact .raka-contact-card #contact-actions>.raka-contact-link:focus-visible{
  outline:3px solid #d5fa33;outline-offset:3px
}
#contact .raka-social-label{min-width:0;overflow-wrap:anywhere}
.raka-social-icon{display:grid;place-items:center;width:28px;height:28px;flex:0 0 28px}
.raka-social-icon svg{display:block;width:22px;height:22px;flex:none}
#contact .raka-contact-card #contact-actions>.raka-contact-link:only-child{
  grid-column:1/-1;max-width:100%
}
@media(max-width:1100px){
  #projects .raka-project-track>.project-card{flex-basis:calc((100% - 32px)/3)}
}
@media(max-width:800px){
  #projects .raka-project-track>.project-card{flex-basis:calc((100% - 16px)/2)}
  #contact .contact-card.raka-contact-card{
    grid-template-columns:1fr;grid-template-areas:"heading" "copy" "actions";row-gap:16px
  }
  #contact .raka-contact-card #contact-actions{margin-top:3px}
}
@media(max-width:560px){
  #projects .raka-project-track{gap:12px}
  #projects .raka-project-track>.project-card{flex-basis:85%;border-radius:22px}
  #projects .raka-project-track .project-art{border-radius:21px 21px 0 0}
  #projects .raka-project-nav{gap:9px}
  #projects .raka-project-arrow{width:39px;height:39px}
  #contact .contact-card.raka-contact-card{padding:24px 20px;border-radius:24px}
  #contact .raka-contact-card #contact-actions{gap:8px}
  #contact .raka-contact-card #contact-actions>.raka-contact-link{
    gap:7px;min-height:52px;padding:9px 10px;font-size:13px;border-radius:13px
  }
  .raka-social-icon{width:22px;height:24px;flex-basis:22px}
  .raka-social-icon svg{width:20px;height:20px}
}
@media(max-width:345px){
  #contact .raka-contact-card #contact-actions{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){
  #projects .raka-project-track>.project-card,#projects .raka-project-arrow,
  #contact .raka-contact-card #contact-actions>.raka-contact-link{transition:none}
}
`;
document.head.appendChild(style);

// Remove the previous certification UI, if a static copy is present.
document.getElementById('certificates')?.remove();
document.querySelectorAll('a[href="#certificates"], .cert-detail-dialog, .cert-dialog').forEach(el=>el.remove());

const svg=(content,extra='')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" '+extra+'>'+content+'</svg>';
const line='fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const icons={
 instagram:svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',line),
 email:svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',line),
 linkedin:svg('<path fill="currentColor" d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.3-.5-2-1.6-2-1.2 0-1.9.8-1.9 2.2V19h-3V9h2.9v1.4a3.3 3.3 0 0 1 2.9-1.6c2.3 0 3.7 1.4 3.7 4.2V19Z"/>'),
 github:svg('<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.58 9.58 0 0 1 12 6.83c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.33 4.69-4.56 4.94.36.31.68.92.68 1.85v2.74c0 .26.18.57.69.48A10 10 0 0 0 12 2Z"/>'),
 contact:svg('<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 10 10 0 0 1-3.6-.7L4 21l1.5-4.8A8.5 8.5 0 1 1 21 11.5Z"/>',line)
};
const arrows={left:svg('<path d="m14 6-6 6 6 6"/>',line),right:svg('<path d="m10 6 6 6-6 6"/>',line)};
const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const grid=document.getElementById('project-grid');
if(grid){
 grid.classList.add('raka-project-track');
 grid.setAttribute('role','region');
 grid.setAttribute('aria-label','Daftar proyek yang dapat digeser ke samping');
 grid.setAttribute('tabindex','0');
 const nav=document.createElement('div');
 nav.className='raka-project-nav';nav.hidden=true;
 nav.innerHTML='<span class="raka-project-position" aria-live="polite"></span><div class="raka-project-progress" aria-hidden="true"><span></span></div><div class="raka-project-arrows"><button class="raka-project-arrow" type="button" aria-label="Proyek sebelumnya" aria-controls="project-grid">'+arrows.left+'</button><button class="raka-project-arrow" type="button" aria-label="Proyek berikutnya" aria-controls="project-grid">'+arrows.right+'</button></div>';
 grid.after(nav);
 const [prev,next]=nav.querySelectorAll('button');
 const position=nav.querySelector('.raka-project-position');
 const fill=nav.querySelector('.raka-project-progress>span');
 let raf=0;
 function update(){
   const cards=Array.from(grid.querySelectorAll(':scope > .project-card'));
   const max=Math.max(0,grid.scrollWidth-grid.clientWidth);
   nav.hidden=cards.length===0||max<3;
   if(nav.hidden)return;
   prev.disabled=grid.scrollLeft<=3;
   next.disabled=grid.scrollLeft>=max-3;
   const rect=grid.getBoundingClientRect();
   // Count cards substantially visible, not the narrow mobile peek.
   const visible=cards.map((c,i)=>{const r=c.getBoundingClientRect();const overlap=Math.min(rect.right,r.right)-Math.max(rect.left,r.left);return overlap>r.width*.5?i+1:0}).filter(Boolean);
   const first=visible[0]||1,last=visible[visible.length-1]||first;
   const label=(first===last?String(first):first+'–'+last)+' dari '+cards.length+' proyek';
   if(position.textContent!==label)position.textContent=label;
   const width=Math.min(100,grid.clientWidth/grid.scrollWidth*100);
   fill.style.width=width+'%';
   fill.style.left=(max?Math.max(0,Math.min(1,grid.scrollLeft/max))*(100-width):0)+'%';
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;update()})}
 function move(direction){
   const first=grid.querySelector('.project-card');
   if(!first)return;
   const gap=parseFloat(getComputedStyle(grid).columnGap)||16;
   const step=first.getBoundingClientRect().width+gap;
   grid.scrollBy({left:direction*step,behavior:reduced()?'auto':'smooth'});
 }
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 grid.addEventListener('scroll',schedule,{passive:true});
 grid.addEventListener('keydown',e=>{if(e.target===grid&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}});
 new MutationObserver(()=>{grid.scrollLeft=0;schedule()}).observe(grid,{childList:true});
 if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(grid);
 window.addEventListener('resize',schedule,{passive:true});
 schedule();
}

const contacts=document.getElementById('contact-actions');
if(contacts){
 const card=contacts.closest('.contact-card');
 if(card)card.classList.add('raka-contact-card');
 const labels={instagram:'Instagram',email:'Email',linkedin:'LinkedIn',github:'GitHub',contact:'Hubungi saya'};
 function identify(el){
   const href=el.getAttribute('href')||'';
   if(/^mailto:/i.test(href))return 'email';
   try{
     const h=new URL(href,location.href).hostname.toLowerCase();
     for(const key of ['instagram','linkedin','github'])if(h===key+'.com'||h.endsWith('.'+key+'.com'))return key;
   }catch{}
   const text=el.textContent.toLowerCase();
   for(const key of ['instagram','email','linkedin','github'])if(text.includes(key))return key;
   return 'contact';
 }
 function decorate(){
   const links=Array.from(contacts.children).filter(el=>el.matches('a,button'));
   links.forEach((el,i)=>{
     if(el.dataset.rakaDecorated==='yes')return;
     const kind=identify(el);
     const label=labels[kind]!==undefined?labels[kind]:el.textContent.trim();
     el.classList.add('raka-contact-link');
     // Keep Instagram the primary channel, or the first contact if Instagram isn't provided.
     const primary=kind==='instagram'||(!links.some(l=>identify(l)==='instagram')&&i===0);
     el.classList.toggle('raka-primary',primary);
     el.textContent='';
     const icon=document.createElement('span');icon.className='raka-social-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=icons[kind];
     const text=document.createElement('span');text.className='raka-social-label';text.textContent=label;
     el.append(icon,text);
     el.dataset.rakaDecorated='yes';
   });
 }
 new MutationObserver(decorate).observe(contacts,{childList:true});
 decorate();
}
// Gallery in the existing About Me polaroid. Do not replace the original image ID:
// app.js continues to update #about-photo and the hero photo independently.
(function initAboutGallery(){
 const api=window.PortfolioAPI,original=document.getElementById('about-photo');
 if(!api||!original||!original.closest('.polaroid'))return;
 const polaroid=original.closest('.polaroid');
 const style=document.createElement('style');style.textContent=`
 #about .raka-gallery{min-width:0;width:100%;max-width:245px;justify-self:center;position:relative;padding:8px 0 0}
 #about .raka-gallery .polaroid{width:100%;max-width:none;margin:0;position:relative;transform:rotate(-5deg)}
 #about .raka-gallery #about-photo[hidden]{display:none!important}
 #about .raka-gallery .raka-gallery-image{display:block;aspect-ratio:4/5;width:100%;object-fit:cover;touch-action:pan-y;background:#e5e6da}
 #about .raka-gallery .raka-gallery-caption{overflow-wrap:anywhere;font-family:Caveat,DM,cursive;font-size:23px;font-weight:700;line-height:1.18;margin:5px 0 1px;text-align:center;min-height:27px}
 #about .raka-gallery .raka-gallery-caption[hidden]{display:none!important}
 #about .raka-gallery-controls{display:flex;justify-content:center;align-items:center;gap:10px;margin:18px 0 0;min-width:0}
 #about .raka-gallery-controls[hidden]{display:none!important}
 #about .raka-gallery-arrow{color:var(--ink,#171717);background:var(--white,#fffdfa);border:1px solid var(--ink,#171717);display:grid;place-items:center;border-radius:50%;width:36px;height:36px;padding:0;flex:0 0 36px}
 #about .raka-gallery-arrow svg{width:18px;height:18px}
 #about .raka-gallery-arrow:hover{background:var(--lime,#d5fa33)}
 #about .raka-gallery-arrow:focus-visible,#about .raka-gallery-dot:focus-visible{outline:2px solid #789c0c;outline-offset:3px}
 #about .raka-gallery-dots{display:flex;justify-content:center;align-items:center;gap:6px;min-width:0}
 #about .raka-gallery-dot{width:8px;height:8px;padding:0;border:1px solid #96978a;background:#d9d9ca;border-radius:50%;cursor:pointer;flex:none}
 #about .raka-gallery-dot[aria-current="true"]{background:var(--lime,#d5fa33);border-color:#171717;width:19px;border-radius:99px}
 #about .raka-gallery-status{font-size:12px;color:var(--muted,#62625b);text-align:center;margin:6px 0 0}
 @media(max-width:600px){#about .raka-gallery{width:190px;max-width:75%;margin:0 auto;justify-self:center}#about .raka-gallery .polaroid{width:100%;max-width:none;margin:0;justify-self:center}#about .raka-gallery-controls{gap:7px;margin-top:15px}}
 `;document.head.appendChild(style);
 function showGallery(p){
  if(polaroid.closest('.raka-gallery')||!Array.isArray(p?.gallery)||!p.gallery.length)return;
  const slides=p.gallery.map((entry)=>{
    if(!entry)return null;
    const source=entry.useProfile?(api.safeUrl(p.photo,true)||'assets/raka.webp'):api.safeUrl(entry.image,true);
    return source?{source,caption:String(entry.caption||'').slice(0,90)}:null
  }).filter(Boolean).slice(0,6);
  if(!slides.length)return;
  const wrapper=document.createElement('div');wrapper.className='raka-gallery';
  wrapper.setAttribute('role','region');wrapper.setAttribute('aria-roledescription','galeri foto');wrapper.setAttribute('aria-label','Galeri Tentang Saya');
  polaroid.before(wrapper);wrapper.append(polaroid);
  const picture=document.createElement('img');picture.className='raka-gallery-image';picture.decoding='async';picture.alt='Foto galeri Rakha Firdaus';
  original.after(picture);original.hidden=true;
  const caption=polaroid.querySelector('.hand')||document.createElement('div');
  if(!caption.parentElement)polaroid.append(caption);
  caption.classList.add('raka-gallery-caption');
  const controls=document.createElement('div');controls.className='raka-gallery-controls';controls.hidden=slides.length<2;
  controls.innerHTML='<button type="button" class="raka-gallery-arrow" aria-label="Foto sebelumnya">'+arrows.left+'</button><div class="raka-gallery-dots" aria-label="Pilih foto"></div><button type="button" class="raka-gallery-arrow" aria-label="Foto berikutnya">'+arrows.right+'</button>';
  wrapper.append(controls);
  const status=document.createElement('p');status.className='raka-gallery-status';status.setAttribute('aria-live','polite');status.hidden=slides.length<2;wrapper.append(status);
  const [previous,next]=controls.querySelectorAll('.raka-gallery-arrow'),dots=controls.querySelector('.raka-gallery-dots');
  dots.innerHTML=slides.map((_,i)=>'<button type="button" class="raka-gallery-dot" data-slide="'+i+'" aria-label="Lihat foto '+(i+1)+'"></button>').join('');
  let index=0,failed=false,touch=null;
  picture.addEventListener('error',()=>{if(failed)return;failed=true;picture.src=api.safeUrl(p.photo,true)||'assets/raka.webp'});
  function display(i){
   index=(i+slides.length)%slides.length;const current=slides[index];failed=false;
   picture.src=current.source;picture.alt=current.caption||'Foto galeri '+(index+1)+' dari '+slides.length;
   // Treat captions as plain text (never injected HTML).
   caption.textContent=current.caption;caption.hidden=!current.caption;
   status.textContent=(index+1)+' / '+slides.length;
   dots.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',String(index===j)));
  }
  previous.addEventListener('click',()=>display(index-1));
  next.addEventListener('click',()=>display(index+1));
  dots.addEventListener('click',e=>{const dot=e.target.closest('button[data-slide]');if(dot)display(Number(dot.dataset.slide))});
  wrapper.addEventListener('keydown',e=>{if(slides.length>1&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();display(index+(e.key==='ArrowRight'?1:-1))}});
  picture.addEventListener('touchstart',e=>{const point=e.touches[0];touch=point?{x:point.clientX,y:point.clientY}:null},{passive:true});
  picture.addEventListener('touchcancel',()=>{touch=null},{passive:true});
  picture.addEventListener('touchend',e=>{
   const point=e.changedTouches[0];if(!touch||!point)return;
   const dx=point.clientX-touch.x,dy=point.clientY-touch.y;touch=null;
   if(slides.length>1&&Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.25)display(index+(dx<0?1:-1));
  },{passive:true});
  display(0);
 }
 api.getData().then(data=>showGallery(data.profile)).catch(()=>showGallery(window.DEFAULT_PORTFOLIO?.profile));
})();

// Personal introduction: typography-first, no duplicate portrait or moving ticker.
(function initPersonalIntro(){
 const home=document.getElementById('home'),api=window.PortfolioAPI;
 if(!home||!api||home.querySelector('.raka-intro'))return;
 const style=document.createElement('style');
 style.textContent=`
 #home.raka-intro-home{
  display:block;min-height:0;overflow:hidden;
  padding-block:clamp(42px,5.5vw,79px) clamp(38px,5vw,70px);
  border-bottom:1px solid var(--line,#d7d3c9);
 }
 #home.raka-intro-home>:not(.raka-intro){display:none!important}
 .ticker,.ticker *{animation:none!important}
 .ticker{display:none!important}
 #home .raka-intro{display:flex;flex-direction:column;width:100%;min-width:0;container-type:inline-size}
 #home .raka-intro-greeting{display:flex;align-items:center;gap:10px;align-self:flex-start;color:var(--ink,#171717);font:700 clamp(30px,4vw,55px)/1.05 Caveat,DM,cursive;transform:rotate(-5deg);margin:0 0 18px 4px}
 #home .raka-intro-greeting svg{width:clamp(22px,3vw,37px);height:clamp(22px,3vw,37px);flex:none;transform:rotate(5deg)}
 #home .raka-intro-title{
  display:block;position:relative;margin:0;padding:0 4px 0 0;max-width:100%;
  font-family:Mont,Space,DM,Arial,sans-serif!important;font-weight:700;font-style:italic;
  font-size:clamp(45px,10.2vw,156px);font-size:clamp(45px,11.7cqw,156px);
  line-height:.98;letter-spacing:-.075em;color:var(--ink,#171717);
  word-break:normal;white-space:normal;overflow-wrap:anywhere;
 }
 #home .raka-intro-title-dot{
  display:inline;color:var(--lime,#d5fa33);
  -webkit-text-stroke:clamp(.8px,.12vw,1.6px) var(--ink,#171717);paint-order:stroke fill;
 }
 #home .raka-intro-stroke{display:block;align-self:flex-start;width:clamp(125px,35%,380px);height:clamp(6px,.9vw,11px);margin:16px 0 0;background:var(--lime,#d5fa33);border-radius:30% 60% 25% 50%;transform:rotate(-1.1deg)}
 #home .raka-intro-details{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);align-items:start;gap:clamp(26px,7vw,100px);padding-top:clamp(24px,4vw,46px)}
 #home .raka-intro-role{color:var(--ink,#171717);font:700 clamp(22px,3vw,38px)/1.22 Space,DM,Arial,sans-serif;letter-spacing:-.04em;overflow-wrap:anywhere;margin:0;max-width:620px}
 #home .raka-intro-bio{color:var(--muted,#62625b);font:400 clamp(15px,1.5vw,18px)/1.65 DM,Arial,sans-serif;margin:0;overflow-wrap:anywhere;max-width:570px}
 #home .raka-intro-bio:empty{display:none}
 #home .raka-intro-actions{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-top:20px}
 #home .raka-intro-actions .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:45px;text-align:center}
 #home .raka-intro-actions svg{display:block;width:16px;height:16px;flex:none}
 #home .raka-intro-actions .btn:focus-visible,#home .raka-intro-about:focus-visible{outline:3px solid #789c0c;outline-offset:4px}
 #home .raka-intro-about{display:inline-flex;align-items:center;gap:9px;align-self:flex-start;text-decoration:none;color:var(--muted,#62625b);font:700 13px/1.35 DM,Arial,sans-serif;margin-top:clamp(25px,4vw,45px);min-height:28px}
 #home .raka-intro-about svg{display:block;width:18px;height:18px;transition:transform .2s ease;color:var(--ink,#171717)}
 #home .raka-intro-about:hover svg{transform:translateY(3px)}
 @media(max-width:720px){
  #home.raka-intro-home{padding-block:31px 26px}
  #home .raka-intro-greeting{font-size:clamp(29px,8vw,45px);margin:0 0 13px 3px}
  #home .raka-intro-title{font-size:clamp(46px,18.5vw,135px);font-size:clamp(46px,21cqw,135px);line-height:.92}
  #home .raka-intro-stroke{margin-top:15px;width:53%;height:7px}
  #home .raka-intro-details{grid-template-columns:minmax(0,1fr);gap:12px;padding-top:24px}
  #home .raka-intro-role{font-size:clamp(20px,5vw,28px)}
  #home .raka-intro-bio{font-size:15px;line-height:1.6}
  #home .raka-intro-actions{margin-top:16px;gap:9px}
  #home .raka-intro-actions .btn{font-size:13px;min-height:42px;padding:10px 14px}
  #home .raka-intro-about{margin-top:21px}
 }
 @media(max-width:340px){#home .raka-intro-actions .btn{font-size:12px;padding:10px 11px}}
 @media(prefers-reduced-motion:reduce){#home .raka-intro-about svg,#home .raka-intro-actions .btn{transition:none!important}}
 `;
 document.head.appendChild(style);
 const intro=document.createElement('div');intro.className='raka-intro';
 intro.innerHTML='<p class="raka-intro-greeting">Halo, saya <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 6h8c8 0 12 6 12 15v4m-6-6 6 6 5-6"/></svg></p><h1 class="raka-intro-title"><span class="raka-intro-name">RAKHA FIRDAUS</span><span class="raka-intro-title-dot" aria-hidden="true">.</span></h1><span class="raka-intro-stroke" aria-hidden="true"></span><div class="raka-intro-details"><p class="raka-intro-role">Mahasiswa Sistem Informasi</p><div><p class="raka-intro-bio"></p><div class="raka-intro-actions"><a href="#projects" class="btn btn-lime">Lihat Proyek Saya <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M7 7h10v10"/></svg></a><a href="resume.html" class="btn btn-outline raka-intro-cv"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3v12m-5-5 5 5 5-5M5 18v3h14v-3"/></svg><span>Lihat CV</span></a></div></div></div><a href="#about" class="raka-intro-about">Kenalan lebih dekat <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 5v14m-6-6 6 6 6-6"/></svg></a>';
 const name=intro.querySelector('.raka-intro-name'),role=intro.querySelector('.raka-intro-role'),bio=intro.querySelector('.raka-intro-bio'),cv=intro.querySelector('.raka-intro-cv');
 function fill(profile){
  if(!profile)return;
  name.textContent=String(profile.name||'Rakha Firdaus').trim().toUpperCase();
  role.textContent=String(profile.role||'Mahasiswa Sistem Informasi');
  bio.textContent=String(profile.bio||'');
  const url=api.safeUrl(profile.cv);
  cv.setAttribute('href',url||'resume.html');
  cv.querySelector('span').textContent=url?'Unduh CV':'Lihat CV';
  if(url){cv.setAttribute('target','_blank');cv.setAttribute('rel','noopener')}
  else{cv.removeAttribute('target');cv.removeAttribute('rel')}
 }
 fill(window.DEFAULT_PORTFOLIO?.profile);
 home.appendChild(intro);home.classList.add('raka-intro-home');
 api.getData().then(data=>fill(data.profile)).catch(()=>{});
})();

})();
