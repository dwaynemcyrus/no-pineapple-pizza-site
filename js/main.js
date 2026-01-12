// Entry point for site behaviors.
(() => {
  const toc = document.querySelector(".toc");
  if (!toc) return;

  const links = Array.from(toc.querySelectorAll("a"));
  const targets = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0.1,
    }
  );

  targets.forEach((target) => observer.observe(target));

  const fab = document.querySelector(".toc-fab");
  const overlay = document.querySelector(".toc-overlay");
  const overlayNav = document.querySelector(".toc-overlay-nav");
  const overlayClose = document.querySelector(".toc-overlay-close");
  if (!fab || !overlay || !overlayNav || !overlayClose) return;

  const mq = window.matchMedia("(max-width: 1023px)");
  const tocClone = toc.querySelector("ul")?.cloneNode(true);
  if (tocClone) {
    overlayNav.appendChild(tocClone);
  }

  const setFabVisible = (visible) => {
    fab.classList.toggle("is-visible", visible);
  };

  const setOverlayOpen = (open) => {
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", (!open).toString());
    fab.setAttribute("aria-expanded", open.toString());
    document.body.classList.toggle("is-overlay-open", open);
  };

  const updateFabVisibility = () => {
    const isBelowToc = toc.getBoundingClientRect().bottom < 0;
    setFabVisible(mq.matches && isBelowToc);
    if (!mq.matches) {
      setOverlayOpen(false);
    }
  };

  updateFabVisibility();

  mq.addEventListener("change", updateFabVisibility);
  window.addEventListener("scroll", updateFabVisibility, { passive: true });
  window.addEventListener("resize", updateFabVisibility);

  fab.addEventListener("click", () => {
    const isOpen = overlay.classList.contains("is-open");
    setOverlayOpen(!isOpen);
  });

  overlayClose.addEventListener("click", () => {
    setOverlayOpen(false);
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      setOverlayOpen(false);
    }
  });

  overlayNav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) {
      setOverlayOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setOverlayOpen(false);
    }
  });
})();
