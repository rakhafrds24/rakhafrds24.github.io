/* RAKA — contact invitation, website credits and text-only certificates below Projects.
   Uses the actual contact links already rendered by the site's data.
   Preserves profile, project, gallery, player, welcome and header CV. */
(function () {
  "use strict";
  const ORDER = ["instagram", "linkedin", "github", "email"];
  const LABELS = {instagram: "Instagram", linkedin: "LinkedIn", github: "GitHub", email: "Email"};
const svg=(content,extra='')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" '+extra+'>'+content+'</svg>';
const line='fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const icons={
 instagram:svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',line),
 email:svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',line),
 linkedin:svg('<path fill="currentColor" d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.3-.5-2-1.6-2-1.2 0-1.9.8-1.9 2.2V19h-3V9h2.9v1.4a3.3 3.3 0 0 1 2.9-1.6c2.3 0 3.7 1.4 3.7 4.2V19Z"/>'),
 github:svg('<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.58 9.58 0 0 1 12 6.83c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.33 4.69-4.56 4.94.36.31.68.92.68 1.85v2.74c0 .26.18.57.69.48A10 10 0 0 0 12 2Z"/>'),
 contact:svg('<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 10 10 0 0 1-3.6-.7L4 21l1.5-4.8A8.5 8.5 0 1 1 21 11.5Z"/>',line)
};

  const css = `
/* Preserve original CTAs in the DOM for app.js and hide only after replacement. */
#home .raka-hero-social-replaced { display: none !important; }
#home .raka-intro-details.raka-hero-social-layout {
  grid-template-columns: minmax(0,1fr) !important;
  gap: 12px !important;
}
#home .raka-hero-social {
  display: flex; align-items: center; flex-wrap: wrap; gap: 8px;
  width: fit-content; max-width: 100%; margin: 10px 0 0 -7px;
}
#home .raka-intro-bio:empty + .raka-hero-social-replaced + .raka-hero-social {
  margin-top: 0;
}
#home .raka-hero-social > .raka-hero-social-link {
  display: grid; place-items: center; width: 46px; height: 46px; flex: 0 0 46px;
  border: 1px solid transparent; border-radius: 50%;
  background: transparent; color: var(--ink,#171717);
  text-decoration: none; box-sizing: border-box; padding: 0;
  transition: background .2s ease, border-color .2s ease, transform .2s ease;
  -webkit-tap-highlight-color: transparent;
}
#home .raka-hero-social > .raka-hero-social-link svg {
  width: 27px; height: 27px; display: block; flex: none;
}
@media (hover: hover) and (pointer: fine) {
  #home .raka-hero-social > .raka-hero-social-link:hover {
    background: var(--lime,#d5fa33); border-color: var(--ink,#171717); transform: translateY(-3px);
  }
}
#home .raka-hero-social > .raka-hero-social-link:active {
  background: var(--lime,#d5fa33); transform: scale(.95);
}
#home .raka-hero-social > .raka-hero-social-link:focus-visible {
  outline: 2px solid #819b20; outline-offset: 2px;
}
@media (max-width: 720px) {
  #home .raka-intro-details.raka-hero-social-layout { gap: 8px !important; }
  #home .raka-hero-social { gap: 6px; }
  #home .raka-hero-social > .raka-hero-social-link {
    width: 44px; height: 44px; flex-basis: 44px;
  }
  #home .raka-hero-social > .raka-hero-social-link svg { width: 25px; height: 25px; }
}
@media (prefers-reduced-motion: reduce) {
  #home .raka-hero-social > .raka-hero-social-link { transition: none; transform: none; }
}
/* The invitation is a real label, not a second button. */
#home .raka-hero-social { column-gap: 7px; row-gap: 2px; align-items: center; }
#home .raka-social-cue {
  display: inline-flex; align-items: center; gap: 5px; margin-left: 7px;
  margin-right: 7px; color: var(--ink,#171717); font: 700 clamp(23px, 2.6vw, 32px)/1.05 Caveat,DM,cursive;
  white-space: nowrap; transform: rotate(-3deg);
}
#home .raka-social-cue svg {
  width: 27px; height: 27px; display: block; transform: rotate(6deg);
}
@media (max-width: 700px) {
  #home .raka-hero-social .raka-social-cue {
    flex-basis:100%; margin-bottom:1px; margin-top:4px; font-size:24px;
  }
  #home .raka-social-cue svg { transform:rotate(32deg); width:23px; height:23px; }
}
#contact.raka-credits-replaces-contact > .contact-card { display:none!important; }
/* Hide the legacy copyright row; retain the new Website Credits. */
#contact > footer { display:none!important; }
#contact .raka-credits {
  display:flex; justify-content:space-between; align-items:center; gap:24px;
  padding:clamp(20px,3vw,34px) 0; min-width:0; color:var(--ink,#171717);
}
#contact .raka-credits h2 {
  font:700 clamp(25px,3.4vw,42px)/1.05 Space,DM,Arial,sans-serif;
  letter-spacing:-.045em; margin:0 0 10px;
}
#contact .raka-credits p { margin:0; color:var(--muted,#62625b); font-size:14px; line-height:1.6; }
#contact .raka-credits .raka-credits-tech { margin-top:7px; font-size:12px; }
#contact .raka-credits-right { flex:none; display:grid; justify-items:end; gap:9px; }
#raka-certificates-section .raka-credits-show {
  display:inline-flex; flex:0 0 auto; align-items:center; gap:10px;
  padding:5px 2px; background:transparent; border:0; border-radius:8px;
  min-height:44px; color:var(--ink,#171717); cursor:pointer;
  font:700 16px/1.4 DM,Arial,sans-serif; transition:color .2s ease;
}
#raka-certificates-section .raka-cert-label {
  display:inline-block; white-space:nowrap; padding:2px 3px 4px;
  background:linear-gradient(to top,#d8e9a3 27%,transparent 27%);
  transition:background .22s ease,color .22s ease;
}
#raka-certificates-section .raka-cert-arrow {
  flex:none; display:block; width:clamp(75px,8vw,100px); height:44px;
  color:var(--ink,#171717); overflow:visible;
}
#raka-certificates-section .raka-doodle-line,
#raka-certificates-section .raka-doodle-head {
  stroke-dasharray:1; stroke-dashoffset:0;
}
#raka-certificates-section .raka-doodle-line {
  animation:raka-doodle-draw 5.8s ease-in-out infinite;
}
#raka-certificates-section .raka-doodle-head {
  animation:raka-doodle-head-draw 5.8s ease-in-out infinite;
}
@keyframes raka-doodle-draw {
  0% { stroke-dashoffset:1; opacity:.25; }
  4% { opacity:1; }
  28%,94% { stroke-dashoffset:0; opacity:1; }
  100% { stroke-dashoffset:0; opacity:0; }
}
@keyframes raka-doodle-head-draw {
  0%,23% { stroke-dashoffset:1; opacity:0; }
  24% { opacity:1; }
  35%,94% { stroke-dashoffset:0; opacity:1; }
  100% { stroke-dashoffset:0; opacity:0; }
}
#raka-certificates-section .raka-credits-show:hover { color:#526518; }
#raka-certificates-section .raka-credits-show:hover .raka-cert-label { background:linear-gradient(to top,#d7f944 42%,transparent 42%); }
#raka-certificates-section .raka-credits-show:hover .raka-doodle-line,
#raka-certificates-section .raka-credits-show:hover .raka-doodle-head,
#raka-certificates-section .raka-credits-show:focus-visible .raka-doodle-line,
#raka-certificates-section .raka-credits-show:focus-visible .raka-doodle-head {
  animation:none; stroke-dashoffset:0; opacity:1;
}
#raka-certificates-section .raka-credits-show:focus-visible { outline:2px solid #819b20;outline-offset:4px; }
#contact .raka-credits-note { font-size:12px; color:var(--muted,#62625b); }
@media(max-width:600px) {
  #contact .raka-credits { flex-direction:column; align-items:flex-start;gap:13px;padding:18px 0 22px; }
  #contact .raka-credits-right { justify-items:start; gap:4px; }
}
#raka-certificates-section {
  padding-block:clamp(28px,4vw,46px); border-bottom:1px solid var(--line,#d8d5cb);
}
#raka-certificates-section .raka-cert-section-row {
  display:flex; align-items:center; justify-content:space-between; gap:clamp(16px,2.5vw,34px); flex-wrap:wrap;
}
#raka-certificates-section h2 {
  font:700 clamp(31px,4.2vw,50px)/1.05 Space,DM,Arial,sans-serif;
  letter-spacing:-.045em; margin:0; color:var(--ink,#171717); flex:none;
}
#nav a[hidden] { display:none!important; }
@media(max-width:600px) {
  #raka-certificates-section .raka-cert-section-row { gap:8px; }
  #raka-certificates-section h2 { flex:0 0 100%; }
  #raka-certificates-section .raka-credits-show { font-size:15px; margin-left:auto; }
  #raka-certificates-section .raka-cert-arrow { width:78px; height:40px; }
}
#raka-credits-certificate-dialog {
  box-sizing:border-box; width:min(650px,calc(100% - 28px)); max-height:calc(100% - 40px);
  max-width:none; padding:clamp(18px,4vw,32px); margin:auto; overflow:auto;
  border:1px solid #d2cfc5; border-radius:22px; background:#fffdfa;
  color:#171717; font-family:DM,Arial,sans-serif; box-shadow:0 18px 60px #17171725;
}
#raka-credits-certificate-dialog::backdrop { background:#17171760;backdrop-filter:blur(3px); }
#raka-credits-certificate-dialog[open] { animation:raka-credits-in .24s ease-out; }
@keyframes raka-credits-in { from{opacity:0;transform:translateY(9px)} to{opacity:1;transform:translateY(0)} }
#raka-credits-certificate-dialog .raka-cert-head { display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:20px; }
#raka-credits-certificate-dialog h2 { margin:0;font:700 clamp(26px,5vw,38px)/1.1 Space,DM,Arial,sans-serif;letter-spacing:-.04em; }
#raka-credits-certificate-dialog .raka-cert-close { flex:none;display:grid;place-items:center;width:40px;height:40px;color:#171717;border:1px solid #d2cfc5;border-radius:50%;background:#f1efe6;cursor:pointer;font-size:24px;line-height:1; }
#raka-credits-certificate-dialog .raka-cert-list { display:block; }
#raka-credits-certificate-dialog .raka-cert-entry { min-width:0; overflow-wrap:anywhere; padding:19px 0; }
#raka-credits-certificate-dialog .raka-cert-entry:first-child { padding-top:0; }
#raka-credits-certificate-dialog .raka-cert-entry:last-child { padding-bottom:0; }
#raka-credits-certificate-dialog .raka-cert-entry + .raka-cert-entry { border-top:1px solid #e1ded5; }
#raka-credits-certificate-dialog .raka-cert-entry h3 { font:700 19px/1.3 Space,DM,Arial,sans-serif; letter-spacing:-.02em; margin:0 0 5px; }
#raka-credits-certificate-dialog .raka-cert-meta { margin:0 0 9px; font-size:13px; line-height:1.5; color:#76756d; }
#raka-credits-certificate-dialog .raka-cert-description { margin:0; font-size:14px; line-height:1.65; color:#4d4d46; white-space:pre-line; }
#raka-credits-certificate-dialog .raka-cert-entry a { display:inline-block; margin-top:8px; font-size:13px; font-weight:700; text-decoration:underline; text-underline-offset:3px; color:#617813; }
#raka-credits-certificate-dialog .raka-cert-status { margin:0;color:#62625b;font-size:14px;line-height:1.5; }
@media(prefers-reduced-motion:reduce){#raka-credits-certificate-dialog[open]{animation:none}#raka-certificates-section .raka-doodle-line,#raka-certificates-section .raka-doodle-head{animation:none;stroke-dashoffset:0;opacity:1}}
`;

  function setupCredits(section) {
    if (!section) return null;
    const credits = document.createElement("div");
    credits.className = "raka-credits";
    credits.innerHTML = '<div><h2>Behind this website<span class="dot">.</span></h2><p>Designed &amp; developed by Rakha Firdaus.</p><p class="raka-credits-tech">HTML · CSS · JavaScript</p></div><div class="raka-credits-right"><p class="raka-credits-note">Built with curiosity.</p></div>';
    section.insertBefore(credits, section.querySelector(".contact-card") || section.firstChild);
    return credits;
  }

  function setupCertificates(projects, fallback) {
    if (!projects && !fallback) return null;
    const certSection = document.createElement("section");
    certSection.id = "raka-certificates-section";
    certSection.className = "shell";
    certSection.setAttribute("aria-labelledby","raka-cert-section-title");
    certSection.innerHTML = '<div class="raka-cert-section-row"><h2 id="raka-cert-section-title">Sertifikat saya<span class="dot">.</span></h2><button type="button" class="raka-credits-show" aria-haspopup="dialog" aria-label="Lihat sertifikat saya"><svg class="raka-cert-arrow" viewBox="0 0 96 44" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path class="raka-doodle-line" pathLength="1" d="M3 15 C14 1 40 3 44 17 C49 35 22 41 20 24 C18 9 43 8 57 19 C70 29 81 25 92 18"/><path class="raka-doodle-head" pathLength="1" d="M81 15 L92 18 L86 29"/></svg><span class="raka-cert-label">Lihat di sini</span></button></div>';
    if (projects) projects.after(certSection);
    else fallback.before(certSection);
    const button = certSection.querySelector("button");
    const dialog = document.createElement("dialog");
    dialog.id = "raka-credits-certificate-dialog";
    dialog.setAttribute("aria-labelledby","raka-cert-heading");
    dialog.innerHTML = '<div class="raka-cert-head"><h2 id="raka-cert-heading">Sertifikat<span class="dot">.</span></h2><button type="button" class="raka-cert-close" aria-label="Tutup sertifikat" autofocus>×</button></div><div class="raka-cert-content" aria-live="polite"></div>';
    document.body.append(dialog);
    const content = dialog.querySelector(".raka-cert-content");
    const close = dialog.querySelector(".raka-cert-close");
    function addText(parent, tag, value, className = "") {
      const el = document.createElement(tag);
      el.textContent = value;
      if (className) el.className = className;
      parent.append(el);
      return el;
    }
    function status(message) {
      content.replaceChildren();
      addText(content,"p",message,"raka-cert-status");
    }
    function renderCertificates(data) {
      content.replaceChildren();
      const entries = Array.isArray(data?.profile?.certificates) ? data.profile.certificates.filter(c => c && typeof c.title === "string" && c.title.trim()) : [];
      if (!entries.length) { status("Belum ada sertifikat yang ditampilkan."); return; }
      const list = document.createElement("div");
      list.className = "raka-cert-list";
      for (const item of entries) {
        const entry = document.createElement("article");
        entry.className = "raka-cert-entry";
        addText(entry,"h3",item.title);
        const meta = [item.issuer,item.date].filter(Boolean).join(" · ");
        if (meta) addText(entry,"p",meta,"raka-cert-meta");
        if (item.description) addText(entry,"p",item.description,"raka-cert-description");
        // Existing image fields remain in stored data, but are never rendered or loaded here.
        const url = window.PortfolioAPI?.safeUrl(item.url) || "";
        if (url) {
          const link = addText(entry,"a","Tautan sertifikat ↗");
          link.href=url; link.target="_blank"; link.rel="noopener noreferrer";
        }
        list.append(entry);
      }
      content.append(list);
    }
    let request = 0;
    button.addEventListener("click",async () => {
      if (dialog.open) return;
      if (typeof dialog.showModal !== "function") { alert("Perbarui browser untuk melihat sertifikat."); return; }
      const id = ++request;
      status("Memuat sertifikat…");
      dialog.showModal();
      try {
        const data = await window.PortfolioAPI.getData();
        if (id === request && dialog.open) renderCertificates(data);
      } catch(error) {
        if (id === request && dialog.open) status("Sertifikat belum dapat dimuat. Silakan coba lagi.");
      }
    });
    close.addEventListener("click",()=>dialog.close());
    dialog.addEventListener("click", e => {
      if(e.target!==dialog)return;
      const rect=dialog.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
    });
    dialog.addEventListener("close",()=>{request++;button.focus({preventScroll:true});});
    return certSection;
  }

  function readContacts(root) {
    const found = new Map();
    for (const link of root.querySelectorAll("a[href]")) {
      const raw = (link.getAttribute("href") || "").trim();
      if (!raw) continue;
      let url;
      try { url = new URL(raw, document.baseURI); } catch (_) { continue; }
      let kind;
      if (url.protocol === "mailto:" && url.pathname.includes("@")) kind = "email";
      else if (url.protocol === "https:" || url.protocol === "http:") {
        const host = url.hostname.toLowerCase();
        kind = ["instagram", "linkedin", "github"].find(
          key => host === key + ".com" || host.endsWith("." + key + ".com")
        );
      }
      if (kind && !found.has(kind)) found.set(kind, url.href);
    }
    return ORDER.filter(kind => found.has(kind)).map(kind => ({kind, href: found.get(kind)}));
  }

  function init() {
    if (document.getElementById("raka-hero-social-style")) return;
    const home = document.getElementById("home"), contacts = document.getElementById("contact-actions");
    if (!home || !contacts) return;
    const style = document.createElement("style");
    style.id = "raka-hero-social-style";
    style.textContent = css;
    document.head.append(style);
    const section=document.getElementById("contact"), credits=setupCredits(section);
    const certSection=setupCertificates(document.getElementById("projects"),section);
    const nav=document.getElementById("nav");
    const navLink=nav?.querySelector('a[href="#contact"]');
    if(nav && certSection) {
      const link=document.createElement("a");
      link.href="#"+certSection.id;
      link.textContent="Sertifikat";
      const projectLink=nav.querySelector('a[href="#projects"]');
      if(projectLink)projectLink.after(link);else nav.append(link);
      link.addEventListener("click",()=>{
        nav.classList.remove("open");
        const toggle=document.getElementById("menu-toggle");
        if(toggle){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Buka menu");}
      });
      if("IntersectionObserver" in window){
        new IntersectionObserver(entries=>{
          for(const entry of entries) {
            if(entry.isIntersecting)nav.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a===link));
            else link.classList.remove("active");
          }
        },{rootMargin:"-18% 0px -60% 0px"}).observe(certSection);
      }
    }
    function updateCreditsVisibility(show) {
      if(!credits||!section)return;
      section.classList.toggle("raka-credits-replaces-contact",show);
      // Keep the original contact link as a fallback when links cannot move into the hero.
      if(navLink && certSection)navLink.hidden=show;
    }
    let signature = "", previousActions = null, social = null;
    function update() {
      const actions = home.querySelector(".raka-intro-actions") || home.querySelector(".hero-content .actions");
      if (!actions) return;
      const data = readContacts(contacts);
      const nextSignature = JSON.stringify(data);
      if (actions !== previousActions) {
        // Retain both legacy and newly generated hero nodes; never delete CV elements.
        if (previousActions) {
          previousActions.classList.remove("raka-hero-social-replaced");
          previousActions.closest(".raka-intro-details")?.classList.remove("raka-hero-social-layout");
        }
        if (social) social.remove();
        social = null; previousActions = actions; signature = "";
      }
      if (!data.length) {
        updateCreditsVisibility(false);
        actions.classList.remove("raka-hero-social-replaced");
        actions.closest(".raka-intro-details")?.classList.remove("raka-hero-social-layout");
        if (social) { social.remove(); social = null; }
        signature = "";
        return;
      }
      if (signature === nextSignature && social && social.isConnected) return;
      if (!social || !social.isConnected) {
        social = document.createElement("div");
        social.className = "raka-hero-social";
        social.setAttribute("role", "group");
        social.setAttribute("aria-label", "Media sosial dan kontak");
        actions.after(social);
      }
      const links = data.map(({kind, href}) => {
        const a = document.createElement("a");
        a.className = "raka-hero-social-link";
        a.href = href;
        a.setAttribute("aria-label", LABELS[kind]);
        a.title = LABELS[kind];
        if (kind !== "email") {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        // Only the static icon markup above enters innerHTML.
        a.innerHTML = icons[kind];
        return a;
      });
      const cue=document.createElement("span");cue.className="raka-social-cue";
      cue.innerHTML='Let’s connect! '+svg('<path d="M3 6c6-4 10-3 13 5l2.5 6M12 14l7 4 2-8"/>',line);
      social.replaceChildren(cue,...links);
      updateCreditsVisibility(true);
      actions.classList.add("raka-hero-social-replaced");
      actions.closest(".raka-intro-details")?.classList.add("raka-hero-social-layout");
      signature = nextSignature;
    }
    if ("MutationObserver" in window) {
      const observer = new MutationObserver(update);
      observer.observe(contacts, {childList: true, subtree: true, attributes: true, attributeFilter: ["href"]});
      observer.observe(home, {childList: true, subtree: true});
    }
    update();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once: true});
  else init();
})();

/* RAKA — project detail screenshot carousel. Existing project cards and dialog stay intact. */
(function(){
  "use strict";
  const MAX_EXTRA=5;
  const CSS=`
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery {
  margin:14px 0 20px; min-width:0;
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-track {
  --raka-slide-size:88%;
  display:flex; gap:12px; padding:2px calc((100% - var(--raka-slide-size)) / 2) 5px;
  overflow-x:auto; overflow-y:hidden; min-width:0; width:100%;
  scroll-snap-type:x mandatory; scroll-behavior:smooth; overscroll-behavior-x:contain;
  scrollbar-width:none; touch-action:pan-x pan-y; outline-offset:2px; cursor:grab;
  -webkit-tap-highlight-color:transparent;
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-track::-webkit-scrollbar { display:none; }
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-track.raka-dragging {
  scroll-snap-type:none; scroll-behavior:auto; cursor:grabbing; user-select:none;
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-slide {
  flex:0 0 100%; min-width:0; margin:0; padding:0;
  scroll-snap-align:center;
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-frame {
  aspect-ratio:4/3; width:100%; display:grid; place-items:center; position:relative;
  border:1px solid #bdb9af; border-radius:14px; padding:5px;
  background:#f9f8f3; overflow:hidden; box-sizing:border-box;
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-frame img {
  display:block; width:100%; height:100%; min-height:0; min-width:0;
  object-fit:contain; object-position:center; border-radius:9px;
  user-select:none; -webkit-user-drag:none; pointer-events:none;
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-frame p {
  margin:0; color:var(--muted,#62625b); padding:10px; font-size:13px;
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-meta {
  display:flex; align-items:center; justify-content:space-between; gap:10px;
  padding:5px 2px 0; font-size:12px; color:var(--muted,#62625b);
}
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-caption { flex:1; min-width:0; overflow-wrap:anywhere; }
:is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-count { flex:none; font-variant-numeric:tabular-nums; }
@media(max-width:520px){
  :is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-track { --raka-slide-size:88%;gap:8px; }
  :is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-frame { border-radius:12px; padding:4px; }
}
@media(prefers-reduced-motion:reduce){
  :is(#project-dialog,#raka-gaming-corner) .raka-project-gallery-track { scroll-behavior:auto; }
}
#raka-gaming-corner {
  padding-block:clamp(30px,4vw,54px);
  border-bottom:1px solid var(--line,#d8d5cb);
}
#raka-gaming-corner .raka-gaming-layout {
  display:grid; grid-template-columns:minmax(0,.8fr) minmax(0,1.55fr);
  align-items:center; gap:clamp(18px,3vw,42px);
}
#raka-gaming-corner .raka-gaming-intro { min-width:0; }
#raka-gaming-corner h2 {
  margin:0 0 12px; font:700 clamp(32px,4.3vw,52px)/1.05 Space,DM,Arial,sans-serif;
  letter-spacing:-.05em; color:var(--ink,#171717);
}
#raka-gaming-corner .raka-gaming-intro p {
  font:400 15px/1.6 DM,Arial,sans-serif; color:var(--muted,#62625b); margin:0;
  max-width:28ch;
}
#raka-gaming-corner .raka-gaming-media { min-width:0; }
#raka-gaming-corner .raka-project-gallery { margin:0; }
#raka-gaming-corner .raka-project-gallery-track {
  --raka-slide-size:76%;gap:14px;
  padding-block:20px 20px;
}
#raka-gaming-corner .raka-project-gallery-frame {
  aspect-ratio:16/9; border-radius:14px; padding:4px;
  border:2px solid #d7d3c8; background:#f9f8f3;
  box-shadow:0 3px 9px #17171712;
  transition:box-shadow .35s ease, border-color .35s ease;
}
/* User-supplied frame artwork. Clip the white area without altering the image file. */
#raka-gaming-corner .raka-project-gallery-slide { position:relative; }
#raka-gaming-corner .raka-project-gallery-current { z-index:1; }
#raka-gaming-corner .raka-extra-frame-art { display:none; }
#raka-gaming-corner .raka-project-gallery-current .raka-project-gallery-frame {
  isolation:isolate; border:0; border-radius:0; padding:0;
  overflow:visible; background:transparent; box-shadow:none;
}
/* Keep the image contained within the aperture, with no stretch or crop. */
#raka-gaming-corner .raka-project-gallery-current .raka-project-gallery-frame > img {
  position:absolute; left:9.7%; top:14%; width:79.7%; height:74%;
  object-fit:contain; background:#182435; border-radius:0;
}
#raka-gaming-corner .raka-project-gallery-current .raka-extra-frame-art {
  position:absolute; display:block; inset:-3% -9% -5%;
  pointer-events:none; z-index:3;
  animation:raka-art-frame-glow 3.8s ease-in-out infinite;
}
#raka-gaming-corner .raka-project-gallery-current .raka-extra-frame-art::before {
  content:''; position:absolute; inset:0;
  background:url("assets/extra-gallery-frame.webp") center/100% 100% no-repeat;
  /* One outer outline plus the inner aperture; even-odd leaves the middle open. */
  clip-path:polygon(evenodd,
    9.8% 4.2%,13.9% 7.9%,27.3% 7.9%,26.1% 6.3%,42% 6%,
    41.8% 4.1%,43.3% 3%,50% 2.7%,57.5% 4.1%,58.2% 6%,
    75.3% 6.1%,73.9% 8.2%,86.5% 7.9%,89.4% 4.3%,90.1% 6.7%,
    91.7% 11%,91.6% 25%,90.9% 38%,90.9% 51%,91.4% 62%,
    90.8% 82.5%,90.2% 85.9%,89.1% 87.7%,85.5% 89.1%,
    63% 91.7%,48.8% 94%,35% 92%,14.1% 88.9%,10.2% 86.7%,
    8.3% 82%,8.3% 70%,8.5% 53%,9.8% 49.2%,9.6% 42.2%,
    9.3% 41.7%,9.2% 31%,9.3% 13%,10.8% 8.3%,9.8% 4.2%,
    16.1% 16.4%,
    31.5% 16%,38.9% 17.1%,44.6% 18.6%,48.1% 24.7%,
    53.7% 18.6%,62.5% 17.3%,72.8% 16.8%,83.1% 16.2%,
    82.65% 33%,82.45% 47%,82.65% 65%,82.5% 82.1%,
    77.8% 83.3%,55.6% 83.3%,47.9% 75.6%,41.6% 82.5%,
    31.7% 83%,18.8% 82%,18.8% 65%,17.9% 50%,17.5% 32%,
    16.1% 16.4%,9.8% 4.2%);
}
@keyframes raka-art-frame-glow {
  0%,100%{filter:drop-shadow(0 0 2px #ffd47e99) drop-shadow(0 0 5px #ec8cff66);}
  50%{filter:drop-shadow(0 0 5px #ffd46fee) drop-shadow(0 0 10px #8bbeffbb) brightness(1.10);}
}
/* Older engines keep the ordinary frame rather than showing the white image. */
@supports not (clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%)){
  #raka-gaming-corner .raka-project-gallery-current .raka-project-gallery-frame {
    overflow:hidden; border:2px solid #e9b64c; border-radius:14px; padding:4px;
    background:#f9f8f3; box-shadow:0 0 10px #e8bd6899;
  }
  #raka-gaming-corner .raka-project-gallery-current .raka-project-gallery-frame > img {
    position:static; width:100%;height:100%;background:transparent;border-radius:9px;
  }
  #raka-gaming-corner .raka-project-gallery-current .raka-extra-frame-art { display:none; }
}
#raka-gaming-corner .raka-project-gallery-meta { padding:0 2px 0; }
@media(prefers-reduced-motion:reduce){
  #raka-gaming-corner .raka-project-gallery-current .raka-extra-frame-art{animation:none;filter:drop-shadow(0 0 4px #ffd47eb0);}
}
#raka-gaming-corner .raka-gaming-single .raka-project-gallery-track { --raka-slide-size:92%; }
#raka-gaming-corner .raka-gaming-single .raka-project-gallery-count { display:none; }
#raka-gaming-corner .raka-gaming-empty { margin:0; font-size:13px; color:var(--muted,#62625b); }
@media(max-width:700px){
  #raka-gaming-corner .raka-gaming-layout { grid-template-columns:minmax(0,1fr);gap:20px; }
  #raka-gaming-corner .raka-gaming-intro p { max-width:none; }
  #raka-gaming-corner .raka-project-gallery-track { --raka-slide-size:86%;gap:9px; }
}
`;
  function buildImages(project){
    const api=window.PortfolioAPI;
    if(!api)return [];
    const result=[],seen=new Set();
    const add=(raw,caption='')=>{
      const image=api.safeUrl(raw,true);
      if(!image||seen.has(image))return;
      seen.add(image);result.push({image,caption:String(caption||'').trim()});
    };
    add(project.image);
    if(Array.isArray(project.gallery)){
      for(const item of project.gallery.slice(0,MAX_EXTRA)){
        if(typeof item==='string')add(item);
        else if(item&&typeof item==='object')add(item.image,item.caption);
      }
    }
    return result;
  }
  function createGallery(images, title, useExtraFrame=false){
    const root=document.createElement('div');root.className='raka-project-gallery';
    const track=document.createElement('div');track.className='raka-project-gallery-track';
    track.setAttribute('role','region');track.setAttribute('aria-label','Galeri foto '+title);
    track.tabIndex=0;
    const meta=document.createElement('div');meta.className='raka-project-gallery-meta';
    const caption=document.createElement('span');caption.className='raka-project-gallery-caption';
    const count=document.createElement('span');count.className='raka-project-gallery-count';
    count.setAttribute('aria-live','polite');
    const slides=images.map(({image,caption},index)=>{
      const slide=document.createElement('figure');slide.className='raka-project-gallery-slide';
      slide.setAttribute('aria-label','Foto '+(index+1)+' dari '+images.length);
      const frame=document.createElement('div');frame.className='raka-project-gallery-frame';
      const img=document.createElement('img');img.alt=caption||title+' — foto '+(index+1);img.draggable=false;
      img.loading=index===0?'eager':'lazy';img.decoding='async';
      img.addEventListener('error',()=>{
        const msg=document.createElement('p');msg.textContent='Gambar tidak tersedia.';frame.replaceChildren(msg);
      },{once:true});
      img.src=image;frame.append(img);
      if(useExtraFrame){
        const art=document.createElement('span');art.className='raka-extra-frame-art';art.setAttribute('aria-hidden','true');
        frame.append(art);
      }
      slide.append(frame);track.append(slide);return slide;
    });
    meta.append(caption,count);root.append(track,meta);
    let selected=-1,raf=0,drag=null;
    const reduced=()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function showIndex(index){
      const i=Math.max(0,Math.min(slides.length-1,index));
      if(i===selected)return;selected=i;
      slides.forEach((slide,n)=>slide.classList.toggle('raka-project-gallery-current',n===i));
      caption.textContent=images[i].caption||'';
      count.textContent=(i+1)+' / '+images.length;
    }
    function nearest(){
      const center=track.getBoundingClientRect().left+track.clientWidth/2;
      let best=0,distance=Infinity;
      slides.forEach((slide,i)=>{
        const bounds=slide.getBoundingClientRect(),d=Math.abs(bounds.left+bounds.width/2-center);
        if(d<distance){best=i;distance=d;}
      });
      return best;
    }
    function scrollToSlide(index,behavior='smooth'){
      const i=Math.max(0,Math.min(slides.length-1,index));
      const item=slides[i].getBoundingClientRect(),bounds=track.getBoundingClientRect();
      const left=track.scrollLeft+item.left+item.width/2-(bounds.left+track.clientWidth/2);
      track.scrollTo({left,behavior:reduced()?'auto':behavior});showIndex(i);
    }
    showIndex(0);
    track.addEventListener('scroll',()=>{
      if(raf)return;raf=requestAnimationFrame(()=>{raf=0;showIndex(nearest());});
    },{passive:true});
    track.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();scrollToSlide(nearest()+(e.key==='ArrowRight'?1:-1));
      }else if(e.key==='Home'||e.key==='End'){
        e.preventDefault();scrollToSlide(e.key==='Home'?0:slides.length-1);
      }
    });
    // Native touch swiping remains untouched; add the same gesture for mouse users.
    track.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,left:track.scrollLeft,start:nearest()};
      track.classList.add('raka-dragging');track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      track.scrollLeft=drag.left-(e.clientX-drag.x);
    });
    const finish=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const index=nearest(),delta=e.clientX-drag.x,start=drag.start;
      drag=null;track.classList.remove('raka-dragging');
      if(track.hasPointerCapture(e.pointerId))track.releasePointerCapture(e.pointerId);
      scrollToSlide(Math.abs(delta)>35&&index===start?start+(delta<0?1:-1):index);
    };
    track.addEventListener('pointerup',finish);track.addEventListener('pointercancel',finish);
    track.addEventListener('lostpointercapture',finish);
    return root;
  }
  function gamingImages(profile){
    const entries=Array.isArray(profile?.gamingGallery)?profile.gamingGallery:[];
    const seen=new Set(),out=[];
    for(const item of entries){
      const row=typeof item==='string'?{image:item}:item;
      if(!row)continue;
      const image=window.PortfolioAPI?.safeUrl(row.image,true);
      if(!image||seen.has(image))continue;
      seen.add(image);out.push({image,caption:String(row.caption||'').trim()});
      if(out.length>=8)break;
    }
    return out;
  }
  function extraGalleryCopy(profile){
    const title=typeof profile?.extraGalleryTitle==='string'&&profile.extraGalleryTitle.trim()?profile.extraGalleryTitle.trim():'Gaming corner';
    const description=typeof profile?.extraGalleryDescription==='string'?profile.extraGalleryDescription.trim():'Di luar coding, waktunya push rank.';
    return {title,description};
  }
  function applyExtraGalleryCopy(section,profile){
    const {title,description}=extraGalleryCopy(profile);
    const heading=section.querySelector('#raka-gaming-heading'),subtitle=section.querySelector('.raka-gaming-intro p');
    heading.textContent=title.replace(/\.$/,'');
    if(!/[!?…]$/.test(title)){
      const dot=document.createElement('span');dot.className='dot';dot.textContent='.';heading.append(dot);
    }
    subtitle.textContent=description;subtitle.hidden=!description;
    return title;
  }
  async function setupGaming(){
    const contact=document.getElementById('contact');
    if(!contact||document.getElementById('raka-gaming-corner'))return;
    let data;
    try{data=await window.PortfolioAPI.getData();}
    catch(err){return;}
    // Legacy profiles default to active. Check before inserting any markup or loading photos.
    if(data?.profile?.extraGalleryEnabled===false)return;
    if(!contact.isConnected||document.getElementById('raka-gaming-corner'))return;
    const section=document.createElement('section');
    section.id='raka-gaming-corner';section.className='shell section';
    section.setAttribute('aria-labelledby','raka-gaming-heading');
    section.innerHTML='<div class="raka-gaming-layout"><div class="raka-gaming-intro"><h2 id="raka-gaming-heading">Gaming corner<span class="dot">.</span></h2><p>Di luar coding, waktunya push rank.</p></div><div class="raka-gaming-media"><p class="raka-gaming-empty">Belum ada foto tambahan.</p></div></div>';
    const media=section.querySelector('.raka-gaming-media');
    const title=applyExtraGalleryCopy(section,data.profile);
    const images=gamingImages(data.profile);
    if(images.length){
      const gallery=createGallery(images,title,true);
      if(images.length===1)gallery.classList.add('raka-gaming-single');
      media.replaceChildren(gallery);
    }
    contact.before(section);
  }
  function init(){
    const dialog=document.getElementById('project-dialog'),grid=document.getElementById('project-grid');
    if(document.getElementById('raka-project-gallery-style'))return;
    const style=document.createElement('style');style.id='raka-project-gallery-style';style.textContent=CSS;document.head.append(style);
    setupGaming();
    if(!dialog||!grid)return;
    let sequence=0;
    grid.addEventListener('click',e=>{
      const card=e.target.closest('button[data-id]');
      if(!card||!grid.contains(card))return;
      const id=card.dataset.id,request=++sequence;
      // Wait until app.js has rendered and opened its ordinary detail dialog.
      setTimeout(async()=>{
        if(request!==sequence||!dialog.open)return;
        const original=dialog.querySelector('#dialog-content .project-art')||dialog.querySelector('.dialog-inner .project-art');
        if(!original||!window.PortfolioAPI)return;
        try{
          const data=await window.PortfolioAPI.getData();
          if(request!==sequence||!dialog.open||!original.isConnected)return;
          const project=data.projects.find(p=>String(p.id)===String(id));
          if(!project)return;
          const images=buildImages(project);
          // Keep the old image if no extra valid photos exist.
          if(images.length<2&&(!images.length||window.PortfolioAPI.safeUrl(project.image,true)))return;
          original.replaceWith(createGallery(images,project.title||'Proyek'));
        }catch(err){/* Keep the original detail intact if data cannot be loaded. */}
      },0);
    },true);
    dialog.addEventListener('close',()=>{sequence++;});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
