(() => {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const INKS = ['cobalt', 'copper', 'violet', 'graphite'];

  let storedMode = 'auto';
  let ink = 'cobalt';

  try {
    const savedMode = localStorage.getItem('portfolio-mode');
    if (savedMode === 'light' || savedMode === 'dark' || savedMode === 'auto') {
      storedMode = savedMode;
    }
    const savedInk = localStorage.getItem('portfolio-ink');
    if (savedInk && INKS.includes(savedInk)) {
      ink = savedInk;
    }
  } catch {
    // Storage may be unavailable in restricted contexts.
  }

  function resolveMode() {
    return storedMode === 'auto' ? (media.matches ? 'dark' : 'light') : storedMode;
  }

  function syncControls() {
    const activeMode = resolveMode();
    const isDark = activeMode === 'dark';

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.dataset.activeTheme = activeMode;
    });

    document.querySelectorAll('[data-ink-choice]').forEach((btn) => {
      const selected = btn.dataset.inkChoice === ink;
      btn.setAttribute('aria-pressed', String(selected));
    });

    document.querySelectorAll('[data-ink-cycle]').forEach((btn) => {
      btn.dataset.currentInk = ink;
      btn.setAttribute('title', `Accent color: ${ink} (click to switch)`);
    });
  }

  function apply() {
    root.dataset.mode = resolveMode();
    root.dataset.ink = ink;
    syncControls();
  }

  apply();

  media.addEventListener('change', () => {
    if (storedMode === 'auto') apply();
  });

  document.addEventListener('DOMContentLoaded', () => {
    syncControls();

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = resolveMode() === 'dark' ? 'light' : 'dark';
        storedMode = nextMode;
        try {
          localStorage.setItem('portfolio-mode', storedMode);
        } catch {}
        apply();
      });
    });

    document.querySelectorAll('[data-ink-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextInk = btn.dataset.inkChoice;
        if (!nextInk || !INKS.includes(nextInk)) return;
        ink = nextInk;
        try {
          localStorage.setItem('portfolio-ink', ink);
        } catch {}
        apply();
      });
    });

    document.querySelectorAll('[data-ink-cycle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextIndex = (INKS.indexOf(ink) + 1) % INKS.length;
        ink = INKS[nextIndex];
        try {
          localStorage.setItem('portfolio-ink', ink);
        } catch {}
        apply();
      });
    });
  });
})();
