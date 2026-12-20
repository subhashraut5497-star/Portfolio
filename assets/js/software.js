/* ==========================================================================
   studio.subhash — Interactive Software Stack Filter & Touch/Hover Notes
   ========================================================================== */

(() => {
  "use strict";

  const filterButtons = Array.from(document.querySelectorAll("[data-sw-filter]"));
  const blocks = Array.from(document.querySelectorAll("[data-discipline]"));
  const cards = Array.from(document.querySelectorAll(".software-card"));

  /* Filter by discipline or learning status */
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.swFilter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      blocks.forEach((block) => {
        if (target === "all") {
          block.hidden = false;
          Array.from(block.querySelectorAll(".software-card")).forEach((c) => {
            c.hidden = false;
          });
          return;
        }

        if (target === "learning") {
          const blockCards = Array.from(block.querySelectorAll(".software-card"));
          let visibleCount = 0;
          blockCards.forEach((c) => {
            const isLearning = c.classList.contains("is-learning");
            c.hidden = !isLearning;
            if (isLearning) visibleCount += 1;
          });
          block.hidden = visibleCount === 0;
          return;
        }

        const match = block.dataset.discipline === target;
        block.hidden = !match;
        if (match) {
          Array.from(block.querySelectorAll(".software-card")).forEach((c) => {
            c.hidden = false;
          });
        }
      });
    });
  });

  /* Tap / Click toggle for mobile touchscreens (and accessible keyboard expansion) */
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const willOpen = !card.classList.contains("is-open");
      cards.forEach((other) => {
        if (other !== card) {
          other.classList.remove("is-open");
          other.setAttribute("aria-expanded", "false");
        }
      });
      card.classList.toggle("is-open", willOpen);
      card.setAttribute("aria-expanded", String(willOpen));
    });
  });
})();
