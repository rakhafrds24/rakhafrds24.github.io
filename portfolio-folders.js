/* RAKA — Editorial Project Grid — plain headings and interests label.
   Progressive enhancement for the existing portfolio. No data writes. */
(function () {
  "use strict";
  function init() {
    if (document.getElementById("raka-project-wall-design")) return;
    const css = document.createElement("style");
    css.id = "raka-project-wall-design";
    css.textContent = `
/* Plain typography: remove decorative marks, keep text and functional icons. */
body .brand > i,
body .eyebrow > i {
  display: none !important; width: 0 !important; height: 0 !important;
  flex: 0 0 0 !important; margin: 0 !important; padding: 0 !important;
  background: none !important; border: 0 !important; transform: none !important;
}
body .brand > i::before, body .brand > i::after,
body .eyebrow > i::before, body .eyebrow > i::after {
  content: none !important; display: none !important;
}
/* A simple label explains that the dashboard's chips are interests. */
#about #raka-interests-title {
  font: 700 13px/1.4 DM,Arial,sans-serif !important;
  letter-spacing: 0; color: var(--ink,#171717);
  margin: 18px 0 7px !important; padding: 0;
}
#about #raka-interests-title[hidden] { display: none !important; }
#about #raka-interests-title + #interests { margin-top: 0 !important; }
/* Uniform project gallery: 3 columns on desktop, 2 on mobile. */
#projects.raka-wall-ready .filters { display: flex !important; }
#projects.raka-wall-ready .section-head { margin-bottom: clamp(24px,3.4vw,38px); }
#projects.raka-wall-ready .raka-project-nav { display: none !important; }
#projects.raka-wall-ready #project-grid {
  display: grid !important;
  grid-template-columns: repeat(3,minmax(0,1fr)) !important;
  grid-auto-rows: 1fr; grid-auto-flow: row;
  align-items: stretch; justify-items: stretch;
  column-gap: clamp(18px,2.3vw,30px) !important; row-gap: clamp(22px,2.8vw,32px) !important;
  padding: 0 !important; width: 100%; min-width: 0; max-width: 100%;
  overflow: visible !important; scroll-snap-type: none; scroll-padding: 0;
}
#projects.raka-wall-ready #project-grid > .project-card {
  position: relative; isolation: isolate; display: flex; flex-direction: column;
  align-items: stretch; justify-content: flex-start; gap: 0;
  grid-column: auto !important; grid-row: auto !important;
  width: 100% !important; height: 100% !important; min-width: 0; max-width: none !important;
  padding: 0 !important; margin: 0 !important; border: 0 !important;
  border-radius: 0 !important; overflow: visible !important;
  background: transparent !important; color: var(--ink,#171717);
  box-shadow: none !important; text-align: left;
  cursor: pointer; font: inherit; transform: none;
  transition: transform .32s cubic-bezier(.2,.7,.2,1);
}
#projects.raka-wall-ready #project-grid > .project-card[hidden] { display: none !important; }
#projects.raka-wall-ready #project-grid > .project-card::before,
#projects.raka-wall-ready #project-grid > .project-card::after {
  content: none !important; display: none !important;
}

/* Identical art frames; contain preserves the complete original upload. */
#projects.raka-wall-ready #project-grid .project-card > .project-art {
  position: relative; display: grid !important; place-items: center;
  width: 100% !important; height: auto !important;
  min-width: 0 !important; min-height: 0 !important; max-width: none !important; max-height: none !important;
  flex: none; margin: 0 !important; padding: 5px !important;
  aspect-ratio: 4 / 3 !important; border: 1px solid #d7d3c8 !important;
  border-radius: 12px !important; overflow: hidden !important;
  background: #f9f8f3 !important;
  box-shadow: 0 3px 8px #24251c0c, 0 1px 2px #24251c08;
  transition: box-shadow .3s, border-color .3s; box-sizing: border-box;
}
#projects.raka-wall-ready #project-grid .project-card > .project-art > img {
  width: 100% !important; height: 100% !important; min-width: 0 !important;
  max-width: 100% !important; max-height: 100% !important; min-height: 0 !important;
  display: block !important; aspect-ratio: auto !important;
  position: absolute !important; inset: 5px; width: calc(100% - 10px) !important; height: calc(100% - 10px) !important;
  object-fit: contain !important; object-position: center !important;
  background: transparent !important; border: 0 !important;
  border-radius: 7px !important; transform: none !important;
}
#projects.raka-wall-ready #project-grid .project-art > .mini-browser {
  width: 100%; height: 100%; min-height: 0;
  aspect-ratio: auto; border-radius: 7px; overflow: hidden;
}
#projects.raka-wall-ready #project-grid .project-body {
  display: flex !important; flex-direction: column; flex: 1 1 auto;
  align-items: stretch; justify-content: flex-start; gap: 5px;
  position: relative; width: 100%; min-width: 0;
  padding: 11px 2px 0 !important; margin: 0; background: transparent; color: var(--ink,#171717);
}
#projects.raka-wall-ready #project-grid .project-body h3 {
  order: 1; font: 700 clamp(17px,1.7vw,23px)/1.25 Space,DM,Arial,sans-serif !important;
  letter-spacing: -.03em; margin: 0; padding: 0 !important;
  color: var(--ink,#171717); overflow-wrap: anywhere;
}
/* The existing app.js paragraph already contains the admin description.
   Do not replace or invent content: reveal it and keep the preview compact. */
#projects.raka-wall-ready #project-grid > .project-card > .project-body > p {
  order: 2; display: -webkit-box !important; -webkit-box-orient: vertical;
  -webkit-line-clamp: 3; max-height: 4.35em; overflow: hidden;
  width: 100%; min-width: 0; margin: 0 !important; padding: 0 !important;
  color: var(--muted,#62625b);
  font: 400 13px/1.45 DM,Arial,sans-serif !important;
  white-space: normal; overflow-wrap: anywhere; text-align: left;
}
#projects.raka-wall-ready #project-grid > .project-card > .project-body > p:empty,
#projects.raka-wall-ready #project-grid .project-body .stacks { display: none !important; }
/* Hide the category label and arrow visually, but retain original data
   and markup so featured selection and category filters keep working. */
#projects.raka-wall-ready #project-grid > .project-card > .project-body > .project-row {
  display: none !important;
}
@media (hover:hover) and (pointer:fine) {
  #projects.raka-wall-ready #project-grid > .project-card:hover {
    transform: translateY(-4px); z-index: 5; box-shadow: none !important;
  }
  #projects.raka-wall-ready #project-grid > .project-card:hover .project-art {
    box-shadow: 0 9px 24px #24251c18, 0 0 0 1px #a9c139 !important;
    border-color: #9bb538 !important;
  }
}
#projects.raka-wall-ready #project-grid > .project-card:focus-visible {
  outline: 2px solid #819b20; outline-offset: 6px;
}
#projects .raka-wall-disclosure {
  display: flex; justify-content: center; align-items: center;
  gap: 0; margin: 22px 0 0; padding: 0; border: 0;
}
#projects .raka-wall-disclosure[hidden],
#projects .raka-wall-see-all[hidden] { display: none !important; }
@media (max-width: 800px) {
  #projects.raka-wall-ready #project-grid { grid-template-columns: repeat(2,minmax(0,1fr)) !important; column-gap: 16px !important; }
}
@media (max-width: 650px) {
  #projects.raka-wall-ready #project-grid { row-gap: 22px !important; column-gap: 12px !important; }
  #projects.raka-wall-ready #project-grid .project-card > .project-art { aspect-ratio: 1 / 1 !important; padding: 4px !important; border-radius: 10px !important; }
  #projects.raka-wall-ready #project-grid .project-card > .project-art > img { inset: 4px; width: calc(100% - 8px) !important; height: calc(100% - 8px) !important; border-radius: 5px !important; }
  #projects.raka-wall-ready #project-grid .project-body { padding: 8px 1px 0 !important; }
  #projects.raka-wall-ready #project-grid .project-body h3 { font-size: clamp(15px,4.2vw,19px) !important; }
  #projects.raka-wall-ready #project-grid > .project-card > .project-body > p { font-size: 12px !important; }
  #projects .raka-wall-disclosure { margin-top: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  #projects.raka-wall-ready #project-grid > .project-card,
  #projects.raka-wall-ready #project-grid .project-art,
  #projects .raka-wall-see-all { transition: none !important; }
}
/* Education and experience: independent, parallel timelines. */
#journey.raka-journey-dual {
  display: block; min-width: 0;
}
#journey.raka-journey-dual > div:first-child { margin-bottom: clamp(22px, 3vw, 35px); }
#journey.raka-journey-dual > #timeline {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(16px, 3vw, 35px);
  align-items: start; padding: 0; margin: 0; border: 0; width: 100%; min-width: 0;
}
#journey .raka-journey-column {
  min-width: 0; border: 1px solid var(--line, #d7d3c9); border-radius: 21px;
  background: var(--white, #fffdfa); padding: clamp(18px, 2.5vw, 28px);
  box-shadow: 0 3px 0 #dfddd2;
}
#journey .raka-journey-column-title {
  display: flex; align-items: center; gap: 10px; margin: 0 0 21px;
  font-family: Space, DM, Arial, sans-serif; font-size: clamp(23px, 2.5vw, 31px);
  letter-spacing: -.04em; line-height: 1.2; color: var(--ink,#171717);
}
#journey .raka-journey-column-title::before {
  content: none !important; display: none !important;
}
#journey .raka-journey-list {
  border-left: 1px solid var(--ink,#171717); margin-left: 6px; padding-left: 19px;
}
#journey .raka-journey-list > .timeline-item {
  position: relative; display: grid; grid-template-columns: minmax(0, 1fr);
  align-items: start; gap: 9px; padding: 12px 0 17px; min-width: 0;
  border-bottom: 1px solid var(--line,#d7d3c9);
}
#journey .raka-journey-list > .timeline-item:first-child { padding-top: 0; }
#journey .raka-journey-list > .timeline-item:last-child { border: 0; padding-bottom: 0; }
#journey .raka-journey-list > .timeline-item::before {
  content: ""; display: block; box-sizing: border-box; position: absolute;
  width: 11px; height: 11px; left: -25px; top: 21px; 
  border: 1px solid var(--ink,#171717); background: var(--lime,#d5fa33); border-radius: 50%;
}
#journey .raka-journey-list > .timeline-item:first-child::before { top: 8px; }
#journey .raka-journey-list .timeline-item h3 { font-size: clamp(17px, 1.8vw, 22px); line-height: 1.25; margin: 0 0 5px; overflow-wrap: anywhere; }
#journey .raka-journey-list .timeline-item p { font-size: 14px; line-height: 1.5; margin: 0 0 4px; overflow-wrap: anywhere; }
#journey .raka-journey-list .timeline-item .detail { white-space: pre-line; font-size: 14px; line-height: 1.55; }
#journey .raka-journey-list .timeline-meta {
  display: flex; flex-wrap: wrap; flex-direction: row; align-items: center;
  justify-content: flex-start; gap: 6px 10px; font-size: 13px; white-space: normal;
}
#journey .raka-journey-list .timeline-meta .pill { font-size: 11px; }
#journey .raka-journey-empty { color: var(--muted,#62625b); font-size: 14px; margin: 0; }
/* Compact preview: show the first record, clamp its description, and let
   each column open independently. The original timeline nodes are preserved. */
#journey .raka-journey-list > .timeline-item[hidden] { display: none !important; }
#journey .raka-journey-column.raka-journey-compact .raka-journey-list > .timeline-item:first-child {
  border-bottom: 0; padding-bottom: 0;
}
#journey .raka-journey-column.raka-journey-compact .raka-journey-list .detail {
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
  overflow: hidden; max-height: 3.1em;
}
/* Shared minimal disclosure control: identical in projects and journey. */
#journey .raka-journey-toggle,
#projects .raka-wall-see-all {
  display: flex; justify-content: center; align-items: center; gap: 9px;
  width: max-content; max-width: 100%; min-height: 44px;
  padding: 8px 14px; border: 0; border-radius: 12px;
  background: transparent; color: #575e3c; box-shadow: none;
  text-align: center; font: 700 14px/1.3 DM,Arial,sans-serif; cursor: pointer;
  transition: background .2s ease, color .2s ease;
}
#journey .raka-journey-toggle { margin: 19px auto 0; }
/* Project toggle stays plain even when older global button styles remain. */
#projects.raka-wall-ready .raka-wall-see-all:not([hidden]) {
  display: inline-flex !important; justify-content: center !important;
  align-items: center !important; gap: 9px !important;
  background: transparent !important; border: 0 !important;
  border-radius: 0 !important; box-shadow: none !important;
  color: #575e3c !important; text-shadow: none !important;
  font: 700 14px/1.3 DM,Arial,sans-serif !important;
  appearance: none !important; -webkit-appearance: none !important;
  margin: 0 auto !important; padding: 8px 14px !important;
  width: max-content !important; max-width: 100% !important;
  min-height: 44px !important;
  transform: none !important; transition: none !important;
}
#projects.raka-wall-ready .raka-wall-see-all:focus:not(:focus-visible) {
  outline: none !important;
}
#projects.raka-wall-ready .raka-wall-see-all:focus-visible {
  outline: 2px solid #819b20 !important; outline-offset: 3px !important;
}
#projects.raka-wall-ready .raka-wall-see-all::before,
#projects.raka-wall-ready .raka-wall-see-all::after {
  content: none !important; display: none !important;
}
#projects.raka-wall-ready .raka-wall-disclosure {
  justify-content: center !important; border: 0 !important;
  background: transparent !important; box-shadow: none !important;
}
#projects.raka-wall-ready .raka-wall-see-all-icon {
  background: transparent !important; border: 0 !important;
  box-shadow: none !important; padding: 0 !important;
}
@media (hover:hover) {
  #journey .raka-journey-toggle:hover { background: #d6fa3426; color: var(--ink,#171717); }
}
#journey .raka-journey-toggle:focus-visible,
#projects .raka-wall-see-all:focus-visible {
  outline: 2px solid #819b20; outline-offset: 3px;
}
#journey .raka-journey-toggle-icon,
#projects .raka-wall-see-all-icon {
  flex: 0 0 15px; width: 15px; height: 15px; display: grid;
  place-items: center; border: 0; border-radius: 0; background: transparent;
}
#journey .raka-journey-toggle-icon::before,
#projects .raka-wall-see-all-icon::before {
  content: ""; width: 8px; height: 8px; border-right: 1.6px solid currentColor;
  border-bottom: 1.6px solid currentColor; transform: translateY(-2px) rotate(45deg);
  transition: transform .2s ease;
}
#journey .raka-journey-toggle[aria-expanded="true"] .raka-journey-toggle-icon::before,
#projects .raka-wall-see-all[aria-expanded="true"] .raka-wall-see-all-icon::before {
  transform: translateY(2px) rotate(225deg);
}
@media (prefers-reduced-motion: reduce) {
  #journey .raka-journey-toggle, #journey .raka-journey-toggle-icon::before,
  #projects .raka-wall-see-all, #projects .raka-wall-see-all-icon::before { transition: none; }
}

@media (max-width: 650px) {
  #journey.raka-journey-dual > #timeline { grid-template-columns: minmax(0, 1fr); gap: 16px; }
}
`;
    document.head.appendChild(css);
    setupWall();
    setupJourney();
    setupInterestsLabel();
  }

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const directItems = (root, name) => Array.from(root.children).filter(el => el.classList.contains(name));

  function setupInterestsLabel() {
    const about = document.getElementById("about");
    const interests = about?.querySelector("#interests");
    if (!interests || document.getElementById("raka-interests-title")) return;
    const title = make("h3", "raka-interests-title", "Bidang yang saya minati");
    title.id = "raka-interests-title";
    interests.before(title);
    interests.setAttribute("role", "group");
    interests.setAttribute("aria-labelledby", title.id);
    // app.js may populate the chips asynchronously from the admin dashboard.
    const sync = () => { title.hidden = !interests.textContent.trim(); };
    sync();
    if (typeof MutationObserver === "function") {
      new MutationObserver(sync).observe(interests,{childList:true,subtree:true,characterData:true});
    }
  }

  function setupWall() {
    const section = document.getElementById("projects"), grid = document.getElementById("project-grid"),
      filters = document.getElementById("filters");
    if (!section || !grid || !filters || section.classList.contains("raka-wall-ready")) return;

    const controls = make("div", "raka-wall-disclosure");
    controls.hidden = true;
    const more = make("button", "raka-wall-see-all");
    more.type = "button";
    // Inline resets beat legacy !important CSS targeting generic project buttons.
    // Deliberately leave display/outline under CSS for hidden and keyboard focus.
    const flatStyle = {
      "background": "transparent", "border": "0", "border-radius": "0",
      "box-shadow": "none", "color": "#575e3c", "text-shadow": "none",
      "font": "700 14px/1.3 DM,Arial,sans-serif", "padding": "8px 14px",
      "margin": "0 auto", "appearance": "none", "width": "max-content",
      "min-height": "44px", "transform": "none", "transition": "none"
    };
    for (const [property, value] of Object.entries(flatStyle)) {
      more.style.setProperty(property, value, "important");
    }
    more.setAttribute("aria-controls", "project-grid");
    const moreText = make("span", "", "Lihat semua");
    const moreIcon = make("span", "raka-wall-see-all-icon");
    moreIcon.setAttribute("aria-hidden", "true");
    more.append(moreText, moreIcon);
    controls.append(more);
    grid.after(controls);
    let expanded = false, previousFilter = null;
    const previewLimit = 6; // two full mobile columns / three full desktop columns

    // Keep the actual app.js project nodes in the same order, including their
    // images, data-id attributes and existing click-to-detail event delegation.
    function category(card) {
      return card.querySelector(".project-row .pill")?.textContent.trim() || "";
    }
    function featured(cards) {
      const selected = new Set(), categories = new Set();
      // Start with the first two projects (respect the existing dashboard order).
      for (const card of cards.slice(0,2)) { selected.add(card); categories.add(category(card)); }
      // Include at least one representative from different categories if possible.
      for (const card of cards) {
        if(selected.size >= previewLimit) break;
        const key = category(card);
        if(!categories.has(key)){ selected.add(card); categories.add(key); }
      }
      // The invitation is a visually different format; include it when space permits.
      const invitation = cards.find(card => /undangan|invitation/i.test(card.querySelector("h3")?.textContent || ""));
      if(selected.size < previewLimit && invitation) selected.add(invitation);
      for (const card of cards) {
        if(selected.size >= previewLimit) break;
        selected.add(card);
      }
      return selected;
    }

    function refresh() {
      const cards = directItems(grid, "project-card");
      const active = Array.from(filters.querySelectorAll("button[data-category]"))
        .find(button => button.getAttribute("aria-pressed") === "true");
      const filter = active?.dataset.category || "Semua";
      if (previousFilter !== filter) { expanded = false; previousFilter = filter; }
      const collapsible = filter === "Semua" && cards.length > previewLimit;
      const shown = collapsible && !expanded ? featured(cards) : new Set(cards);

      // Remove carousel-specific semantics; the original carousel script can
      // still remain installed, but its controls are hidden by this design.
      grid.classList.remove("raka-project-track");
      grid.removeAttribute("tabindex");
      grid.setAttribute("aria-label", "Galeri Project Wall");
      section.classList.add("raka-wall-ready");
      grid.scrollLeft = 0;
      const layoutClasses = ["raka-wall-wide","raka-wall-first","raka-wall-only","raka-wall-portrait",
        "raka-wall-angle-1","raka-wall-angle-2","raka-wall-angle-3","raka-wall-angle-4"];
      for (const card of cards) {
        card.classList.remove(...layoutClasses);
        // Clean up coordinates used by the previous adaptive wall.
        card.style.removeProperty("--wall-col-start");
        card.style.removeProperty("--wall-col-span");
        card.style.removeProperty("--wall-row");
        card.hidden = !shown.has(card);
      }
      controls.hidden = !collapsible;
      more.hidden = !collapsible;
      more.setAttribute("aria-expanded", String(expanded || !collapsible));
      moreText.textContent = expanded ? "Tampilkan lebih sedikit" : "Lihat semua (" + cards.length + ")";
    }
    more.addEventListener("click", () => {
      expanded = !expanded;
      refresh();
      if(!expanded) {
        const rect = more.getBoundingClientRect();
        if(rect.top < 0 || rect.bottom > window.innerHeight) more.scrollIntoView({block:"nearest",behavior:"auto"});
      }
    });
    if (typeof MutationObserver === "function") {
      const observer = new MutationObserver(refresh);
      observer.observe(grid, {childList: true});
      observer.observe(filters, {childList: true});
    }
    refresh();
  }

  function isEducation(item) {
    const label = item.querySelector(".timeline-meta .pill")?.textContent.trim().toLowerCase() || "";
    if (/pendidikan|education|sarjana|diploma|kuliah|mahasiswa|student|sekolah|siswa|akademik/.test(label)) return true;
    // Explicit work statuses take precedence over organization name.
    if (/magang|intern|full.?time|part.?time|freelance|kerja|kontrak|volunteer/.test(label)) return false;
    const organization = item.querySelector("h3 + p")?.textContent.trim().toLowerCase() || "";
    return /universitas|university|institut|politeknik|sekolah|akademi|college/.test(organization);
  }
  function setupJourney() {
    const section = document.getElementById("journey"), timeline = document.getElementById("timeline");
    if (!section || !timeline) return;
    function split() {
      const items = directItems(timeline, "timeline-item");
      if (!items.length) return;
      const education = [], experience = [];
      for (const item of items) (isEducation(item) ? education : experience).push(item);
      const column = (title, records) => {
        const box = make("section", "raka-journey-column");
        const heading = make("h3", "raka-journey-column-title", title);
        box.append(heading);
        const list = make("div", "raka-journey-list");
        list.id = title === "Pendidikan" ? "raka-education-list" : "raka-experience-list";
        if (records.length) records.forEach(item => list.append(item));
        else list.append(make("p", "raka-journey-empty", "Belum ada data."));
        box.append(list);
        if (!records.length) return box;
        const toggle = make("button", "raka-journey-toggle");
        toggle.type = "button";
        toggle.setAttribute("aria-controls", list.id);
        const label = make("span");
        const icon = make("span", "raka-journey-toggle-icon");
        icon.setAttribute("aria-hidden", "true");
        toggle.append(label, icon);
        box.append(toggle);

        function setExpanded(expanded) {
          box.classList.toggle("raka-journey-compact", !expanded);
          records.forEach((item, index) => { item.hidden = !expanded && index > 0; });
          toggle.setAttribute("aria-expanded", String(expanded));
          label.textContent = expanded ? "Tampilkan lebih sedikit" : "Lihat semua (" + records.length + ")";
          toggle.setAttribute("aria-label", expanded
            ? "Tampilkan lebih sedikit " + title
            : "Lihat semua " + title + " (" + records.length + ")");
        }
        setExpanded(false);
        toggle.addEventListener("click", () => {
          const opening = toggle.getAttribute("aria-expanded") !== "true";
          setExpanded(opening);
          if (opening) return;
          // When a long card collapses, keep the control visible rather than
          // leaving the reader stranded far below the shortened section.
          const rect = toggle.getBoundingClientRect();
          if (rect.top < 0 || rect.bottom > window.innerHeight) {
            toggle.scrollIntoView({block: "nearest", behavior: "auto"});
          }
        });
        return box;
      };
      const educationColumn = column("Pendidikan", education), experienceColumn = column("Pengalaman", experience);
      timeline.replaceChildren(educationColumn, experienceColumn);
      section.classList.add("raka-journey-dual");
    }
    if (typeof MutationObserver === "function") {
      const observer = new MutationObserver(split);
      observer.observe(timeline, {childList: true});
    }
    split();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once: true});
  else init();
})();
