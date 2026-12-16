const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-resume-role], a[data-project-link], a[data-article-link]")) {
  link.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (reducedMotion.matches || (link.target && link.target !== "_self")) return;

    // Keep the fragment out of the first navigation so Firefox can paint before scrolling.
    const destination = new URL(link.href);
    const parameter = link.hasAttribute("data-article-link") ? "article"
      : link.hasAttribute("data-resume-role") ? "role" : "project";
    destination.searchParams.set(parameter, parameter === "article" ? "article-title" : destination.hash.slice(1));
    destination.hash = "";
    event.preventDefault();
    location.assign(destination.href);
  });
}

const url = new URL(location.href);
const parameter = url.searchParams.has("article") ? "article" : url.searchParams.has("project") ? "project" : "role";
const id = url.searchParams.get(parameter);
const target = id ? document.getElementById(id) : null;
if (!url.hash && target && target.dataset.scrollTarget === parameter) {
  // Wait for the initial frame and final text metrics before starting the animation.
  document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(async () => {
    // Finish the page entrance before measuring the project and scrolling to it.
    if (parameter === "project") {
      const entrance = document.getAnimations?.().find(animation =>
        "animationName" in animation && animation.animationName === "header-page-enter"
      );
      // A cancelled transition should still land on the requested project.
      await entrance?.finished.catch(() => {});
    }
    if (url.href !== location.href) return;
    const oldURL = url.href;
    url.searchParams.delete(parameter);
    if (parameter !== "article") url.hash = target.id;
    history.replaceState(history.state, "", url);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
    // replaceState doesn't notify the table of contents about the selected fragment.
    if (url.hash) window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: url.href }));
  })));
}
