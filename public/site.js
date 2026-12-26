(function(){
  document.documentElement.classList.add("js");
  const motionPreference=window.matchMedia("(prefers-reduced-motion:reduce)");
  let RM=motionPreference.matches;
  const FINE=window.matchMedia("(pointer:fine)").matches;
  const motionToggle=document.getElementById("motionToggle");
  let userPaused=false;
  const syncMotionToggle=()=>{
    if(!motionToggle)return;
    const paused=RM||userPaused;
    document.body.classList.toggle("motion-paused",paused);
    motionToggle.disabled=RM;
    motionToggle.setAttribute("aria-pressed",String(paused));
    motionToggle.removeAttribute("aria-label");
    motionToggle.title=RM?"Decorative animations are disabled by your system preference":paused?"Resume decorative animations":"Pause decorative animations";
    motionToggle.textContent=RM?"Motion reduced":paused?"Resume motion":"Pause motion";
  };
  if(motionToggle){
    syncMotionToggle();
    motionToggle.addEventListener("click",()=>{
      userPaused=!userPaused;
      syncMotionToggle();
    });
    motionPreference.addEventListener("change",event=>{
      RM=event.matches;
      syncMotionToggle();
    });
  }

  const clockEl=document.getElementById("localTime");
  if(clockEl){
    const tick=()=>{const n=new Date();clockEl.textContent=n.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})+", "+Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g," ")};
    tick();setInterval(tick,30000);
  }

  const yr=document.getElementById("year");
  if(yr)yr.textContent=new Date().getFullYear();

  const header=document.getElementById("siteHeader");
  const prog=document.getElementById("scrollProgress");
  let ticking=false;
  const onScroll=()=>{
    const y=window.scrollY;
    header.classList.toggle("scrolled",y>18);
    if(!RM&&prog){
      if(y<=0){prog.style.transform="scaleX(0)";}
      else{
        const max=document.documentElement.scrollHeight-window.innerHeight;
        prog.style.transform=`scaleX(${max>0?y/max:0})`;
      }
    }
    ticking=false;
  };
  window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});
  if(window.scrollY>0)onScroll();

  const menuBtn=document.getElementById("menuButton");
  const navLinks=document.getElementById("navLinks");
  const setMenuOpen=open=>{
    navLinks.classList.toggle("open",open);
    document.body.classList.toggle("menu-open",open);
    menuBtn.setAttribute("aria-expanded",String(open));
    menuBtn.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  };
  menuBtn.addEventListener("click",()=>{
    setMenuOpen(!navLinks.classList.contains("open"));
  });
  navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    setMenuOpen(false);
  }));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&navLinks.classList.contains("open")){
      setMenuOpen(false);
      menuBtn.focus();
    }
  });
  window.addEventListener("resize",()=>{
    if(window.innerWidth>760)setMenuOpen(false);
  });

  const pill=document.getElementById("navPill");
  const navLinkEls=[...document.querySelectorAll(".navLink:not(.navCta)")];
  const movePill=el=>{
    if(!pill||!el)return;
    const p=navLinks.getBoundingClientRect();
    const r=el.getBoundingClientRect();
    pill.style.left=(r.left-p.left)+"px";
    pill.style.width=r.width+"px";
    pill.style.opacity="1";
  };
  navLinkEls.forEach(a=>a.addEventListener("mouseenter",()=>movePill(a)));
  navLinks.addEventListener("mouseleave",()=>{if(pill)pill.style.opacity="0"});

  const sections=[...document.querySelectorAll("main section[id]")];
  const sectionObs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        navLinkEls.forEach(a=>{
          const target=new URL(a.href,window.location.href);
          const active=target.pathname===window.location.pathname&&target.hash==="#"+e.target.id;
          a.classList.toggle("active",active);
          if(active)a.setAttribute("aria-current","location");
          else a.removeAttribute("aria-current");
        });
      }
    });
  },{rootMargin:"-30% 0px -60%"});
  sections.forEach(s=>sectionObs.observe(s));

  const revObs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add("visible");revObs.unobserve(e.target);}
    });
  },{threshold:.08,rootMargin:"0px 0px -30px"});
  document.querySelectorAll(".reveal").forEach(el=>revObs.observe(el));

  const fc=document.querySelector(".founderCard");
  if(fc){
    const fcObs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");fcObs.unobserve(e.target);}});
    },{threshold:.25});
    fcObs.observe(fc);
  }

  const stepsEl=document.getElementById("stepsSection");
  if(stepsEl){
    const stObs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");stObs.unobserve(e.target);}});
    },{threshold:.2});
    stObs.observe(stepsEl);
  }

  const cardObs=new IntersectionObserver(entries=>{
    entries.forEach(e=>e.target.classList.toggle("inView",e.isIntersecting));
  },{threshold:.05});
  document.querySelectorAll(".card").forEach(c=>cardObs.observe(c));

  const stage=document.getElementById("heroStage");
  if(stage&&FINE&&!RM){
    stage.addEventListener("mousemove",e=>{
      const r=stage.getBoundingClientRect();
      const x=((e.clientX-r.left)/r.width-.5)*22;
      const y=((e.clientY-r.top)/r.height-.5)*14;
      stage.style.setProperty("--stageX",x+"px");
      stage.style.setProperty("--stageY",y+"px");
      stage.style.setProperty("--px",(e.clientX-r.left)+"px");
      stage.style.setProperty("--py",(e.clientY-r.top)+"px");
    });
    stage.addEventListener("mouseleave",()=>{
      stage.style.setProperty("--stageX","0px");
      stage.style.setProperty("--stageY","0px");
    });
  }

  const countEls=[...document.querySelectorAll("[data-count]")];
  if(!RM&&countEls.length){
    const countObs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting)return;
        const el=e.target,target=+el.dataset.count,dur=900;
        const start=performance.now();
        const step=now=>{
          const p=Math.min((now-start)/dur,1);
          el.textContent=Math.round(p*target);
          if(p<1)requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        countObs.unobserve(el);
      });
    },{threshold:.5});
    countEls.forEach(el=>countObs.observe(el));
  }

  if(FINE&&!RM){
    document.querySelectorAll("[data-spotlight]").forEach(el=>{
      el.addEventListener("mousemove",e=>{
        const r=el.getBoundingClientRect();
        el.style.setProperty("--sx",(e.clientX-r.left)+"px");
        el.style.setProperty("--sy",(e.clientY-r.top)+"px");
      });
    });
  }

  if(FINE&&!RM){
    document.querySelectorAll(".card").forEach(card=>{
      card.addEventListener("mousemove",e=>{
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5;
        const y=(e.clientY-r.top)/r.height-.5;
        card.style.setProperty("--rx",(-y*6)+"deg");
        card.style.setProperty("--ry",(x*7)+"deg");
        card.style.setProperty("--spotX",(e.clientX-r.left)+"px");
        card.style.setProperty("--spotY",(e.clientY-r.top)+"px");
      });
      card.addEventListener("mouseleave",()=>{
        card.style.setProperty("--rx","0deg");
        card.style.setProperty("--ry","0deg");
        card.style.setProperty("--lift","0px");
      });
    });
  }

  // Magnetic button offset removed for crisp, anchored button interactions.

  const filterPill=document.getElementById("filterPill");
  const filterBtns=[...document.querySelectorAll(".filter")];
  const cards=[...document.querySelectorAll(".card")];
  const moveFPill=btn=>{
    if(!filterPill||window.innerWidth<760)return;
    const p=document.getElementById("filters").getBoundingClientRect();
    const r=btn.getBoundingClientRect();
    filterPill.style.left=(r.left-p.left)+"px";
    filterPill.style.width=r.width+"px";
    filterPill.style.top=(r.top-p.top)+"px";
    filterPill.style.height=r.height+"px";
  };
  const filtersWrap=document.getElementById("filters");
  const activeFilter=document.querySelector(".filter.active");
  if(filtersWrap&&activeFilter){
    const fpObs=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){
        moveFPill(activeFilter);
        fpObs.disconnect();
      }
    },{rootMargin:"200px 0px"});
    fpObs.observe(filtersWrap);
  }

  filterBtns.forEach(btn=>{
    btn.addEventListener("click",()=>{
      filterBtns.forEach(b=>{
        const active=b===btn;
        b.classList.toggle("active",active);
        b.setAttribute("aria-pressed",String(active));
      });
      moveFPill(btn);
      const f=btn.dataset.filter;
      cards.forEach((card,i)=>{
        const show=f==="all"||card.dataset.category===f;
        card.classList.toggle("hidden",!show);
        card.classList.remove("filterIn");
        if(show){
          const delay=i*.03;
          setTimeout(()=>{card.classList.add("filterIn");card.style.animationDelay=Math.min(delay,.24)+"s";},10);
        }
      });
    });
  });

  document.querySelectorAll('a[href="/#home"]').forEach(a=>{
    a.addEventListener("click",e=>{
      if(window.location.pathname!=="/")return;
      e.preventDefault();
      window.scrollTo({top:0,behavior:RM?"auto":"smooth"});
    });
  });
})();
