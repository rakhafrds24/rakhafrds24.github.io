/* RAKA — coordinated hero entrance and gentle scroll reveal.
   Waits for the existing welcome overlay, preserves all portfolio data and transforms. */
(function () {
  "use strict";
  function init(){
    const root=document.querySelector("main");
    if(!root||root.dataset.rakaScrollAnimation==="ready"||
      !window.matchMedia||!("MutationObserver" in window)||!("IntersectionObserver" in window))return;
    root.dataset.rakaScrollAnimation="ready";
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(motion.matches)return;
    const supportsTranslate=!!(window.CSS&&CSS.supports("translate","0px 1px"));
    const supportsScale=!!(window.CSS&&CSS.supports("scale","1 1"));
    const easing="cubic-bezier(.16,1,.3,1)";
    const seen=new WeakSet(),pending=new Set(),running=new Map();
    let started=false,scheduled=false,watchedWelcome=null,welcomeWatcher=null,disabled=false;
    const targets=[
      "#about .raka-gallery", "#about > .polaroid", "#about .about-copy",
      "#journey > div:first-child", "#journey .raka-journey-column", "#timeline .timeline-item",
      "#projects .section-head", "#project-grid .project-card", "#projects .raka-project-nav",
      "#projects .raka-wall-disclosure", "#raka-certificates-section .raka-cert-section-row",
      "#business .skills-section", "#skills-section", "#skills", "#business .section-head",
      "#fun .section-head", "#fun .music-card", "#fun .game-card",
      "#raka-gaming-corner .raka-gaming-intro", "#raka-gaming-corner .raka-gaming-media",
      "#contact .raka-credits", "#contact .contact-card"
    ].join(",");
    function visible(el){
      if(!el||!el.isConnected)return false;
      const r=el.getBoundingClientRect();
      return r.width>0&&r.height>0;
    }
    function inViewport(el){
      if(!visible(el))return false;
      const r=el.getBoundingClientRect();
      return r.bottom>0&&r.top<window.innerHeight&&r.right>0&&r.left<window.innerWidth;
    }
    function reveal(el,delay=0,kind="normal"){
      if(!visible(el)||disabled||motion.matches||typeof el.animate!=="function"||el.contains(document.activeElement))return;
      if(running.has(el))return;
      const from={opacity:.04},to={opacity:1};
      let duration=650;
      if(kind==="name")duration=830;
      if(kind==="stroke"){
        duration=700;
        if(supportsScale){from.scale="0.08 1";to.scale="1 1";}
      }else if(supportsTranslate){
        from.translate=kind==="greeting"?"-15px 0px":kind==="name"?"0px 30px":"0px 20px";
        to.translate="0px 0px";
      }
      try{
        // Individual CSS translate/scale leave pre-existing rotation and transform rules intact.
        const anim=el.animate([from,to],{duration,delay,easing,fill:"backwards"});
        running.set(el,anim);
        const finish=()=>{if(running.get(el)===anim)running.delete(el);};
        anim.onfinish=finish;anim.oncancel=finish;
      }catch(err){/* Animation failure must never hide the page. */}
    }
    function heroEntrance(){
      const home=document.getElementById("home");
      if(!home||!inViewport(home))return;
      const intro=home.querySelector(".raka-intro");
      if(intro){
        const items=[
          [".raka-intro-greeting",30,"greeting"],
          [".raka-intro-title",115,"name"],
          [".raka-intro-stroke",260,"stroke"],
          [".raka-intro-role",325,"normal"],
          [".raka-intro-bio",380,"normal"],
          [".raka-hero-social",420,"normal"],
          [".raka-intro-actions",420,"normal"]
        ];
        for(const [selector,delay,kind] of items){
          const el=intro.querySelector(selector);
          if(visible(el)){seen.add(el);reveal(el,delay,kind);}
        }
      }else{
        const candidates=[
          ["#hero-name",60,"name"],["#hero-role",250,"normal"],
          ["#hero-bio",310,"normal"],[".raka-hero-social",380,"normal"],
          [".hero-content .actions",380,"normal"],[".hero-visual",220,"normal"]
        ];
        for(const [selector,delay,kind] of candidates){
          const el=home.querySelector(selector);
          if(visible(el)){seen.add(el);reveal(el,delay,kind);}
        }
      }
    }
    const observer=new IntersectionObserver(entries=>{
      if(!started||disabled)return;
      let order=0;
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        const el=entry.target;observer.unobserve(el);pending.delete(el);
        if(visible(el))reveal(el,Math.min(order++*70,210));
      }
    },{threshold:0.02,rootMargin:"0px 0px -3% 0px"});
    function scan(initial=false){
      if(disabled||motion.matches)return;
      for(const el of pending){if(!el.isConnected){observer.unobserve(el);pending.delete(el);}}
      const all=Array.from(root.querySelectorAll(targets)).filter(visible);
      const candidates=new Set(all);
      let order=0;
      for(const el of all){
        // Avoid animating nested elements twice, e.g. a timeline card and its children.
        let parent=el.parentElement,nested=false;
        while(parent&&parent!==root){if(candidates.has(parent)){nested=true;break;}parent=parent.parentElement;}
        if(nested||seen.has(el))continue;
        seen.add(el);
        if(inViewport(el)){
          if(initial)reveal(el,Math.min(500+order++*80,780));
          // Don't flash content that's already visible when a filter/re-render changes the DOM.
        }else{pending.add(el);observer.observe(el);}
      }
    }
    function check(){
      if(disabled)return;
      if(started){scan();return;}
      const welcome=document.getElementById("raka-welcome");
      if(welcome&&!welcome.classList.contains("raka-welcome-out")){
        if(welcome!==watchedWelcome){
          welcomeWatcher?.disconnect();watchedWelcome=welcome;
          welcomeWatcher=new MutationObserver(schedule);
          welcomeWatcher.observe(welcome,{attributes:true,attributeFilter:["class"]});
        }
        return;
      }
      welcomeWatcher?.disconnect();watchedWelcome=null;started=true;
      heroEntrance();scan(true);
    }
    function schedule(){
      if(scheduled||disabled)return;scheduled=true;
      requestAnimationFrame(()=>{scheduled=false;check();});
    }
    const changes=new MutationObserver(records=>{
      if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1)))schedule();
    });
    changes.observe(document.body,{childList:true,subtree:true});
    // Preserve keyboard focus and honour reduced-motion preferences even if changed mid-page.
    root.addEventListener("focusin",e=>{
      for(const [el,anim] of running){if(el.contains(e.target)){anim.cancel();running.delete(el);}}
    });
    function stop(){
      if(!motion.matches)return;disabled=true;
      observer.disconnect();changes.disconnect();welcomeWatcher?.disconnect();pending.clear();
      for(const anim of running.values())anim.cancel();running.clear();
    }
    if(motion.addEventListener)motion.addEventListener("change",stop);
    else if(motion.addListener)motion.addListener(stop);
    // Allow the existing deferred scripts (welcome, intro, social, gallery) to initialise first.
    requestAnimationFrame(()=>requestAnimationFrame(check));
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();
