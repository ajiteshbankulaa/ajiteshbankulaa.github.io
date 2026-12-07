(() => {
  const legacyPages = {
    skills: 'projects',
    work: 'projects',
    guard: 'projects',
    diffusion: 'projects',
    lunar: 'projects',
    trash: 'projects',
    local: 'projects',
    source: 'contributions',
    sound: 'contributions',
    terraform: 'contributions',
    dask: 'contributions',
    rpi: 'background',
    experience: 'background',
    handshake: 'background',
    aortem: 'background',
    research: 'background',
    games: 'outside',
    mehr: 'outside',
  };

  const hashId = window.location.hash.slice(1);
  const destination = legacyPages[hashId];
  if (destination && /(?:\/|\/index\.html)$/.test(window.location.pathname)) {
    window.location.replace(`${destination}.html${window.location.hash}`);
    return;
  }

  function initMobileNav() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const drawer = document.getElementById('mobile-nav');
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      drawer.hidden = !isOpen;
    }

    toggle.addEventListener('click', () => {
      const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!currentlyOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initProjectFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('.project-card[data-category]');
    if (!filterButtons.length || !cards.length) return;

    function applyFilter(category) {
      filterButtons.forEach((btn) => {
        const active = btn.dataset.filter === category;
        btn.setAttribute('aria-pressed', String(active));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const visible = category === 'all' || categories.includes(category);
        card.hidden = !visible;
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'all');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initProjectFilters();
  });
})();
