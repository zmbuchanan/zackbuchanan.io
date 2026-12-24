// A same-origin, parser-blocking head script paints the saved or OS palette
// before the header is parsed. The button never needs to be inserted or resized.
(() => {
  const key = 'portfolio-appearance';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  function read() {
    try {
      const saved = localStorage.getItem(key);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch { /* Storage may be blocked. */ }
    return null;
  }
  let preference = read();
  function paint(animate = false) {
    const theme = preference ?? (system.matches ? 'dark' : 'light');
    if (animate && root.dataset.theme !== theme) root.dataset.themeFade = '';
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#151c26' : '#f8f6f1');
    const button = document.getElementById('appearance');
    if (button) {
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', button.title);
    }
  }
  paint();
  system.addEventListener('change', () => { if (!preference) paint(true); });
  window.addEventListener('storage', event => {
    if (event.key === null || event.key === key) { preference = read(); paint(true); }
  });
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element) || !event.target.closest('button#appearance')) return;
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    paint(true);
    try { localStorage.setItem(key, preference); } catch { /* This page still updates. */ }
  });
  document.addEventListener('DOMContentLoaded', () => paint(), { once: true });
})();
