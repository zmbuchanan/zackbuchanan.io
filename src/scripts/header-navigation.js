(() => {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const storageKey = "portfolio-header-destination";
  const root = document.documentElement;
  const navigationType = performance.getEntriesByType("navigation")[0]?.type;
  const clearTransition = () => delete root.dataset.headerTransition;

  // Remember internal links even when the browser omits the referrer.
  let fromSite = document.referrer.startsWith(location.origin + "/");
  try {
    const storedDestination = sessionStorage.getItem(storageKey);
    sessionStorage.removeItem(storageKey);
    const pending = JSON.parse(storedDestination);
    if (pending?.url === location.href && pending.expires > Date.now()) fromSite = true;
  } catch {
    // Normal links still work if browser storage is unavailable.
  }

  const isHome = location.pathname === "/";
  const freshPage = navigationType === "navigate" || navigationType === "reload";
  if (!isHome && motion.matches && !location.hash && freshPage) {
    const params = new URLSearchParams(location.search);
    // Section links carry their destination even when the referrer is private.
    if (params.has("article") || params.has("role")) {
      root.dataset.headerTransition = "scroll";
    } else if (params.has("project") || (navigationType === "navigate" && fromSite) || root.hasAttribute("data-animate-on-load")) {
      root.dataset.headerTransition = "fallback";
    }
  }

  // The homepage has its own synchronized entrance, including returns via the logo.
  const showHomeEntrance = navigationType === "reload" ||
    (navigationType === "navigate" && (!document.referrer || fromSite));
  if (isHome && !location.hash && motion.matches && showHomeEntrance) {
    root.dataset.homeEntrance = "waiting";
    const reveal = () => delete root.dataset.homeEntrance;
    const play = () => {
      if (root.dataset.homeEntrance !== "waiting") return;
      root.dataset.homeEntrance = "playing";
      document.querySelector(".hero-intro")?.addEventListener("animationend", reveal, { once: true });
    };
    // Slow or broken assets should never hold the introduction off screen.
    const timeout = setTimeout(play, 800);
    window.addEventListener("pagehide", reveal, { once: true });
    motion.addEventListener("change", reveal, { once: true });
    document.addEventListener("DOMContentLoaded", async () => {
      const portrait = document.querySelector(".portrait img");
      await Promise.allSettled([portrait?.decode?.(), document.fonts.ready]);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        clearTimeout(timeout);
        play();
      }));
    }, { once: true });
  }

  document.addEventListener("click", event => {
    if (!motion.matches || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest(".masthead a[href], a[data-page-link]");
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
      // Start both snapshots together after Firefox has painted the first frame.
      const animations = document.getAnimations().filter(animation =>
        animation.animationName === "header-page-enter" || animation.animationName === "header-page-exit"
      );
      if (!animations.length) return;
      for (const animation of animations) animation.pause();
      const ready = performance.now();
      function playAfterPaint() {
        if (performance.now() - ready < 16) {
          requestAnimationFrame(playAfterPaint);
          return;
        }
        for (const animation of animations) {
          if (animation.playState === "paused") animation.play();
        }
      }
      requestAnimationFrame(() => requestAnimationFrame(playAfterPaint));
    }, () => {
      if (root.dataset.headerTransition === "native") root.dataset.headerTransition = "fallback";
    });
  });

  window.addEventListener("pagehide", clearTransition);
})();
