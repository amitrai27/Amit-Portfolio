/* ==========================================
   AMIT RAI — PERSONAL PORTFOLIO
   Vanilla JavaScript
   ========================================== */


// DOM ELEMENTS

const pages = document.querySelectorAll(".page");

const navLinks = document.querySelectorAll(".nav-link");

const navMenu = document.getElementById("navLinks");

const menuToggle = document.getElementById("menuToggle");

const loader = document.getElementById("loader");

const typingText = document.getElementById("typingText");


// PAGE NAVIGATION SYSTEM

function navigateToPage() {

    let currentPage = window.location.hash.substring(1);

    // Default page

    if (!currentPage) {
        currentPage = "home";
    }

    const selectedPage = document.getElementById(currentPage);

    // Validate requested page

    if (!selectedPage || !selectedPage.classList.contains("page")) {

        currentPage = "home";

        window.history.replaceState(null, "", "#home");

    }


    // Hide all pages

    pages.forEach(page => {

        page.classList.remove("active");

    });


    // Show selected page

    document.getElementById(currentPage).classList.add("active");


    // Update navigation

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentPage) {

            link.classList.add("active");

        }

    });


    // Close mobile menu

    navMenu.classList.remove("open");

    menuToggle.classList.remove("open");


    window.scrollTo({ top: 0, behavior: "auto" });

}


// Listen for page changes

window.addEventListener("hashchange", navigateToPage);


// Initial navigation

navigateToPage();


// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

    menuToggle.classList.toggle("open");

});


// CLOSE MENU AFTER CLICKING A LINK

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.classList.remove("open");

    });

});


// LOADING SCREEN

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hidden");

    }, 500);

});


// DYNAMIC YEAR

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// TYPING ANIMATION

const titles = [

    "Artificial Intelligence",

    "Software Development",

    "Intelligent Systems",

    "Technology Innovation",

    "Automation"

];

let titleIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeAnimation() {

    const currentTitle = titles[titleIndex];

    if (!deleting) {

        typingText.textContent =
            currentTitle.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentTitle.length) {

            deleting = true;

            setTimeout(typeAnimation, 1600);

            return;

        }

    } else {

        typingText.textContent =
            currentTitle.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            titleIndex = (titleIndex + 1) % titles.length;

        }

    }

    setTimeout(typeAnimation, deleting ? 45 : 85);

}


// START TYPING ANIMATION

typeAnimation();


// REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(

    ".project-card, .skill-card, .info-card, .timeline-item, .education-card"

);


const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            }

        });

    },

    {

        threshold: 0.12

    }

);


revealElements.forEach(element => {

    element.classList.add("reveal-element");

    revealObserver.observe(element);

});


// ADD REVEAL ANIMATION STYLES

const revealStyles = document.createElement("style");

revealStyles.textContent = `

    .reveal-element {

        opacity: 0;

        transform: translateY(25px);

        transition:

            opacity 0.7s ease,

            transform 0.7s ease;

    }

    .reveal-element.revealed {

        opacity: 1;

        transform: translateY(0);

    }

`;

document.head.appendChild(revealStyles);


// EXTERNAL LINK SECURITY

document.querySelectorAll('a[target="_blank"]').forEach(link => {

    link.setAttribute("rel", "noopener noreferrer");

});


// PREVENT EMPTY LINKS FROM JUMPING TO TOP

document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

    });

});

/* ===== Decade journey system ===== */
(function(){
  const BIRTH_YEAR = 2007;
  const YEAR_DATA = {
    2017:[{tag:"SPORTS / KARATE",title:"🏆 National-Level Karate",text:"National-level Gold in Kata, Bronze in Kumite and two state-level Silver medals."}],
    2022:[{tag:"SPORTS / BASKETBALL",title:"🏀 Basketball Leadership",text:"School basketball team vice-captain. The team reached the interschool quarterfinals."}],
    2023:[{tag:"ACADEMIC",title:"★ Class X — 92.2%",text:"Completed Class X under CBSE with 92.2%."}],
    2026:[
      {tag:"ACADEMIC",title:"📚 Class XII",text:"Completed Class XII under the Maharashtra State Board."},
      {tag:"UNIVERSITY",title:"🎓 University Begins",text:"Started B.Tech CSE (AI) at Vedam School of Technology, ADYPU Pune. Expected graduation May 2030. Merit-based scholarship recipient."},
      {tag:"HACKATHON",title:"🚀 Synapse 1.0",text:"Grand Finale Domain Finalist — two-person team, AI-for-automotive computer vision for driver-state assessment."},
      {tag:"COMPETITION",title:"🏅 KALADHARA 3.0",text:"Top 6 Overall Finalist — AI/data-science quiz with prompt-engineering rounds."},
      {tag:"PROJECT",title:"🤖 Building Friday AI",text:"Personal AI assistant with Python, Ollama/local LLMs, APIs, voice and supervised computer automation."},
      {tag:"OPEN SOURCE",title:"🌐 GSoC 2027 Journey",text:"Contributing to Sugar Labs, CircuitVerse and OpenVINO; joined Zulip, FOSSASIA and AOSSIE communities."},
      {tag:"COMPETITION",title:"📊 Kaggle Soccer Hackathon",text:"Submitted a 50-feature raw-aggregate entry to the Soccer Feature Design Hackathon (214 teams)."}
    ]
  };
  // Invisible clock: a new decade circle appears automatically when a new decade of life starts.
  function decadeCount(){ return Math.floor((new Date().getFullYear() - BIRTH_YEAR) / 10) + 1; }
  let currentDecade = decadeCount();
  const selector = document.getElementById("decadeSelector");
  const label = document.getElementById("decadeLabel");
  const map = document.getElementById("questMap");
  if(!selector || !map) return;
  function render(){
    selector.innerHTML = "";
    for(let d=1; d<=decadeCount(); d++){
      const b=document.createElement("button");
      b.className="decade-circle"+(d===currentDecade?" active":"");
      b.textContent=d; b.title="Decade "+d;
      b.onclick=()=>{ currentDecade=d; render(); };
      selector.appendChild(b);
    }
    const start = BIRTH_YEAR + (currentDecade-1)*10;
    label.textContent = "DECADE " + currentDecade + " · " + start + " — " + (start+9);
    // Invisible clock drives path progress: fraction of this decade already lived.
    const nowDate = new Date();
    const decadeStart = new Date(start,0,1), decadeEnd = new Date(start+10,0,1);
    let progress = (nowDate - decadeStart) / (decadeEnd - decadeStart);
    progress = Math.max(0, Math.min(1, progress));
    const routeD = "M300 40 C480 130 480 210 300 280 C120 350 120 450 300 520 C480 590 480 680 300 750 C120 820 120 910 300 980 C480 1050 480 1140 300 1210 C120 1280 120 1370 300 1440 C480 1510 480 1600 300 1680 C200 1730 250 1770 300 1790";
    let html = '<svg class="quest-route" viewBox="0 0 600 1800" preserveAspectRatio="none">'
      + '<defs><linearGradient id="routeGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6ea8ff"/><stop offset="100%" stop-color="#b388ff"/></linearGradient></defs>'
      + '<path d="'+routeD+'"/>'
      + '<path class="route-progress" id="routeProgress" d="'+routeD+'" data-progress="'+progress.toFixed(4)+'"/>'
      + '</svg>';
    for(let i=0;i<10;i++){
      const y=start+i, items=YEAR_DATA[y]||[], side=i%2?"quest-right":"quest-left", now=y===new Date().getFullYear();
      html += '<div class="quest-row '+side+'"><div class="quest-node-wrapper">'
        + (now?'<span class="quest-label current-label">YOU ARE HERE</span>':'')
        + '<button class="quest-node year-node'+(items.length?" unlocked":"")+(now?" current-node":"")+'" data-year="'+y+'">'+y
        + (items.length?'<span class="year-badge">'+items.length+'</span>':'')
        + '</button><span class="node-caption">'+(items.length?items.length+" MILESTONE"+(items.length>1?"S":""):"LOCKED")+'</span></div></div>';
    }
    map.innerHTML = html;
    const rp = document.getElementById("routeProgress");
    if(rp){ const len = rp.getTotalLength(); const p = parseFloat(rp.dataset.progress);
      // keep original dashed design (5 17), coloured only up to progress:
      // build dash pattern that stops after progress by appending a huge gap
      const unit = 22; let pattern = ""; let covered = 0; const limit = len * p;
      while(covered + unit <= limit){ pattern += "5 17 "; covered += unit; }
      const rem = limit - covered;
      if(rem > 0){ const dash = Math.min(5, rem); pattern += dash + " " + (len) + " "; }
      else { pattern += "0 " + len + " "; }
      rp.style.strokeDasharray = pattern.trim(); rp.style.strokeDashoffset = "0"; }
    map.querySelectorAll(".year-node").forEach(n=>n.onclick=()=>openYear(+n.dataset.year));
  }
  const overlay=document.getElementById("yearOverlay");
  function openYear(y){
    const items=YEAR_DATA[y]||[];
    document.getElementById("yearKicker").textContent="CHAPTER · "+y;
    document.getElementById("yearTitle").textContent=y+" Milestones";
    document.getElementById("yearCards").innerHTML = items.length
      ? items.map(a=>'<div class="year-card"><div class="tag">'+a.tag+'</div><h3>'+a.title+'</h3><p>'+a.text+'</p></div>').join("")
      : '<div class="year-empty">🔒 No milestones recorded for '+y+' yet.<br>This chapter is waiting to be written.</div>';
    overlay.classList.add("open");
  }
  document.getElementById("yearClose").onclick=()=>overlay.classList.remove("open");
  overlay.onclick=e=>{ if(e.target===overlay) overlay.classList.remove("open"); };
  render();
})();

/* Preview-safe navigation: direct click handling + loader fallback */
(function(){
  function show(id){
    document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));
    document.querySelectorAll(".nav-link").forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+id));
    const m=document.getElementById("navLinks"); if(m)m.classList.remove("open");
    window.scrollTo({top:0,behavior:"auto"});
    if(id==="journeys"){
      setTimeout(()=>{
        const cur=document.querySelector('#questMap .year-node[data-year="'+new Date().getFullYear()+'"]');
        if(!cur) return;
        const startY=window.scrollY;
        const targetY=cur.getBoundingClientRect().top+window.scrollY-(window.innerHeight/2)+(cur.offsetHeight/2);
        const dist=targetY-startY, dur=1800, t0=performance.now();
        function easeInOutCubic(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
        function step(now){const t=Math.min(1,(now-t0)/dur);window.scrollTo(0,startY+dist*easeInOutCubic(t));if(t<1)requestAnimationFrame(step);}
        requestAnimationFrame(step);
      },1000);
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    const id=a.getAttribute("href").slice(1);
    const target=document.getElementById(id);
    if(target && target.classList.contains("page")){
      a.addEventListener("click",e=>{ e.preventDefault(); show(id); try{history.replaceState(null,"","#"+id);}catch(_){} });
    }
  });
  setTimeout(()=>{ const l=document.getElementById("loader"); if(l)l.classList.add("hidden"); },700);
})();
