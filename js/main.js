// Entry point for site behaviors.
(() => {
  const fab = document.querySelector(".toc-fab");
  const fabNav = document.querySelector(".toc-fab-nav");
  const overlay = document.querySelector(".toc-overlay");
  const overlayNav = document.querySelector(".toc-overlay-nav");
  const overlayClose = document.querySelector(".toc-overlay-close");
  const heroActions = document.querySelector(".hero-actions");
  if (
    !fab ||
    !fabNav ||
    !overlay ||
    !overlayNav ||
    !overlayClose ||
    !heroActions
  ) {
    return;
  }

  const mqMobile = window.matchMedia("(max-width: 1023px)");
  const tocList = fabNav.querySelector("ul");
  if (!tocList) return;
  const tocClone = tocList.cloneNode(true);
  overlayNav.appendChild(tocClone);

  const links = Array.from(fabNav.querySelectorAll("a"));
  const targets = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let allLinks = [
    ...links,
    ...overlayNav.querySelectorAll("a"),
    ...fabNav.querySelectorAll("a"),
  ];

  const setActive = (id) => {
    allLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
    });
  };

  const updateActiveByScroll = () => {
    const offset = window.innerHeight * 0.3;
    let activeId = targets[0]?.id;

    targets.forEach((target) => {
      const top = target.getBoundingClientRect().top;
      if (top <= offset) {
        activeId = target.id;
      }
    });

    if (activeId) {
      setActive(activeId);
    }
  };

  const setFabVisible = (visible) => {
    fab.classList.toggle("is-visible", visible);
  };

  const setOverlayOpen = (open) => {
    const shouldOpen = open && mqMobile.matches;
    overlay.classList.toggle("is-open", shouldOpen);
    overlay.setAttribute("aria-hidden", (!shouldOpen).toString());
    fab.setAttribute("aria-expanded", shouldOpen.toString());
    document.body.classList.toggle("is-overlay-open", shouldOpen);
  };

  const updateFloatingVisibility = () => {
    const isBelowHeroActions = heroActions.getBoundingClientRect().bottom < 0;
    setFabVisible(isBelowHeroActions);
    if (!mqMobile.matches) {
      setOverlayOpen(false);
    }
  };

  let rafId = null;
  const scheduleUpdate = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      updateActiveByScroll();
      updateFloatingVisibility();
    });
  };

  updateActiveByScroll();
  updateFloatingVisibility();

  mqMobile.addEventListener("change", updateFloatingVisibility);
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);

  fab.addEventListener("click", () => {
    if (!mqMobile.matches) return;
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
