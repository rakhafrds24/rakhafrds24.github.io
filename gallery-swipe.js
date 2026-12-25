/* RAKA — floating edge-peek, wraparound swipe photo gallery.
   Add after existing scripts. Uses the actual dashboard gallery data and
   leaves the original #about-photo, profile and other portfolio code intact. */
(function () {
  "use strict";
  const css = `
#about .raka-gallery.raka-swipe-ready .raka-gallery-image,
#about .raka-gallery.raka-swipe-ready .raka-gallery-controls,
#about .raka-gallery.raka-swipe-ready .raka-gallery-status,
#about .raka-gallery.raka-swipe-ready #about-photo,
#about .raka-gallery.raka-swipe-ready .tape { display: none !important; }
#about .raka-gallery.raka-swipe-ready {
  width: 100% !important; max-width: 390px !important; min-width: 0;
  margin: 0 auto; padding: 0; justify-self: center;
}
#about .raka-gallery.raka-swipe-ready > .polaroid {
  width: 100% !important; max-width: none !important;
  margin: 0 !important; padding: 0 !important; background: transparent !important;
  border: none !important; border-radius: 0 !important;
  box-shadow: none !important; transform: none !important;
}
#about .raka-gallery.raka-swipe-ready > .polaroid::before,
#about .raka-gallery.raka-swipe-ready > .polaroid::after { display: none !important; }
#about .raka-gallery.raka-swipe-ready .raka-gallery-caption {
  display: block !important; min-height: 27px; margin: 11px 0 0;
  font-family: Caveat, DM, cursive; font-size: 25px; font-weight: 700;
  line-height: 1.18; text-align: center; position: relative;
}
@media (min-width: 801px) {
  #about.raka-swipe-layout {
    grid-template-columns: minmax(250px,350px) minmax(0,1fr);
    gap: clamp(24px,4vw,60px);
  }
}
@media (max-width: 800px) {
  #about.raka-swipe-layout { grid-template-columns: minmax(0,1fr); }
  #about .raka-gallery.raka-swipe-ready { max-width: 420px !important; }
}
#about .raka-swipe-viewport {
  --photo-width: 70%;
  position: relative; display: flex; flex-wrap: nowrap; align-items: center;
  gap: 11px; width: 100%; min-width: 0; max-width: 100%; padding: 10px 0 12px;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 3.5%, #000 96.5%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 3.5%, #000 96.5%, transparent);
  overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory;
  scrollbar-width: none; -ms-overflow-style: none; scroll-behavior: auto;
  background: transparent; cursor: grab; -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain; touch-action: auto;
  -webkit-tap-highlight-color: transparent;
}
#about .raka-swipe-viewport::-webkit-scrollbar { display: none; width: 0; height: 0; }
#about .raka-swipe-viewport.raka-swipe-dragging {
  scroll-snap-type: none; cursor: grabbing;
}
#about .raka-swipe-viewport.raka-swipe-single { justify-content: center; overflow: hidden; cursor: default; }
#about .raka-swipe-viewport:focus-visible { outline: 2px solid #819b20; outline-offset: 3px; }
#about .raka-swipe-slide {
  flex: 0 0 var(--photo-width); min-width: 0; width: var(--photo-width);
  aspect-ratio: 4 / 5; display: block; scroll-snap-align: center;
  scroll-snap-stop: always; overflow: visible; box-sizing: border-box;
}
/* Separate the continuous depth effect from the slow floating motion.
   Only compositor-friendly transform and opacity change while swiping. */
#about .raka-swipe-depth {
  display: block; width: 100%; height: 100%; aspect-ratio: 4 / 5;
  opacity: var(--raka-photo-opacity,.72);
  transform: translate3d(0,var(--raka-photo-lift,8px),0)
    scale(var(--raka-photo-scale,.92)) rotate(var(--raka-photo-tilt,0deg));
  transform-origin: center center;
}
#about .raka-swipe-depth > img {
  display: block; width: 100%; height: 100%; min-height: 0; aspect-ratio: 4 / 5;
  object-fit: cover; object-position: 50% 62%; border-radius: 10px;
  user-select: none; -webkit-user-drag: none; pointer-events: none;
  animation: raka-photo-float 3.8s ease-in-out var(--raka-float-delay,0s) infinite;
  animation-play-state: paused;
}
#about .raka-swipe-viewport.raka-floating-visible:not(.raka-swipe-moving):not(.raka-swipe-dragging) .raka-swipe-depth > img {
  animation-play-state: running;
}
@keyframes raka-photo-float {
  0%,100% { transform: translate3d(0,1px,0); }
  50% { transform: translate3d(0,-5px,0); }
}
/* A curved, handwritten arrow points from the caption toward the photo. */
#about .raka-gallery.raka-swipe-ready .raka-caption-arrow {
  position: absolute; left: calc(50% + 44px); bottom: 4px;
  width: 43px; height: 42px; display: block;
  color: #61751c; pointer-events: none; overflow: visible;
  transform-origin: 20% 85%;
  animation: raka-caption-arrow-float 3.8s ease-in-out infinite;
}
@keyframes raka-caption-arrow-float {
  0%,100% { transform: translateY(1px) rotate(-3deg); }
  50% { transform: translateY(-4px) rotate(3deg); }
}
#about .raka-swipe-announcement {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
@media (max-width: 430px) {
  #about .raka-swipe-viewport { --photo-width: 71%; gap: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  #about .raka-swipe-viewport { scroll-behavior: auto; }
  #about .raka-swipe-depth { transform: none !important; opacity: 1 !important; }
  #about .raka-swipe-depth > img,
  #about .raka-gallery.raka-swipe-ready .raka-caption-arrow { animation: none !important; }

}
`;

  function readSlides(profile, api) {
    const fallback = api.safeUrl(profile?.photo, true) || "assets/raka.webp";
    const gallery = Array.isArray(profile?.gallery) ? profile.gallery : [];
    const slides = gallery.map(entry => {
      if (!entry) return null;
      const src = entry.useProfile ? fallback : api.safeUrl(entry.image, true);
      return src ? {src, alt: String(entry.caption || "").trim()} : null;
    }).filter(Boolean).slice(0, 6);
    return {slides, fallback};
  }

  function build(wrapper, slides, fallback) {
    if (wrapper.classList.contains("raka-swipe-ready") || !slides.length) return;
    const polaroid = wrapper.querySelector(".polaroid");
    if (!polaroid) return;
    const oldCaption = polaroid.querySelector(".raka-gallery-caption") || polaroid.querySelector(".hand");
    const caption = oldCaption || document.createElement("div");
    if (!oldCaption) { caption.className = "hand raka-gallery-caption"; polaroid.append(caption); }
    const viewport = document.createElement("div");
    viewport.className = "raka-swipe-viewport";
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", "Galeri foto Rakha. Geser ke kiri atau kanan.");
    const total = slides.length;
    const loop = total > 1;
    const originalStart = loop ? 2 : 0;
    const logicalIndex = position => ((position - originalStart) % total + total) % total;
    const count = total + (loop ? 4 : 0);
    // Two guard photos on each edge make the first and last photo peek like
    // all other photos. After a full swipe the duplicate returns invisibly
    // to its original position in the loop.
    const frames = Array.from({length: count}, (_, position) => {
      const i = logicalIndex(position), item = slides[i];
      const frame = document.createElement("div");
      frame.className = "raka-swipe-slide";
      const duplicate = loop && (position < originalStart || position >= originalStart+total);
      if (duplicate) frame.setAttribute("aria-hidden", "true");
      const img = document.createElement("img");
      img.alt = duplicate ? "" : (item.alt || "Foto Rakha " + (i + 1));
      img.decoding = "async"; img.draggable = false; img.loading = "eager";
      img.addEventListener("error", () => {
        if (item.src !== fallback && img.getAttribute("src") !== fallback) img.src = fallback;
      });
      img.src = item.src;
      const depth = document.createElement("div");
      depth.className = "raka-swipe-depth";
      depth.style.setProperty("--raka-float-delay", -(i * .63) + "s");
      depth.append(img);
      frame.append(depth);
      viewport.append(frame);
      return frame;
    });
    if (!loop) viewport.classList.add("raka-swipe-single");
    caption.before(viewport);
    caption.innerHTML = 'Itu saya!<svg class="raka-caption-arrow" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 36C14 38 28 31 31 20Q33 12 23 6"/><path d="M21 16Q20 11 23 6Q29 5 35 8"/></svg>';
    caption.hidden = false;
    caption.classList.add("raka-gallery-caption");

    const status = document.createElement("span");
    status.className = "raka-swipe-announcement";
    status.setAttribute("aria-live", "polite");
    wrapper.append(status);
    wrapper.classList.add("raka-swipe-ready");
    wrapper.closest("#about")?.classList.add("raka-swipe-layout");

    const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const clamp = index => Math.max(0, Math.min(frames.length - 1, index));
    const pageWidth = () => Math.max(1, viewport.clientWidth);
    function leftFor(index) {
      const frame = frames[clamp(index)];
      return Math.max(0, frame.offsetLeft + frame.offsetWidth / 2 - pageWidth() / 2);
    }
    function indexNow() {
      const center = viewport.scrollLeft + pageWidth() / 2;
      let closest = 0, distance = Infinity;
      frames.forEach((frame, i) => {
        const diff = Math.abs(frame.offsetLeft + frame.offsetWidth / 2 - center);
        if (diff < distance) { closest = i; distance = diff; }
      });
      return closest;
    }
    let announced = -1, activePhysical = -1, settleTimer, drag = null, lastWidth = 0;
    let current = originalStart, paintScheduled = false;

    // Blend the scale, lift, opacity and tilt from the actual position of
    // every photo, rather than changing its style suddenly at the midpoint.
    function paintDepth() {
      if (!viewport.clientWidth) return;
      const center = viewport.scrollLeft + pageWidth() / 2;
      const quiet = reduced();
      const geometry = frames.map(frame => ({
        center:frame.offsetLeft + frame.offsetWidth / 2, width:frame.offsetWidth
      }));
      frames.forEach((frame, i) => {
        const g = geometry[i];
        const relative = (g.center - center) / Math.max(1,g.width + 10);
        const distance = Math.min(1,Math.abs(relative));
        const eased = quiet ? 0 : distance * distance * (3 - 2 * distance);
        const tilt = quiet ? 0 : Math.max(-1,Math.min(1,relative)) * 1.8;
        frame.style.setProperty("--raka-photo-scale", (1 - .087 * eased).toFixed(4));
        frame.style.setProperty("--raka-photo-lift", (10 * eased).toFixed(2) + "px");
        frame.style.setProperty("--raka-photo-opacity", (1 - .26 * eased).toFixed(3));
        frame.style.setProperty("--raka-photo-tilt", tilt.toFixed(2) + "deg");
      });
    }
    function schedulePaint() {
      if (paintScheduled) return;
      paintScheduled = true;
      requestAnimationFrame(() => { paintScheduled = false; paintDepth(); });
    }
    function setActive(index, announce = false) {
      if (index !== activePhysical) {
        if (activePhysical >= 0) frames[activePhysical].classList.remove("raka-swipe-current");
        frames[index].classList.add("raka-swipe-current");
        activePhysical = index;
      }
      if (announce) {
        current = originalStart + logicalIndex(index);
        const visible = logicalIndex(index);
        if (visible !== announced) {
          announced = visible;
          status.textContent = "Foto " + (visible + 1) + " dari " + total;
        }
      }
    }
    function go(index, smooth = true) {
      viewport.scrollTo({left: leftFor(index), behavior: smooth && !reduced() ? "smooth" : "auto"});
    }
    function jump(index) {
      viewport.classList.add("raka-swipe-recenter");
      go(index, false);
      setActive(index, true);
      paintDepth();
      requestAnimationFrame(() => viewport.classList.remove("raka-swipe-recenter"));
    }
    function settle() {
      if (drag || !viewport.clientWidth) return;
      const physical = indexNow();
      const canonical = originalStart + logicalIndex(physical);
      if (loop && physical !== canonical) jump(canonical);
      else setActive(physical, true);
      paintDepth();
      viewport.classList.remove("raka-swipe-moving");
    }
    viewport.addEventListener("scroll", () => {
      clearTimeout(settleTimer);
      viewport.classList.add("raka-swipe-moving");
      setActive(indexNow());
      schedulePaint();
      settleTimer = setTimeout(settle, 170);
    }, {passive: true});
    // Native scroll snap handles swipe and trackpad. Mouse drag uses exact
    // pointer movement and animated snapping to the next centered photo.
    viewport.addEventListener("pointerdown", event => {
      if (!loop || event.pointerType !== "mouse" || event.button !== 0) return;
      clearTimeout(settleTimer);
      drag = {id: event.pointerId, x: event.clientX, start: viewport.scrollLeft, index: indexNow()};
      viewport.classList.add("raka-swipe-dragging");
      try { viewport.setPointerCapture(event.pointerId); } catch (_) {}
      event.preventDefault();
    });
    viewport.addEventListener("pointermove", event => {
      if (!drag || drag.id !== event.pointerId) return;
      viewport.scrollLeft = drag.start + drag.x - event.clientX;
      schedulePaint();
    });
    function finish(event, cancelled) {
      if (!drag || drag.id !== event.pointerId) return;
      const distance = drag.x - event.clientX;
      const target = !cancelled && Math.abs(distance) > Math.max(22, pageWidth() * .11)
        ? drag.index + Math.sign(distance) : indexNow();
      drag = null;
      viewport.classList.remove("raka-swipe-dragging");
      try { viewport.releasePointerCapture(event.pointerId); } catch (_) {}
      go(target);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 400);
    }
    viewport.addEventListener("pointerup", event => finish(event, false));
    viewport.addEventListener("pointercancel", event => finish(event, true));
    viewport.addEventListener("lostpointercapture", event => finish(event, true));
    viewport.addEventListener("keydown", event => {
      const position = indexNow();
      let target;
      if (event.key === "ArrowRight") target = position + 1;
      else if (event.key === "ArrowLeft") target = position - 1;
      else if (event.key === "Home") target = originalStart;
      else if (event.key === "End") target = originalStart + total - 1;
      else return;
      event.preventDefault();
      event.stopPropagation();
      go(target);
    });
    function resize() {
      if (!viewport.clientWidth || viewport.clientWidth === lastWidth) return;
      lastWidth = viewport.clientWidth;
      jump(current);
    }
    resize();
    requestAnimationFrame(resize);
    if ("IntersectionObserver" in window) {
      const visibility = new IntersectionObserver(entries => {
        for (const entry of entries) viewport.classList.toggle("raka-floating-visible",entry.isIntersecting);
      });
      visibility.observe(viewport);
    } else viewport.classList.add("raka-floating-visible");
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(viewport);
    else window.addEventListener("resize", resize, {passive:true});

  }

  function init() {
    if (document.getElementById("raka-gallery-swipe-style")) return;
    const about = document.getElementById("about"), api = window.PortfolioAPI;
    if (!about || !api || typeof api.getData !== "function") return;
    const style = document.createElement("style");
    style.id = "raka-gallery-swipe-style";
    style.textContent = css;
    document.head.append(style);
    let data = null, observer;
    function mount() {
      if (!data || !data.slides.length) return;
      const wrapper = about.querySelector(".raka-gallery");
      // The existing gallery is initialized asynchronously by certificates.js.
      if (!wrapper || !wrapper.querySelector(".raka-gallery-image")) return;
      build(wrapper, data.slides, data.fallback);
      if (observer) observer.disconnect();
    }
    if ("MutationObserver" in window) {
      observer = new MutationObserver(mount);
      observer.observe(about, {childList: true, subtree: true});
    }
    Promise.resolve().then(() => api.getData())
      .then(result => {data = readSlides(result?.profile, api); mount();})
      .catch(() => {data = readSlides(window.DEFAULT_PORTFOLIO?.profile, api); mount();});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once: true});
  else init();
})();
