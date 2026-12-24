(() => {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const root = document.documentElement;
  const destinationKey = "portfolio-header-destination";
  const navigationType = performance.getEntriesByType("navigation")[0]?.type;
  const clearTransition = () => {
    delete root.dataset.headerTransition;
    delete root.dataset.headerLink;
    delete root.dataset.sectionPending;
    delete root.dataset.mobileMenuSnapshot;
    delete root.dataset.mobileMenuArrival;
    root.style.removeProperty("--mobile-menu-exit-duration");
    root.style.removeProperty("--mobile-menu-exit-clip");
  };

  // Read the one-time destination saved by section-navigation before the first paint.
  let fromSite = document.referrer.startsWith(location.origin + "/");
  let pointerArrival = false;
  let menuExit;
  try {
    const storedDestination = sessionStorage.getItem(destinationKey);
    sessionStorage.removeItem(destinationKey);
    const pending = JSON.parse(storedDestination);
    if (pending?.url === location.href && pending.expires > Date.now()) {
      fromSite = true;
      pointerArrival = pending.pointer;
      if (pending.header) root.dataset.headerLink = "";
      menuExit = pending.menuExit;
    }
  } catch {
    // Normal links still work if browser storage is unavailable.
  }

  function setMenuExit(exit) {
    root.style.setProperty("--mobile-menu-exit-duration", `${exit.duration}ms`);
    root.style.setProperty("--mobile-menu-exit-clip", exit.clip);
  }

  function saveMenuExit(destination) {
    if (!motion.matches) return;
    try {
      const pending = JSON.parse(sessionStorage.getItem(destinationKey));
      if (typeof pending?.menuClosedAt !== "number" || pending.expires < Date.now() ||
          (destination && pending.url !== destination)) return;
      const panel = document.querySelector(".mobile-menu details:not([open]) + nav");
      if (!panel) return;
      const style = getComputedStyle(panel);
      const clip = style.clipPath;
      if (style.visibility !== "visible" || !clip.startsWith("inset(")) return;

      const menuTime = parseFloat(style.getPropertyValue("--mobile-menu-motion-ms"));
      const duration = menuTime - (performance.now() - pending.menuClosedAt);
      if (!(duration > 0)) return;

      const exit = { clip, duration };
      sessionStorage.setItem(destinationKey, JSON.stringify({ ...pending, menuExit: exit }));
      return exit;
    } catch {
      // Use the normal transition if the closing menu cannot be handed off.
    }
  }

  window.addEventListener("pageswap", event => {
    if (!event.viewTransition || !event.activation?.entry?.url) return;
    // Capture the closing panel separately if the destination is ready early.
    const exit = saveMenuExit(event.activation.entry.url);
    if (exit) {
      setMenuExit(exit);
      root.dataset.mobileMenuSnapshot = "";
    }
  });

  const isHome = location.pathname === "/";
  const freshPage = navigationType === "navigate" || navigationType === "reload";
  const url = new URL(location.href);
  const parameter = ["article", "project", "role"].find(key => url.searchParams.has(key));
  const internalLink = navigationType === "navigate" && fromSite;
  if (motion.matches && !location.hash && freshPage &&
      (parameter || internalLink || root.hasAttribute("data-animate-on-load"))) {
    root.dataset.headerTransition = "fallback";
    if (menuExit && Number.isFinite(menuExit.duration) && typeof menuExit.clip === "string" &&
        menuExit.clip.startsWith("inset(")) {
      setMenuExit(menuExit);
      root.dataset.mobileMenuArrival = "";
      document.addEventListener("animationend", function finishMenuArrival(event) {
        if (event.animationName !== "mobile-menu-exit" || !event.target.matches(".mobile-menu > nav")) return;
        delete root.dataset.mobileMenuArrival;
        document.removeEventListener("animationend", finishMenuArrival);
      });
    }
  }

  // Position the destination before revealing it. The entrance supplies the only visible movement.
  function positionSection() {
    const target = document.getElementById(url.searchParams.get(parameter));
    if (target?.dataset.scrollTarget !== parameter) return;
    target.scrollIntoView({ behavior: "instant", block: "start" });
    return target;
  }

  if (parameter && !url.hash && freshPage) {
    root.dataset.sectionPending = "";
    document.addEventListener("DOMContentLoaded", async () => {
      try {
        const target = positionSection();
        if (!target) return;
        // A late font swap can change the height of every preceding section.
        await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 800))]);
        if (url.href !== location.href || !root.hasAttribute("data-section-pending")) return;
        positionSection();
        const oldURL = url.href;
        url.searchParams.delete(parameter);
        if (parameter !== "article") url.hash = target.id;
        history.replaceState(history.state, "", url);
        if (pointerArrival) {
          target.dataset.pointerArrival = "";
          target.addEventListener("blur", () => delete target.dataset.pointerArrival, { once: true });
        }
        target.focus({ preventScroll: true });
        if (url.hash) window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: url.href }));
      } finally {
        delete root.dataset.sectionPending;
      }
    }, { once: true });
  }

  if (isHome) {
    const reveal = () => {
      delete root.dataset.homeEntrance;
      delete root.dataset.homeFullEntrance;
    };
    const play = () => {
      root.dataset.homeEntrance = "playing";
      document.querySelector(".hero-intro")?.addEventListener("animationend", reveal, { once: true });
    };

    // Internal links use the page crossfade, with the hero visible in the incoming snapshot.
    if (!internalLink && !location.hash && motion.matches && (freshPage || navigationType === "back_forward")) {
      root.dataset.homeEntrance = "waiting";
      if (freshPage) root.dataset.homeFullEntrance = "";
      const playWhenReady = () => {
        if (root.dataset.homeEntrance === "waiting") play();
      };

      // Slow or broken assets should never hold the introduction off screen.
      const timeout = setTimeout(playWhenReady, 800);
      document.addEventListener("DOMContentLoaded", async () => {
        const portrait = document.querySelector(".portrait img");
        await Promise.allSettled([portrait?.decode?.(), document.fonts.ready]);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          clearTimeout(timeout);
          playWhenReady();
        }));
      }, { once: true });
    }

    window.addEventListener("pagehide", reveal);
    motion.addEventListener("change", reveal);
    // A cached history entry resumes its existing document with the masthead and footer visible.
    window.addEventListener("pageshow", event => {
      if (event.persisted && !location.hash && motion.matches) play();
    });
  }

  // During a native crossfade the browser can send a header press to the
  // viewport snapshot. Return that press to the real link or menu button so
  // the browser still handles the click, including modifier keys.
  function keepHeaderInteractive(transition) {
    function onPress(event) {
      if (event.target !== root || !event.isPrimary || event.button !== 0) return;
      const header = document.querySelector(".masthead")?.getBoundingClientRect();
      if (!header || event.clientY < header.top || event.clientY >= header.bottom) return;

      transition.skipTransition();
      const control = document.elementFromPoint(event.clientX, event.clientY)
        ?.closest(".masthead a, .masthead .appearance, .mobile-menu summary");
      if (!control) return;
      control.setPointerCapture(event.pointerId);

      // Dragging off a link should still cancel the click.
      function cancelOutside(move) {
        if (move.pointerId === event.pointerId &&
            !control.contains(document.elementFromPoint(move.clientX, move.clientY))) {
          control.releasePointerCapture(move.pointerId);
        }
      }
      control.addEventListener("pointermove", cancelOutside);
      control.addEventListener("lostpointercapture", () => {
        control.removeEventListener("pointermove", cancelOutside);
      }, { once: true });
    }
    document.addEventListener("pointerdown", onPress);
    const cleanup = () => document.removeEventListener("pointerdown", onPress);
    transition.finished.then(cleanup, cleanup);
  }

  // Use the same entrance on a native snapshot when a browser supplies one.
  window.addEventListener("pagereveal", event => {
    if (root.hasAttribute("data-section-pending")) positionSection();
    const transition = event.viewTransition;
    if (!transition) return;
    if (root.dataset.headerTransition !== "fallback") {
      transition.ready.catch(() => {});
      transition.skipTransition();
      return;
    }
    root.dataset.headerTransition = "native";
    delete root.dataset.mobileMenuArrival;
    keepHeaderInteractive(transition);
    transition.ready.then(() => {
      // Firefox can consume most of the animation while painting the long résumé.
      const waitForResumePaint = location.pathname === "/resume/" && navigator.userAgent.includes("Firefox/");
      if (!waitForResumePaint && !root.hasAttribute("data-section-pending")) return;
      const animations = document.getAnimations().filter(animation =>
        animation.animationName === "header-page-enter" || animation.animationName === "header-page-exit" ||
        animation.animationName === "content-fade"
      );
      if (!animations.length) return;
      for (const animation of animations) animation.pause();
      const ready = performance.now();
      function playAfterPaint() {
        if (root.hasAttribute("data-section-pending") || (waitForResumePaint && performance.now() - ready < 16)) {
          requestAnimationFrame(playAfterPaint);
          return;
        }
        for (const animation of animations) {
          if (animation.playState === "paused") animation.play();
        }
      }
      if (waitForResumePaint) requestAnimationFrame(() => requestAnimationFrame(playAfterPaint));
      else requestAnimationFrame(playAfterPaint);
    }, () => {
      if (root.dataset.headerTransition === "native") root.dataset.headerTransition = "fallback";
    });
  });

  window.addEventListener("pagehide", () => {
    // Browsers without native transitions continue the panel's retraction on arrival.
    if (!root.hasAttribute("data-mobile-menu-snapshot")) saveMenuExit();
    clearTransition();
  });
})();
