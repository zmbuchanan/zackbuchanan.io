(() => {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const storageKey = "portfolio-header-destination";
  const root = document.documentElement;
  const clearTransition = () => delete root.dataset.headerTransition;

  // Read the one-time destination before the browser paints the new page.
  try {
    const storedDestination = sessionStorage.getItem(storageKey);
    sessionStorage.removeItem(storageKey);
    const pending = JSON.parse(storedDestination);
    const navigationType = performance.getEntriesByType("navigation")[0]?.type;
    if (motion.matches && navigationType === "navigate" && pending?.url === location.href && pending.expires > Date.now()) {
      root.dataset.headerTransition = "fallback";
    }
  } catch {
    // Normal links still work if browser storage is unavailable.
  }

  document.addEventListener("click", event => {
    if (!motion.matches || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest(".masthead a[href]");
    if (!link || link.origin !== location.origin || link.pathname === location.pathname ||
        link.hash || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ url: link.href, expires: Date.now() + 10000 }));
    } catch {
      // Let the browser follow the link normally.
    }
  });

  // Use the same entrance on a native snapshot when a browser supplies one.
  window.addEventListener("pagereveal", event => {
    const transition = event.viewTransition;
    if (!transition) return;
    if (root.dataset.headerTransition !== "fallback") {
      transition.ready.catch(() => {});
      transition.skipTransition();
      return;
    }
    root.dataset.headerTransition = "native";
    transition.ready.then(() => {
      // Firefox can spend most of the slide preparing the first frame.
      // Hold it for a paint, even on displays with very short frame intervals.
      const entrance = document.getAnimations().find(animation => animation.animationName === "header-page-enter");
      if (!entrance) return;
      entrance.pause();
      const ready = performance.now();
      function playAfterPaint() {
        if (performance.now() - ready < 16) {
          requestAnimationFrame(playAfterPaint);
          return;
        }
        if (entrance.playState === "paused") entrance.play();
      }
      requestAnimationFrame(() => requestAnimationFrame(playAfterPaint));
    }, () => {
      if (root.dataset.headerTransition === "native") root.dataset.headerTransition = "fallback";
    });
  });

  window.addEventListener("pagehide", clearTransition);
})();
