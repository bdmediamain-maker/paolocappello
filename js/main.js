/**
 * main.js — Global initialisation entry point
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script> (no ES module imports).
 * All other JS files (loader.js, hero.js, nav.js, works.js) are
 * loaded AFTER this file and expose their functions as globals.
 * DOMContentLoaded fires after all blocking scripts have executed,
 * so every global is available when init() runs.
 *
 * Page detection uses the filename in window.location.pathname.
 * Home page (index.html / "/"):
 *   1. initLoader()         — Three.js scene + GSAP sequence
 *   2. 'loaderComplete'     — heroInit() + page reveal
 *   3. initNav()            — nav scroll/mobile/i18n
 * Other pages:
 *   1. initNav()
 *   2. page reveal immediately
 *   3. page-specific module (initWorks, etc.)
 */

/* global gsap, ScrollTrigger */

document.addEventListener('DOMContentLoaded', function () {

  /* ── GSAP plugins ────────────────────────────────────── */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ── Respect prefers-reduced-motion ─────────────────── */
  if (window.gsap && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.defaults({ duration: 0 });
  }

  /* ── Page detection ──────────────────────────────────── */
  var path = window.location.pathname.replace(/\/$/, '');
  var page =
    path.endsWith('works.html')   ? 'works'   :
    path.endsWith('about.html')   ? 'about'   :
    path.endsWith('contact.html') ? 'contact' :
    path.endsWith('project.html') ? 'project' :
    'home';

  /* ── Nav — runs on every page ────────────────────────── */
  if (typeof navInit === 'function') navInit();

  /* ── Custom cursor (desktop only) ───────────────────── */
  initCustomCursor();

  /* ── Page transitions (all pages) ───────────────────── */
  initPageTransitions();

  /* ── Home: loader → hero ─────────────────────────────── */
  if (page === 'home' && !document.body.classList.contains('no-loader')) {
    preloadHeroImages();

    if (typeof initLoader === 'function') {
      initLoader();
    } else {
      // Safety net: no loader script — reveal immediately
      revealPage();
      if (typeof heroInit === 'function') heroInit();
    }

    // After loader animation completes, start the hero + home sections
    document.addEventListener('loaderComplete', function () {
      /* Safety net: ensure the body lock is gone even if the loader path
         forgot to remove it (older 3D path used the wrong class name) */
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-loaded');
      if (typeof heroInit === 'function') heroInit();
      if (typeof worksInit === 'function') worksInit();
      if (typeof aboutInit === 'function') aboutInit();
      revealPage();
      if (typeof animateNavIn === 'function') animateNavIn();
    });

    /* Backstop: if loaderComplete never fires for any reason (WebGL stalls,
       script error inside the loader), force the page to reveal after 5s.
       Better to show the site without intro than leave it black. */
    setTimeout(function () {
      if (!document.body.classList.contains('is-loaded')) {
        var loaderEl = document.getElementById('loader');
        if (loaderEl) {
          loaderEl.style.display = 'none';
          loaderEl.classList.add('loader-hidden');
        }
        document.dispatchEvent(new CustomEvent('loaderComplete'));
      }
    }, 5000);

    return; // skip the non-home branch below
  }

  /* ── Non-home pages ──────────────────────────────────── */
  revealPage();
  if (typeof animateNavIn === 'function') animateNavIn();

  switch (page) {
    case 'works':
      if (typeof safeWorksInit === 'function') safeWorksInit();
      break;

    case 'about':
      if (typeof aboutInit === 'function') aboutInit();
      break;

    case 'project':
      if (typeof projectInit === 'function') projectInit();
      break;

    case 'contact':
      if (typeof contactInit === 'function') contactInit();
      break;
  }

});

/* ── Page reveal ──────────────────────────────────────────── */
function revealPage() {
  var wrapper = document.getElementById('page-wrapper');
  if (!wrapper) return;
  requestAnimationFrame(function () {
    wrapper.classList.add('is-visible');
  });
}

/* ── Page transitions ─────────────────────────────────────── */
function initPageTransitions() {
  if (!window.gsap) return;
  /* On touch devices skip the overlay sweep + click interception entirely.
     The animation can stall mid-navigation, leaving the overlay covering
     the screen, and the click interceptor competes with the mobile menu's
     own close handler in unpredictable ways. Use native navigation. */
  if (window.matchMedia('(pointer: coarse)').matches) return;

  /* Find or create the overlay (safe to call multiple times) */
  var overlay = document.querySelector('.page-transition-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'page-transition-overlay';
    document.body.appendChild(overlay);
  }

  /* On inner pages, sweep the overlay off upward so any leftover
     coverage from a prior navigation is cleared.
     On the home page the loader handles the reveal — skip the sweep. */
  if (document.body.classList.contains('no-loader')) {
    gsap.set(overlay, { yPercent: 0 });
    gsap.to(overlay, {
      yPercent: -100,
      duration: 0.6,
      ease: 'power3.inOut',
      delay: 0.1,
    });
  }

  /* Intercept internal link clicks (guard against double-binding) */
  document.querySelectorAll('a[href]').forEach(function (link) {
    if (link.dataset.transitionBound) return;
    var href = link.getAttribute('href');
    if (!href) return;
    /* Skip: external, anchors, mailto, tel, javascript, new-tab */
    if (href.startsWith('#') || href.startsWith('http') ||
        href.startsWith('mailto') || href.startsWith('tel') ||
        href.startsWith('javascript') || link.target === '_blank') return;
    /* Skip same-page links */
    var linkPath = link.href.split('?')[0].split('#')[0];
    var curPath  = window.location.href.split('?')[0].split('#')[0];
    if (linkPath === curPath) return;

    link.dataset.transitionBound = '1';
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var target = link.href;
      gsap.fromTo(overlay,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.45,
          ease: 'power3.inOut',
          onComplete: function () {
            window.location.href = target;
          }
        }
      );
    });
  });
}

/* ── Custom cursor ────────────────────────────────────────── */
function initCustomCursor() {
  if (!window.gsap) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var cursor = document.getElementById('cursor');
  if (!cursor) return;
  cursor.style.display = 'block';
  document.body.classList.add('cursor-active');

  var dot  = cursor.querySelector('.cursor-dot');
  var ring = cursor.querySelector('.cursor-ring');

  var setDotX  = gsap.quickSetter(dot,  'x', 'px');
  var setDotY  = gsap.quickSetter(dot,  'y', 'px');
  var setRingX = gsap.quickSetter(ring, 'x', 'px');
  var setRingY = gsap.quickSetter(ring, 'y', 'px');

  window.addEventListener('mousemove', function (e) {
    setDotX(e.clientX);
    setDotY(e.clientY);
    setRingX(e.clientX);
    setRingY(e.clientY);
  });

  document.querySelectorAll('a, button, input, textarea, label, select').forEach(function (el) {
    el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
    el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
  });

  document.querySelectorAll('.work-card').forEach(function (el) {
    el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-card'); });
    el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-card'); });
  });

  document.addEventListener('mouseleave', function () {
    gsap.to(cursor, { opacity: 0, duration: 0.3 });
  });
  document.addEventListener('mouseenter', function () {
    gsap.to(cursor, { opacity: 1, duration: 0.3 });
  });
}

/* ── Preload hero images ──────────────────────────────────── */
function preloadHeroImages() {
  document.querySelectorAll('.hero-slide').forEach(function (slide) {
    var bg = slide.style.backgroundImage;
    if (!bg) return;
    var url = bg.replace(/url\(['"]?(.*?)['"]?\)/, '$1');
    if (url) {
      var img = new Image();
      img.src = url;
    }
  });
}

