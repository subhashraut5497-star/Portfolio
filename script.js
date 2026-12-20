/* ==========================================================================
   studio.subhash — Interactive Portfolio Controller
   ========================================================================== */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    heroIndex: 0,
    category: "All",
    sort: "index",
    view: "grid",
    activeProjectId: null,
    activeGalleryIndex: 0,
    activeModalTab: "overview",
    activeProcessIndex: 0,
    activeSkillGroup: Object.keys(DATA.skillGroups)[0],
    selectedTopic: "Architecture"
  };

  // Helper shortcuts
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* --------------------------------------------------------------------------
     Theme Toggle (persisted)
     -------------------------------------------------------------------------- */
  const savedTheme = localStorage.getItem("subhash-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  $("#themeToggle")?.addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme");
    const next = curr === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("subhash-theme", next);
    showToast(next === "dark" ? "Switched to Dusk theme" : "Switched to Limestone theme");
  });

  /* --------------------------------------------------------------------------
     Live Kathmandu NPT Clock
     -------------------------------------------------------------------------- */
  function updateClock() {
    const el = $("#ktmClock");
    if (!el) return;
    try {
      const timeStr = new Intl.DateTimeFormat("en-US", {
        timeZone: DATA.profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      el.textContent = `KTM · ${timeStr} NPT`;
    } catch {
      el.textContent = "KTM · NPT +5:45";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* --------------------------------------------------------------------------
     Scroll Progress & Mobile Menu & Active Nav
     -------------------------------------------------------------------------- */
  const progressBar = $("#scrollProgressBar");
  const navLinks = $$(".site-nav a");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (progressBar && max > 0) {
        progressBar.style.width = `${(h.scrollTop / max) * 100}%`;
      }
      // Subtle parallax on hero banner
      const heroImg = $("#heroStageImg");
      if (heroImg && window.scrollY < 900) {
        heroImg.style.transform = `scale(1.03) translateY(${window.scrollY * 0.04}px)`;
      }
      // Highlight current section
      let current = "";
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 150) {
          current = `#${sec.id}`;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === current);
      });
    },
    { passive: true }
  );

  const menuToggle = $("#menuToggle");
  const siteNav = $("#siteNav");
  menuToggle?.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* --------------------------------------------------------------------------
     Hero Featured Switcher
     -------------------------------------------------------------------------- */
  const featuredProjects = DATA.projects.filter((p) => p.featured).slice(0, 3);
  const heroSwitcher = $("#heroSwitcher");

  function renderHeroStage(idx) {
    state.heroIndex = idx;
    const p = featuredProjects[idx];
    if (!p) return;

    const img = $("#heroStageImg");
    const targetSrc = idx === 0 ? "Images/hero-banner.jpg" : p.cover;
    img.style.opacity = "0.25";
    setTimeout(() => {
      img.src = targetSrc;
      img.alt = p.coverAlt;
      img.style.opacity = "1";
    }, 150);

    $("#heroStageIndex").textContent = `FEATURED · 0${idx + 1} / 0${featuredProjects.length}`;
    $("#heroStageTitle").textContent = p.title;
    $("#heroStageMeta").textContent = p.heroSummary;
    $("#heroStageOpenBtn").onclick = () => openProjectModal(p.id);

    $$(".switcher-item", heroSwitcher).forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
      btn.setAttribute("aria-selected", String(i === idx));
    });
  }

  heroSwitcher.innerHTML = featuredProjects
    .map(
      (p, i) => `
      <button type="button" class="switcher-item ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-hidx="${i}">
        <span class="sw-top"><span>0${i + 1} / ${p.category.toUpperCase()}</span><span>${p.year}</span></span>
        <span class="sw-title">${p.title}</span>
      </button>
    `
    )
    .join("");

  $$(".switcher-item", heroSwitcher).forEach((btn) => {
    btn.addEventListener("click", () => renderHeroStage(Number(btn.dataset.hidx)));
  });
  renderHeroStage(0);

  /* --------------------------------------------------------------------------
     Metrics Strip + Animated Counters
     -------------------------------------------------------------------------- */
  const metricsStrip = $("#metricsStrip");
  metricsStrip.innerHTML = DATA.metrics
    .map(
      (m) => `
      <div class="metric-item">
        <strong data-target="${m.value}" data-suffix="${m.suffix}">0${m.suffix}</strong>
        <span>${m.label}</span>
        <small>${m.meta}</small>
      </div>
    `
    )
    .join("");

  let countersStarted = false;
  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    $$("[data-target]", metricsStrip).forEach((el) => {
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const duration = 900;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = `${target >= 1000 && suffix ? val.toLocaleString() : val}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* --------------------------------------------------------------------------
     Selected Works — Filter, Sort, Grid / Index Views
     -------------------------------------------------------------------------- */
  const categories = ["All", ...new Set(DATA.projects.map((p) => p.category))];
  const filterTabs = $("#filterTabs");
  filterTabs.innerHTML = categories
    .map(
      (cat) => `
      <button type="button" class="filter-btn ${cat === "All" ? "active" : ""}" role="tab" aria-selected="${cat === "All"}" data-cat="${cat}">
        ${cat}
      </button>
    `
    )
    .join("");

  function getFilteredProjects() {
    let list = DATA.projects.filter(
      (p) => state.category === "All" || p.category === state.category
    );
    switch (state.sort) {
      case "year-desc":
        list = [...list].sort((a, b) => b.year - a.year || a.index.localeCompare(b.index));
        break;
      case "year-asc":
        list = [...list].sort((a, b) => a.year - b.year || a.index.localeCompare(b.index));
        break;
      case "area-desc":
        list = [...list].sort((a, b) => b.area - a.area);
        break;
      default:
        list = [...list].sort((a, b) => a.index.localeCompare(b.index));
    }
    return list;
  }

  function renderWorks() {
    const list = getFilteredProjects();
    $("#projectCount").textContent = `Showing ${list.length} of ${DATA.projects.length}`;

    const grid = $("#workGrid");
    const indexWrap = $("#workIndex");
    const indexRows = $("#workIndexRows");

    grid.innerHTML = list
      .map(
        (p) => `
        <article class="project-card" tabindex="0" role="button" aria-label="Open case study: ${p.title}" data-id="${p.id}">
          <div class="card-media">
            <img src="${p.cover}" alt="${p.coverAlt}" loading="lazy" />
            <span class="card-badge">${p.index} · ${p.category}</span>
            <span class="card-arrow" aria-hidden="true">↗</span>
          </div>
          <div class="card-body">
            <div class="card-meta-top">
              <span>${p.location}</span>
              <span>${p.year}</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.excerpt}</p>
            <div class="card-foot">
              <span>${p.areaLabel}</span>
              <strong>View Monograph →</strong>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    indexRows.innerHTML = list
      .map(
        (p) => `
        <button type="button" class="index-row" data-id="${p.id}">
          <span class="index-mono">${p.index}</span>
          <span class="index-title">${p.title}</span>
          <span class="index-cell hide-sm">${p.location}</span>
          <span class="index-mono hide-sm">${p.category}</span>
          <span class="index-mono hide-sm">${p.areaLabel}</span>
          <span class="index-mono">${p.year}</span>
          <span aria-hidden="true">↗</span>
        </button>
      `
      )
      .join("");

    grid.classList.toggle("hidden", state.view !== "grid");
    indexWrap.classList.toggle("hidden", state.view !== "index");
    if (state.view !== "index") $("#indexPreview")?.classList.remove("visible");

    $$(".project-card", grid).forEach((card) => {
      card.addEventListener("click", () => openProjectModal(card.dataset.id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(card.dataset.id);
        }
      });
    });
    $$(".index-row", indexRows).forEach((row) => {
      row.addEventListener("click", () => openProjectModal(row.dataset.id));
      row.addEventListener("mouseenter", () => {
        const proj = DATA.projects.find((p) => p.id === row.dataset.id);
        const preview = $("#indexPreview");
        const img = $("#indexPreviewImg");
        if (proj && preview && img && window.matchMedia("(hover: hover)").matches) {
          img.src = proj.cover;
          preview.classList.add("visible");
        }
      });
      row.addEventListener("mousemove", (e) => {
        const preview = $("#indexPreview");
        if (preview) {
          preview.style.left = `${e.clientX}px`;
          preview.style.top = `${e.clientY}px`;
        }
      });
      row.addEventListener("mouseleave", () => {
        $("#indexPreview")?.classList.remove("visible");
      });
    });
  }

  $$(".filter-btn", filterTabs).forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      $$(".filter-btn", filterTabs).forEach((b) => {
        const active = b.dataset.cat === state.category;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderWorks();
    });
  });

  $("#sortSelect")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderWorks();
  });

  $$(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      $$(".view-btn").forEach((b) => {
        const active = b.dataset.view === state.view;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderWorks();
    });
  });

  renderWorks();

  /* --------------------------------------------------------------------------
     Interactive Passive Solar Section Diagram
     -------------------------------------------------------------------------- */
  const seasonSlider = $("#seasonSlider");

  function updateSolarLab(val) {
    const t = val / 100; // 0 = winter, 0.5 = equinox, 1 = summer

    // Solar altitude interpolates from 38° (winter) to 85° (summer)
    const angle = Math.round(38 + 47 * t);
    // Sun arc coordinate along upper sky
    const sunX = 145 + t * 235;
    const sunY = 175 - Math.sin(t * 1.45) * 112;

    $("#sunDisc")?.setAttribute("transform", `translate(${sunX.toFixed(1)}, ${sunY.toFixed(1)})`);

    // Sunbeam polygon reaching deep inside during winter, blocked by eave in summer
    const beamTargetX = 545 - t * 225;
    const beamTargetY = 268 - t * 88;
    const beamBottomX = 335 - t * 50;
    const beamPoints = `${sunX.toFixed(1)},${sunY.toFixed(1)} 330,168 ${beamTargetX.toFixed(1)},${beamTargetY.toFixed(1)} ${beamBottomX.toFixed(1)},268`;
    $("#sunBeamPoly")?.setAttribute("points", beamPoints);

    // Sky warmth shifts subtly
    const topColor = t < 0.5 ? "#c5d2dc" : "#b8cde0";
    const botColor = t < 0.5 ? "#f2e3cf" : "#f5efe6";
    $("#skyStopTop")?.setAttribute("stop-color", topColor);
    $("#skyStopBottom")?.setAttribute("stop-color", botColor);

    // Snow, thermal glow, hearth, and ventilation response
    $("#snowCap")?.setAttribute("opacity", String(Math.max(0, 0.92 - t * 1.45)));
    $("#thermalGlowRect")?.setAttribute("opacity", String(Math.max(0.08, 0.85 - t * 0.78)));
    $("#floorGlowRect")?.setAttribute("opacity", String(Math.max(0, 0.45 - t * 0.48)));
    $("#hearthGlow")?.setAttribute("opacity", String(Math.max(0.12, 1 - t * 0.9)));
    $("#ventArrows")?.setAttribute("opacity", String(Math.min(0.95, 0.1 + t * 0.9)));

    const angleTag = $("#angleTag");
    if (angleTag) {
      angleTag.setAttribute("x", String(Math.max(38, sunX - 115)));
      angleTag.setAttribute("y", String(Math.max(40, sunY + 34)));
      angleTag.textContent = `SOLAR ALT · ${angle}°`;
    }

    const outdoor = Math.round(-12 + 30 * t);
    const indoor = Math.round(18 + 3 * t);
    $("#cmOutdoor").textContent = `${outdoor > 0 ? "+" : ""}${outdoor}°C`;
    $("#cmIndoor").textContent = `+${indoor}°C`;
    $("#cmAngle").textContent = `${angle}°`;

    if (t < 0.35) {
      $("#seasonTitle").textContent = "Winter Solstice · Heating Mode";
      $("#cmMode").textContent = "Thermal Charge";
      $("#seasonSummary").textContent =
        "Low 38° winter sunlight bypasses the 1.4 m overhang, saturating the vented Trombe wall and dark slate floor slab. Absorbed solar radiation reradiates steadily across sub-zero nights.";
    } else if (t < 0.72) {
      $("#seasonTitle").textContent = "Equinox · Balanced Transition";
      $("#cmMode").textContent = "Hybrid Moderation";
      $("#seasonSummary").textContent =
        "At intermediate altitude, the deep eave gently trims peak midday glare while preserving warm afternoon edge light across the hearth zone and rammed-earth core.";
    } else {
      $("#seasonTitle").textContent = "Summer Solstice · Cooling Mode";
      $("#cmMode").textContent = "Cross Ventilation";
      $("#seasonSummary").textContent =
        "High 85° solar radiation is fully intercepted by the extended roof overhang. Operable south-to-north vents flush daytime warmth while cool limestone walls dampen peak afternoon swings.";
    }

    $$(".preset-btn").forEach((btn) => {
      const target = Number(btn.dataset.season);
      btn.classList.toggle("active", Math.abs(target - val) < 18);
    });
  }

  seasonSlider?.addEventListener("input", (e) => updateSolarLab(Number(e.target.value)));
  $$(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.season);
      seasonSlider.value = val;
      updateSolarLab(val);
    });
  });
  updateSolarLab(0);

  /* --------------------------------------------------------------------------
     Process Workflow Switcher
     -------------------------------------------------------------------------- */
  const processTabs = $("#processTabs");
  const processDetail = $("#processDetail");

  function renderProcess(idx) {
    state.activeProcessIndex = idx;
    const step = DATA.processSteps[idx];
    $$(".process-tab-btn", processTabs).forEach((b, i) => {
      b.classList.toggle("active", i === idx);
      b.setAttribute("aria-selected", String(i === idx));
    });
    processDetail.innerHTML = `
      <div>
        <span class="mono micro-label">PHASE ${step.num} / 0${DATA.processSteps.length}</span>
        <h3>${step.title}</h3>
        <p>${step.summary}</p>
      </div>
      <div class="process-meta-grid">
        <div>
          <span class="mono micro-label">KEY DELIVERABLES</span>
          <ul class="process-deliverables">
            ${step.deliverables.map((d) => `<li>${d}</li>`).join("")}
          </ul>
        </div>
        <div>
          <span class="mono micro-label">PRIMARY TOOLS</span>
          <p style="font-weight:500;margin-bottom:14px;">${step.tools}</p>
          <span class="mono micro-label">${step.metricLabel}</span>
          <p class="mono" style="color:var(--accent);font-size:0.95rem;">${step.metricValue}</p>
        </div>
      </div>
    `;
  }

  processTabs.innerHTML = DATA.processSteps
    .map(
      (s, i) => `
      <button type="button" class="process-tab-btn ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-pidx="${i}">
        <span class="process-tab-num">${s.num}</span>
        <span class="process-tab-title">${s.title}</span>
      </button>
    `
    )
    .join("");

  $$(".process-tab-btn", processTabs).forEach((btn) => {
    btn.addEventListener("click", () => renderProcess(Number(btn.dataset.pidx)));
  });
  renderProcess(0);

  /* --------------------------------------------------------------------------
     Skills, Timeline & Recognition
     -------------------------------------------------------------------------- */
  const skillTabBar = $("#skillTabBar");
  const skillBars = $("#skillBars");
  const skillKeys = Object.keys(DATA.skillGroups);

  skillTabBar.innerHTML = skillKeys
    .map(
      (key, i) => `
      <button type="button" class="skill-tab ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-skey="${key}">
        ${key}
      </button>
    `
    )
    .join("");

  function renderSkills(key) {
    state.activeSkillGroup = key;
    $$(".skill-tab", skillTabBar).forEach((b) => {
      const active = b.dataset.skey === key;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    const list = DATA.skillGroups[key] || [];
    skillBars.innerHTML = list
      .map(
        (s) => `
        <div class="skill-row">
          <div class="skill-row-head">
            <strong>${s.name}</strong>
            <span>${s.level}%</span>
          </div>
          <div class="skill-track">
            <div class="skill-fill" data-width="${s.level}%"></div>
          </div>
          <div class="skill-note">${s.note}</div>
        </div>
      `
      )
      .join("");
    requestAnimationFrame(() => {
      $$(".skill-fill", skillBars).forEach((bar) => {
        bar.style.width = bar.dataset.width;
      });
    });
  }

  $$(".skill-tab", skillTabBar).forEach((btn) => {
    btn.addEventListener("click", () => renderSkills(btn.dataset.skey));
  });
  renderSkills(state.activeSkillGroup);

  $("#timelineList").innerHTML = DATA.timeline
    .map(
      (item) => `
      <div class="timeline-item">
        <span class="timeline-year">${item.year}</span>
        <div>
          <h4>${item.role}</h4>
          <div class="timeline-org">${item.org}</div>
          <p class="timeline-detail">${item.detail}</p>
        </div>
      </div>
    `
    )
    .join("");

  $("#recognitionList").innerHTML = DATA.recognition
    .map(
      (r) => `
      <div class="rec-item">
        <span class="year">${r.year}</span>
        <div>
          <strong>${r.title}</strong>
          <small>${r.meta}</small>
        </div>
      </div>
    `
    )
    .join("");

  /* --------------------------------------------------------------------------
     Case-Study Monograph Modal
     -------------------------------------------------------------------------- */
  const projectModal = $("#projectModal");

  function renderModalGallery(proj) {
    const g = proj.gallery[state.activeGalleryIndex] || proj.gallery[0];
    $("#modalMainImg").src = g.src;
    $("#modalMainImg").alt = g.alt;
    $("#modalImgCaption").textContent = g.caption;

    const multi = proj.gallery.length > 1;
    $("#galleryPrev").classList.toggle("hidden", !multi);
    $("#galleryNext").classList.toggle("hidden", !multi);

    const thumbs = $("#modalThumbs");
    thumbs.classList.toggle("hidden", !multi);
    thumbs.innerHTML = proj.gallery
      .map(
        (item, i) => `
        <button type="button" class="thumb-btn ${i === state.activeGalleryIndex ? "active" : ""}" data-gidx="${i}" aria-label="View image ${i + 1}">
          <img src="${item.src}" alt="${item.alt}" />
        </button>
      `
      )
      .join("");
    $$(".thumb-btn", thumbs).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeGalleryIndex = Number(btn.dataset.gidx);
        renderModalGallery(proj);
      });
    });
  }

  function renderModalTab(proj) {
    const wrap = $("#modalTabContent");
    $$(".m-tab").forEach((t) => t.classList.toggle("active", t.dataset.mtab === state.activeModalTab));

    if (state.activeModalTab === "overview") {
      wrap.innerHTML = proj.overview.map((p) => `<p>${p}</p>`).join("");
    } else if (state.activeModalTab === "climate") {
      wrap.innerHTML = `<ul class="modal-bullets">${proj.climateStrategy
        .map((c) => `<li>${c}</li>`)
        .join("")}</ul>`;
    } else if (state.activeModalTab === "materials") {
      wrap.innerHTML = `<div class="modal-mat-list">${proj.materials
        .map(
          (m) => `
          <div class="mat-card">
            <div class="mat-swatch" style="background:${m.swatch}"></div>
            <strong>${m.name}</strong>
            <small>${m.note}</small>
          </div>
        `
        )
        .join("")}</div>`;
    } else {
      wrap.innerHTML = `<ul class="modal-bullets">${proj.deliverables
        .map((d) => `<li>${d}</li>`)
        .join("")}</ul>`;
    }
  }

  function openProjectModal(id) {
    $("#indexPreview")?.classList.remove("visible");
    const proj = DATA.projects.find((p) => p.id === id);
    if (!proj) return;
    state.activeProjectId = id;
    state.activeGalleryIndex = 0;
    state.activeModalTab = "overview";

    $("#modalIndex").textContent = proj.index;
    $("#modalCategory").textContent = proj.category;
    $("#modalYear").textContent = proj.year;
    $("#modalTitle").textContent = proj.title;
    $("#modalSubtitle").textContent = proj.subtitle;

    $("#modalSpecsList").innerHTML = Object.entries(proj.specs)
      .map(
        ([k, v]) => `
        <div class="spec-row">
          <dt>${k}</dt>
          <dd>${v}</dd>
        </div>
      `
      )
      .join("");

    $("#modalSoftwareChips").innerHTML = proj.software
      .map((s) => `<span class="chip">${s}</span>`)
      .join("");

    renderModalGallery(proj);
    renderModalTab(proj);

    projectModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    $("#modalScroll").scrollTop = 0;
  }

  function closeProjectModal() {
    projectModal.classList.add("hidden");
    document.body.style.overflow = "";
    state.activeProjectId = null;
  }

  function stepProject(delta) {
    if (!state.activeProjectId) return;
    const idx = DATA.projects.findIndex((p) => p.id === state.activeProjectId);
    const nextIdx = (idx + delta + DATA.projects.length) % DATA.projects.length;
    openProjectModal(DATA.projects[nextIdx].id);
  }

  $("#modalCloseBtn")?.addEventListener("click", closeProjectModal);
  $("#modalPrevProj")?.addEventListener("click", () => stepProject(-1));
  $("#modalNextProj")?.addEventListener("click", () => stepProject(1));
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  $("#galleryPrev")?.addEventListener("click", () => {
    const proj = DATA.projects.find((p) => p.id === state.activeProjectId);
    if (!proj) return;
    state.activeGalleryIndex =
      (state.activeGalleryIndex - 1 + proj.gallery.length) % proj.gallery.length;
    renderModalGallery(proj);
  });
  $("#galleryNext")?.addEventListener("click", () => {
    const proj = DATA.projects.find((p) => p.id === state.activeProjectId);
    if (!proj) return;
    state.activeGalleryIndex = (state.activeGalleryIndex + 1) % proj.gallery.length;
    renderModalGallery(proj);
  });

  $$(".m-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeModalTab = btn.dataset.mtab;
      const proj = DATA.projects.find((p) => p.id === state.activeProjectId);
      if (proj) renderModalTab(proj);
    });
  });

  /* --------------------------------------------------------------------------
     CV Modal
     -------------------------------------------------------------------------- */
  const cvModal = $("#cvModal");
  $("#cvWorkList").innerHTML = DATA.projects
    .map((p) => `<li><strong>${p.title}</strong> (${p.year}) — ${p.category}, ${p.location} · ${p.areaLabel}</li>`)
    .join("");

  $("#openCvBtn")?.addEventListener("click", () => {
    cvModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });
  const closeCv = () => {
    cvModal.classList.add("hidden");
    document.body.style.overflow = "";
  };
  $("#cvCloseBtn")?.addEventListener("click", closeCv);
  cvModal?.addEventListener("click", (e) => {
    if (e.target === cvModal) closeCv();
  });
  $("#printCvBtn")?.addEventListener("click", () => window.print());

  // Global keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!projectModal.classList.contains("hidden")) closeProjectModal();
      if (!cvModal.classList.contains("hidden")) closeCv();
    } else if (!projectModal.classList.contains("hidden")) {
      if (e.key === "ArrowRight") stepProject(1);
      if (e.key === "ArrowLeft") stepProject(-1);
    }
  });

  /* --------------------------------------------------------------------------
     Copy Email Helpers
     -------------------------------------------------------------------------- */
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(DATA.profile.email);
      showToast(`Copied: ${DATA.profile.email}`);
    } catch {
      showToast(DATA.profile.email);
    }
  }
  $("#copyEmailBtn")?.addEventListener("click", copyEmail);
  $("#aboutCopyEmail")?.addEventListener("click", copyEmail);

  /* --------------------------------------------------------------------------
     Contact Form Validation & Mailto Handoff
     -------------------------------------------------------------------------- */
  $$(".topic-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.selectedTopic = pill.dataset.topic;
      $$(".topic-pill").forEach((p) => p.classList.toggle("active", p === pill));
    });
  });

  const contactForm = $("#contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#senderName").value.trim();
    const email = $("#senderEmail").value.trim();
    const msg = $("#senderMessage").value.trim();

    let valid = true;
    $("#errName").textContent = name.length < 2 ? ((valid = false), "Please enter your name.") : "";
    $("#errEmail").textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? ((valid = false), "Please enter a valid email address.")
      : "";
    $("#errMessage").textContent = msg.length < 10 ? ((valid = false), "Please include a short project note.") : "";

    if (!valid) return;

    const subject = encodeURIComponent(`[studio.subhash · ${state.selectedTopic}] Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${state.selectedTopic}\n\n${msg}`);
    $("#mailtoLaunch").href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
    $("#formSuccess").classList.remove("hidden");
    showToast("Inquiry draft prepared");
  });

  $("#resetFormBtn")?.addEventListener("click", () => {
    contactForm.reset();
    $("#formSuccess").classList.add("hidden");
  });

  /* --------------------------------------------------------------------------
     Back to top & Current Year & Scroll Reveal
     -------------------------------------------------------------------------- */
  $("#backToTopBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("#yearNow").textContent = String(new Date().getFullYear());

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.id === "metricsStrip") animateCounters();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  $$(".reveal").forEach((el) => observer.observe(el));
})();
