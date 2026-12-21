const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.addEventListener("click", event => {
  if (event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link || link.origin !== location.origin || link.hasAttribute("download") ||
      (link.target && link.target !== "_self")) return;

  const inHeader = !!link.closest(".masthead");
  const menu = link.closest(".mobile-menu")?.querySelector("details");
  const menuClosedAt = menu?.open ? performance.now() : undefined;
  if (menu) menu.open = false;

  if (link.pathname === location.pathname) {
    // Compare paths so Writing still opens the full list from an article.
    if (inHeader && !link.hash && !link.search) {
      event.preventDefault();
      menu?.querySelector("summary")?.focus({ preventScroll: true });
    }
    return;
  }
  if (reducedMotion.matches || !link.pathname.endsWith("/")) return;

  const destination = new URL(link.href);
  const section = link.matches("[data-resume-role], [data-project-link], [data-article-link]");
  if (section) {
    // Position the destination before its entrance, without a second fragment scroll.
    const parameter = link.hasAttribute("data-article-link") ? "article"
      : link.hasAttribute("data-resume-role") ? "role" : "project";
    destination.searchParams.set(parameter, parameter === "article" ? "article-title" : destination.hash.slice(1));
    destination.hash = "";
  }

  try {
    sessionStorage.setItem("portfolio-header-destination", JSON.stringify({
      url: destination.href,
      header: inHeader,
      pointer: event.detail > 0,
      menuClosedAt,
      expires: Date.now() + 10000,
    }));
  } catch {
    // The destination URL still identifies the requested section without storage.
  }

  if (section) {
    event.preventDefault();
    location.assign(destination.href);
  }
});
