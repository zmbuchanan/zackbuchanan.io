// Loaded synchronously from the site's own origin before first paint.
(() => {
  const key = 'portfolio-appearance';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  function read() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  const valid = value => value === 'dark' || value === 'light' ? value : 'system';
  let preference = valid(read());
  function paint() {
    const dark = preference === 'dark' || (preference === 'system' && system.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#151c26' : '#f8f6f1');
    const select = document.getElementById('appearance');
    if (select) {
      select.value = preference;
      select.title = 'Appearance · ' + select.selectedOptions[0].textContent;
      select.parentElement.dataset.mode = preference;
    }
  }
  paint();
  system.addEventListener('change', paint);
  window.addEventListener('storage', event => {
    if (event.key === null || event.key === key) { preference = valid(read()); paint(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('appearance');
    select.parentElement.hidden = false;
    select.addEventListener('change', () => {
      preference = valid(select.value);
      paint();
      try {
        if (preference === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, preference);
      } catch { /* The selection still works on this page. */ }
    });
    paint();
  });
})();
