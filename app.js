(() => {
  const STORAGE_KEY = "my_portfolio_data_v8";
  const ADMIN_SESSION_KEY = "portfolio_admin_unlocked_v1";

  function hashPin(pin) {
    const s = "shailesh-admin::" + String(pin || "");
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(16).padStart(8, "0");
  }

  function isAdminEnabled() {
    const base = window.PORTFOLIO_DATA || {};
    return !(base.settings && base.settings.adminMode === false);
  }

  function isAdminUnlocked() {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function setAdminUnlocked(flag) {
    try {
      if (flag) sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      else sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch (_) {}
  }

  function canEdit() {
    const base = window.PORTFOLIO_DATA || {};
    return (base.settings && base.settings.enableEditor === true) || isAdminUnlocked();
  }

  const SOCIAL_META = {
    github: {
      label: "GitHub",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`
    },
    linkedin: {
      label: "LinkedIn",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`
    },
    twitter: {
      label: "X / Twitter",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z"/></svg>`
    },
    instagram: {
      label: "Instagram",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`
    },
    youtube: {
      label: "YouTube",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>`
    },
    website: {
      label: "Website",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>`
    }
  };

  const ACCENTS = [
    { id: "indigo", color: "linear-gradient(135deg,#6366f1,#22d3ee)", label: "Indigo" },
    { id: "emerald", color: "linear-gradient(135deg,#10b981,#34d399)", label: "Emerald" },
    { id: "sky", color: "linear-gradient(135deg,#0ea5e9,#818cf8)", label: "Sky" },
    { id: "amber", color: "linear-gradient(135deg,#f59e0b,#fb7185)", label: "Amber" },
    { id: "rose", color: "linear-gradient(135deg,#f43f5e,#c084fc)", label: "Rose" }
  ];

  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  function mergeDefaults(defaults, saved) {
    const out = clone(defaults);
    if (!saved || typeof saved !== "object") return out;
    if (saved.settings) out.settings = { ...out.settings, ...saved.settings };
    if (saved.profile) out.profile = { ...out.profile, ...saved.profile };
    if (saved.contact) {
      out.contact = {
        ...out.contact,
        ...saved.contact,
        socials: { ...out.contact.socials, ...(saved.contact.socials || {}) }
      };
    }
    if (Array.isArray(saved.skills)) out.skills = saved.skills;
    if (Array.isArray(saved.projects)) out.projects = saved.projects;
    if (Array.isArray(saved.experience)) out.experience = saved.experience;
    return out;
  }

  function loadData() {
    const base = window.PORTFOLIO_DATA || {};
    if (!canEdit()) {
      return clone(base);
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return mergeDefaults(base, JSON.parse(raw));
    } catch (_) {}
    return clone(base);
  }

  let data = loadData();
  let activeSkillFilter = "All";
  let activeProjectFilter = "All";
  let activeEditorTab = "profile";
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    if (/^(https?:\/\/|mailto:|tel:|data:image\/|#)/i.test(trimmed)) return trimmed;
    return "https://" + trimmed;
  }

  function computeInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "ME";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function saveData(silent = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      const status = $("autosave-status");
      if (status) {
        status.textContent = "✓ Auto-saved";
      }
      if (!silent) showToast("Details save ho gayi!");
    } catch (_) {
      showToast("Storage full — photo size chhota karein ya URL use karein.");
    }
  }

  // ===========================
  // Render Portfolio
  // ===========================
  function renderSocials(containerId) {
    const container = $(containerId);
    const socials = data.contact.socials || {};
    const html = Object.entries(SOCIAL_META)
      .filter(([key]) => Boolean((socials[key] || "").trim()))
      .map(
        ([key, meta]) => `
        <a class="social-link" href="${escapeHtml(safeUrl(socials[key]))}" target="_blank" rel="noopener noreferrer" aria-label="${meta.label}" title="${meta.label}">
          ${meta.icon}
        </a>`
      )
      .join("");
    container.innerHTML = html;
  }

  function renderSkills() {
    const filtersEl = $("skill-filters");
    const gridEl = $("skills-grid");
    const categories = ["All", ...new Set(data.skills.map((s) => s.category || "General"))];
    if (!categories.includes(activeSkillFilter)) activeSkillFilter = "All";

    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button class="filter-pill ${cat === activeSkillFilter ? "active" : ""}" data-skill-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    const filtered =
      activeSkillFilter === "All"
        ? data.skills
        : data.skills.filter((s) => (s.category || "General") === activeSkillFilter);

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="empty-state">Koi skill add nahi hui hai. "Edit Details → Skills" se add karein.</div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (s) => `
        <div class="skill-card">
          <div class="skill-top">
            <span class="skill-name">${escapeHtml(s.name)}</span>
            <span class="skill-level">${Math.min(100, Math.max(0, Number(s.level) || 0))}%</span>
          </div>
          <span class="skill-cat">${escapeHtml(s.category || "General")}</span>
          <div class="skill-bar">
            <div class="skill-bar-fill" style="width: ${Math.min(100, Math.max(0, Number(s.level) || 0))}%"></div>
          </div>
        </div>`
      )
      .join("");

    filtersEl.querySelectorAll("[data-skill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillFilter = btn.dataset.skillCat;
        renderSkills();
      });
    });
  }

  function renderProjects() {
    const filtersEl = $("project-filters");
    const gridEl = $("projects-grid");
    const categories = ["All", ...new Set(data.projects.map((p) => p.category || "Project"))];
    if (!categories.includes(activeProjectFilter)) activeProjectFilter = "All";

    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button class="filter-pill ${cat === activeProjectFilter ? "active" : ""}" data-proj-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    const filtered =
      activeProjectFilter === "All"
        ? data.projects
        : data.projects.filter((p) => (p.category || "Project") === activeProjectFilter);

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="empty-state">Abhi koi project nahi hai. "Edit Details → Projects" se add karein.</div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((p, idx) => {
        const techHtml = (p.tech || [])
          .filter(Boolean)
          .slice(0, 4)
          .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
          .join("");
        const thumbHtml = p.imageUrl
          ? `<img src="${escapeHtml(safeUrl(p.imageUrl))}" alt="${escapeHtml(p.title)}" loading="lazy" />`
          : `<span class="project-thumb-placeholder">${escapeHtml(computeInitials(p.title))}</span>`;
        const links = [];
        if (p.liveUrl) {
          links.push(
            `<a href="${escapeHtml(safeUrl(p.liveUrl))}" target="_blank" rel="noopener noreferrer" data-stop-modal>Live Demo ↗</a>`
          );
        }
        if (p.githubUrl) {
          links.push(
            `<a href="${escapeHtml(safeUrl(p.githubUrl))}" target="_blank" rel="noopener noreferrer" data-stop-modal>GitHub ↗</a>`
          );
        }
        return `
        <article class="project-card" data-project-id="${escapeHtml(p.id || idx)}">
          <div class="project-thumb">
            ${thumbHtml}
            ${p.featured ? `<span class="project-featured-badge">★ Featured</span>` : ""}
          </div>
          <div class="project-body">
            <span class="badge">${escapeHtml(p.category || "Project")}</span>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-summary">${escapeHtml(p.summary || "")}</p>
            <div class="tech-tags">${techHtml}</div>
            <div class="project-links">
              ${links.join("")}
              <span style="margin-left:auto;color:var(--accent-2)">Details →</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    filtersEl.querySelectorAll("[data-proj-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectFilter = btn.dataset.projCat;
        renderProjects();
      });
    });

    gridEl.querySelectorAll("[data-project-id]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-modal]")) return;
        const proj = data.projects.find(
          (item, i) => String(item.id || i) === card.dataset.projectId
        );
        if (proj) openProjectModal(proj);
      });
    });
  }

  function renderExperience() {
    const el = $("experience-timeline");
    if (!data.experience.length) {
      el.innerHTML = `<div class="empty-state">Experience ya Education add karne ke liye "Edit Details → Journey" kholein.</div>`;
      return;
    }
    el.innerHTML = data.experience
      .map(
        (item) => `
        <div class="timeline-item">
          <div class="timeline-head">
            <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          <p class="timeline-org">${escapeHtml(item.type || "Work")} · ${escapeHtml(item.organization)}</p>
          <p class="timeline-desc">${escapeHtml(item.description || "")}</p>
          ${
            (item.link || "").trim()
              ? `<a class="timeline-link" href="${escapeHtml(safeUrl(item.link))}" target="_blank" rel="noopener noreferrer">${
                  /\/drive\/folders\//i.test(item.link)
                    ? "View All Certificates ↗"
                    : item.type === "Certificate"
                      ? "View Certificate ↗"
                      : "View Document ↗"
                }</a>`
              : ""
          }
        </div>`
      )
      .join("");
  }

  function renderAll() {
    const root = document.documentElement;
    root.dataset.theme = data.settings.theme || "dark";
    root.dataset.accent = data.settings.accent || "indigo";

    const editorAllowed = canEdit();
    $("open-editor-nav").classList.toggle("hidden", !editorAllowed);
    $("open-editor-fab").classList.toggle("hidden", !editorAllowed);
    $("lock-admin-btn").classList.toggle("hidden", !isAdminUnlocked());
    $("admin-login-btn").classList.toggle("hidden", !isAdminEnabled());
    $("admin-login-btn").textContent = isAdminUnlocked() ? "🔓 Admin (On)" : "🔒 Admin";

    const p = data.profile;
    const initials = (p.initials || "").trim() || computeInitials(p.name);

    document.title = `${p.name || "Portfolio"} — ${p.role || "Portfolio"}`;
    $("brand-initials").textContent = initials;
    $("brand-name").textContent = p.name || "My Portfolio";

    $("hero-availability").classList.toggle("hidden", !p.showAvailability);
    $("hero-availability-text").textContent = p.availability || "Available for Work";
    $("hero-name").textContent = p.name || "Your Name";
    $("hero-role").textContent = p.role || "Your Role";
    $("hero-tagline").textContent = p.tagline || "";

    const resumeBtn = $("hero-resume-btn");
    if ((p.resumeUrl || "").trim()) {
      resumeBtn.href = safeUrl(p.resumeUrl);
      resumeBtn.classList.remove("hidden");
    } else {
      resumeBtn.classList.add("hidden");
    }

    const avatarImg = $("hero-avatar-img");
    const avatarInitials = $("hero-avatar-initials");
    if ((p.photoUrl || "").trim()) {
      avatarImg.src = safeUrl(p.photoUrl);
      avatarImg.classList.remove("hidden");
      avatarInitials.classList.add("hidden");
    } else {
      avatarImg.classList.add("hidden");
      avatarInitials.textContent = initials;
      avatarInitials.classList.remove("hidden");
    }

    $("hero-location").textContent = p.location || data.contact.location || "";
    $("stat-exp").textContent = p.yearsExp || "0";
    $("stat-projects").textContent = p.projectsCount || String(data.projects.length);
    $("stat-clients").textContent = p.clientsCount || "0";

    $("about-bio").textContent = p.bio || "";
    $("about-location").textContent = p.location || data.contact.location || "—";
    $("about-role").textContent = p.role || "—";
    $("about-email").textContent = data.contact.email || "—";

    $("contact-email").textContent = data.contact.email || "you@example.com";
    const phone = (data.contact.phone || "").trim();
    const phoneLink = $("contact-phone-link");
    if (phone) {
      $("contact-phone").textContent = phone;
      phoneLink.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
      phoneLink.classList.remove("hidden");
    } else {
      phoneLink.classList.add("hidden");
    }

    $("footer-copy").textContent = `© ${new Date().getFullYear()} ${p.name || "Portfolio"}. All rights reserved.`;

    renderSocials("hero-socials");
    renderSocials("contact-socials");
    renderSkills();
    renderProjects();
    renderExperience();
  }

  // ===========================
  // Project Modal
  // ===========================
  function openProjectModal(proj) {
    $("modal-media").innerHTML = proj.imageUrl
      ? `<img src="${escapeHtml(safeUrl(proj.imageUrl))}" alt="${escapeHtml(proj.title)}" />`
      : `<span class="project-thumb-placeholder" style="font-size:3.2rem">${escapeHtml(computeInitials(proj.title))}</span>`;
    $("modal-category").textContent = proj.category || "Project";
    $("modal-title").textContent = proj.title || "";
    $("modal-description").textContent = proj.description || proj.summary || "";
    $("modal-tech").innerHTML = (proj.tech || [])
      .filter(Boolean)
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    const actions = [];
    if (proj.liveUrl) {
      actions.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(safeUrl(proj.liveUrl))}" target="_blank" rel="noopener noreferrer">Open Live Site ↗</a>`
      );
    }
    if (proj.githubUrl) {
      actions.push(
        `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(proj.githubUrl))}" target="_blank" rel="noopener noreferrer">View Code ↗</a>`
      );
    }
    $("modal-actions").innerHTML = actions.join("");
    $("project-modal").classList.remove("hidden");
  }

  function closeProjectModal() {
    $("project-modal").classList.add("hidden");
  }

  // ===========================
  // Image Compressor (Canvas)
  // ===========================
  function readCompressedImage(file, maxSize = 900) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // ===========================
  // Editor Drawer Rendering
  // ===========================
  function openEditor(tab = activeEditorTab) {
    activeEditorTab = tab;
    $("editor-backdrop").classList.remove("hidden");
    $("editor-drawer").classList.remove("hidden");
    document.body.style.overflow = "hidden";
    renderEditorTabs();
  }

  function closeEditor() {
    $("editor-backdrop").classList.add("hidden");
    $("editor-drawer").classList.add("hidden");
    document.body.style.overflow = "";
  }

  function renderEditorTabs() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === activeEditorTab);
    });

    const content = $("drawer-content");
    if (activeEditorTab === "profile") renderProfileTab(content);
    else if (activeEditorTab === "skills") renderSkillsTab(content);
    else if (activeEditorTab === "projects") renderProjectsTab(content);
    else if (activeEditorTab === "experience") renderExperienceTab(content);
    else if (activeEditorTab === "contact") renderContactTab(content);
    else if (activeEditorTab === "export") renderExportTab(content);
  }

  function bindField(el, getterSetter) {
    el.addEventListener("input", () => {
      getterSetter(el.type === "checkbox" ? el.checked : el.value);
      saveData(true);
      renderAll();
    });
  }

  function renderProfileTab(container) {
    const p = data.profile;
    container.innerHTML = `
      <div class="help-note">
        Apna naam, role, photo, bio aur color theme yahan se set karein. Sab kuch real-time update hota hai.
      </div>
      <div class="form-group">
        <label>Accent Color</label>
        <div class="swatch-row">
          ${ACCENTS.map(
            (a) => `<button type="button" class="swatch-btn ${data.settings.accent === a.id ? "active" : ""}" data-accent-pick="${a.id}" style="background:${a.color}" title="${a.label}"></button>`
          ).join("")}
        </div>
      </div>
      <div class="editor-row-2">
        <div class="form-group">
          <label>Full Name</label>
          <input id="ed-name" value="${escapeHtml(p.name)}" placeholder="e.g. Rohan Verma" />
        </div>
        <div class="form-group">
          <label>Initials (Logo)</label>
          <input id="ed-initials" value="${escapeHtml(p.initials)}" maxlength="3" placeholder="RV" />
        </div>
      </div>
      <div class="form-group">
        <label>Title / Role</label>
        <input id="ed-role" value="${escapeHtml(p.role)}" placeholder="e.g. Web Developer, Graphic Designer" />
      </div>
      <div class="editor-row-2">
        <div class="form-group">
          <label>Location</label>
          <input id="ed-location" value="${escapeHtml(p.location)}" placeholder="Jaipur, India" />
        </div>
        <div class="form-group">
          <label>Availability Badge</label>
          <input id="ed-availability" value="${escapeHtml(p.availability)}" placeholder="Available for Work" />
        </div>
      </div>
      <label class="checkbox-row">
        <input id="ed-show-avail" type="checkbox" ${p.showAvailability ? "checked" : ""} />
        Show green availability badge
      </label>
      <div class="form-group">
        <label>Short Tagline (Hero)</label>
        <textarea id="ed-tagline" rows="2">${escapeHtml(p.tagline)}</textarea>
      </div>
      <div class="form-group">
        <label>About Me (Bio)</label>
        <textarea id="ed-bio" rows="4">${escapeHtml(p.bio)}</textarea>
      </div>
      <div class="editor-row-3">
        <div class="form-group">
          <label>Internships</label>
          <input id="ed-exp" value="${escapeHtml(p.yearsExp)}" placeholder="2" />
        </div>
        <div class="form-group">
          <label>Certificates</label>
          <input id="ed-proj-count" value="${escapeHtml(p.projectsCount)}" placeholder="4" />
        </div>
        <div class="form-group">
          <label>B.Tech CGPA</label>
          <input id="ed-client-count" value="${escapeHtml(p.clientsCount)}" placeholder="6.57" />
        </div>
      </div>
      <div class="form-group">
        <label>Profile Photo (Upload ya URL paste karein)</label>
        <input id="ed-photo" value="${escapeHtml((p.photoUrl || "").startsWith("data:") ? "" : p.photoUrl || "")}" placeholder="https://..." />
        <div class="upload-row">
          <label class="upload-label">
            📷 Upload Photo
            <input id="ed-photo-file" type="file" accept="image/*" hidden />
          </label>
          ${p.photoUrl ? `<button type="button" class="btn btn-sm btn-danger" id="ed-photo-clear">Remove Photo</button>` : ""}
        </div>
      </div>
      <div class="form-group">
        <label>Resume / CV Link (Google Drive, PDF URL)</label>
        <input id="ed-resume" value="${escapeHtml(p.resumeUrl)}" placeholder="https://drive.google.com/..." />
      </div>
    `;

    container.querySelectorAll("[data-accent-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        data.settings.accent = btn.dataset.accentPick;
        saveData(true);
        renderAll();
        renderEditorTabs();
      });
    });

    bindField($("ed-name"), (v) => (data.profile.name = v));
    bindField($("ed-initials"), (v) => (data.profile.initials = v));
    bindField($("ed-role"), (v) => (data.profile.role = v));
    bindField($("ed-location"), (v) => (data.profile.location = v));
    bindField($("ed-availability"), (v) => (data.profile.availability = v));
    bindField($("ed-show-avail"), (v) => (data.profile.showAvailability = v));
    bindField($("ed-tagline"), (v) => (data.profile.tagline = v));
    bindField($("ed-bio"), (v) => (data.profile.bio = v));
    bindField($("ed-exp"), (v) => (data.profile.yearsExp = v));
    bindField($("ed-proj-count"), (v) => (data.profile.projectsCount = v));
    bindField($("ed-client-count"), (v) => (data.profile.clientsCount = v));
    bindField($("ed-photo"), (v) => (data.profile.photoUrl = v));
    bindField($("ed-resume"), (v) => (data.profile.resumeUrl = v));

    $("ed-photo-file").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        data.profile.photoUrl = await readCompressedImage(file, 700);
        saveData(true);
        renderAll();
        renderEditorTabs();
        showToast("Photo update ho gayi!");
      } catch (_) {
        showToast("Photo load nahi ho paayi.");
      }
    });

    const clearBtn = $("ed-photo-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        data.profile.photoUrl = "";
        saveData(true);
        renderAll();
        renderEditorTabs();
      });
    }
  }

  function renderSkillsTab(container) {
    container.innerHTML = `
      <div class="editor-card-head">
        <strong>Your Skills (${data.skills.length})</strong>
        <button type="button" class="btn btn-sm btn-primary" id="add-skill-btn">+ Add Skill</button>
      </div>
      ${data.skills
        .map(
          (s, i) => `
          <div class="editor-card">
            <div class="editor-card-head">
              <strong>Skill #${i + 1}</strong>
              <button type="button" class="btn btn-sm btn-danger" data-del-skill="${i}">Delete</button>
            </div>
            <div class="editor-row-2">
              <div class="form-group">
                <label>Name</label>
                <input data-skill-idx="${i}" data-skill-key="name" value="${escapeHtml(s.name)}" />
              </div>
              <div class="form-group">
                <label>Category</label>
                <input data-skill-idx="${i}" data-skill-key="category" value="${escapeHtml(s.category)}" placeholder="Frontend" />
              </div>
            </div>
            <div class="form-group">
              <label>Level: <span id="lvl-val-${i}">${Number(s.level) || 0}%</span></label>
              <input type="range" min="10" max="100" data-skill-idx="${i}" data-skill-key="level" value="${Number(s.level) || 70}" />
            </div>
          </div>`
        )
        .join("")}
    `;

    $("add-skill-btn").addEventListener("click", () => {
      data.skills.push({ name: "New Skill", category: "Tools", level: 75 });
      saveData(true);
      renderAll();
      renderEditorTabs();
    });

    container.querySelectorAll("[data-skill-idx]").forEach((input) => {
      input.addEventListener("input", () => {
        const i = Number(input.dataset.skillIdx);
        const key = input.dataset.skillKey;
        data.skills[i][key] = key === "level" ? Number(input.value) : input.value;
        if (key === "level") {
          const lbl = $(`lvl-val-${i}`);
          if (lbl) lbl.textContent = `${input.value}%`;
        }
        saveData(true);
        renderAll();
      });
    });

    container.querySelectorAll("[data-del-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        data.skills.splice(Number(btn.dataset.delSkill), 1);
        saveData(true);
        renderAll();
        renderEditorTabs();
      });
    });
  }

  function renderProjectsTab(container) {
    container.innerHTML = `
      <div class="editor-card-head">
        <strong>Your Projects (${data.projects.length})</strong>
        <button type="button" class="btn btn-sm btn-primary" id="add-proj-btn">+ Add Project</button>
      </div>
      ${data.projects
        .map(
          (p, i) => `
          <div class="editor-card">
            <div class="editor-card-head">
              <strong>Project #${i + 1}</strong>
              <button type="button" class="btn btn-sm btn-danger" data-del-proj="${i}">Delete</button>
            </div>
            <div class="editor-row-2">
              <div class="form-group">
                <label>Title</label>
                <input data-proj-idx="${i}" data-proj-key="title" value="${escapeHtml(p.title)}" />
              </div>
              <div class="form-group">
                <label>Category</label>
                <input data-proj-idx="${i}" data-proj-key="category" value="${escapeHtml(p.category)}" placeholder="Web App" />
              </div>
            </div>
            <div class="form-group">
              <label>Short Summary (Card)</label>
              <textarea rows="2" data-proj-idx="${i}" data-proj-key="summary">${escapeHtml(p.summary)}</textarea>
            </div>
            <div class="form-group">
              <label>Full Description (Popup)</label>
              <textarea rows="2" data-proj-idx="${i}" data-proj-key="description">${escapeHtml(p.description)}</textarea>
            </div>
            <div class="form-group">
              <label>Tech Stack (comma separated)</label>
              <input data-proj-idx="${i}" data-proj-key="tech" value="${escapeHtml((p.tech || []).join(", "))}" placeholder="React, Node.js, CSS" />
            </div>
            <div class="editor-row-2">
              <div class="form-group">
                <label>Live Demo URL</label>
                <input data-proj-idx="${i}" data-proj-key="liveUrl" value="${escapeHtml(p.liveUrl)}" placeholder="https://..." />
              </div>
              <div class="form-group">
                <label>GitHub / Code URL</label>
                <input data-proj-idx="${i}" data-proj-key="githubUrl" value="${escapeHtml(p.githubUrl)}" placeholder="https://github.com/..." />
              </div>
            </div>
            <div class="form-group">
              <label>Screenshot URL (ya neeche upload karein)</label>
              <input data-proj-idx="${i}" data-proj-key="imageUrl" value="${escapeHtml((p.imageUrl || "").startsWith("data:") ? "" : p.imageUrl || "")}" placeholder="https://..." />
              <div class="upload-row">
                <label class="upload-label">
                  🖼️ Upload Image
                  <input type="file" accept="image/*" hidden data-proj-file="${i}" />
                </label>
                ${p.imageUrl ? `<button type="button" class="btn btn-sm btn-danger" data-clear-proj-img="${i}">Remove</button>` : ""}
              </div>
            </div>
            <label class="checkbox-row">
              <input type="checkbox" data-proj-idx="${i}" data-proj-key="featured" ${p.featured ? "checked" : ""} />
              Mark as Featured
            </label>
          </div>`
        )
        .join("")}
    `;

    $("add-proj-btn").addEventListener("click", () => {
      data.projects.unshift({
        id: "proj-" + Date.now(),
        title: "New Project",
        category: "Web App",
        summary: "Short summary of what this project does.",
        description: "Add details about your project features and impact.",
        imageUrl: "",
        tech: ["HTML", "CSS", "JavaScript"],
        liveUrl: "",
        githubUrl: "",
        featured: false
      });
      saveData(true);
      renderAll();
      renderEditorTabs();
    });

    container.querySelectorAll("[data-proj-idx]").forEach((input) => {
      input.addEventListener("input", () => {
        const i = Number(input.dataset.projIdx);
        const key = input.dataset.projKey;
        if (key === "tech") {
          data.projects[i].tech = input.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (key === "featured") {
          data.projects[i].featured = input.checked;
        } else {
          data.projects[i][key] = input.value;
        }
        saveData(true);
        renderAll();
      });
    });

    container.querySelectorAll("[data-proj-file]").forEach((fileInput) => {
      fileInput.addEventListener("change", async (e) => {
        const i = Number(fileInput.dataset.projFile);
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          data.projects[i].imageUrl = await readCompressedImage(file, 1000);
          saveData(true);
          renderAll();
          renderEditorTabs();
          showToast("Project image update ho gayi!");
        } catch (_) {
          showToast("Image load nahi ho paayi.");
        }
      });
    });

    container.querySelectorAll("[data-clear-proj-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        data.projects[Number(btn.dataset.clearProjImg)].imageUrl = "";
        saveData(true);
        renderAll();
        renderEditorTabs();
      });
    });

    container.querySelectorAll("[data-del-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        data.projects.splice(Number(btn.dataset.delProj), 1);
        saveData(true);
        renderAll();
        renderEditorTabs();
      });
    });
  }

  function renderExperienceTab(container) {
    container.innerHTML = `
      <div class="editor-card-head">
        <strong>Experience & Education (${data.experience.length})</strong>
        <button type="button" class="btn btn-sm btn-primary" id="add-exp-btn">+ Add Entry</button>
      </div>
      ${data.experience
        .map(
          (item, i) => `
          <div class="editor-card">
            <div class="editor-card-head">
              <strong>Entry #${i + 1}</strong>
              <button type="button" class="btn btn-sm btn-danger" data-del-exp="${i}">Delete</button>
            </div>
            <div class="editor-row-2">
              <div class="form-group">
                <label>Type</label>
                <select data-exp-idx="${i}" data-exp-key="type">
                  <option value="Work" ${item.type === "Work" ? "selected" : ""}>Work</option>
                  <option value="Education" ${item.type === "Education" ? "selected" : ""}>Education</option>
                  <option value="Freelance" ${item.type === "Freelance" ? "selected" : ""}>Freelance</option>
                  <option value="Certificate" ${item.type === "Certificate" ? "selected" : ""}>Certificate</option>
                </select>
              </div>
              <div class="form-group">
                <label>Period</label>
                <input data-exp-idx="${i}" data-exp-key="period" value="${escapeHtml(item.period)}" placeholder="2024 — Present" />
              </div>
            </div>
            <div class="form-group">
              <label>Role / Degree</label>
              <input data-exp-idx="${i}" data-exp-key="role" value="${escapeHtml(item.role)}" />
            </div>
            <div class="form-group">
              <label>Company / College</label>
              <input data-exp-idx="${i}" data-exp-key="organization" value="${escapeHtml(item.organization)}" />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea rows="2" data-exp-idx="${i}" data-exp-key="description">${escapeHtml(item.description)}</textarea>
            </div>
            <div class="form-group">
              <label>Certificate / Document Link (optional)</label>
              <input data-exp-idx="${i}" data-exp-key="link" value="${escapeHtml(item.link || "")}" placeholder="https://drive.google.com/..." />
            </div>
          </div>`
        )
        .join("")}
    `;

    $("add-exp-btn").addEventListener("click", () => {
      data.experience.unshift({
        id: "exp-" + Date.now(),
        type: "Work",
        role: "New Role / Course",
        organization: "Company / Institute",
        period: "2025 — Present",
        description: "Describe what you built, learned, or achieved.",
        link: ""
      });
      saveData(true);
      renderAll();
      renderEditorTabs();
    });

    container.querySelectorAll("[data-exp-idx]").forEach((input) => {
      input.addEventListener("input", () => {
        const i = Number(input.dataset.expIdx);
        data.experience[i][input.dataset.expKey] = input.value;
        saveData(true);
        renderAll();
      });
    });

    container.querySelectorAll("[data-del-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        data.experience.splice(Number(btn.dataset.delExp), 1);
        saveData(true);
        renderAll();
        renderEditorTabs();
      });
    });
  }

  function renderContactTab(container) {
    const c = data.contact;
    const s = c.socials || {};
    container.innerHTML = `
      <div class="editor-row-2">
        <div class="form-group">
          <label>Email</label>
          <input id="ed-email" value="${escapeHtml(c.email)}" placeholder="you@gmail.com" />
        </div>
        <div class="form-group">
          <label>Phone (optional)</label>
          <input id="ed-phone" value="${escapeHtml(c.phone)}" placeholder="+91 98765 43210" />
        </div>
      </div>
      <div class="editor-card">
        <strong>Social Links (Jo empty chhodoge wo hide rahenge)</strong>
        ${Object.entries(SOCIAL_META)
          .map(
            ([key, meta]) => `
            <div class="form-group">
              <label>${meta.label}</label>
              <input data-social-key="${key}" value="${escapeHtml(s[key] || "")}" placeholder="https://..." />
            </div>`
          )
          .join("")}
      </div>
    `;

    bindField($("ed-email"), (v) => (data.contact.email = v));
    bindField($("ed-phone"), (v) => (data.contact.phone = v));

    container.querySelectorAll("[data-social-key]").forEach((input) => {
      input.addEventListener("input", () => {
        data.contact.socials[input.dataset.socialKey] = input.value;
        saveData(true);
        renderAll();
      });
    });
  }

  function downloadFile(filename, text, type = "text/plain") {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderExportTab(container) {
    container.innerHTML = `
      <div class="help-note">
        <strong>Admin Edit &amp; Publish Guide:</strong><br/>
        • Normal visitors ko sirf clean portfolio dikhegi (koi Edit button nahi).<br/>
        • Aap kabhi bhi footer me <strong>🔒 Admin</strong>, <strong>Ctrl+Shift+E</strong>, ya URL me <strong>?admin=1</strong> lagakar edit kar sakte hain.<br/>
        • Live website par sabhi visitors ke liye update karne ke liye <strong>Download data.js</strong> karke apni hosting (GitHub / Vercel) par replace kar dein.
      </div>
      <div class="editor-card">
        <strong>Change Admin PIN</strong>
        <div class="form-group">
          <label for="new-admin-pin">Naya Admin PIN (min 4 characters)</label>
          <input id="new-admin-pin" type="password" placeholder="e.g. apna secret PIN" />
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="save-admin-pin-btn">Update PIN</button>
      </div>
      <div class="export-actions">
        <button type="button" class="btn btn-primary btn-block" id="export-datajs-btn">
          Download data.js (Keep Admin Enabled)
        </button>
        <button type="button" class="btn btn-secondary btn-block" id="export-json-btn">
          Download Backup (JSON)
        </button>
        <button type="button" class="btn btn-secondary btn-block" id="copy-json-btn">
          Copy Details JSON (Chat me paste karne ke liye)
        </button>
        <label class="upload-label" style="justify-content:center;padding:0.7rem;">
          Import Saved JSON Backup
          <input id="import-json-file" type="file" accept="application/json" hidden />
        </label>
        <button type="button" class="btn btn-danger btn-block" id="reset-demo-btn">
          Reset to Published Data
        </button>
      </div>
    `;

    $("save-admin-pin-btn").addEventListener("click", () => {
      const nextPin = $("new-admin-pin").value.trim();
      if (nextPin.length < 4) {
        showToast("PIN kam se kam 4 characters ka rakhein.");
        return;
      }
      data.settings.adminMode = true;
      data.settings.adminPinHash = hashPin(nextPin);
      saveData(true);
      $("new-admin-pin").value = "";
      showToast("Admin PIN update ho gaya! Save karne ke liye Download data.js zaroor karein.");
    });

    $("export-datajs-btn").addEventListener("click", () => {
      const exportObj = clone(data);
      exportObj.settings.enableEditor = false;
      exportObj.settings.adminMode = true;
      if (!exportObj.settings.adminPinHash) {
        exportObj.settings.adminPinHash = (window.PORTFOLIO_DATA?.settings?.adminPinHash) || "589c77ca";
      }
      const content =
        "// Portfolio data (Admin edit enabled via footer Admin / Ctrl+Shift+E / ?admin=1)\nwindow.PORTFOLIO_DATA = " +
        JSON.stringify(exportObj, null, 2) +
        ";\n";
      downloadFile("data.js", content, "application/javascript");
      showToast("data.js download ho gayi (Admin Edit ON)!");
    });

    $("export-json-btn").addEventListener("click", () => {
      downloadFile("portfolio-data.json", JSON.stringify(data, null, 2), "application/json");
      showToast("Backup JSON download ho gaya!");
    });

    $("copy-json-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        showToast("JSON copy ho gaya! Ab chat me paste kar dein.");
      } catch (_) {
        showToast("Copy fail hua — Download Backup JSON use karein.");
      }
    });

    $("import-json-file").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          data = mergeDefaults(window.PORTFOLIO_DATA || {}, parsed);
          saveData(true);
          renderAll();
          renderEditorTabs();
          showToast("Backup import ho gaya!");
        } catch (_) {
          showToast("Invalid JSON file.");
        }
      };
      reader.readAsText(file);
    });

    $("reset-demo-btn").addEventListener("click", () => {
      if (!confirm("Kya aap saari details reset karke demo data wapas lana chahte hain?")) return;
      localStorage.removeItem(STORAGE_KEY);
      data = clone(window.PORTFOLIO_DATA || {});
      renderAll();
      renderEditorTabs();
      showToast("Demo data restore ho gaya.");
    });
  }

  function openAdminModal() {
    if (!isAdminEnabled()) return;
    if (canEdit()) {
      openEditor(activeEditorTab);
      return;
    }
    $("admin-pin-input").value = "";
    $("admin-pin-error").classList.add("hidden");
    $("admin-modal").classList.remove("hidden");
    setTimeout(() => $("admin-pin-input").focus(), 40);
  }

  function closeAdminModal() {
    $("admin-modal").classList.add("hidden");
  }

  // ===========================
  // Events & Init
  // ===========================
  function setupEvents() {
    $("admin-login-btn").addEventListener("click", openAdminModal);
    $("admin-modal-close").addEventListener("click", closeAdminModal);
    $("admin-modal").addEventListener("click", (e) => {
      if (e.target === $("admin-modal")) closeAdminModal();
    });

    $("admin-pin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = $("admin-pin-input").value.trim();
      const expectedHash =
        data.settings.adminPinHash ||
        (window.PORTFOLIO_DATA?.settings?.adminPinHash) ||
        "589c77ca";
      if (hashPin(entered) === expectedHash) {
        setAdminUnlocked(true);
        data = loadData();
        closeAdminModal();
        renderAll();
        openEditor("profile");
        showToast("Admin mode unlocked!");
      } else {
        $("admin-pin-error").classList.remove("hidden");
      }
    });

    $("lock-admin-btn").addEventListener("click", () => {
      setAdminUnlocked(false);
      closeEditor();
      data = loadData();
      renderAll();
      showToast("Admin mode locked.");
    });
    $("theme-toggle").addEventListener("click", () => {
      data.settings.theme = data.settings.theme === "dark" ? "light" : "dark";
      saveData(true);
      renderAll();
    });

    $("mobile-menu-btn").addEventListener("click", () => {
      $("nav-links").classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => $("nav-links").classList.remove("open"));
    });

    $("open-editor-nav").addEventListener("click", () => openEditor(activeEditorTab));
    $("open-editor-fab").addEventListener("click", () => openEditor(activeEditorTab));
    $("close-editor-btn").addEventListener("click", closeEditor);
    $("done-editor-btn").addEventListener("click", () => {
      saveData(false);
      closeEditor();
    });
    $("editor-backdrop").addEventListener("click", closeEditor);

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeEditorTab = btn.dataset.tab;
        renderEditorTabs();
      });
    });

    $("modal-close").addEventListener("click", closeProjectModal);
    $("project-modal").addEventListener("click", (e) => {
      if (e.target === $("project-modal")) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeAdminModal();
        closeEditor();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        openAdminModal();
      }
    });

    $("copy-email-btn").addEventListener("click", async () => {
      const email = data.contact.email || "";
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email copied: ${email}`);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });

    $("contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("msg-name").value.trim();
      const email = $("msg-email").value.trim();
      const body = $("msg-body").value.trim();
      const target = data.contact.email || "";
      if (!target) {
        showToast("Pehle apna email Contact tab me set karein.");
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${body}`);
      window.location.href = `mailto:${target}?subject=${subject}&body=${mailBody}`;
      showToast("Email app open ho rahi hai...");
      e.target.reset();
    });

    // Scroll Reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // Active Nav Highlight
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    window.addEventListener(
      "scroll",
      () => {
        let current = "";
        sections.forEach((sec) => {
          if (window.scrollY >= sec.offsetTop - 160) {
            current = sec.id;
          }
        });
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
        });
      },
      { passive: true }
    );
  }

  renderAll();
  setupEvents();

  if (/[?&]admin=1(?:&|$)/.test(window.location.search) && isAdminEnabled()) {
    openAdminModal();
  }
})();
