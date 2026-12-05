(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.site-nav');
  const contacts = document.querySelector('.profile-contacts');
  const compact = window.matchMedia('(max-width: 41rem)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const icons = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    up: '<path d="M12 19V5m-6 6 6-6 6 6"/>'
  };

  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      icons[name] + '</svg>';
  }

  const themeToggle = document.createElement('button');
  themeToggle.type = 'button';
  themeToggle.className = 'theme-toggle';

  function updateThemeButton() {
    const isDark = root.dataset.theme === 'dark';
    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggle.innerHTML = icon(isDark ? 'sun' : 'moon');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }

  themeToggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // The control still works for the current page when storage is disabled.
    }
    updateThemeButton();
  });

  updateThemeButton();
  header.append(themeToggle);

  const menuToggle = document.createElement('button');
  menuToggle.type = 'button';
  menuToggle.className = 'nav-toggle';
  menuToggle.setAttribute('aria-controls', nav.id);

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.innerHTML = icon(open ? 'close' : 'menu') + ' Menu';
  }

  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  function updateCompactLayout() {
    contacts.open = !compact.matches;
    setMenu(false);
  }

  updateCompactLayout();
  compact.addEventListener('change', updateCompactLayout);
  header.prepend(menuToggle);
  header.classList.add('has-menu');

  const backToTop = document.createElement('button');
  backToTop.type = 'button';
  backToTop.className = 'to-top';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = icon('up');
  backToTop.hidden = true;

  backToTop.addEventListener('click', () => {
    document.querySelector('.skip-link').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });

  function updateBackToTop() {
    backToTop.hidden = window.scrollY < 550;
  }

  document.body.append(backToTop);
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
})();
