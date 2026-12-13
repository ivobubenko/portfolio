// Runs before the body is parsed. The prerendered React tree is theme-independent.
(() => {
  const key = 'portfolio-color-mode';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const colorScheme = document.querySelector('meta[name="color-scheme"]');
  const listeners = new Set();

  function readPreference() {
    try {
      const mode = localStorage.getItem(key);
      if (mode === 'light' || mode === 'dark') return mode;
    } catch {
      // Storage may be disabled in private browsing.
    }
    return 'system';
  }

  function apply(mode) {
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    root.dataset.appearance = mode;
    root.dataset.theme = theme;
    colorScheme.content = theme;
    themeColor.content = theme === 'dark' ? '#070a10' : '#f8fafc';
    listeners.forEach(notify => notify());
  }

  apply(readPreference());
  system.addEventListener('change', () => {
    if (root.dataset.appearance === 'system') apply('system');
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(readPreference());
  });

  window.portfolioAppearance = {
    getSnapshot: () => root.dataset.appearance,
    subscribe(notify) {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    set(mode) {
      apply(mode);
      try {
        localStorage.setItem(key, mode);
      } catch {
        // Keep the selected appearance for this page even without storage.
      }
    },
  };
})();
