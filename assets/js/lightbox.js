/* ==========================================================================
   Subhash k. Raut — Architectural Lightbox with 100%–400% Zoom Slider & Pan
   Supports slider zoom, wheel zoom, mouse/touch drag-to-pan, Arrow keys, Esc.
   ========================================================================== */

(() => {
  "use strict";

  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const triggers = Array.from(document.querySelectorAll("[data-lightbox-index]"));
  if (!triggers.length) return;

  const imgEl = document.getElementById("lbImage");
  const imgWrap = document.getElementById("lbImgWrap");
  const stageEl = document.getElementById("lbStage");
  const captionEl = document.getElementById("lbCaption");
  const counterEl = document.getElementById("lbCounter");
  const closeBtn = document.getElementById("lbClose");
  const prevBtn = document.getElementById("lbPrev");
  const nextBtn = document.getElementById("lbNext");

  const zoomSlider = document.getElementById("lbZoomSlider");
  const zoomReadout = document.getElementById("lbZoomReadout");
  const zoomOutBtn = document.getElementById("lbZoomOut");
  const zoomInBtn = document.getElementById("lbZoomIn");
  const zoomResetBtn = document.getElementById("lbZoomReset");

  const items = triggers.map((el) => ({
    src: el.dataset.lightboxSrc,
    alt: el.dataset.lightboxAlt || "",
    caption: el.dataset.lightboxCaption || ""
  }));

  let activeIndex = 0;
  let lastFocused = null;
  let zoomPct = 100;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragBaseX = 0;
  let dragBaseY = 0;
  let swipeStartX = 0;
  let swipeStartY = 0;

  function applyTransform() {
    if (!imgEl || !imgWrap) return;
    const scale = zoomPct / 100;
    if (zoomPct <= 100) {
      panX = 0;
      panY = 0;
    }
    imgEl.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`;
    imgWrap.classList.toggle("is-zoomed", zoomPct > 100);
    if (zoomSlider) zoomSlider.value = String(zoomPct);
    if (zoomReadout) zoomReadout.textContent = `${zoomPct}%`;
  }

  function setZoom(nextPct) {
    zoomPct = Math.min(400, Math.max(100, Math.round(nextPct / 10) * 10));
    applyTransform();
  }

  function renderSlide(index) {
    activeIndex = (index + items.length) % items.length;
    const current = items[activeIndex];
    panX = 0;
    panY = 0;
    setZoom(100);
    imgEl.src = current.src;
    imgEl.alt = current.alt;
    captionEl.textContent = current.caption;
    counterEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
  }

  function openLightbox(index) {
    lastFocused = document.activeElement;
    renderSlide(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setZoom(100);
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.dataset.lightboxIndex) || 0);
    });
  });

  document.querySelectorAll("[data-lightbox-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.dataset.lightboxOpen) || 0);
    });
  });

  prevBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    renderSlide(activeIndex - 1);
  });

  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    renderSlide(activeIndex + 1);
  });

  zoomSlider?.addEventListener("input", (e) => {
    setZoom(Number(e.target.value));
  });

  zoomOutBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(zoomPct - 30);
  });

  zoomInBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(zoomPct + 30);
  });

  zoomResetBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    panX = 0;
    panY = 0;
    setZoom(100);
  });

  /* Double click image to toggle quick 220% zoom or reset */
  imgEl?.addEventListener("dblclick", (e) => {
    e.stopPropagation();
    if (zoomPct > 100) {
      panX = 0;
      panY = 0;
      setZoom(100);
    } else {
      setZoom(220);
    }
  });

  /* Mouse wheel zoom inside lightbox */
  stageEl?.addEventListener(
    "wheel",
    (e) => {
      if (!lightbox.classList.contains("open")) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 20 : -20;
      setZoom(zoomPct + delta);
    },
    { passive: false }
  );

  /* Mouse drag-to-pan when zoomed */
  imgWrap?.addEventListener("mousedown", (e) => {
    if (zoomPct <= 100) return;
    e.preventDefault();
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragBaseX = panX;
    dragBaseY = panY;
    imgWrap.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    panX = dragBaseX + (e.clientX - dragStartX);
    panY = dragBaseY + (e.clientY - dragStartY);
    applyTransform();
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    imgWrap?.classList.remove("is-dragging");
  });

  /* Touch drag-to-pan (when zoomed) or swipe Next/Prev (at 100%) */
  stageEl?.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      if (zoomPct > 100) {
        isDragging = true;
        dragStartX = t.clientX;
        dragStartY = t.clientY;
        dragBaseX = panX;
        dragBaseY = panY;
      } else {
        swipeStartX = t.clientX;
        swipeStartY = t.clientY;
      }
    },
    { passive: true }
  );

  stageEl?.addEventListener(
    "touchmove",
    (e) => {
      if (!isDragging || zoomPct <= 100 || e.touches.length !== 1) return;
      const t = e.touches[0];
      panX = dragBaseX + (t.clientX - dragStartX);
      panY = dragBaseY + (t.clientY - dragStartY);
      applyTransform();
    },
    { passive: true }
  );

  stageEl?.addEventListener(
    "touchend",
    (e) => {
      if (isDragging) {
        isDragging = false;
        return;
      }
      if (!lightbox.classList.contains("open") || zoomPct > 100) return;
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - swipeStartX;
      const dy = e.changedTouches[0].clientY - swipeStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0) renderSlide(activeIndex + 1);
        else renderSlide(activeIndex - 1);
      }
    },
    { passive: true }
  );

  closeBtn?.addEventListener("click", closeLightbox);

  /* Click dark backdrop outside image to close */
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target === stageEl || e.target === imgWrap) {
      closeLightbox();
    }
  });

  /* Keyboard shortcuts */
  window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") renderSlide(activeIndex - 1);
    else if (e.key === "ArrowRight") renderSlide(activeIndex + 1);
    else if (e.key === "+" || e.key === "=") setZoom(zoomPct + 25);
    else if (e.key === "-") setZoom(zoomPct - 25);
    else if (e.key === "0") {
      panX = 0;
      panY = 0;
      setZoom(100);
    }
  });

  /* Drawing sheet category filtering */
  const drawFilters = Array.from(document.querySelectorAll("[data-draw-filter]"));
  const drawCards = Array.from(document.querySelectorAll("[data-draw-cat]"));
  const drawCount = document.getElementById("drawingCount");

  drawFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.drawFilter;
      drawFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      drawCards.forEach((card) => {
        const match = target === "all" || card.dataset.drawCat === target;
        card.hidden = !match;
        if (match) visible += 1;
      });
      if (drawCount) {
        drawCount.textContent = `Showing ${visible} of ${drawCards.length} sheets`;
      }
    });
  });
})();
