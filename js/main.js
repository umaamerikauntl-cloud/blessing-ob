// Mobile menu and footer year.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }

  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  // Scroll reveal
  var targets = [];
  document.querySelectorAll('.row-head, .section-title, .display-title, .story-main, .story-text, .story-small, .owner, .look-card, .why-photo, .contact-photo, .contact-list, .contact-side .btn, .contact-photo-small, .footer-grid > *').forEach(function (el) { targets.push(el); });
  document.querySelectorAll('.products').forEach(function (list) {
    list.querySelectorAll('.product').forEach(function (el, i) { el.style.setProperty('--i', i); targets.push(el); });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target;
          el.classList.add('is-visible');
          io.unobserve(el);
          // Drop the reveal classes once done so hover effects take over
          el.addEventListener('transitionend', function done(ev) {
            if (ev.target !== el || ev.propertyName !== 'opacity') return;
            el.classList.remove('reveal', 'is-visible');
            el.style.removeProperty('--i');
            el.removeEventListener('transitionend', done);
          });
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
