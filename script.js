(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.site-header');
  var nav = header && header.querySelector('nav');
  var svg = function (d) {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  };
  var ICON = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>'
  };

  /* Dark / light toggle */
  if (header) {
    var themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'theme-toggle';
    var paintTheme = function () {
      var dark = root.getAttribute('data-theme') === 'dark';
      themeBtn.innerHTML = svg(dark ? ICON.sun : ICON.moon);
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    };
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      paintTheme();
    });
    paintTheme();
    header.appendChild(themeBtn);

    /* Mobile menu button */
    if (nav) {
      nav.id = nav.id || 'site-nav';
      var menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.className = 'nav-toggle';
      menuBtn.setAttribute('aria-controls', nav.id);
      var setMenu = function (open) {
        nav.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        menuBtn.innerHTML = svg(open ? ICON.close : ICON.menu);
      };
      setMenu(false);
      menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
      });
      addEventListener('resize', function () { if (innerWidth > 720) setMenu(false); });
      header.appendChild(menuBtn);
    }
  }

  /* Back-to-top button and header shadow */
  var up = document.createElement('button');
  up.type = 'button';
  up.className = 'to-top';
  up.setAttribute('aria-label', 'Back to top');
  up.innerHTML = svg(ICON.up);
  up.addEventListener('click', function () { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  document.body.appendChild(up);
  var onScroll = function () {
    up.classList.toggle('show', scrollY > 600);
    if (header) header.classList.toggle('is-scrolled', scrollY > 8);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Skills: turn "A · B · C" into chips (same words, nothing added) */
  document.querySelectorAll('.skills-list dd').forEach(function (dd) {
    if (dd.children.length) return;
    var parts = dd.textContent.split('·').map(function (s) { return s.trim(); }).filter(Boolean);
    if (parts.length < 2) return;
    dd.textContent = '';
    dd.classList.add('chips');
    parts.forEach(function (p) {
      var s = document.createElement('span');
      s.textContent = p;
      dd.appendChild(s);
    });
  });

  /* Scroll-triggered reveal */
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.timeline-item,.project-card,.publication,.research-entry,.skills-list>div,.about-copy,.experience-choice,.contact-links a');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        io.unobserve(el);
        setTimeout(function () { el.classList.remove('reveal', 'in'); }, 1100);
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--d', Math.min(i, 4) * 0.07 + 's');
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
