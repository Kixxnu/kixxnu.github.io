/* ==========================================================
   Engineering Portfolio — script.js

   >>> EDIT YOUR CONTENT IN THE CONFIG BLOCK BELOW <<<
   Everything personal (name, skills, projects, achievements,
   education, learning topics, contact links) lives here.
   ========================================================== */
const CONFIG = {
  // Shown in the navbar and footer. Replace with your real name.
  name: "Kisanu Pal",

  /* ---------- SKILLS ----------
     level: 0–100 (the bar). label: the text shown beside it.
     Keep these honest. Change the numbers as you improve. */
  
  skills: [
  {
    category: "Programming",
    icon: "code",
    items: [
      { name: "Python", label: "Beginner", level: 30 },
      { name: "C++", label: "Learning", level: 25 }
    ]
  },
  {
    category: "Hardware & Electronics",
    icon: "chip",
    items: [
      { name: "ESP32", label: "Hands-on", level: 40 },
      { name: "ESP-12F", label: "Exploring", level: 30 },
      { name: "MPU6050", label: "Exploring", level: 25 },
      { name: "LM35 Sensor", label: "Exploring", level: 25 },
      { name: "Basic Circuit Analysis", label: "Learning", level: 30 }
    ]
  },
  {
    category: "Development Tools",
    icon: "tool",
    items: [
      { name: "VS Code", label: "Comfortable", level: 50 },
      { name: "Arduino IDE", label: "Comfortable", level: 50 },
      { name: "Git & GitHub", label: "Learning", level: 20 }
    ]
  }
],

  /* ---------- PROJECTS ----------
     status: "dev" | "exp" | "ongoing" | "done"
     github: paste a real repository URL. Leave "" and the button shows as disabled.
     image:  optional path like "images/lighting.jpg". Leave "" to use the generated artwork.
     details: bullet points shown in the "View Details" popup. */
  projects: [
    
  ],
education: [
  {
    period: "2026 – Present",
    title: "Bachelor of Technology (B.Tech)",
    org: "Gargi Memorial Institute of Technology",
    text: "Electronics and Communication Engineering (ECE). Currently pursuing first-year studies.",
    current: true
  },
  {
    period: "Completed 2026",
    title: "Higher Secondary Education",
    org: "SURATPUR SRI AUROBINDA SATABARSIKI VIDYAMANDIR(H.S.)",
    text: "Science stream with Physics, Chemistry, Mathematics and Biology.",
    current: false
  }
],
achievements: [
  {
    icon: "camera",
    title: "1st Place – Photography Competition",
    text: "Secured first place in the college photography competition.",
    meta: "College Achievement"
  },
  {
    icon: "book",
    title: "Science Background",
    text: "Completed higher secondary education with a science background.",
    meta: "Academic Background"
  },
  {
    icon: "bolt",
    title: "Electronics & Hardware Exploration",
    text: "Gaining practical exposure to ESP32, ESP8266, sensors and microcontroller-based experiments.",
    meta: "Technical Learning"
  }
],
  /* ---------- CURRENTLY LEARNING ---------- */
  learning: [
    { topic: "Embedded Systems", note: "Writing firmware that makes small computers sense and control the physical world." },
    { topic: "Internet of Things (IoT)", note: "Connecting devices over Wi-Fi so they can send data and be controlled remotely." },
    { topic: "Python Programming", note: "Learning the fundamentals and using Python for problem-solving and small tools." },
    { topic: "Circuit Analysis", note: "Understanding how voltages and currents behave in circuits so my designs make sense." },
    { topic: "Microcontrollers", note: "Exploring how ESP32, ESP8266 and Arduino-style boards work and what they can do." },
    { topic: "Classical Mechanics", note: "Studying motion and forces. It connects directly to how sensors like the MPU6050 measure the world." },
    { topic: "Fundamentals of Quantum Physics", note: "Exploring the ideas behind the physics that makes modern electronics possible." }
  ],

  /* ---------- CONTACT ----------
     Leave "" for anything you haven't set up. Empty fields show as disabled placeholders.
     email: just the address, e.g. "name@example.com"
     linkedin / github: full URLs, e.g. "https://github.com/yourusername" */
  contact: {
    email: "connect.kisanupal@gmail.com",
    linkedin: "https://www.linkedin.com/in/kisanu-pal-36a570424?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/Kixxnu",
    instagram:"https://www.instagram.com/kixxnu.pal?dmpr=OGVyNmxiaTNkNXll"
  }
};

/* ==========================================================
   Application code (no need to edit below this line)
   ========================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isUrl = (s) => /^https?:\/\//i.test(s || "");

  /* ---------- Icons ---------- */
  const ICONS = {
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.3-.7-.7-2.3z"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    linkedin: '<path d="M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.6c.6-1 1.8-1.9 3.6-1.9 3 0 3.4 2 3.4 4.6V20h-4v-5.8c0-1.3-.1-2.4-1.5-2.4S14 12.9 14 14.2V20h-4z"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V21"/>'
  };
  const icon = (name, size = 22, extra = "") =>
    `<svg class="${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.star}</svg>`;

  /* ---------- Generated project artwork (no external images) ---------- */
  function projectArt(kind, seed) {
    const base = `<defs><linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f1a2b"/><stop offset="1" stop-color="#08101a"/></linearGradient></defs><rect width="400" height="225" fill="url(#g${seed})"/>`;
    const grid = '<g stroke="#1d2b42" stroke-width="1" opacity=".7">' +
      Array.from({ length: 10 }, (_, i) => `<path d="M${i * 44} 0V225"/>`).join("") +
      Array.from({ length: 6 }, (_, i) => `<path d="M0 ${i * 44}H400"/>`).join("") + "</g>";
    let art = "";
    if (kind === "light") {
      art = `<circle cx="200" cy="105" r="70" fill="#22d3ee" opacity=".08"/><circle cx="200" cy="105" r="42" fill="#22d3ee" opacity=".14"/>
        <path d="M200 70a30 30 0 0 0-14 56v12h28v-12a30 30 0 0 0-14-56z" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
        <path d="M188 150h24M191 158h18" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round"/>
        <g fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"><path d="M270 80q22 25 0 50"/><path d="M286 68q36 37 0 74"/><path d="M130 80q-22 25 0 50"/><path d="M114 68q-36 37 0 74"/></g>`;
    } else if (kind === "sensor") {
      art = `<path d="M20 120h50l15-45 25 90 25-70 20 40 20-20h40l15-30 20 60 20-70 20 55h70" fill="none" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M20 150h360" stroke="#3b82f6" stroke-width="1" stroke-dasharray="4 6" opacity=".6"/>
        <circle cx="85" cy="75" r="4" fill="#22d3ee"/><circle cx="220" cy="140" r="4" fill="#22d3ee"/><circle cx="300" cy="90" r="4" fill="#22d3ee"/>`;
    } else {
      art = `<rect x="130" y="62" width="140" height="100" rx="10" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
        <g stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round">
        <path d="M155 62V42M185 62V42M215 62V42M245 62V42M155 162v20M185 162v20M215 162v20M245 162v20M130 90H110M130 112H110M130 134H110M270 90h20M270 112h20M270 134h20"/></g>
        <path d="M160 118l15-24 20 40 18-30 15 14" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration for project">${base}${grid}${art}</svg>`;
  }
  const mediaHTML = (p, i) =>
    p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{innerHTML:''}))">` : projectArt(p.art, i);

  /* ---------- Render: Skills ---------- */
  function renderSkills() {
    $("#skillsGrid").innerHTML = CONFIG.skills.map((cat, i) => `
      <article class="card skill-card reveal" style="--delay:${i * 0.08}s">
        <h3><span class="ico">${icon(cat.icon, 22)}</span>${esc(cat.category)}</h3>
        ${cat.items.map((s) => `
          <div class="skill">
            <div class="skill-top"><span>${esc(s.name)}</span><span class="skill-level">${esc(s.label)}</span></div>
            <div class="bar" role="progressbar" aria-label="${esc(s.name)} proficiency: ${esc(s.label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Number(s.level) || 0}"><i data-level="${Number(s.level) || 0}"></i></div>
          </div>`).join("")}
      </article>`).join("");
  }

  /* ---------- Render: Projects ---------- */
  function renderProjects() {
    $("#projectsGrid").innerHTML = CONFIG.projects.map((p, i) => {
      const gh = isUrl(p.github)
        ? `<a class="btn btn-ghost btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>`
        : `<span class="btn btn-ghost btn-sm" aria-disabled="true" title="Repository link not added yet">GitHub: not published</span>`;
      return `
      <article class="card project reveal" style="--delay:${i * 0.08}s">
        <div class="project-img">${mediaHTML(p, i)}<span class="project-num">PROJECT ${String(i + 1).padStart(2, "0")}</span></div>
        <div class="project-body">
          <div class="project-title-row">
            <h3>${esc(p.title)}</h3>
            <span class="badge ${esc(p.status)}">${esc(p.statusText)}</span>
          </div>
          <p>${esc(p.description)}</p>
          ${p.tech && p.tech.length ? `<div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
          <div class="project-actions">
            <button class="btn btn-primary btn-sm" data-project="${i}">View Details</button>
            ${gh}
          </div>
        </div>
      </article>`;
    }).join("");
  }

  /* ---------- Render: Achievements ---------- */
  function renderAchievements() {
    $("#achGrid").innerHTML = CONFIG.achievements.map((a, i) => `
      <article class="card ach reveal" style="--delay:${i * 0.08}s">
        <div class="ach-icon">${icon(a.icon, 22)}</div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.text)}</p>
        ${a.meta ? `<span class="meta">${esc(a.meta)}</span>` : ""}
      </article>`).join("");
  }

  /* ---------- Render: Education ---------- */
  function renderEducation() {
    $("#timeline").innerHTML = CONFIG.education.map((e, i) => `
      <li class="tl-item reveal ${e.current ? "current" : ""}" style="--delay:${i * 0.1}s">
        <div class="tl-card">
          <span class="tl-period">${esc(e.period)}</span>
          <h3>${esc(e.title)}</h3>
          <div class="tl-org">${esc(e.org)}</div>
          <p>${esc(e.text)}</p>
        </div>
      </li>`).join("");
  }

  /* ---------- Render: Learning (interactive tabs) ---------- */
  function renderLearning() {
    const chips = $("#chips"), panel = $("#learnPanel");
    chips.innerHTML = CONFIG.learning.map((l, i) =>
      `<button class="chip-btn" role="tab" id="tab${i}" aria-selected="${i === 0}" aria-controls="learnPanel" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${esc(l.topic)}</button>`).join("");
    const show = (i, focus) => {
      const l = CONFIG.learning[i];
      $$(".chip-btn", chips).forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
      panel.setAttribute("aria-labelledby", "tab" + i);
      panel.innerHTML = `<span class="mono">// ${String(i + 1).padStart(2, "0")} of ${String(CONFIG.learning.length).padStart(2, "0")}</span><h3>${esc(l.topic)}</h3><p>${esc(l.note)}</p>`;
      panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
      if (focus) $$(".chip-btn", chips)[i].focus();
    };
    chips.addEventListener("click", (e) => { const b = e.target.closest(".chip-btn"); if (b) show(+b.dataset.i); });
    chips.addEventListener("keydown", (e) => {
      const cur = $$(".chip-btn", chips).findIndex((b) => b.getAttribute("aria-selected") === "true");
      const n = CONFIG.learning.length;
      if (e.key === "ArrowRight") { e.preventDefault(); show((cur + 1) % n, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show((cur - 1 + n) % n, true); }
    });
    show(0);
  }

  /* ---------- Render: Contact ---------- */
  function renderContact() {
    const c = CONFIG.contact;
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email || "");
    const rows = [
      { key: "mail", label: "Email", ok: hasEmail, href: hasEmail ? `mailto:${c.email}` : "", value: hasEmail ? c.email : "Email not added yet" },
      { key: "linkedin", label: "LinkedIn", ok: isUrl(c.linkedin), href: c.linkedin, value: isUrl(c.linkedin) ? c.linkedin.replace(/^https?:\/\/(www\.)?/, "") : "LinkedIn not added yet" },
      { key: "github", label: "GitHub", ok: isUrl(c.github), href: c.github, value: isUrl(c.github) ? c.github.replace(/^https?:\/\/(www\.)?/, "") : "GitHub not added yet" }
    ];
    $("#contactList").innerHTML = rows.map((r) => {
      const inner = `<span class="ico">${icon(r.key, 24)}</span><span><span class="label">${r.label}</span><span class="value">${esc(r.value)}</span></span>`;
      return `<li>${r.ok
        ? `<a href="${esc(r.href)}" ${r.key === "mail" ? "" : 'target="_blank" rel="noopener noreferrer"'}>${inner}</a>`
        : `<span class="placeholder" aria-disabled="true">${inner}</span>`}</li>`;
    }).join("");
    $("#socialRow").innerHTML = rows.map((r) => r.ok
      ? `<a class="social" href="${esc(r.href)}" ${r.key === "mail" ? "" : 'target="_blank" rel="noopener noreferrer"'} aria-label="${r.label}">${icon(r.key, 22)}</a>`
      : `<span class="social is-placeholder" aria-disabled="true" role="img" aria-label="${r.label} (not added yet)" title="${r.label}: not added yet">${icon(r.key, 22)}</span>`).join("");
    if (rows.some((r) => !r.ok)) $("#contactNote").hidden = false;
  }

  /* ---------- Project modal ---------- */
  function setupModal() {
    const modal = $("#projectModal"), body = $("#modalBody");
    let opener = null;
    $("#projectsGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project]");
      if (!btn) return;
      opener = btn;
      const i = +btn.dataset.project, p = CONFIG.projects[i];
      body.innerHTML = `
        <div class="modal-media">${mediaHTML(p, "m" + i)}</div>
        <div class="modal-content" id="modalTitle">
          <span class="badge ${esc(p.status)}" style="justify-self:start">${esc(p.statusText)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          ${p.tech && p.tech.length ? `<div><h4>// TECHNOLOGIES</h4><div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>` : ""}
          ${p.details && p.details.length ? `<div><h4>// DETAILS</h4><ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}
          ${isUrl(p.github) ? `<a class="btn btn-primary btn-sm" style="justify-self:start" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">View on GitHub &#8599;</a>` : `<p class="mono" style="font-size:.8rem">Repository not published yet.</p>`}
        </div>`;
      modal.setAttribute("aria-labelledby", "modalTitle");
      if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    });
    const close = () => { if (modal.close) modal.close(); else modal.removeAttribute("open"); if (opener) opener.focus(); };
    $("#modalClose").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  }

  /* ---------- Navigation ---------- */
  function setupNav() {
    const header = $("#siteHeader"), toggle = $("#navToggle"), menu = $("#navMenu"), bar = $("#scrollProgress");
    const setOpen = (open) => { menu.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); };
    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", (e) => { if (!header.contains(e.target)) setOpen(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 820) setOpen(false); });

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 10);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Active link highlight
    const links = $$('.nav-menu a[href^="#"]:not(.nav-cta)');
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { links.forEach((l) => l.classList.remove("active")); const a = map.get(en.target.id); if (a) a.classList.add("active"); }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
    }
  }

  /* ---------- Scroll reveal + skill bars ---------- */
  function setupReveal() {
    const els = $$(".reveal");
    const fill = (el) => $$(".bar > i", el).forEach((i) => (i.style.width = i.dataset.level + "%"));
    if (!("IntersectionObserver" in window)) { els.forEach((el) => { el.classList.add("in"); fill(el); }); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); fill(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Card glow follows pointer ---------- */
  function setupGlow() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }

  /* ---------- Init ---------- */
  function init() {
    $("#brandName").textContent = CONFIG.name;
    $("#footerName").textContent = CONFIG.name;
    $("#year").textContent = new Date().getFullYear();
    renderSkills(); renderProjects(); renderAchievements();
    renderEducation(); renderLearning(); renderContact();
    setupModal(); setupNav(); setupReveal(); setupGlow();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
