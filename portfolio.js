const projects = [
  {
    id: 1,
    title: "Friday AI — Personal AI Assistant",
    category: "ai",
    status: "Ongoing",
    short: "Personal assistant with Python, Ollama/local LLMs, APIs, and a voice interface.",
    details: "Includes supervised Mac interaction and automation, web-browsing workflows, file analysis, and memory/database-backed context.",
    tags: ["Python", "Ollama", "Local LLMs", "Voice UI", "APIs"]
  },
  {
    id: 2,
    title: "Agricultural Data Accessibility Platform",
    category: "data",
    status: "Telegram prototype • Early testing",
    short: "Simplifies access to agricultural datasets scattered across government portals.",
    details: "Telegram-based prototype making hard-to-find agricultural data easier to query and interpret, with expansion to WhatsApp under exploration.",
    tags: ["Telegram Bot", "Open Data", "WhatsApp (planned)"]
  },
  {
    id: 3,
    title: "Attendance Tracker",
    category: "web",
    status: "In development",
    short: "Web-based attendance tool built with HTML and CSS.",
    details: "Designed for attendance recording, percentage calculation, and planned report generation.",
    tags: ["HTML", "CSS", "Web App"]
  }
];

const buildIdeas = [
  "Add a structured logging module to Friday AI for reviewing supervised Mac actions.",
  "Build an n8n or Flowise workflow that cleans CSV agricultural releases before bot ingestion.",
  "Add exportable CSV/PDF summaries to the Attendance Tracker.",
  "Create a prompt-benchmarking harness in Google Colab for local LLM evaluation."
];

const commands = [
  { label: "Go to Home", action: () => navigateTo("home"), hint: "Page" },
  { label: "Go to Projects", action: () => navigateTo("projects"), hint: "Page" },
  { label: "Go to Skills & Lab", action: () => navigateTo("lab"), hint: "Page" },
  { label: "Go to About", action: () => navigateTo("about"), hint: "Page" },
  { label: "Go to Contact", action: () => navigateTo("contact"), hint: "Page" },
  { label: "Toggle Dark / Light Theme", action: () => toggleTheme(), hint: "Action" }
];

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const navMenu = document.getElementById("navLinks");

function navigateTo(route) {
  pages.forEach((p) => p.classList.toggle("active", p.id === route));
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.route === route));
  navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const routeEl = e.target.closest("[data-route]");
  if (routeEl) {
    navigateTo(routeEl.dataset.route);
  }
});

const themeToggle = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
  try {
    localStorage.setItem("portfolio_theme", theme);
  } catch (_) {}
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
}
themeToggle.addEventListener("click", toggleTheme);

window.addEventListener("DOMContentLoaded", () => {
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio_theme") || "dark";
  } catch (_) {}
  applyTheme(savedTheme);
  navigateTo("home");
  renderProjects("all");
  startTypingEffect();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

function startTypingEffect() {
  const el = document.getElementById("typingOutput");
  const text = "Synapse 1.0 Grand Finale Domain Finalist • KALADHARA 3.0 Top 6 Finalist";
  el.textContent = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, 32);
    }
  }
  type();
}

const projectsGrid = document.getElementById("projectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const projectModal = document.getElementById("projectModal");
const projectModalContent = document.getElementById("projectModalContent");

function renderProjects(filter) {
  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <div class="card project-card" data-id="${p.id}">
        <div>
          <span class="project-category mono">${p.status}</span>
          <h3>${p.title}</h3>
          <p class="muted-note">${p.short}</p>
        </div>
        <ul class="tag-list">
          ${p.tags.map((t) => `<li>${t}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

projectsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  const project = projects.find((p) => p.id === Number(card.dataset.id));
  projectModalContent.innerHTML = `
    <span class="project-category mono">${project.status}</span>
    <h2>${project.title}</h2>
    <p class="muted-note">${project.details}</p>
    <ul class="tag-list">${project.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
  `;
  projectModal.classList.add("open");
});

document.getElementById("closeProjectModal").addEventListener("click", () => {
  projectModal.classList.remove("open");
});

document.getElementById("generateIdea").addEventListener("click", () => {
  const idea = buildIdeas[Math.floor(Math.random() * buildIdeas.length)];
  document.getElementById("ideaBox").textContent = `> ${idea}`;
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const draft = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
    savedAt: new Date().toISOString()
  };
  try {
    const existing = JSON.parse(localStorage.getItem("portfolio_drafts") || "[]");
    existing.push(draft);
    localStorage.setItem("portfolio_drafts", JSON.stringify(existing));
  } catch (_) {}
  document.getElementById("formStatus").textContent = `Saved locally for ${draft.name}.`;
  e.target.reset();
});

document.getElementById("copyContact").addEventListener("click", async () => {
  const text = [
    "Amit Laxman Rai",
    "Pune, India",
    "Phone: +91 8080495898",
    "Email: amitlrai27@gmail.com",
    "LinkedIn: linkedin.com/in/amitr27",
    "GitHub: github.com/amit27-bit"
  ].join("\n");
  const status = document.getElementById("copyStatus");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "Copied contact details to clipboard.";
  } catch (_) {
    status.textContent = "Clipboard blocked in this file view; copy from the card above.";
  }
});

const cmdModal = document.getElementById("cmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

function renderCommands(query = "") {
  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));
  cmdList.innerHTML = filtered
    .map((c, idx) => `<li data-idx="${idx}"><span>${c.label}</span><span class="mono">${c.hint}</span></li>`)
    .join("");

  cmdList.querySelectorAll("li").forEach((li) => {
    li.addEventListener("click", () => {
      filtered[Number(li.dataset.idx)].action();
      cmdModal.classList.remove("open");
    });
  });
}

function openCmdPalette() {
  cmdModal.classList.add("open");
  cmdInput.value = "";
  renderCommands();
  cmdInput.focus();
}

document.getElementById("openCmd").addEventListener("click", openCmdPalette);
cmdInput.addEventListener("input", (e) => renderCommands(e.target.value));

window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openCmdPalette();
  }
  if (e.key === "Escape") {
    cmdModal.classList.remove("open");
    projectModal.classList.remove("open");
  }
});

[cmdModal, projectModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
});