/**
 * hero.js — Fullscreen cinematic hero section
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script>. Exposes heroInit() globally.
 * Called by main.js after the 'loaderComplete' event fires.
 *
 * Features:
 *   1. GSAP entrance timeline (eyebrow, title clip reveal, subtitle, cta, counter, scroll)
 *   2. Auto-advancing slideshow every 5 s with Ken Burns reset
 *   3. Mouse parallax: content drifts opposite to cursor; slide shifts same direction
 *   4. Scroll fade-out: hero dims + scales down via ScrollTrigger (or IntersectionObserver)
 */

/* global gsap, ScrollTrigger */

/* ── Constants ────────────────────────────────────────────── */
var SLIDE_INTERVAL   = 8500;  // ms between auto-advances (slower, cinematic)
var PARALLAX_CONTENT = 15;    // max px content moves (opposite to mouse)
var PARALLAX_SLIDE   = 6;     // max % background-position shift

/* ── Module state ─────────────────────────────────────────── */
var _slides       = [];
var _currentIndex = 0;
var _slideshowTimer;
var _parallaxEnabled = false;
var _quickX, _quickY; // GSAP quickTo functions

/* ═══════════════════════════════════════════════════════════
   PUBLIC ENTRY POINT
   Called by main.js on 'loaderComplete'
   ═══════════════════════════════════════════════════════════ */
function heroInit() {
  var heroEl = document.getElementById('hero');
  if (!heroEl || !window.gsap) return;

  /* Step 1 — preload all hero images so crossfades are seamless */
  document.querySelectorAll('.hero-slide').forEach(function (slide) {
    var bg = slide.style.backgroundImage;
    var match = bg && bg.match(/url\(['"]?(.+?)['"]?\)/);
    if (match) {
      var img = new Image();
      img.src = match[1];
    }
  });

  /* Step 2 — make hero visible immediately (loader is gone) */
  gsap.set(heroEl, { opacity: 1 });

  /* Step 2 — wrap title line text for clip reveal */
  wrapTitleLines();

  /* Step 3 — run the entrance timeline */
  runEntranceTimeline();

  /* Step 4 — start slideshow */
  initSlideshow();

  /* Step 5 — mouse parallax */
  initParallax();

  /* Step 6 — scroll fade-out */
  initScrollBehavior();
}

/* ═══════════════════════════════════════════════════════════
   1. ENTRANCE ANIMATION
   ═══════════════════════════════════════════════════════════ */

/**
 * Wraps each .hero-title-line's content in a .hero-title-inner span.
 * The outer line has overflow:hidden (CSS); the inner span is what GSAP moves.
 * Called before the entrance timeline so the elements are ready.
 * Must run AFTER i18n has swapped text (initNav → applyLanguage runs first).
 */
function wrapTitleLines() {
  document.querySelectorAll('.hero-title-line').forEach(function (line) {
    if (line.querySelector('.hero-title-inner')) return; // already wrapped
    var inner = document.createElement('span');
    inner.className = 'hero-title-inner';
    // Move all existing child nodes into the inner span
    while (line.firstChild) {
      inner.appendChild(line.firstChild);
    }
    line.appendChild(inner);
  });
}

function runEntranceTimeline() {
  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  /* Set initial positions before animating */
  gsap.set('.hero-title-inner', { y: '110%' }); // below clip boundary
  gsap.set(['.hero-eyebrow', '.hero-subtitle', '.hero-cta', '.hero-counter', '.hero-scroll-hint'], {
    opacity: 0,
    y: 20,
  });

  tl
    /* Eyebrow label */
    .to('.hero-eyebrow', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 0.2)

    /* Title lines — clip reveal, staggered (slower for editorial gravity) */
    .to('.hero-title-inner', {
      y: '0%',
      duration: 1.4,
      stagger: 0.18,
      ease: 'expo.out',
    }, 0.45)

    /* Subtitle */
    .to('.hero-subtitle', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.4)

    /* CTA */
    .to('.hero-cta', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.6)

    /* Counter */
    .to('.hero-counter', {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, 1.7)

    /* Scroll hint */
    .to('.hero-scroll-hint', {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, 1.9);
}

/* ═══════════════════════════════════════════════════════════
   2. AUTO SLIDESHOW
   ═══════════════════════════════════════════════════════════ */
function initSlideshow() {
  _slides = Array.prototype.slice.call(
    document.querySelectorAll('.hero-slide')
  );
  if (_slides.length < 2) return;

  var totalEl   = document.querySelector('.hero-counter-total');
  var currentEl = document.querySelector('.hero-counter-current');

  /* Set total count */
  if (totalEl) {
    totalEl.textContent = String(_slides.length).padStart(2, '0');
  }

  _currentIndex = 0; // first slide already has .active in HTML

  function advance() {
    var prevIndex = _currentIndex;
    _currentIndex = (_currentIndex + 1) % _slides.length;

    /* Remove active from outgoing slide (stops Ken Burns animation) */
    _slides[prevIndex].classList.remove('active');

    /* Force reflow so the animation truly restarts on the incoming slide */
    void _slides[_currentIndex].offsetWidth;

    /* Activate incoming slide (Ken Burns @keyframes restarts) */
    _slides[_currentIndex].classList.add('active');

    /* Animate counter */
    if (currentEl && window.gsap) {
      var nextLabel = String(_currentIndex + 1).padStart(2, '0');
      gsap.timeline()
        .to(currentEl, { opacity: 0, y: -8, duration: 0.2, ease: 'power2.in' })
        .call(function () { currentEl.textContent = nextLabel; })
        .to(currentEl, { opacity: 1, y: 0,  duration: 0.2, ease: 'power2.out' });
    }
  }

  /* Pause slideshow when tab is hidden; resume on return */
  function startTimer() {
    _slideshowTimer = setInterval(advance, SLIDE_INTERVAL);
  }
  function stopTimer() {
    clearInterval(_slideshowTimer);
  }

  document.addEventListener('visibilitychange', function () {
    document.hidden ? stopTimer() : startTimer();
  });

  startTimer();
}

/* ═══════════════════════════════════════════════════════════
   3. MOUSE PARALLAX
   ═══════════════════════════════════════════════════════════ */
function initParallax() {
  var contentEl = document.querySelector('.hero-content');
  if (!contentEl || !window.gsap) return;

  /* Skip on touch-only devices */
  if (window.matchMedia('(hover: none)').matches) return;

  _parallaxEnabled = true;

  /* GSAP quickTo creates a memoised setter with built-in easing */
  _quickX = gsap.quickTo(contentEl, 'x', { duration: 0.9, ease: 'power2.out' });
  _quickY = gsap.quickTo(contentEl, 'y', { duration: 0.9, ease: 'power2.out' });

  document.addEventListener('mousemove', onMouseMove);
}

function onMouseMove(e) {
  if (!_parallaxEnabled) return;

  /* Normalise cursor position to -1 … +1 range */
  var xNorm = (e.clientX / window.innerWidth  - 0.5) * 2;
  var yNorm = (e.clientY / window.innerHeight - 0.5) * 2;

  /* Content drifts opposite to mouse direction (subtle depth) */
  _quickX(xNorm * -PARALLAX_CONTENT);
  _quickY(yNorm * (-(PARALLAX_CONTENT * 0.67)));

  /* Active slide shifts its background-position in the same direction as cursor */
  var activeSlide = _slides[_currentIndex];
  if (activeSlide) {
    var bgX = 50 + xNorm * PARALLAX_SLIDE;
    var bgY = 50 + yNorm * (PARALLAX_SLIDE * 0.6);
    activeSlide.style.backgroundPosition = bgX + '% ' + bgY + '%';
  }
}

/* ═══════════════════════════════════════════════════════════
   4. SCROLL FADE-OUT
   ═══════════════════════════════════════════════════════════ */
function initScrollBehavior() {
  var heroEl = document.getElementById('hero');
  if (!heroEl) return;

  if (window.gsap && window.ScrollTrigger) {
    /* Scrub: hero dims + scales down as user scrolls through it.
       Starts fading when the mid-point of the hero reaches the viewport top;
       completes when the bottom edge reaches the viewport top. */
    gsap.to(heroEl, {
      scrollTrigger: {
        trigger: heroEl,
        start:   'center top',
        end:     'bottom top',
        scrub:   1.2,
      },
      opacity: 0.15,
      scale:   0.97,
      ease:    'none',
    });
  } else {
    /* Fallback: IntersectionObserver — fade once hero is mostly out of view */
    var io = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      if (!entry.isIntersecting) {
        gsap.to(heroEl, { opacity: 0.15, scale: 0.97, duration: 0.8 });
      } else {
        gsap.to(heroEl, { opacity: 1, scale: 1, duration: 0.6 });
      }
    }, { threshold: 0.1 });
    io.observe(heroEl);
  }
}
