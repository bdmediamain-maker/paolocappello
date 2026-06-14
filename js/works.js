/**
 * works.js — Portfolio grid: scroll reveal, 3D tilt, hover slideshow, filter
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script>. Exposes worksInit() globally.
 *
 * Called from main.js:
 *   - Home page  (index.html):  after 'loaderComplete', acts on #selected-works-grid
 *   - Works page (works.html):  on DOMContentLoaded,   renders + acts on #works-full-grid
 *
 * Features:
 *   1. Renders full project grid on works.html from PROJECTS data
 *   2. GSAP ScrollTrigger scroll-reveal per card (staggered by column)
 *   3. 3D tilt on mousemove via gsap.quickTo (desktop only)
 *   4. Per-card custom cursor label that follows the mouse
 *   5. Inline hover slideshow every 900 ms with indicator dots
 *   6. Category filter with animated show/hide (works.html only)
 */

/* global gsap, ScrollTrigger, PROJECTS, CAT_LABELS */

/* PROJECTS and CAT_LABELS are defined in projects-data.js,
   which must be loaded before this script. */

/* ── Feature detection ───────────────────────────────────── */
var IS_TOUCH = window.matchMedia('(hover: none)').matches;

/* ═══════════════════════════════════════════════════════════
   PUBLIC ENTRY POINT
   ═══════════════════════════════════════════════════════════ */
function worksInit() {
  var selectedGrid = document.getElementById('selected-works-grid');
  var fullGrid     = document.getElementById('works-full-grid');

  if (!selectedGrid && !fullGrid) return;

  /* ── Works page header entrance (works.html only) ─────── */
  if (window.gsap && fullGrid) {
    var worksTitle = document.querySelector('.works-page-title');
    if (worksTitle) {
      gsap.set('.works-page-subtitle', { opacity: 0, y: 20 });
      gsap.set('.works-page-title',    { opacity: 0, y: 40 });
      gsap.set('.filter-btn',          { opacity: 0, y: 10 });

      gsap.to('.works-page-subtitle', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.2 });
      gsap.to('.works-page-title',    { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out', delay: 0.3 });
      gsap.to('.filter-btn',          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05, delay: 0.5 });
    }
  }

  /* Render all projects into the works page grid */
  if (fullGrid) {
    renderAllProjects(fullGrid);
  }

  /* Per-card interactions — set up immediately so events are bound */
  initCardInteractions();

  /* Filter buttons (works page only) */
  if (fullGrid) {
    initFilters(fullGrid);
  }

  /* Scroll reveal — deferred one tick so the browser paints the grid
     before ScrollTrigger measures element positions */
  setTimeout(function () {
    initScrollReveal();
  }, 100);
}

/* Keep backward-compatible alias */
var initWorks = worksInit;

/* ═══════════════════════════════════════════════════════════
   1. RENDER — builds all 25 cards into #works-full-grid
   ═══════════════════════════════════════════════════════════ */
function renderAllProjects(grid) {
  var lang = (localStorage.getItem('pc-lang') === 'en') ? 'en' : 'it';

  grid.innerHTML = PROJECTS.map(function (p) {
    return buildCardHTML(p, lang);
  }).join('');
}

function buildCardHTML(p, lang) {
  lang = lang || 'it';
  var catLabel = (CAT_LABELS[p.category] && CAT_LABELS[p.category][lang])
    ? CAT_LABELS[p.category][lang]
    : p.category;

  /* Resolve image sources: prefer remote URLs from IMAGE_URLS, fall back to local */
  var remote = (typeof IMAGE_URLS !== 'undefined' && IMAGE_URLS[p.id]) ? IMAGE_URLS[p.id] : null;
  var slideCount = remote ? Math.min(p.slides, remote.length) : p.slides;

  function srcFor(idx) {
    if (remote && remote[idx - 1]) return remote[idx - 1];
    return 'assets/images/projects/' + p.id + '/' + p.id + '-0' + idx + '.jpg';
  }

  /* Generate slide divs and indicator spans */
  var slidesHTML     = '';
  var indicatorsHTML = '';
  for (var i = 1; i <= slideCount; i++) {
    var imgPath = srcFor(i);
    slidesHTML += '<div class="work-card-slide' + (i === 1 ? ' active' : '') + '" '
      + 'style="background-image:url(\'' + imgPath + '\')"></div>';
    indicatorsHTML += '<span class="indicator' + (i === 1 ? ' active' : '') + '"></span>';
  }

  var mainImg = srcFor(1);

  return '<article class="work-card" data-category="' + p.category + '" data-id="' + p.id + '">'
    + '<a href="project.html?project=' + p.id + '" class="work-card-link" aria-label="' + p.title + ' — ' + p.brand + '">'
    + '<div class="work-card-image-wrap">'
    + '<div class="work-card-image" style="background-image:url(\'' + mainImg + '\')"></div>'
    + '<div class="work-card-slides">' + slidesHTML + '</div>'
    + '<div class="work-card-cursor-label">VIEW</div>'
    + (slideCount > 1 ? '<div class="work-card-indicators">' + indicatorsHTML + '</div>' : '')
    + '</div>'
    + '</a>'
    + '<div class="work-card-info">'
    + '<span class="work-card-category" data-i18n="works.category_' + p.category + '">' + catLabel + '</span>'
    + '<h3 class="work-card-title">' + p.title + '</h3>'
    + '<div class="work-card-meta">'
    + '<span class="work-card-brand">' + p.brand + '</span>'
    + '<span class="work-card-year">' + p.year + '</span>'
    + '</div>'
    + '</div>'
    + '</article>';
}

/* ═══════════════════════════════════════════════════════════
   2. SCROLL REVEAL
   ═══════════════════════════════════════════════════════════ */
function initScrollReveal() {
  if (!window.gsap) return;

  var cards = document.querySelectorAll('.work-card');
  if (!cards.length) return;

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    cards.forEach(function (card, i) {
      /* Stagger by column position within a 3-column grid */
      var col = i % 3;

      /* Set initial hidden state per card, not in bulk, so the
         ScrollTrigger onEnter can reliably animate from this state */
      gsap.set(card, { opacity: 0, y: 60 });

      ScrollTrigger.create({
        trigger: card,
        start:   'top 95%',   /* fires earlier → catches cards near viewport top */
        once:    true,
        onEnter: function () {
          gsap.to(card, {
            opacity:  1,
            y:        0,
            duration: 0.9,
            ease:     'power3.out',
            delay:    col * 0.12,
          });
        },
      });
    });

    /* Recalculate all trigger positions now that the grid is painted */
    ScrollTrigger.refresh();
  } else {
    /* Fallback: IntersectionObserver without ScrollTrigger */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          gsap.to(entry.target, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    cards.forEach(function (card) {
      gsap.set(card, { opacity: 0, y: 60 });
      io.observe(card);
    });
  }
}

/* ═══════════════════════════════════════════════════════════
   3. PER-CARD INTERACTIONS: tilt + cursor label + slideshow
   ═══════════════════════════════════════════════════════════ */
function initCardInteractions() {
  document.querySelectorAll('.work-card').forEach(function (card) {
    setupCardSlideshow(card);
    if (!IS_TOUCH) {
      setupCardTilt(card);
    }
  });
}

/* ── 3D Tilt + cursor label ───────────────────────────────── */
function setupCardTilt(card) {
  var imageWrap = card.querySelector('.work-card-image-wrap');
  var labelEl   = card.querySelector('.work-card-cursor-label');

  /* Prime element for 3D transforms */
  gsap.set(card, { transformPerspective: 800 });

  /* One set of quickTo per card — avoids creating new functions each frame */
  var quickRotX = gsap.quickTo(card, 'rotateX', { duration: 0.45, ease: 'power3.out' });
  var quickRotY = gsap.quickTo(card, 'rotateY', { duration: 0.45, ease: 'power3.out' });
  var quickX    = gsap.quickTo(card, 'x',       { duration: 0.45, ease: 'power3.out' });
  var quickY    = gsap.quickTo(card, 'y',       { duration: 0.45, ease: 'power3.out' });

  /* Cursor label quickTo — centre it via xPercent/yPercent, then offset with x/y */
  var quickLX, quickLY;
  if (labelEl) {
    gsap.set(labelEl, { xPercent: -50, yPercent: -50 });
    quickLX = gsap.quickTo(labelEl, 'x', { duration: 0.22, ease: 'power2.out' });
    quickLY = gsap.quickTo(labelEl, 'y', { duration: 0.22, ease: 'power2.out' });
  }

  card.addEventListener('mousemove', function (e) {
    var rect  = card.getBoundingClientRect();
    var hw    = rect.width  / 2;
    var hh    = rect.height / 2;
    var xNorm = (e.clientX - rect.left - hw) / hw; /* -1 … +1 */
    var yNorm = (e.clientY - rect.top  - hh) / hh;

    /* Tilt: max ±8 deg rotation, max ±6 px translate */
    quickRotY( xNorm * 8);
    quickRotX(-yNorm * 8);
    quickX(xNorm * 6);
    quickY(yNorm * 6);

    /* Cursor label: position relative to image wrap, centred on cursor */
    if (imageWrap && quickLX && quickLY) {
      var wRect = imageWrap.getBoundingClientRect();
      quickLX(e.clientX - wRect.left);
      quickLY(e.clientY - wRect.top);
    }
  });

  card.addEventListener('mouseleave', function () {
    quickRotX(0);
    quickRotY(0);
    quickX(0);
    quickY(0);
  });
}

/* ── Hover slideshow ──────────────────────────────────────── */
function setupCardSlideshow(card) {
  var slides     = card.querySelectorAll('.work-card-slide');
  var indicators = card.querySelectorAll('.indicator');
  var current    = 0;
  var timer;

  if (slides.length < 2) return;

  function activate(i) {
    slides[current].classList.remove('active');
    if (indicators[current]) indicators[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    if (indicators[current]) indicators[current].classList.add('active');
  }

  card.addEventListener('mouseenter', function () {
    timer = setInterval(function () {
      activate((current + 1) % slides.length);
    }, 900);
  });

  card.addEventListener('mouseleave', function () {
    clearInterval(timer);
    /* Reset to first slide instantly */
    slides[current].classList.remove('active');
    if (indicators[current]) indicators[current].classList.remove('active');
    current = 0;
    slides[0].classList.add('active');
    if (indicators[0]) indicators[0].classList.add('active');
  });
}

/* ═══════════════════════════════════════════════════════════
   4. FILTER — works.html only
   ═══════════════════════════════════════════════════════════ */
function initFilters(grid) {
  var btns = document.querySelectorAll('.filter-btn');
  if (!btns.length) return;

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      /* Update active button */
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.dataset.filter;
      filterCards(grid, filter);
    });
  });
}

function filterCards(grid, filter) {
  if (!window.gsap) return;

  var cards  = grid.querySelectorAll('.work-card');
  var toHide = [];
  var toShow = [];

  cards.forEach(function (card) {
    if (filter === 'all' || card.dataset.category === filter) {
      toShow.push(card);
    } else {
      toHide.push(card);
    }
  });

  var tl = gsap.timeline();

  /* Fade out non-matching cards */
  if (toHide.length) {
    tl.to(toHide, {
      opacity: 0,
      y:       10,
      scale:   0.96,
      duration: 0.25,
      ease:     'power2.in',
      stagger:  0.03,
      onComplete: function () {
        toHide.forEach(function (c) {
          c.style.display = 'none';
          /* Reset transform for when they appear again */
          gsap.set(c, { y: 0, scale: 1 });
        });
      },
    });
  }

  /* Fade in matching cards */
  tl.add(function () {
    toShow.forEach(function (c) {
      c.style.display = '';
    });
    gsap.fromTo(toShow, {
      opacity: 0,
      y:       20,
    }, {
      opacity:  1,
      y:        0,
      duration: 0.55,
      ease:     'power3.out',
      stagger:  0.08,
    });
  }, toHide.length ? '+=0.05' : 0);
}

/* ═══════════════════════════════════════════════════════════
   SAFE SELF-INIT
   Renders the works grid as soon as the DOM is ready,
   independently of any async nav/translation loading.
   A guard flag prevents double-render if main.js also
   calls worksInit() on DOMContentLoaded.
   ═══════════════════════════════════════════════════════════ */
var _worksInitialized = false;

function safeWorksInit() {
  if (_worksInitialized) return;
  if (typeof PROJECTS === 'undefined') {
    console.error('works.js: PROJECTS not loaded — check script order in HTML.');
    return;
  }
  var grid = document.getElementById('works-full-grid');
  if (!grid) return; /* not the works page — skip */
  _worksInitialized = true;
  worksInit();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', safeWorksInit);
} else {
  safeWorksInit();
}
