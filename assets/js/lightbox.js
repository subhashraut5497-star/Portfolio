/* ==========================================================================
   studio.subhash — Interactive Architectural Lightbox (residence-chitwan.html)
   Supports zoom, Next/Prev buttons, ArrowLeft/ArrowRight/Escape keys, and mobile swipe.
   ========================================================================== */

(() => {
  "use strict";

  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const triggers = Array.from(document.querySelectorAll("[data-lightbox-index]"));
  if (!triggers.length) return;

  const imgEl = document.getElementById("lbImage");
  const captionEl = document.getElementById("lbCaption");
  const counterEl = document.getElementById("lbCounter");
  const closeBtn = document.getElementById("lbClose");
  const prevBtn = document.getElementById("lbPrev");
  const nextBtn = document.getElementById("lbNext");
  const zoomBtn = document.getElementById("lbZoom");

  const items = triggers.map((el) => ({
    src: el.dataset.lightboxSrc,
    alt: el.dataset.lightboxAlt || "",
    caption: el.dataset.lightboxCaption || "",
    trigger: el
  }));

  let activeIndex = 0;
  let lastFocused = null;
  let touchStartX = 0;
  let touchStartY = 0;

  function setZoom(zoomed) {
    if (!imgEl || !zoomBtn) return;
    imgEl.classList.toggle("zoomed", zoomed);
    zoomBtn.setAttribute("aria-pressed", String(zoomed));
    zoomBtn.textContent = zoomed ? "100%" : "Zoom";
  }

  function renderSlide(index) {
    activeIndex = (index + items.length) % items.length;
    const current = items[activeIndex];
    setZoom(false);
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
    setZoom(false);
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.lightboxIndex) || 0;
      openLightbox(idx);
    });
  });

  document.querySelectorAll("[data-lightbox-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.lightboxOpen) || 0;
      openLightbox(idx);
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

  zoomBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(!imgEl.classList.contains("zoomed"));
  });

  imgEl?.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(!imgEl.classList.contains("zoomed"));
  });

  closeBtn?.addEventListener("click", closeLightbox);

  /* Tap dark backdrop around image to close */
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) {
      closeLightbox();
    }
  });

  /* Keyboard controls */
  window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") renderSlide(activeIndex - 1);
    else if (e.key === "ArrowRight") renderSlide(activeIndex + 1);
  });

  /* Drawing sheet category filtering (Plans / Section & Elevations / Structural) */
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

  /* Mobile swipe navigation (OnePlus 9RT friendly) */
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (e) => {
      if (!lightbox.classList.contains("open") || imgEl.classList.contains("zoomed")) return;
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0) renderSlide(activeIndex + 1);
        else renderSlide(activeIndex - 1);
      }
    },
    { passive: true }
  );
})();
