/**
 * project.js — Single project page: data population + animations
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script>. Exposes projectInit() globally.
 * Called from main.js case 'project' after DOMContentLoaded.
 *
 * Reads ?project=KEY from the URL, finds the matching entry in
 * PROJECT_DATA (defined in projects-data.js), populates the page,
 * then runs entrance and scroll-reveal animations via GSAP.
 */

/* global gsap, ScrollTrigger, PROJECT_DATA */

function projectInit() {

  /* ── Safety net: if data file not loaded ─────────────────── */
  if (typeof PROJECT_DATA === 'undefined') {
    window.location.href = 'works.html';
    return;
  }

  /* ════════════════════════════════════════════════════════
     1. RESOLVE PROJECT + LANGUAGE
     ════════════════════════════════════════════════════════ */
  var params = new URLSearchParams(window.location.search);
  var key    = params.get('project') || 'caruso';
  var lang   = (localStorage.getItem('pc-lang') === 'en') ? 'en' : 'it';
  var data   = PROJECT_DATA[key];

  if (!data) {
    window.location.href = 'works.html';
    return;
  }

  /* ════════════════════════════════════════════════════════
     2. POPULATE <title>
     ════════════════════════════════════════════════════════ */
  document.title = data.name + ' — Paolo Cappello';

  /* ════════════════════════════════════════════════════════
     3. HERO
     ════════════════════════════════════════════════════════ */
  var heroBg = document.getElementById('projectHeroBg');
  if (heroBg && data.images && data.images.length) {
    heroBg.style.backgroundImage = "url('" + data.images[0] + "')";
  }

  var catEl = document.getElementById('projectCategory');
  if (catEl) catEl.textContent = (lang === 'en') ? data.category_label_en : data.category_label_it;

  var titleEl = document.getElementById('projectTitle');
  if (titleEl) titleEl.textContent = data.name;

  var brandEl = document.getElementById('projectBrand');
  if (brandEl) brandEl.textContent = data.brand;

  var yearEl = document.getElementById('projectYear');
  if (yearEl) yearEl.textContent = data.year;

  /* ════════════════════════════════════════════════════════
     4. INTRO
     ════════════════════════════════════════════════════════ */
  var taglineEl = document.getElementById('projectTagline');
  if (taglineEl) taglineEl.textContent = (lang === 'en') ? data.tagline_en : data.tagline_it;

  var descEl = document.getElementById('projectDescription');
  if (descEl) descEl.textContent = (lang === 'en') ? data.description_en : data.description_it;

  /* ════════════════════════════════════════════════════════
     5. GALLERY — skip first image (already used in hero)
     ════════════════════════════════════════════════════════ */
  var gallery = document.getElementById('projectGallery');
  if (gallery && data.images && data.images.length > 1) {
    var galleryHTML = '';
    for (var i = 1; i < data.images.length; i++) {
      galleryHTML += '<div class="gallery-item">'
        + '<div class="gallery-img" style="background-image:url(\'' + data.images[i] + '\')"></div>'
        + '</div>';
    }
    gallery.innerHTML = galleryHTML;
  }

  /* ════════════════════════════════════════════════════════
     6. DETAILS LIST
     ════════════════════════════════════════════════════════ */
  var detailsList = document.getElementById('projectDetailsList');
  if (detailsList) {
    var details = (lang === 'en') ? data.details_en : data.details_it;
    if (details && details.length) {
      detailsList.innerHTML = details.map(function (d) {
        return '<li>' + d + '</li>';
      }).join('');
    }
  }

  /* ════════════════════════════════════════════════════════
     7. PREV / NEXT NAV
     ════════════════════════════════════════════════════════ */
  var prevLink = document.getElementById('projectNavPrev');
  var prevName = document.getElementById('projectPrevName');
  var nextLink = document.getElementById('projectNavNext');
  var nextName = document.getElementById('projectNextName');

  if (data.prev && PROJECT_DATA[data.prev]) {
    if (prevLink) prevLink.href = 'project.html?project=' + data.prev;
    if (prevName) prevName.textContent = PROJECT_DATA[data.prev].name;
  } else {
    if (prevLink) prevLink.style.visibility = 'hidden';
  }

  if (data.next && PROJECT_DATA[data.next]) {
    if (nextLink) nextLink.href = 'project.html?project=' + data.next;
    if (nextName) nextName.textContent = PROJECT_DATA[data.next].name;
  } else {
    if (nextLink) nextLink.style.visibility = 'hidden';
  }

  /* ════════════════════════════════════════════════════════
     8. ENTRANCE ANIMATIONS
     ════════════════════════════════════════════════════════ */
  if (!window.gsap) return;

  /* Set initial invisible states synchronously (before any paint) */
  gsap.set('#projectCategory',        { opacity: 0, y: 20  });
  gsap.set('#projectTitle',           { opacity: 0, y: 50  });
  gsap.set('.project-meta',           { opacity: 0, y: 20  });
  gsap.set('.project-scroll-hint',    { opacity: 0         });
  gsap.set('.project-tagline',        { opacity: 0, y: 40  });
  gsap.set('.project-description',    { opacity: 0, y: 30  });

  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  /* Cinematic zoom-out on hero background */
  if (heroBg) {
    tl.to(heroBg, { scale: 1.0, duration: 1.8, ease: 'power2.out' }, 0);
  }

  /* Staggered hero text reveal */
  tl
    .to('#projectCategory',     { opacity: 1, y: 0, duration: 0.7 }, 0.35)
    .to('#projectTitle',        { opacity: 1, y: 0, duration: 1.0 }, 0.55)
    .to('.project-meta',        { opacity: 1, y: 0, duration: 0.7 }, 0.95)
    .to('.project-scroll-hint', { opacity: 1,       duration: 0.6 }, 1.3 );

  /* ════════════════════════════════════════════════════════
     9. SCROLL ANIMATIONS
     ════════════════════════════════════════════════════════ */
  if (!window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  /* ── Intro section ───────────────────────────────────── */
  gsap.to('.project-tagline', {
    scrollTrigger: { trigger: '.project-intro', start: 'top 80%', once: true },
    opacity: 1, y: 0, duration: 1.0, ease: 'power3.out',
  });
  gsap.to('.project-description', {
    scrollTrigger: { trigger: '.project-intro', start: 'top 80%', once: true },
    opacity: 1, y: 0, duration: 1.0, ease: 'power3.out', delay: 0.2,
  });

  /* ── Gallery: parallax scrub on each image ───────────── */
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    var imgEl = item.querySelector('.gallery-img');
    if (!imgEl) return;

    /* Parallax: image moves from y:5% (bottom entry) to y:-5% (top exit) */
    gsap.fromTo(imgEl,
      { y: '5%' },
      {
        scrollTrigger: {
          trigger: item,
          start:   'top bottom',
          end:     'bottom top',
          scrub:   1.5,
        },
        y:    '-5%',
        ease: 'none',
      }
    );
  });

  /* ── Details list ────────────────────────────────────── */
  var detailItems = document.querySelectorAll('.project-details-list li');
  if (detailItems.length) {
    gsap.set(detailItems, { opacity: 0, y: 20 });
    gsap.to(detailItems, {
      scrollTrigger: { trigger: '.project-details', start: 'top 80%', once: true },
      opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1,
    });
  }

  /* ── Project nav ─────────────────────────────────────── */
  var navEls = document.querySelectorAll('.project-nav-prev, .project-nav-all, .project-nav-next');
  if (navEls.length) {
    gsap.set(navEls, { opacity: 0, y: 30 });
    gsap.to(navEls, {
      scrollTrigger: { trigger: '.project-nav', start: 'top 85%', once: true },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12,
    });
  }
}
