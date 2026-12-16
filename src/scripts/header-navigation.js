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

  const internalLink = navigationType === "navigate" && fromSite;
  const animateOnLoad = root.hasAttribute("data-animate-on-load") &&
    (navigationType === "navigate" || navigationType === "reload");
  if (motion.matches && !location.hash && (internalLink || animateOnLoad)) {
    const params = new URLSearchParams(location.search);
    const scrolling = ["article", "project", "role"].some(key => params.has(key));
    root.dataset.headerTransition = scrolling ? "scroll" : "fallback";
  }

  // Wait for the portrait on every visit home. Only direct visits and reloads fade the whole page.
  const showHomeEntrance = navigationType === "reload" ||
    (navigationType === "navigate" && (!document.referrer || fromSite));
  if (location.pathname === "/" && !location.hash && motion.matches && showHomeEntrance) {
    root.dataset.homeEntrance = "waiting";
    const reveal = () => delete root.dataset.homeEntrance;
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
        if (internalLink) return reveal();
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
        if (root.dataset.homeEntrance === "waiting" || performance.now() - ready < 16) {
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
