/* ==========================================
   AMIT RAI — PERSONAL PORTFOLIO
   Vanilla JavaScript
   ========================================== */

const pages = [...document.querySelectorAll(".page")];
const pageIds = new Set(pages.map((page) => page.id));
const navLinks = [...document.querySelectorAll(".nav-link")];
const navMenu = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const loader = document.getElementById("loader");
const typingText = document.getElementById("typingText");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let activePage = "home";
let journeyScrollTimer = null;
let journeyAnimationFrame = null;
let typingTimer = null;

function setMenuOpen(open) {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
    );
}

function cancelJourneyScroll() {
    if (journeyScrollTimer !== null) {
        window.clearTimeout(journeyScrollTimer);
        journeyScrollTimer = null;
    }
    if (journeyAnimationFrame !== null) {
        window.cancelAnimationFrame(journeyAnimationFrame);
        journeyAnimationFrame = null;
    }
}

function scheduleJourneyScroll() {
    cancelJourneyScroll();

    // Respect reduced-motion settings: do not move the page automatically.
    if (reducedMotion.matches) return;

    journeyScrollTimer = window.setTimeout(() => {
        journeyScrollTimer = null;
        if (activePage !== "journeys") return;

        const currentYearNode = document.querySelector(
            `#questMap .year-node[data-year="${new Date().getFullYear()}"]`
        );
        if (!currentYearNode) return;

        const startY = window.scrollY;
        const targetY =
            currentYearNode.getBoundingClientRect().top +
            window.scrollY -
            window.innerHeight / 2 +
            currentYearNode.offsetHeight / 2;
        const distance = targetY - startY;
        const duration = 1800;
        const startedAt = performance.now();

        const easeInOutCubic = (t) =>
            t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const step = (now) => {
            if (activePage !== "journeys") {
                journeyAnimationFrame = null;
                return;
            }
            const progress = Math.min(1, (now - startedAt) / duration);
            window.scrollTo(0, startY + distance * easeInOutCubic(progress));
            if (progress < 1) {
                journeyAnimationFrame = window.requestAnimationFrame(step);
            } else {
                journeyAnimationFrame = null;
            }
        };

        journeyAnimationFrame = window.requestAnimationFrame(step);
    }, 1000);
}

function showPage(pageId, options = {}) {
    const { pushHistory = false, scrollJourney = true } = options;
    const nextPage = pageIds.has(pageId) ? pageId : "home";
    activePage = nextPage;

    if (nextPage !== "journeys") cancelJourneyScroll();

    pages.forEach((page) => {
        const isActive = page.id === nextPage;
        page.classList.toggle("active", isActive);
        page.hidden = !isActive;
    });

    navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${nextPage}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });

    if (pushHistory && window.location.hash !== `#${nextPage}`) {
        try {
            window.history.pushState({ page: nextPage }, "", `#${nextPage}`);
        } catch (_) {
            // Some embedded file previews restrict History API access.
            // The visible page has already changed, so navigation still works.
        }
    }

    if (nextPage === "home") {
        startTypingAnimation();
    } else {
        stopTypingAnimation();
    }

    if (nextPage === "journeys" && scrollJourney) {
        scheduleJourneyScroll();
    }
}

function pageFromHash() {
    return window.location.hash.replace(/^#/, "") || "home";
}

// One navigation path for clicks, direct #journeys links, Back and Forward.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const pageId = link.getAttribute("href").slice(1);
    if (!pageIds.has(pageId)) return;

    link.addEventListener("click", (event) => {
        event.preventDefault();
        showPage(pageId, { pushHistory: true });
        if (link.classList.contains("skip-link")) {
            document.getElementById(pageId)?.focus({ preventScroll: true });
        }
    });
});

window.addEventListener("hashchange", () => {
    showPage(pageFromHash());
});

window.addEventListener("popstate", () => {
    showPage(pageFromHash());
});

// If the visitor takes control, stop the delayed Journeys auto-scroll.
["wheel", "touchstart"].forEach((eventName) => {
    window.addEventListener(eventName, cancelJourneyScroll, { passive: true });
});
window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        cancelJourneyScroll();
    }
    if (event.key === "Escape" && navMenu?.classList.contains("open")) {
        setMenuOpen(false);
        menuToggle?.focus({ preventScroll: true });
    }
});

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        setMenuOpen(!navMenu.classList.contains("open"));
    });
}

// Loader: hide on load, with a fallback for embedded previews.
function hideLoader() {
    if (loader) loader.classList.add("hidden");
}
window.addEventListener("load", () => window.setTimeout(hideLoader, 350));
window.setTimeout(hideLoader, 900);

const currentYearElement = document.getElementById("currentYear");
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// Keep the Home programming count synchronised with the About section.
const programmingCount = document.getElementById("programmingCount");
if (programmingCount) {
    const count = document.querySelectorAll('[data-programming="true"]').length;
    programmingCount.textContent = String(count).padStart(2, "0");
}

// Typing animation, paused outside Home and disabled for reduced motion.
const titles = [
    "Artificial Intelligence",
    "Software Development",
    "Intelligent Systems",
    "Technology Innovation",
    "Automation"
];
let titleIndex = 0;
let characterIndex = titles[0].length;
let deleting = true;

function stopTypingAnimation() {
    if (typingTimer !== null) {
        window.clearTimeout(typingTimer);
        typingTimer = null;
    }
}

function typeAnimation() {
    if (!typingText || activePage !== "home" || document.hidden || reducedMotion.matches) {
        typingTimer = null;
        return;
    }

    const currentTitle = titles[titleIndex];

    if (!deleting) {
        characterIndex += 1;
        typingText.textContent = currentTitle.substring(0, characterIndex);
        if (characterIndex === currentTitle.length) {
            deleting = true;
            typingTimer = window.setTimeout(typeAnimation, 1600);
            return;
        }
    } else {
        characterIndex -= 1;
        typingText.textContent = currentTitle.substring(0, characterIndex);
        if (characterIndex === 0) {
            deleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
        }
    }

    typingTimer = window.setTimeout(typeAnimation, deleting ? 45 : 85);
}

function startTypingAnimation() {
    if (!typingText) return;
    stopTypingAnimation();
    if (reducedMotion.matches) {
        typingText.textContent = titles[0];
        return;
    }
    typingTimer = window.setTimeout(typeAnimation, 900);
}

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopTypingAnimation();
    } else if (activePage === "home") {
        startTypingAnimation();
    }
});

reducedMotion.addEventListener?.("change", () => {
    if (reducedMotion.matches) {
        cancelJourneyScroll();
        stopTypingAnimation();
        if (typingText) typingText.textContent = titles[0];
    } else if (activePage === "home") {
        startTypingAnimation();
    }
});

// Reveal animations only when motion is acceptable.
const revealElements = document.querySelectorAll(
    ".project-card, .skill-card, .info-card, .timeline-item, .education-card, .open-source-card"
);

if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("revealed"));
} else {
    const revealStyles = document.createElement("style");
    revealStyles.textContent = `
        .reveal-element {
            opacity: 0;
            transform: translateY(25px);
            transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-element.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(revealStyles);

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal-element");
        revealObserver.observe(element);
    });
}

// Keep planned-coursework expand/collapse labels accurate.
document.querySelectorAll("details.coursework-planned").forEach((details) => {
    const status = details.querySelector(".coursework-status");
    const updateStatus = () => {
        if (status) status.textContent = details.open ? "PLANNED · COLLAPSE" : "PLANNED · EXPAND";
    };
    details.addEventListener("toggle", updateStatus);
    updateStatus();
});

// External-link safety.
document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
});

/* ===== Decade journey system ===== */
(function initJourney() {
    const BIRTH_YEAR = 2007;
    const YEAR_DATA = {
        2017: [{ tag: "SPORTS / KARATE", title: "🏆 National-Level Karate", text: "National-level Gold in Kata, Bronze in Kumite and two state-level Silver medals." }],
        2022: [{ tag: "SPORTS / BASKETBALL", title: "🏀 Basketball Leadership", text: "School basketball team vice-captain. The team reached the interschool quarterfinals." }],
        2023: [{ tag: "ACADEMIC", title: "★ Class X — 92.2%", text: "Completed Class X under CBSE with 92.2%." }],
        2026: [
            { tag: "ACADEMIC", title: "📚 Class XII", text: "Completed Class XII under the Maharashtra State Board." },
            { tag: "UNIVERSITY", title: "🎓 University Begins", text: "Started B.Tech CSE (AI) at Vedam School of Technology, ADYPU Pune. Expected graduation May 2030. Merit-based scholarship recipient." },
            { tag: "HACKATHON", title: "🚀 Synapse 1.0", text: "Grand Finale Domain Finalist — two-person team, AI-for-automotive computer vision for driver-state assessment." },
            { tag: "COMPETITION", title: "🏅 KALADHARA 3.0", text: "Top 6 Overall Finalist — AI/data-science quiz with prompt-engineering rounds." },
            { tag: "PROJECT", title: "🤖 Building Friday AI", text: "Personal AI assistant with Python, Ollama/local LLMs, APIs, voice and supervised computer automation." },
            { tag: "OPEN SOURCE", title: "🌐 Open-Source Journey", text: "Exploring Sugar Labs, CircuitVerse and OpenVINO, and joined Zulip, FOSSASIA and AOSSIE communities." },
            { tag: "COMPETITION", title: "📊 Kaggle Soccer Hackathon", text: "Submitted a 50-feature raw-aggregate entry to the Soccer Feature Design Hackathon (214 teams)." }
        ]
    };

    const selector = document.getElementById("decadeSelector");
    const label = document.getElementById("decadeLabel");
    const map = document.getElementById("questMap");
    const overlay = document.getElementById("yearOverlay");
    const closeButton = document.getElementById("yearClose");
    if (!selector || !label || !map || !overlay || !closeButton) return;

    // Invisible clock: a new decade circle appears automatically when a new decade starts.
    const decadeCount = () =>
        Math.floor((new Date().getFullYear() - BIRTH_YEAR) / 10) + 1;

    let currentDecade = decadeCount();
    let lastFocusedElement = null;

    function render() {
        selector.innerHTML = "";

        for (let decade = 1; decade <= decadeCount(); decade += 1) {
            const startYear = BIRTH_YEAR + (decade - 1) * 10;
            const button = document.createElement("button");
            button.type = "button";
            button.className = "decade-circle" + (decade === currentDecade ? " active" : "");
            button.textContent = decade;
            button.title = `Decade ${decade}: ${startYear}–${startYear + 9}`;
            button.setAttribute(
                "aria-label",
                `Show decade ${decade}, ${startYear} to ${startYear + 9}`
            );
            button.setAttribute("aria-pressed", String(decade === currentDecade));
            button.addEventListener("click", () => {
                currentDecade = decade;
                render();
                selector
                    .querySelector(`[aria-label^="Show decade ${decade},"]`)
                    ?.focus({ preventScroll: true });
            });
            selector.appendChild(button);
        }

        const start = BIRTH_YEAR + (currentDecade - 1) * 10;
        label.textContent = `DECADE ${currentDecade} · ${start} — ${start + 9}`;

        const nowDate = new Date();
        const decadeStart = new Date(start, 0, 1);
        const decadeEnd = new Date(start + 10, 0, 1);
        let progress = (nowDate - decadeStart) / (decadeEnd - decadeStart);
        progress = Math.max(0, Math.min(1, progress));

        const routeD = "M300 40 C480 130 480 210 300 280 C120 350 120 450 300 520 C480 590 480 680 300 750 C120 820 120 910 300 980 C480 1050 480 1140 300 1210 C120 1280 120 1370 300 1440 C480 1510 480 1600 300 1680 C200 1730 250 1770 300 1790";
        let html =
            '<svg class="quest-route" viewBox="0 0 600 1800" preserveAspectRatio="none" aria-hidden="true">' +
            '<defs><linearGradient id="routeGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6ea8ff"/><stop offset="100%" stop-color="#b388ff"/></linearGradient></defs>' +
            `<path d="${routeD}"/>` +
            `<path class="route-progress" id="routeProgress" d="${routeD}" data-progress="${progress.toFixed(4)}"/>` +
            "</svg>";

        for (let i = 0; i < 10; i += 1) {
            const year = start + i;
            const items = YEAR_DATA[year] || [];
            const side = i % 2 ? "quest-right" : "quest-left";
            const isCurrentYear = year === nowDate.getFullYear();
            const milestoneLabel = items.length
                ? `${items.length} milestone${items.length > 1 ? "s" : ""}`
                : "no milestones recorded yet";

            html +=
                `<div class="quest-row ${side}"><div class="quest-node-wrapper">` +
                (isCurrentYear ? '<span class="quest-label current-label">YOU ARE HERE</span>' : "") +
                `<button type="button" class="quest-node year-node${items.length ? " unlocked" : ""}${isCurrentYear ? " current-node" : ""}" data-year="${year}" aria-haspopup="dialog" aria-label="Open ${year} milestones, ${milestoneLabel}">` +
                `${year}` +
                (items.length ? `<span class="year-badge" aria-hidden="true">${items.length}</span>` : "") +
                "</button>" +
                `<span class="node-caption">${items.length ? `${items.length} MILESTONE${items.length > 1 ? "S" : ""}` : "LOCKED"}</span>` +
                "</div></div>";
        }

        map.innerHTML = html;

        const routeProgress = document.getElementById("routeProgress");
        if (routeProgress) {
            const length = routeProgress.getTotalLength();
            const limit = length * Number.parseFloat(routeProgress.dataset.progress);
            const unit = 22;
            let pattern = "";
            let covered = 0;

            while (covered + unit <= limit) {
                pattern += "5 17 ";
                covered += unit;
            }

            const remainder = limit - covered;
            if (remainder > 0) {
                pattern += `${Math.min(5, remainder)} ${length} `;
            } else {
                pattern += `0 ${length} `;
            }

            routeProgress.style.strokeDasharray = pattern.trim();
            routeProgress.style.strokeDashoffset = "0";
        }

        map.querySelectorAll(".year-node").forEach((node) => {
            node.addEventListener("click", () => openYear(Number(node.dataset.year), node));
        });
    }

    function openYear(year, trigger) {
        const items = YEAR_DATA[year] || [];
        lastFocusedElement = trigger || document.activeElement;

        document.getElementById("yearKicker").textContent = `CHAPTER · ${year}`;
        document.getElementById("yearTitle").textContent = `${year} Milestones`;
        document.getElementById("yearCards").innerHTML = items.length
            ? items
                  .map(
                      (item) =>
                          `<div class="year-card"><div class="tag">${item.tag}</div><h3>${item.title}</h3><p>${item.text}</p></div>`
                  )
                  .join("")
            : `<div class="year-empty">🔒 No milestones recorded for ${year} yet.<br>This chapter is waiting to be written.</div>`;

        overlay.hidden = false;
        overlay.classList.add("open");
        document.body.classList.add("overlay-open");
        closeButton.focus();
    }

    function closeYear() {
        overlay.classList.remove("open");
        overlay.hidden = true;
        document.body.classList.remove("overlay-open");
        if (lastFocusedElement instanceof HTMLElement) {
            lastFocusedElement.focus({ preventScroll: true });
        }
    }

    closeButton.addEventListener("click", closeYear);
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) closeYear();
    });

    overlay.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            closeYear();
            return;
        }

        if (event.key !== "Tab") return;

        const focusable = [
            ...overlay.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            )
        ].filter((element) => !element.disabled && element.getClientRects().length > 0);

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });

    render();
})();

// Initial route, including a direct link to #journeys.
showPage(pageFromHash());
