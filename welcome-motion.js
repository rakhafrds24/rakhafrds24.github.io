/* RAKA — animated project folders + portfolio welcome.
   Add after portfolio-folders.js. Reads existing skill logos, never edits data. */
(function () {
  "use strict";
  const INTRO_MS = 4200;
  const css = `
/* Move folder artwork and its caption in sync, keeping the button hitbox still. */
@keyframes raka-folder-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
#projects .raka-folder { --float-delay: 0s; }
#projects .raka-folder:nth-child(3n+2) { --float-delay: -1.15s; }
#projects .raka-folder:nth-child(3n+3) { --float-delay: -2.3s; }
#projects.raka-folders-in-view .raka-folder:not([aria-expanded="true"]) .raka-folder-art,
#projects.raka-folders-in-view .raka-folder:not([aria-expanded="true"]) .raka-folder-info {
  animation: raka-folder-float 3.5s ease-in-out var(--float-delay) infinite;
}
#projects .raka-folder:focus-visible .raka-folder-art,
#projects .raka-folder:focus-visible .raka-folder-info { animation: none !important; }
@media (hover: hover) and (pointer: fine) {
  #projects .raka-folder:hover .raka-folder-art,
  #projects .raka-folder:hover .raka-folder-info { animation: none !important; }
}

/* Full-screen, self-contained intro — independent of the site's global styles. */
#raka-welcome, #raka-welcome * { box-sizing: border-box; }
#raka-welcome {
  position: fixed; inset: 0; z-index: 2147483000; isolation: isolate;
  display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
  padding: max(22px, env(safe-area-inset-top)) max(24px, env(safe-area-inset-right))
    max(22px, env(safe-area-inset-bottom)) max(24px, env(safe-area-inset-left));
  background: #f2efe6; color: #171717; font-family: DM, Arial, sans-serif;
  overflow: hidden; opacity: 1; transition: opacity .38s ease, visibility .38s;
  -webkit-tap-highlight-color: transparent;
}
#raka-welcome.raka-welcome-out { opacity: 0; visibility: hidden; pointer-events: none; }
#raka-welcome .rw-bg {
  position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none;
  background-image: radial-gradient(#17171720 1px, transparent 1px);
  background-size: 25px 25px; mask-image: linear-gradient(#000, #0005);
}
#raka-welcome .rw-orb {
  position: absolute; display: block; border-radius: 50%; opacity: .86;
  animation: rw-orb-drift 4.8s ease-in-out infinite alternate;
}
#raka-welcome .rw-orb-a { width: min(62vw, 760px); aspect-ratio: 1; left: -23%; top: -40%; background: #d6fa34; }
#raka-welcome .rw-orb-b { width: min(48vw, 580px); aspect-ratio: 1; right: -18%; bottom: -41%; background: #c9b6fa; animation-delay: -2s; }
#raka-welcome .rw-orb-c { width: min(25vw, 300px); aspect-ratio: 1; right: 12%; top: -20%; background: #ffbd84; animation-delay: -1s; }
@keyframes rw-orb-drift { from { transform: translate(-2%, -3%) scale(.97); } to { transform: translate(5%, 10%) scale(1.08); } }
#raka-welcome .rw-header, #raka-welcome .rw-footer {
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  z-index: 4; width: min(100%, 1360px); margin: 0 auto;
}
#raka-welcome .rw-brand {
  display: flex; align-items: center; gap: 8px; color: #171717;
  font-family: Space, DM, Arial, sans-serif; font-size: 20px;
  font-weight: 700; letter-spacing: -.07em; line-height: 1;
}
#raka-welcome .rw-brand::before {
  content: ""; display: block; width: 13px; height: 23px; background: #d6fa34;
  border-right: 3px solid #171717; transform: skew(-24deg);
}
#raka-welcome .rw-skip {
  cursor: pointer; border: 1px solid #171717; border-radius: 100px; padding: 10px 17px;
  background: #fdfbf4; color: #171717; font: 700 13px/1.2 DM, Arial, sans-serif;
  white-space: nowrap; box-shadow: 2px 2px 0 #171717;
}
#raka-welcome .rw-skip:hover { background: #d6fa34; }
#raka-welcome .rw-skip:focus-visible { outline: 3px solid #668000; outline-offset: 4px; }
#raka-welcome .rw-stage {
  position: relative; min-height: 0; width: min(100%, 1320px); margin: 0 auto;
  display: grid; grid-template-rows: minmax(0,1fr) auto minmax(0,1fr);
  gap: clamp(7px,2vh,22px); place-items: center; isolation: isolate;
  padding: clamp(4px, 1.5vh, 15px) 0;
}
#raka-welcome .rw-headline {
  grid-row: 2; position: relative; z-index: 3; width: 100%; max-width: 1030px; text-align: center;
  pointer-events: none; padding: 0 4px;
}
#raka-welcome .rw-headline h1 { margin: 0; padding: 0; line-height: .95; color: #171717; letter-spacing: -.065em; }
#raka-welcome .rw-line { display: block; opacity: 0; animation: rw-title-in .65s cubic-bezier(.18,.78,.26,1) forwards; }
#raka-welcome .rw-welcome-to {
  font: 700 clamp(17px, 2.45vw, 32px)/1.2 Space, DM, Arial, sans-serif;
  letter-spacing: -.035em; animation-delay: .12s; margin-bottom: 12px;
}
#raka-welcome .rw-portfolio {
  font: 700 clamp(54px, 10vw, 150px)/.92 Space, DM, Arial, sans-serif;
  letter-spacing: -.095em; animation-delay: .30s;
}
#raka-welcome .rw-name {
  font: 700 italic clamp(26px, 4.4vw, 68px)/1.1 Mont, Space, Arial, sans-serif;
  letter-spacing: -.065em; margin-top: 14px; animation-delay: .49s;
}
#raka-welcome .rw-name::after {
  content: ""; display: inline-block; width: .23em; height: .23em; border-radius: 50%;
  background: #d6fa34; border: 1px solid #171717; margin-left: .07em; vertical-align: .03em;
}
#raka-welcome .rw-stroke {
  display: block; width: min(35%, 240px); height: 9px; border-radius: 50%;
  margin: 14px auto 0; background: #d6fa34; transform: scaleX(0) rotate(-2deg);
  animation: rw-underline .54s .7s cubic-bezier(.1,.75,.4,1) both;
}
@keyframes rw-title-in { from { opacity: 0; transform: translateY(24px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes rw-underline { to { transform: scaleX(1) rotate(-2deg); } }
/* Animated app stickers, based entirely on the site's existing skills. */
#raka-welcome .rw-skill-band {
  --tile-size: clamp(67px, 7.5vw, 99px);
  display: flex; flex-wrap: wrap; justify-content: center; align-content: center;
  align-items: center; gap: clamp(12px, 1.8vw, 26px);
  width: 100%; max-width: 1140px; min-height: 0; min-width: 0;
  padding: 11px 5px; z-index: 2; pointer-events: none;
}
#raka-welcome .rw-skill-top { grid-row: 1; }
#raka-welcome .rw-skill-bottom { grid-row: 3; }
#raka-welcome .rw-skill-tile {
  flex: 0 0 var(--tile-size); width: var(--tile-size); min-width: 0;
  opacity: 0; animation: rw-card-in .62s var(--enter) cubic-bezier(.15,.75,.25,1) forwards;
}
#raka-welcome .rw-app {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  animation: rw-card-bob 3.2s var(--bob) ease-in-out infinite;
}
#raka-welcome .rw-app-icon {
  display: grid; place-items: center; width: 100%; aspect-ratio: 1;
  border: 1.4px solid #171717; border-radius: 24%; padding: 12%;
  background: var(--tint); box-shadow: 3px 4px 0 #171717;
}
#raka-welcome .rw-app-icon-inner {
  display: grid; place-items: center; width: 100%; height: 100%; min-width: 0;
  border-radius: 17%; background: #fffdf7; overflow: hidden;
}
#raka-welcome .rw-app-icon img {
  display: block; width: 69%; height: 69%; max-width: 100%; object-fit: contain;
}
#raka-welcome .rw-app-fallback {
  padding: 3px; font: 700 clamp(16px, 2.4vw, 32px)/1 Space, DM, Arial, sans-serif;
  text-align: center; overflow-wrap: anywhere;
}
#raka-welcome .rw-app-name {
  display: block; width: 110%; text-align: center;
  font: 700 clamp(10px, 1vw, 13px)/1.2 DM, Arial, sans-serif;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
@keyframes rw-card-in {
  from { opacity: 0; transform: translateY(23px) scale(.66); }
  to { opacity: 1; transform: none; }
}
@keyframes rw-card-bob {
  0%,100% { transform: translateY(0) rotate(var(--rot)); }
  50% { transform: translateY(-8px) rotate(calc(var(--rot) * -0.45)); }
}
#raka-welcome .rw-spark { position: absolute; width: 38px; height: 38px; z-index: 1; color: #171717; animation: rw-spin 8s linear infinite; }
#raka-welcome .rw-spark::before,#raka-welcome .rw-spark::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(currentColor,currentColor) center / 100% 2px no-repeat, linear-gradient(currentColor,currentColor) center / 2px 100% no-repeat;
}
#raka-welcome .rw-spark::after { transform: rotate(45deg); }
#raka-welcome .rw-spark-a { top: 33%; left: 8%; }
#raka-welcome .rw-spark-b { bottom: 33%; right: 8%; width: 26px; height: 26px; color: #6f780c; animation-direction: reverse; }
@keyframes rw-spin { to { transform: rotate(360deg); } }
#raka-welcome .rw-footer { padding-top: 10px; }
#raka-welcome .rw-loading { min-width: 0; display: flex; align-items: center; flex: 1; gap: 13px; }
#raka-welcome .rw-loading-label { font-size: 12px; font-weight: 700; white-space: nowrap; }
#raka-welcome .rw-progress {
  height: 10px; flex: 1; min-width: 20px; max-width: 420px; background: #e2dfd2;
  border: 1px solid #171717; border-radius: 20px; padding: 1px; overflow: hidden;
}
#raka-welcome .rw-progress-fill {
  display: block; height: 100%; border-radius: 20px; background: #bce127;
  transform: scaleX(0); transform-origin: left center;
}
#raka-welcome .rw-percent { font: 700 clamp(22px,3vw,36px)/1 Space, DM, Arial, sans-serif; letter-spacing: -.06em; font-variant-numeric: tabular-nums; }
@media (max-width: 700px) {
  #raka-welcome { padding-left: max(15px, env(safe-area-inset-left)); padding-right: max(15px, env(safe-area-inset-right)); }
  #raka-welcome .rw-skill-band { --tile-size: clamp(47px, 13vw, 67px); gap: 9px 13px; padding: 7px 1px; }
  #raka-welcome .rw-app { gap: 4px; }
  #raka-welcome .rw-app-icon { box-shadow: 2px 3px 0 #171717; }
  #raka-welcome .rw-app-name { font-size: 10px; }
  #raka-welcome .rw-app-fallback { font-size: 19px; }
  #raka-welcome .rw-portfolio { font-size: clamp(39px, 12.6vw, 90px); letter-spacing: -.09em; }
  #raka-welcome .rw-name { font-size: clamp(22px, 6.8vw, 42px); }
  #raka-welcome .rw-welcome-to { font-size: clamp(17px, 4.5vw, 24px); }
  #raka-welcome .rw-spark { display: none; }
  #raka-welcome .rw-orb-a { width: 100vw; left: -50%; top: -16%; }
  #raka-welcome .rw-orb-b { width: 90vw; right: -48%; bottom: -15%; }
  #raka-welcome .rw-orb-c { width: 50vw; top: -8%; }
  #raka-welcome .rw-loading { gap: 8px; }
  #raka-welcome .rw-loading-label { font-size: 10px; }
}
@media (max-height: 530px) {
  #raka-welcome { padding-top: 12px; padding-bottom: 12px; }
  #raka-welcome .rw-stage { padding: 0; gap: 5px; }
  #raka-welcome .rw-skill-band { --tile-size: clamp(35px, 10vh, 55px); gap: 6px 10px; padding: 4px 0; }
  #raka-welcome .rw-app { gap: 3px; }
  #raka-welcome .rw-app-name { font-size: 9px; }
  #raka-welcome .rw-app-fallback { font-size: 16px; }
  #raka-welcome .rw-app-icon { box-shadow: 2px 2px 0 #171717; }
  #raka-welcome .rw-stroke { height: 5px; margin-top: 7px; }
  #raka-welcome .rw-portfolio { font-size: clamp(35px, 9vw, 100px); }
  #raka-welcome .rw-name { font-size: clamp(20px, 4.3vw, 46px); margin-top: 6px; }
  #raka-welcome .rw-welcome-to { margin-bottom: 6px; }
  #raka-welcome .rw-spark { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  #projects .raka-folder-art, #projects .raka-folder-info { animation: none !important; }
  #raka-welcome *, #raka-welcome { animation: none !important; transition: none !important; }
}
`;
  function el(tag, cls, content) {
    const result = document.createElement(tag);
    if (cls) result.className = cls;
    if (content !== undefined) result.textContent = content;
    return result;
  }
  function collectSkills() {
    const cards = Array.from(document.querySelectorAll("#skills .skill"));
    const seen = new Set(), items = [];
    for (const card of cards) {
      const icon = card.querySelector(".skill-icon");
      const name = (card.querySelector(".skill-name") || card.lastElementChild)?.textContent.trim();
      if (!name || seen.has(name.toLowerCase())) continue;
      seen.add(name.toLowerCase());
      const image = icon?.querySelector("img") || card.querySelector("img");
      items.push({
        name,
        src: image?.getAttribute("src") || "",
        alternative: image?.getAttribute("data-alt-src") || "",
        short: image?.getAttribute("data-letter") || icon?.textContent.trim() || name.slice(0, 2).toUpperCase(),
        color: icon?.style.color || "#171717"
      });
    }
    // Keep the intro readable even if a large skill list is added later.
    return items.slice(0, 18);
  }
  function setupFolderMotion() {
    const projects = document.getElementById("projects");
    if (!projects) return;
    const active = "raka-folders-in-view";
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        for (const entry of entries) projects.classList.toggle(active, entry.isIntersecting);
      }, {rootMargin: "70px 0px"}).observe(projects);
    } else projects.classList.add(active);
  }
  function showIntro() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const welcome = el("div");
    welcome.id = "raka-welcome";
    welcome.setAttribute("role", "dialog");
    welcome.setAttribute("aria-modal", "true");
    welcome.setAttribute("aria-labelledby", "raka-welcome-heading");
    // Static markup only — app names and logos are assigned using DOM methods.
    welcome.innerHTML = '<div class="rw-bg" aria-hidden="true"><span class="rw-orb rw-orb-a"></span><span class="rw-orb rw-orb-b"></span><span class="rw-orb rw-orb-c"></span></div>' +
      '<div class="rw-header"><div class="rw-brand">Portofolio</div><button type="button" class="rw-skip">Lewati &nbsp;→</button></div>' +
      '<div class="rw-stage"><span class="rw-spark rw-spark-a" aria-hidden="true"></span><span class="rw-spark rw-spark-b" aria-hidden="true"></span>' +
      '<div class="rw-headline"><h1 id="raka-welcome-heading"><span class="rw-line rw-welcome-to">WELCOME TO</span><span class="rw-line rw-portfolio">PORTOFOLIO</span><span class="rw-line rw-name">RAKHA FIRDAUS</span></h1><span class="rw-stroke" aria-hidden="true"></span></div></div>' +
      '<div class="rw-footer"><div class="rw-loading"><span class="rw-loading-label">Membuka portofolio</span><span class="rw-progress" aria-hidden="true"><span class="rw-progress-fill"></span></span></div><span class="rw-percent" aria-hidden="true">0%</span></div>';
    const stage = welcome.querySelector(".rw-stage"), skip = welcome.querySelector(".rw-skip");
    const fill = welcome.querySelector(".rw-progress-fill"), percent = welcome.querySelector(".rw-percent");
    const top = el("div", "rw-skill-band rw-skill-top");
    const bottom = el("div", "rw-skill-band rw-skill-bottom");
    top.setAttribute("aria-hidden", "true");
    bottom.setAttribute("aria-hidden", "true");
    stage.append(top, bottom);
    const palette = ["#d5fa34", "#c8b5fa", "#97dcf8", "#ffc18c", "#f5aacf", "#b6e7c7", "#fff197", "#c2cafa"];
    let signature = "", observer, raf, timer, closed = false;
    function updateSkills() {
      if (closed) return;
      const items = collectSkills();
      if (!items.length) return;
      const nextSignature = JSON.stringify(items.map(skill => skill.name));
      if (nextSignature === signature) return;
      signature = nextSignature;
      top.replaceChildren(); bottom.replaceChildren();
      const halfway = Math.ceil(items.length / 2);
      items.forEach((item, i) => {
        const tile = el("div", "rw-skill-tile");
        tile.style.setProperty("--tint", palette[i % palette.length]);
        tile.style.setProperty("--rot", [-7, 5, -3, 8, -5, 3][i % 6] + "deg");
        tile.style.setProperty("--enter", (0.15 + (i % 9) * 0.075) + "s");
        tile.style.setProperty("--bob", -(i % 7) * 0.43 + "s");
        const app = el("div", "rw-app"), icon = el("div", "rw-app-icon");
        const inner = el("div", "rw-app-icon-inner");
        function fallback() {
          const initials = el("span", "rw-app-fallback", item.short);
          initials.style.color = item.color;
          inner.replaceChildren(initials);
        }
        if (item.src) {
          const image = el("img"); image.alt = ""; image.decoding = "async";
          image.referrerPolicy = "no-referrer";
          let triedAlternative = false;
          image.addEventListener("error", () => {
            if (item.alternative && !triedAlternative && item.alternative !== item.src) {
              triedAlternative = true; image.src = item.alternative;
            } else fallback();
          });
          image.src = item.src;
          inner.append(image);
        } else fallback();
        icon.append(inner);
        app.append(icon, el("span", "rw-app-name", item.name));
        tile.append(app);
        (i < halfway ? top : bottom).append(tile);
      });
    }
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const previousScroll = document.documentElement.style.overflow;
    const inerted = [];
    const scrollX = window.scrollX, scrollY = window.scrollY;
    document.body.append(welcome);
    // Keep the underlying site present but inaccessible until the intro is dismissed.
    for (const child of document.body.children) {
      if (child === welcome || ["SCRIPT", "STYLE", "LINK"].includes(child.tagName)) continue;
      if ("inert" in child && !child.inert) { child.inert = true; inerted.push(child); }
    }
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    function onKey(event) {
      if (event.key === "Escape") { event.preventDefault(); close(); }
      if (event.key === "Tab") { event.preventDefault(); skip.focus(); }
    }
    function close() {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(raf); clearTimeout(timer);
      if (observer) observer.disconnect();
      document.removeEventListener("keydown", onKey, true);
      welcome.classList.add("raka-welcome-out");
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousScroll;
      for (const child of inerted) child.inert = false;
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
        try { previousFocus.focus({preventScroll: true}); } catch (_) {}
      } else skip.blur();
      window.scrollTo(scrollX, scrollY);
      setTimeout(() => welcome.remove(), 400);
    }
    skip.addEventListener("click", close);
    document.addEventListener("keydown", onKey, true);
    try { skip.focus({preventScroll: true}); } catch (_) { skip.focus(); }
    updateSkills();
    const skills = document.getElementById("skills");
    if (skills && "MutationObserver" in window) {
      observer = new MutationObserver(updateSkills);
      observer.observe(skills, {childList: true, subtree: true});
    }
    const start = performance.now();
    function tick(now) {
      if (closed) return;
      const progress = Math.max(0, Math.min(1, (now - start) / INTRO_MS));
      percent.textContent = Math.round(progress * 100) + "%";
      fill.style.transform = "scaleX(" + progress + ")";
      if (progress >= 1) close(); else raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    timer = setTimeout(close, INTRO_MS + 100);
  }
  function init() {
    if (!document.body || document.getElementById("raka-welcome-motion-style")) return;
    const style = el("style");
    style.id = "raka-welcome-motion-style";
    style.textContent = css;
    document.head.append(style);
    setupFolderMotion();
    showIntro();
  }
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init, {once: true});
})();
