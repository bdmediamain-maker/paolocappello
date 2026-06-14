/**
 * about.js — Scroll-reveal animations for about teaser + full about page
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script>. Exposes aboutInit() globally.
 *
 * Called from main.js:
 *   - Home page  (index.html):  after 'loaderComplete' — animates #about-teaser
 *   - About page (about.html):  on DOMContentLoaded   — animates full #about-page
 *
 * All animations use GSAP ScrollTrigger with start: 'top 80%', once: true.
 * Elements are set invisible via gsap.set() here, not in CSS, so the page
 * degrades gracefully if GSAP fails to load.
 */

/* global gsap, ScrollTrigger */

function aboutInit() {
  if (!window.gsap) return;

  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  var hasScrollTrigger = !!window.ScrollTrigger;

  /* ════════════════════════════════════════════════════════
     0. ABOUT PAGE HERO ENTRANCE — about.html only
        Runs immediately (no ScrollTrigger) as this is the
        first thing visitors see on the about page.
     ════════════════════════════════════════════════════════ */
  var heroContent = document.querySelector('.about-hero-content');
  if (heroContent) {
    gsap.set('.about-hero-img-inner',                 { scale: 1.05 });
    gsap.set('.about-hero-title',                     { opacity: 0, y: 40 });
    gsap.set('.about-hero-subtitle',                  { opacity: 0, y: 20 });
    gsap.set('.about-hero-content .section-eyebrow',  { opacity: 0, y: 15 });

    var heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .to('.about-hero-img-inner',                  { scale: 1,  duration: 1.5, ease: 'power2.out' }, 0)
      .to('.about-hero-content .section-eyebrow',   { opacity: 1, y: 0, duration: 0.7 },             0.2)
      .to('.about-hero-title',                      { opacity: 1, y: 0, duration: 1.0 },             0.3)
      .to('.about-hero-subtitle',                   { opacity: 1, y: 0, duration: 0.8 },             0.6);
  }

  /* ── Helper: reveal with optional ScrollTrigger ──────────── */
  function revealOnScroll(targets, vars, triggerEl) {
    if (!targets || (typeof targets !== 'string' && !targets.length)) return;

    var el = triggerEl || (typeof targets === 'string' ? targets : targets[0]);

    var animVars = Object.assign({ duration: 0.8, ease: 'power3.out' }, vars);

    if (hasScrollTrigger) {
      animVars.scrollTrigger = {
        trigger: el,
        start:   'top 80%',
        once:    true,
      };
    }

    gsap.to(targets, animVars);
  }

  /* ════════════════════════════════════════════════════════
     1. ABOUT TEASER — index.html
     ════════════════════════════════════════════════════════ */
  var teaserTitle = document.querySelector('.about-teaser-title');
  if (teaserTitle) {
    gsap.set('.about-teaser-title', { opacity: 0, y: 40 });
    gsap.set('.about-teaser-text',  { opacity: 0, y: 30 });
    gsap.set('.about-teaser-link',  { opacity: 0, y: 20 });

    revealOnScroll('.about-teaser-title', { opacity: 1, y: 0, duration: 1 });
    revealOnScroll('.about-teaser-text',  { opacity: 1, y: 0, duration: 0.9, delay: 0.15 });
    revealOnScroll('.about-teaser-link',  { opacity: 1, y: 0, duration: 0.8, delay: 0.3  });
  }

  /* ════════════════════════════════════════════════════════
     2. BIO PARAGRAPHS — about.html
     Note: revealOnScroll() is NOT used here because it
     requires a string selector or NodeList; passing a single
     Element makes el.length undefined → early return bug.
     gsap.fromTo() is used directly instead.
     ════════════════════════════════════════════════════════ */
  var bioTexts = document.querySelectorAll('.about-bio-text');
  if (bioTexts.length) {
    bioTexts.forEach(function (el, i) {
      var vars = {
        opacity:  1,
        y:        0,
        duration: 0.9,
        ease:     'power3.out',
        delay:    i * 0.15,
      };
      if (hasScrollTrigger) {
        vars.scrollTrigger = {
          trigger:       el,
          start:         'top 95%',
          toggleActions: 'play none none none',
          once:          true,
        };
      }
      gsap.fromTo(el, { opacity: 0, y: 30 }, vars);
    });
  }

  /* ════════════════════════════════════════════════════════
     3. AWARD ITEMS — about.html
     Same fix as bio: use fromTo directly on each element.
     ════════════════════════════════════════════════════════ */
  var awardItems = document.querySelectorAll('.award-item');
  if (awardItems.length) {
    awardItems.forEach(function (item, i) {
      var vars = {
        opacity:  1,
        y:        0,
        duration: 0.7,
        ease:     'power3.out',
        delay:    i * 0.08,
      };
      if (hasScrollTrigger) {
        vars.scrollTrigger = {
          trigger:       item,
          start:         'top 95%',
          toggleActions: 'play none none none',
          once:          true,
        };
      }
      gsap.fromTo(item, { opacity: 0, y: 20 }, vars);
    });
  }

  /* ════════════════════════════════════════════════════════
     4. PRESS LOGOS — about.html
     ════════════════════════════════════════════════════════ */
  var pressLogoWrap = document.querySelector('.press-logos');
  var pressLogos    = document.querySelectorAll('.press-logo-item');
  if (pressLogos.length && pressLogoWrap) {
    gsap.set(pressLogos, { opacity: 0, y: 20 });

    var logoVars = {
      opacity:  1,
      y:        0,
      duration: 0.6,
      ease:     'power3.out',
      stagger:  0.07,
    };
    if (hasScrollTrigger) {
      logoVars.scrollTrigger = { trigger: pressLogoWrap, start: 'top 80%', once: true };
    }
    gsap.to(pressLogos, logoVars);
  }

  /* ════════════════════════════════════════════════════════
     5. PRESS QUOTES — about.html
     ════════════════════════════════════════════════════════ */
  var pressQuoteWrap = document.querySelector('.press-quotes');
  var pressQuotes    = document.querySelectorAll('.press-quote-item');
  if (pressQuotes.length && pressQuoteWrap) {
    gsap.set(pressQuotes, { opacity: 0, y: 30 });

    var quoteVars = {
      opacity:  1,
      y:        0,
      duration: 0.7,
      ease:     'power3.out',
      stagger:  0.15,
    };
    if (hasScrollTrigger) {
      quoteVars.scrollTrigger = { trigger: pressQuoteWrap, start: 'top 80%', once: true };
    }
    gsap.to(pressQuotes, quoteVars);
  }

  /* ════════════════════════════════════════════════════════
     6. EXHIBITION ITEMS — about.html
     ════════════════════════════════════════════════════════ */
  var exhibitionsWrap = document.querySelector('.exhibitions-list');
  var exhibitionItems = document.querySelectorAll('.exhibition-item');
  if (exhibitionItems.length && exhibitionsWrap) {
    gsap.set(exhibitionItems, { opacity: 0, y: 20 });

    var exhVars = {
      opacity:  1,
      y:        0,
      duration: 0.6,
      ease:     'power3.out',
      stagger:  0.08,
    };
    if (hasScrollTrigger) {
      exhVars.scrollTrigger = { trigger: exhibitionsWrap, start: 'top 85%', once: true };
    }
    gsap.to(exhibitionItems, exhVars);
  }
}
