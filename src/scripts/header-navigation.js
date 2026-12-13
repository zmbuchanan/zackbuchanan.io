(() => {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const storageKey = "portfolio-header-destination";
  const root = document.documentElement;
  const navigationType = performance.getEntriesByType("navigation")[0]?.type;
  const clearTransition = () => delete root.dataset.headerTransition;

  // Missing URLs can arrive without a header click. Use the same entrance on load.
  if (motion.matches && root.hasAttribute("data-animate-on-load") &&
      (navigationType === "navigate" || navigationType === "reload")) {
    root.dataset.headerTransition = "fallback";
  }

  // Read the one-time destination before the browser paints the new page.
  try {
    const storedDestination = sessionStorage.getItem(storageKey);
    sessionStorage.removeItem(storageKey);
    const pending = JSON.parse(storedDestination);
    if (motion.matches && navigationType === "navigate" && pending?.url === location.href && pending.expires > Date.now()) {
      root.dataset.headerTransition = "fallback";
    }
  } catch {
    // Normal links still work if browser storage is unavailable.
  }

  // Direct visits, refreshes and links home share one entrance, including the wordmark.
  const fromSite = document.referrer.startsWith(location.origin + "/");
  const showHomeEntrance = navigationType === "reload" ||
    (navigationType === "navigate" && (!document.referrer || fromSite));
  if (location.pathname === "/" && !location.hash && motion.matches && showHomeEntrance) {
    if (fromSite || root.dataset.headerTransition) root.dataset.homeReturn = "";
    clearTransition();
    root.dataset.homeEntrance = "waiting";
    const reveal = () => {
      delete root.dataset.homeEntrance;
      delete root.dataset.homeReturn;
    };
    // Slow or broken assets should never hold the introduction off screen.
    const timeout = setTimeout(reveal, 800);
    window.addEventListener("pagehide", reveal, { once: true });
    motion.addEventListener("change", reveal, { once: true });
    document.addEventListener("DOMContentLoaded", async () => {
      const hero = document.querySelector(".hero-intro");
      const portrait = hero?.querySelector(".portrait img");
      if (!portrait?.decode) return reveal();
      try {
        await Promise.all([portrait.decode(), document.fonts.ready]);
        if (root.dataset.homeEntrance !== "waiting") return;
        root.dataset.homeEntrance = "playing";
        hero.addEventListener("animationend", reveal, { once: true });
      } catch {
        reveal();
      } finally {
        clearTimeout(timeout);
      }
    }, { once: true });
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
