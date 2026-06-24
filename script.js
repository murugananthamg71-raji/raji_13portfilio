/* ============================================================
   Rajalakshmi S.T. — Portfolio JS
   ============================================================ */

// ---------- Data ----------
const PROJECTS = [
  {
    title: "AI-Powered Digital Twin Self-Healing OS",
    icon: "🧠",
    short: "A self-healing operating system that monitors itself in real time, predicts faults, and recovers automatically.",
    tech: ["Python", "AI", "Machine Learning", "Systems"],
    github: "https://github.com/rajalakshmist2006-svg",
    demo: "#",
    features: [
      "Real-time system monitoring & telemetry",
      "ML-based fault prediction pipeline",
      "Autonomous self-healing recovery actions",
      "Dashboard for live anomaly insights",
    ],
  },
  {
    title: "EduLearn AI Chatbot",
    icon: "🎓",
    short: "An AI assistant for students that answers queries, surfaces learning resources, and stores conversation history.",
    tech: ["Python", "SQL", "AI", "NLP"],
    github: "https://github.com/rajalakshmist2006-svg",
    demo: "#",
    features: [
      "Conversational AI tuned for academic queries",
      "SQL-backed knowledge & history store",
      "Personalized study resource suggestions",
      "Lightweight, responsive web interface",
    ],
  },
  {
    title: "Campus Safe Routes",
    icon: "🛡️",
    short: "A women-safety web app that recommends safer routes around campus and lets users report incidents in seconds.",
    tech: ["JavaScript", "Maps", "Node.js"],
    github: "https://github.com/rajalakshmist2006-svg",
    demo: "#",
    features: [
      "Safer route recommendations",
      "One-tap incident reporting",
      "Map-based campus heatmap",
      "Trusted contacts quick share",
    ],
  },
  {
    title: "Save Water Awareness System",
    icon: "💧",
    short: "An interactive awareness platform that educates users on water conservation through engaging visuals and quizzes.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/rajalakshmist2006-svg",
    demo: "#",
    features: [
      "Fully responsive awareness pages",
      "Interactive learning modules",
      "Conservation impact calculator",
      "Quiz with instant feedback",
    ],
  },
];

const CERTS = [
  { icon: "📊", title: "Data Analytics", issuer: "AICTE" },
  { icon: "🗄️", title: "SQL & Python Integration", issuer: "Online Certification" },
  { icon: "💻", title: "Full Stack Development", issuer: "Online Certification" },
  { icon: "🏭", title: "MSME E-SDP Certification", issuer: "MSME · CITD Chennai" },
];

const TYPED_PHRASES = [
  "AI & Machine Learning Engineer",
  "Full Stack Developer",
  "Data Analytics Enthusiast",
  "Problem Solver & Builder",
];

// ---------- DOM ready ----------
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initYear();
  initNav();
  initThemeToggle();
  initTyping();
  initParticles();
  initCursor();
  initScrollProgress();
  initRevealOnScroll();
  initSkillBars();
  initSkillCircles();
  initRenderProjects();
  initRenderCerts();
  initModal();
  initContactForm();
  initCopyButtons();
  initResume();
  initBackToTop();
  initTilt();
  initMobileMenu();

  setTimeout(() => toast("Welcome to my portfolio!", "info"), 1200);
});

// ---------- Loader ----------
function initLoader() {
  window.addEventListener("load", () => {
    setTimeout(() => document.getElementById("loader").classList.add("hidden"), 500);
  });
  // fallback
  setTimeout(() => document.getElementById("loader")?.classList.add("hidden"), 2500);
}

function initYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

// ---------- Nav ----------
function initNav() {
  const nav = document.querySelector(".nav");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
  });
}

function initMobileMenu() {
  const btn = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  btn?.addEventListener("click", () => menu.classList.toggle("open"));
  menu?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => menu.classList.remove("open"))
  );
}

// ---------- Theme ----------
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("theme");
  if (saved === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    btn.textContent = "☀️";
  }
  btn.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      btn.textContent = "🌙";
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      btn.textContent = "☀️";
      localStorage.setItem("theme", "light");
    }
  });
}

// ---------- Typing ----------
function initTyping() {
  const el = document.getElementById("typed");
  if (!el) return;
  let phraseIdx = 0, charIdx = 0, deleting = false;
  const tick = () => {
    const phrase = TYPED_PHRASES[phraseIdx];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) { deleting = true; setTimeout(tick, 1500); return; }
    } else {
      el.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % TYPED_PHRASES.length; }
    }
    setTimeout(tick, deleting ? 40 : 75);
  };
  tick();
}

// ---------- Particles ----------
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  const COUNT = window.innerWidth < 768 ? 40 : 90;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.4,
      c: Math.random() > 0.5 ? "108,99,255" : "0,229,255",
    });
  }

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // connections
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},0.7)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 110) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${p.c},${0.12 * (1 - d / 110)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };
  draw();
}

// ---------- Cursor ----------
function initCursor() {
  const dot = document.getElementById("cursor-dot");
  const glow = document.getElementById("cursor-glow");
  if (!dot || !glow) return;
  let mx = 0, my = 0, gx = 0, gy = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });
  const animate = () => {
    gx += (mx - gx) * 0.12;
    gy += (my - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
    requestAnimationFrame(animate);
  };
  animate();
}

// ---------- Scroll progress ----------
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = scrolled + "%";
  });
}

// ---------- Reveal ----------
function initRevealOnScroll() {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

// ---------- Skill bars ----------
function initSkillBars() {
  const bars = document.querySelectorAll(".bar");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const val = e.target.getAttribute("data-val");
          e.target.querySelector(".fill").style.width = val + "%";
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  bars.forEach((b) => io.observe(b));
}

function initSkillCircles() {
  const circles = document.querySelectorAll(".circle");
  const C = 2 * Math.PI * 34; // ~213.6
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const val = parseInt(e.target.getAttribute("data-val"), 10);
          const prog = e.target.querySelector(".prog");
          prog.style.strokeDashoffset = C - (val / 100) * C;
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  circles.forEach((c) => io.observe(c));
}

// ---------- Render projects ----------
function initRenderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(
    (p, i) => `
    <article class="glass-card project-card reveal" data-idx="${i}">
      <div class="project-thumb"><div class="project-thumb-icon">${p.icon}</div></div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.short}</p>
        <div class="project-tech">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
        <div class="project-actions">
          <a class="a-gh" href="${p.github}" target="_blank" rel="noopener">GitHub</a>
          <button class="a-demo" data-preview="${i}">Preview</button>
        </div>
      </div>
    </article>`
  ).join("");

  // Re-observe new reveal cards
  grid.querySelectorAll(".reveal").forEach((el) => {
    const io = new IntersectionObserver(
      (entries, o) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    io.observe(el);
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-preview]");
    if (btn) {
      e.stopPropagation();
      openProjectModal(parseInt(btn.getAttribute("data-preview"), 10));
      return;
    }
    const card = e.target.closest(".project-card");
    if (card) openProjectModal(parseInt(card.getAttribute("data-idx"), 10));
  });
}

// ---------- Render certs ----------
function initRenderCerts() {
  const grid = document.getElementById("cert-grid");
  if (!grid) return;
  grid.innerHTML = CERTS.map(
    (c) => `
    <article class="glass-card cert reveal">
      <div class="cert-icon">${c.icon}</div>
      <h3>${c.title}</h3>
      <p>${c.issuer}</p>
      <div class="cert-btns">
        <button data-cert="${c.title}">View</button>
        <button data-download-cert="${c.title}">Download</button>
      </div>
    </article>`
  ).join("");

  grid.querySelectorAll(".reveal").forEach((el) => {
    const io = new IntersectionObserver(
      (entries, o) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    io.observe(el);
  });

  grid.addEventListener("click", (e) => {
    const view = e.target.closest("[data-cert]");
    if (view) {
      openCertModal(view.getAttribute("data-cert"));
    }
    const dl = e.target.closest("[data-download-cert]");
    if (dl) toast("Certificate download coming soon", "info");
  });
}

// ---------- Modal ----------
function initModal() {
  const modal = document.getElementById("project-modal");
  modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);
  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
}
function openProjectModal(idx) {
  const p = PROJECTS[idx]; if (!p) return;
  const body = document.querySelector("#project-modal .modal-body");
  body.innerHTML = `
    <h2>${p.icon} ${p.title}</h2>
    <p class="meta">${p.tech.join(" · ")}</p>
    <p>${p.short}</p>
    <h3 style="margin-top:18px;margin-bottom:8px;font-size:1rem;color:var(--secondary);text-transform:uppercase;letter-spacing:.1em;">Key Features</h3>
    <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <div class="modal-tech">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
    <div style="display:flex;gap:10px;margin-top:18px;">
      <a class="btn btn-secondary" href="${p.github}" target="_blank" rel="noopener">View Code</a>
      <a class="btn btn-primary" href="${p.demo}" target="_blank" rel="noopener">Live Demo</a>
    </div>`;
  document.getElementById("project-modal").classList.add("open");
}
function openCertModal(title) {
  const body = document.querySelector("#project-modal .modal-body");
  const cert = CERTS.find((c) => c.title === title);
  body.innerHTML = `
    <h2>${cert.icon} ${cert.title}</h2>
    <p class="meta">${cert.issuer}</p>
    <p>This certification validates competency in ${cert.title.toLowerCase()},
    covering core concepts, applied skills, and project-based learning.</p>
    <div style="display:flex;gap:10px;margin-top:18px;">
      <button class="btn btn-secondary" onclick="toast('Certificate download coming soon','info')">Download PDF</button>
    </div>`;
  document.getElementById("project-modal").classList.add("open");
}
function closeModal() {
  document.getElementById("project-modal").classList.remove("open");
}

// ---------- Contact form ----------
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) { toast("Please fill all required fields", "warning"); return; }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) { toast("Please enter a valid email", "error"); return; }
    // Simulate async send
    const btn = form.querySelector("button[type=submit]");
    const orig = btn.textContent;
    btn.textContent = "Sending..."; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig; btn.disabled = false;
      form.reset();
      toast("Message sent successfully!", "success");
    }, 900);
  });
}

// ---------- Copy buttons ----------
function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.getAttribute("data-copy"));
        toast("Copied to clipboard", "success");
      } catch { toast("Couldn't copy", "error"); }
    });
  });
}

// ---------- Resume (generated PDF-ish text file) ----------
function initResume() {
  const btn = document.getElementById("download-resume");
  btn?.addEventListener("click", () => {
    const resume = `RAJALAKSHMI S.T.
AI & Machine Learning Engineer
Chennai, Tamil Nadu, India
Email: rajalakshmist.2006@gmail.com | Phone: +91 6380043137
GitHub: https://github.com/rajalakshmist2006-svg
LinkedIn: https://www.linkedin.com/in/rajalakshmi-st-a94517321/

SUMMARY
Aspiring Artificial Intelligence and Machine Learning Engineer pursuing
a B.E. in Computer Science Engineering (AI & ML). Skilled in Python, SQL,
Java, C++, AI/ML, Data Analytics, and Full Stack Development.

EDUCATION
- B.E. CSE (AI & ML), DMI College of Engineering, Chennai (2024–2028)
- HSC, CSI Bain Matriculation Hr. Sec. School, Chennai (2022–2024)

SKILLS
Programming: Python, Java, C++, C, SQL
Web: HTML, CSS, JavaScript, React
AI/ML: Artificial Intelligence, Machine Learning, Deep Learning,
       Data Analytics, Data Science
Tools: Git, GitHub, VS Code, MySQL

PROJECTS
1. AI-Powered Digital Twin Self-Healing OS — Python, AI, ML
2. EduLearn AI Chatbot — Python, SQL, AI
3. Campus Safe Routes — Women safety web app
4. Save Water Awareness System — HTML, CSS, JS

EXPERIENCE
- Industry-Oriented Project, IIT Madras Research Park (OnlyInterns)
- E-SDP Training, MSME Govt. of India, CITD Chennai (Feb–Mar 2025)

CERTIFICATIONS
- Data Analytics (AICTE)
- SQL & Python Integration
- Full Stack Development
- MSME E-SDP Certification

LANGUAGES
Tamil (Native), English (Professional), Hindi (Conversational), Japanese (Beginner)
`;
    const blob = new Blob([resume], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "Rajalakshmi_ST_Resume.txt";
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast("Resume download started", "success");
  });
}

// ---------- Back to top ----------
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ---------- Tilt ----------
function initTilt() {
  document.querySelectorAll(".tilt").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "perspective(800px) rotateX(0) rotateY(0)";
    });
  });
}

// ---------- Toast ----------
function toast(message, type = "info") {
  const stack = document.getElementById("toast-stack");
  if (!stack) return;
  const icons = { success: "✓", error: "✕", warning: "!", info: "i" };
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `<div class="toast-ico">${icons[type] || "i"}</div><p>${message}</p>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

window.toast = toast;
