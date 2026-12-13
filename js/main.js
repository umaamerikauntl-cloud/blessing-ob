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

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveal: fade-up for text blocks, clip-mask for photos
  var fades = document.querySelectorAll('.row-head, .section-title, .display-title, .story-text, .owner, .look-card, .contact-list, .contact-side .btn, .product-name, .product-price, .footer-grid > *');
  var clips = [];
  document.querySelectorAll('.products').forEach(function (list) {
    list.querySelectorAll('.photo').forEach(function (el, i) { el.style.setProperty('--i', i); clips.push(el); });
  });
  document.querySelectorAll('.photo-framed').forEach(function (el) { clips.push(el); });

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add('is-visible');
        io.unobserve(el);
        if (el.classList.contains('reveal')) {
          // Drop the reveal classes once done so hover effects take over
          el.addEventListener('transitionend', function done(ev) {
            if (ev.target !== el || ev.propertyName !== 'opacity') return;
            el.classList.add('done');
            el.classList.remove('reveal', 'is-visible');
            el.removeEventListener('transitionend', done);
          });
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    fades.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
    // A fully clipped element has no visible area, so watch its parent instead
    var clipIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(':scope > .clip').forEach(function (c) { c.classList.add('is-visible'); });
        clipIo.unobserve(e.target);
      });
    }, { threshold: 0.1 });
    clips.forEach(function (el) { el.classList.add('clip'); clipIo.observe(el.parentElement); });
  }

  if (!reduce) {
    // Parallax: hero picture and big framed photos drift slower than the page
    var layers = [
      { el: document.querySelector('.hero-center'), speed: -0.12 }
    ];
    document.querySelectorAll('.story-main img, .why-photo img, .contact-photo img').forEach(function (img) {
      layers.push({ el: img, speed: 0.08, inner: true });
    });
    var ticking = false;
    function parallax() {
      var vh = window.innerHeight;
      layers.forEach(function (l) {
        if (!l.el) return;
        var r = l.el.getBoundingClientRect();
        var offset = (r.top + r.height / 2 - vh / 2) * l.speed;
        if (l.inner) l.el.style.transition = 'transform .25s linear';
        l.el.style.transform = l.inner
          ? 'translateY(' + offset.toFixed(1) + 'px) scale(1.12)'
          : 'translateY(' + offset.toFixed(1) + 'px)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
    // Start parallax on framed photos after their clip reveal finishes
    setTimeout(parallax, 1600);

    // Gentle tilt on product photos
    document.querySelectorAll('.product').forEach(function (card) {
      var photo = card.querySelector('.photo');
      card.addEventListener('mousemove', function (e) {
        var r = photo.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        photo.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
        photo.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
      });
      card.addEventListener('mouseleave', function () {
        photo.style.setProperty('--rx', '0deg');
        photo.style.setProperty('--ry', '0deg');
      });
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
