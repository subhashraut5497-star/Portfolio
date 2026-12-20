/* ==========================================================================
   Subhash k. Raut (studio.subhash) — Shared Nav, Blueprint Toggle & Clipboard
   ========================================================================== */

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* 1. Toast feedback helper */
  let toastTimer = null;
  window.showStudioToast = (message) => {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  };

  /* 2. Blueprint Polarity Switch (Drafting Vellum <-> Classic Cyanotype Blue) */
  const bpBtn = $("#blueprintToggle");
  const savedMode = localStorage.getItem("subhash-blueprint-mode");
  if (savedMode === "cyanotype") {
    document.documentElement.setAttribute("data-blueprint", "cyanotype");
    if (bpBtn) bpBtn.textContent = "Vellum Sheet";
  }

  bpBtn?.addEventListener("click", () => {
    const isCyan = document.documentElement.getAttribute("data-blueprint") === "cyanotype";
    const next = isCyan ? "vellum" : "cyanotype";
    if (next === "cyanotype") {
      document.documentElement.setAttribute("data-blueprint", "cyanotype");
      bpBtn.textContent = "Vellum Sheet";
      window.showStudioToast("Cyanotype blueprint mode enabled");
    } else {
      document.documentElement.removeAttribute("data-blueprint");
      bpBtn.textContent = "Cyanotype";
      window.showStudioToast("Drafting vellum sheet enabled");
    }
    localStorage.setItem("subhash-blueprint-mode", next);
  });

  /* 3. Mobile slide-out drawer navigation */
  const menuBtn = $("#menuBtn");
  const siteNav = $("#siteNav");
  const backdrop = $("#drawerBackdrop");

  function setDrawer(open) {
    if (!menuBtn || !siteNav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("open", open);
    backdrop?.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuBtn?.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setDrawer(!isOpen);
  });

  backdrop?.addEventListener("click", () => setDrawer(false));

  $$(".nav-link", siteNav || document).forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav?.classList.contains("open")) {
      setDrawer(false);
      menuBtn?.focus();
    }
  });

  /* 4. One-click Copy Phone Number (+977 9761979356) */
  const VERIFIED_PHONE = "+977 9761979356";

  $$("[data-copy-phone]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const originalText = btn.dataset.originalLabel || btn.textContent.trim();
      btn.dataset.originalLabel = originalText;

      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(VERIFIED_PHONE);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        const tempInput = document.createElement("input");
        tempInput.value = VERIFIED_PHONE;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      if (copied) {
        btn.textContent = "Copied!";
        window.showStudioToast("Copied +977 9761979356");
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      } else {
        window.showStudioToast(VERIFIED_PHONE);
      }
    });
  });

  /* 5. Blueprint sheet scroll reveal */
  const revealEls = $$(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }
})();
