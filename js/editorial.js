/**
 * editorial.js — Scroll-driven cinematic scenes (home page)
 *
 * Renders editorial-scene articles for the featured projects and
 * wires GSAP ScrollTrigger parallax + reveal animations.
 *
 * Depends on:
 *   - PROJECTS, IMAGE_URLS, CAT_LABELS (projects-data.js)
 *   - gsap, ScrollTrigger (CDN)
 *   - optional: window.lenis (smooth-scroll.js) — drives ScrollTrigger via ticker
 */

/* global gsap, ScrollTrigger, PROJECTS, IMAGE_URLS, CAT_LABELS */

(function () {

  function editorialInit() {
    var stage = document.getElementById('editorial-stage');
    if (!stage) return;
    if (typeof PROJECTS === 'undefined') return;

    var lang = (localStorage.getItem('pc-lang') === 'en') ? 'en' : 'it';
    var featured = PROJECTS.filter(function (p) { return p.featured; });

    var html = featured.map(function (p, idx) {
      return buildSceneHTML(p, idx + 1, lang);
    }).join('');

    /* Inject scenes between intro and closing markers */
    var scenesContainer = stage.querySelector('.editorial-scenes');
    if (scenesContainer) {
      scenesContainer.innerHTML = html;
    }

    /* Update total count */
    var totalEl = stage.querySelector('.editorial-closing-count');
    if (totalEl) totalEl.textContent = String(PROJECTS.length).padStart(2, '0');

    /* Animations */
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      animateIntro();
      animateScenes();
      animateClosing();
    }
  }

  /* ── Markup ──────────────────────────────────────────── */
  function buildSceneHTML(p, num, lang) {
    var urls = (window.IMAGE_URLS && IMAGE_URLS[p.id]) ? IMAGE_URLS[p.id] : [];
    var bgUrl     = urls[0] || '';
    var detailUrl = urls[1] || urls[0] || '';
    var catLabel  = (CAT_LABELS[p.category] && CAT_LABELS[p.category][lang])
      ? CAT_LABELS[p.category][lang] : p.category;

    var tagline = TAGLINES[p.id] && TAGLINES[p.id][lang] ? TAGLINES[p.id][lang] : '';

    var cta = (lang === 'en') ? 'View the project' : 'Scopri il progetto';

    return ''
      + '<article class="editorial-scene" data-id="' + p.id + '">'
      +   '<div class="scene-bg" style="background-image:url(\'' + bgUrl + '\')"></div>'
      +   '<span class="scene-number">' + String(num).padStart(2, '0') + '</span>'
      +   '<div class="scene-content">'
      +     '<div class="scene-meta">'
      +       '<span class="scene-meta-cat">' + catLabel + '</span>'
      +       '<span class="scene-meta-divider"></span>'
      +       '<span class="scene-meta-brand">' + p.brand + '</span>'
      +       '<span class="scene-meta-divider"></span>'
      +       '<span class="scene-meta-year">' + p.year + '</span>'
      +     '</div>'
      +     '<h2 class="scene-title">' + p.title + '</h2>'
      +     (tagline ? '<p class="scene-tagline">' + tagline + '</p>' : '')
      +     '<a href="project.html?project=' + p.id + '" class="scene-cta">'
      +       '<span>' + cta + '</span>'
      +       '<span class="scene-cta-arrow" aria-hidden="true"></span>'
      +     '</a>'
      +   '</div>'
      +   (detailUrl ? '<div class="scene-detail" style="background-image:url(\'' + detailUrl + '\')"></div>' : '')
      + '</article>';
  }

  /* ── Animations ──────────────────────────────────────── */
  function animateIntro() {
    var intro = document.querySelector('.editorial-intro');
    if (!intro) return;

    var eyebrow = intro.querySelector('.editorial-intro-eyebrow');
    var title   = intro.querySelector('.editorial-intro-title');
    var rule    = intro.querySelector('.editorial-intro-rule');

    gsap.set([eyebrow, title, rule], { opacity: 0, y: 40 });

    ScrollTrigger.create({
      trigger: intro,
      start:   'top 80%',
      once:    true,
      onEnter: function () {
        gsap.timeline()
          .to(eyebrow, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' })
          .to(title,   { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, '-=0.6')
          .to(rule,    { opacity: 0.5, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');
      },
    });
  }

  function animateScenes() {
    document.querySelectorAll('.editorial-scene').forEach(function (scene) {
      var bg      = scene.querySelector('.scene-bg');
      var detail  = scene.querySelector('.scene-detail');
      var number  = scene.querySelector('.scene-number');
      var content = scene.querySelector('.scene-content');

      /* Background parallax — slow */
      if (bg) {
        gsap.to(bg, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: scene,
            start:   'top bottom',
            end:     'bottom top',
            scrub:   true,
          },
        });
      }

      /* Detail parallax — opposite direction, more pronounced */
      if (detail) {
        gsap.fromTo(detail,
          { yPercent: -10 },
          {
            yPercent: -50,
            ease: 'none',
            scrollTrigger: {
              trigger: scene,
              start:   'top bottom',
              end:     'bottom top',
              scrub:   true,
            },
          }
        );
      }

      /* Ghost number slow drift */
      if (number) {
        gsap.fromTo(number,
          { yPercent: 10 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: scene,
              start:   'top bottom',
              end:     'bottom top',
              scrub:   true,
            },
          }
        );
      }

      /* Content reveal on enter — staggered */
      if (content) {
        var items = content.children;
        gsap.set(items, { opacity: 0, y: 40 });
        ScrollTrigger.create({
          trigger: scene,
          start:   'top 70%',
          once:    true,
          onEnter: function () {
            gsap.to(items, {
              opacity:  1,
              y:        0,
              duration: 1.0,
              ease:     'power3.out',
              stagger:  0.12,
            });
          },
        });
      }
    });
  }

  function animateClosing() {
    var closing = document.querySelector('.editorial-closing');
    if (!closing) return;

    var items = closing.children;
    gsap.set(items, { opacity: 0, y: 30 });

    ScrollTrigger.create({
      trigger: closing,
      start:   'top 75%',
      once:    true,
      onEnter: function () {
        gsap.to(items, {
          opacity:  1,
          y:        0,
          duration: 1.0,
          ease:     'power3.out',
          stagger:  0.15,
        });
      },
    });
  }

  /* ── Taglines per featured project ───────────────────── */
  var TAGLINES = {
    caruso:  { it: 'Un mobile musicale che racconta un\'epoca: il cabinet con speaker hi-fi integrato.',
               en: 'A music cabinet with built-in hi-fi speaker — furniture as resonance.' },
    otto:    { it: 'Un tavolo che riduce la forma all\'essenziale, fra legno massello e vetro.',
               en: 'A table that reduces form to its essentials — solid wood meets glass.' },
    ozz:     { it: 'Una lampada-scultura in ceramica, dove la luce si fa materia organica.',
               en: 'A ceramic light-sculpture where illumination becomes organic matter.' },
    jumbo:   { it: 'La scrivania minima reinterpretata: gesto compositivo, presenza discreta.',
               en: 'A minimal desk reinterpreted — compositional gesture, quiet presence.' },
    basilea: { it: 'Una libreria in legno massello e ottone brunito: archittetura domestica.',
               en: 'A solid wood bookshelf with brushed brass — domestic architecture.' },
    milonga: { it: 'Una libreria ritmata da curve e silenzi, come un passo di tango.',
               en: 'A bookshelf composed in curves and pauses — like a tango step.' },
  };

  /* ── Init ────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', editorialInit);
  } else {
    editorialInit();
  }

  /* Expose for debugging / re-init on language switch */
  window.editorialInit = editorialInit;
})();
