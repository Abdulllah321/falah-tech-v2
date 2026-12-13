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
    motionToggle.setAttribute("aria-label",RM?"Decorative animations are disabled by your system preference":paused?"Resume decorative animations":"Pause decorative animations");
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
    const max=document.documentElement.scrollHeight-window.innerHeight;
    header.classList.toggle("scrolled",y>18);
    if(!RM&&prog)prog.style.transform=`scaleX(${max>0?y/max:0})`;
    ticking=false;
  };
  window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});
  onScroll();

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

  if(FINE&&!RM){
    document.querySelectorAll("[data-magnetic]").forEach(el=>{
      el.addEventListener("mousemove",e=>{
        const r=el.getBoundingClientRect();
        el.style.setProperty("--mx",((e.clientX-r.left-r.width/2)*.13)+"px");
        el.style.setProperty("--my",((e.clientY-r.top-r.height/2)*.17)+"px");
      });
      el.addEventListener("mouseleave",()=>{
        el.style.setProperty("--mx","0px");
        el.style.setProperty("--my","0px");
      });
    });
  }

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
  const activeFilter=document.querySelector(".filter.active");
  if(activeFilter)moveFPill(activeFilter);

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

  document.querySelectorAll(".fitChips button").forEach(btn=>{
    btn.addEventListener("click",()=>{
      document.querySelectorAll(".fitChips button").forEach(b=>{
        const picked=b===btn;
        b.classList.toggle("picked",picked);
        b.setAttribute("aria-pressed",String(picked));
      });
      const sel=document.getElementById("need");
      if(sel){
        const val=btn.dataset.need;
        for(const opt of sel.options){if(opt.value===val){sel.value=val;break;}}
      }
      btn.closest(".contactCopy").nextElementSibling.querySelector("#need").focus();
    });
  });

  const msgEl=document.getElementById("message");
  const countEl=document.getElementById("charCount");
  if(msgEl&&countEl){
    msgEl.addEventListener("input",()=>{
      const n=msgEl.value.length;
      countEl.textContent=n+" / 30 minimum";
      countEl.style.color=n>=30?"var(--tealDark)":"var(--soft)";
    });
  }

  const toastEl=document.getElementById("toast");
  const toastMsg=document.getElementById("toastMsg");
  let toastTimer;
  const showToast=(msg,ok=true)=>{
    if(!toastEl)return;
    toastEl.querySelector("i").style.background=ok?"var(--teal2)":"#f0795a";
    toastMsg.textContent=msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toastEl.classList.remove("show"),4000);
  };

  const form=document.getElementById("projectForm");
  const submitBtn=document.getElementById("submitBtn");
  if(form){
    form.addEventListener("submit",e=>{
      e.preventDefault();
      if(!form.checkValidity()){
        form.reportValidity();
        showToast("Please fill in all required fields.",false);
        return;
      }
      const msg=document.getElementById("message");
      if(msg&&msg.value.trim().length<30){
        showToast("Please add a bit more detail to your project overview.",false);
        msg.focus();
        return;
      }
      submitBtn.classList.add("loading");
      submitBtn.textContent="Sending…";
      const data=new FormData(form);
      const subject=encodeURIComponent("Project enquiry: "+data.get("need"));
      const body=encodeURIComponent(
        "Name: "+data.get("name")+
        "\nCompany: "+(data.get("company")||"Not provided")+
        "\nEmail: "+data.get("email")+
        "\nProject type: "+data.get("need")+
        "\nBudget: "+(data.get("budget")||"Not provided")+
        "\nTimeline: "+(data.get("timeline")||"Not provided")+
        "\n\nProject overview:\n"+data.get("message")
      );
      setTimeout(()=>{
        window.location.href="mailto:hello@falah-tech.com?subject="+subject+"&body="+body;
        submitBtn.classList.remove("loading");
        submitBtn.innerHTML='Send project enquiry <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
        showToast("Your email client is opening. See you soon!");
      },700);
    });
  }

  document.querySelectorAll('a[href="/#home"]').forEach(a=>{
    a.addEventListener("click",e=>{
      if(window.location.pathname!=="/")return;
      e.preventDefault();
      window.scrollTo({top:0,behavior:RM?"auto":"smooth"});
    });
  });
})();
