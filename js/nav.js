/**
 * nav.js — Navbar: scroll behaviour, mobile menu, IT/EN language toggle
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script>. Exposes globally:
 *   navInit()      — async, called from main.js on DOMContentLoaded
 *   animateNavIn() — called from main.js after loader / page reveal
 */

/* global gsap */

/* ── State ────────────────────────────────────────────────── */
var _currentLang  = localStorage.getItem('pc-lang') || 'it';
var _translations = {};

/* ═══════════════════════════════════════════════════════════
   TRANSLATIONS (inline — no fetch dependency)
   ═══════════════════════════════════════════════════════════ */

var _TRANSLATIONS = {
  it: {
    nav: {
      works:    "Works",
      about:    "About",
      contact:  "Contatti",
      location: "Verona · Milano"
    },
    loader: {
      discipline: "Industrial Designer"
    },
    hero: {
      eyebrow:  "Designer Industriale · 2007 →",
      title_1:  "Paolo",
      title_2:  "Cappello",
      title_3:  "",
      subtitle: "Mobili, illuminazione e oggetti, progettati a Verona per il mondo.",
      cta:      "Esplora il lavoro"
    },
    works: {
      eyebrow:             "Progetti selezionati",
      title:               "Works",
      view_all:            "Vedi tutti",
      page_title:          "Works",
      page_subtitle:       "Oltre 15 anni di design industriale",
      filter_all:          "Tutti",
      filter_furniture:    "Arredamento",
      filter_lighting:     "Illuminazione",
      filter_outdoor:      "Outdoor",
      filter_accessories:  "Accessori",
      filter_textiles:     "Tessili",
      category_furniture:  "Arredamento",
      category_lighting:   "Illuminazione",
      category_outdoor:    "Outdoor",
      category_accessories:"Accessori",
      category_textiles:   "Tessili"
    },
    editorial: {
      eyebrow:       "Progetti selezionati · 2007 — 2024",
      intro_title:   "Sei progetti per raccontare una traiettoria.",
      closing_label: "L'archivio completo",
      closing_text:  "Progetti realizzati in 17 anni di collaborazione con i brand più rilevanti del design italiano.",
      closing_cta:   "Scopri tutti i progetti"
    },
    about: {
      eyebrow:      "Designer",
      teaser_title: "Oggetti che raccontano storie",
      teaser_text:  "Paolo Cappello è un designer industriale con base a Verona e Milano. I suoi progetti spaziano dal furniture all'illuminazione, dall'outdoor agli accessori — sempre con una ricerca profonda sui materiali e sull'esperienza dell'utente.",
      teaser_cta:   "Scopri di più",
      hero_title:   "Paolo Cappello",
      hero_subtitle:"Designer Industriale — Verona · Milano",
      bio_label:    "Biografia",
      bio_p1: "Nato a Verona, laureato in Design Industriale al Politecnico di Milano. Dopo tre anni di collaborazione con Ludovica+Roberto Palomba a Milano, nel 2007 ha fondato il proprio studio a Verona, dove collabora con altri professionisti in architettura, comunicazione e grafica.",
      bio_p2: "Ha ricevuto numerosi premi internazionali per i suoi lavori. I più recenti: 2008 Promosedia International Design Competition · 2008 Greener Gadgets Design Competition · 2008 Swarovski Crystal Visions · 2009 Antoniolupi Design Competition · 2009 Progetto Deco Design Competition · 2009 Ossigeno Italiano Prize by Abitare Magazine · 2011 Young & Design Award 1° premio · 2011 ADI Young Talent Nominee · 2012 Young & Design Honour Mention · 2012 Elle Decor Young Designer Talent Italy · 2013 Giovane Talento delle Venezie · 2013 New Italian Blood Top 10 Designers · 2013 Top Young Designers New York · 2015 Young & Design Award con Caruso per Miniforms · 2015 Young & Design Award con Tilta per SlowWood · 2015 Contemporary Design Award primo premio con Caruso per Miniforms · 2018 Design Intelligence Award China · 2018 European Product Design Award, Product Designer of the Year · 2020 Cleverest Award Getclever by Archdigest Magazine.",
      bio_p3: "I suoi lavori sono stati esposti in mostre a Roma, Milano, New York, Parigi, Hangzhou, Shanghai, São Paulo, Miami, Dubai, Londra e Tel Aviv. Paolo collabora inoltre con Rolling Stone magazine, scrivendo la rubrica di design per l'edizione online.",
      bio_p4: "I lavori di Paolo sono stati pubblicati dalle principali riviste e quotidiani internazionali: NY Times, Herald Tribune, Abitare, Interni, Ottagono, Residence, Icon, Elle Decor, Rolling Stone.",
      awards_eyebrow: "Riconoscimenti",
      awards_title:   "Awards",
      award_tag_won:  "Vinto",
      award_tag_1st:  "1° Premio",
      award_1_name:    "Cleverest Award",          award_1_project:  "Getclever by Archdigest Magazine",
      award_2_name:    "European Product Design Award", award_2_project: "Product Designer of the Year",
      award_3_name:    "Design Intelligence Award", award_3_project:  "China",
      award_4_name:    "Contemporary Design Award", award_4_project:  "Caruso — Miniforms",
      award_5_name:    "Young & Design Award",      award_5_project:  "Caruso — Miniforms",
      award_6_name:    "Young & Design Award",      award_6_project:  "Tilta — SlowWood",
      award_7_name:    "Top Young Designers",       award_7_project:  "New York",
      award_8_name:    "New Italian Blood",         award_8_project:  "Top 10 Designers",
      award_9_name:    "Elle Decor Young Designer Talent", award_9_project: "Italy",
      award_10_name:   "Young & Design Award",      award_10_project: "1° Premio",
      award_11_name:   "Ossigeno Italiano Prize",   award_11_project: "Abitare Magazine",
      press_eyebrow: "Rassegna stampa",
      press_title:   "Press",
      press_quote_1: "Un designer che sa coniugare artigianalità italiana e visione contemporanea.",
      press_quote_2: "Oggetti che raccontano storie — il lavoro di Cappello è profondamente umano.",
      press_quote_3: "Il futuro del design italiano ha il volto di Paolo Cappello.",
      exhibitions_eyebrow: "Esposizioni"
    },
    contact: {
      eyebrow:           "Contattami",
      title:             "Creiamo qualcosa insieme.",
      email_label:       "Email",
      email_field_label: "Email",
      name_label:        "Nome",
      subject_label:     "Oggetto",
      message_label:     "Messaggio",
      location_label:    "Studio",
      location_value:    "Milano, Italia",
      instagram_label:   "Instagram",
      social_label:      "Social",
      send_button:       "Invia",
      success_message:   "Grazie per il tuo messaggio. Ti risponderò presto."
    },
    project: {
      details_label: "Dettagli",
      prev:          "Precedente",
      next:          "Successivo",
      all_works:     "Tutti i progetti"
    },
    footer: {
      tagline: "Designer Industriale",
      rights:  "Tutti i diritti riservati.",
      design:  "Design & Development"
    }
  },

  en: {
    nav: {
      works:    "Works",
      about:    "About",
      contact:  "Contact",
      location: "Verona · Milan"
    },
    loader: {
      discipline: "Industrial Designer"
    },
    hero: {
      eyebrow:  "Industrial Designer · 2007 →",
      title_1:  "Paolo",
      title_2:  "Cappello",
      title_3:  "",
      subtitle: "Furniture, lighting and objects, designed in Verona for the world.",
      cta:      "Explore the work"
    },
    works: {
      eyebrow:             "Selected works",
      title:               "Works",
      view_all:            "View all",
      page_title:          "Works",
      page_subtitle:       "Over 15 years of industrial design",
      filter_all:          "All",
      filter_furniture:    "Furniture",
      filter_lighting:     "Lighting",
      filter_outdoor:      "Outdoor",
      filter_accessories:  "Accessories",
      filter_textiles:     "Textiles",
      category_furniture:  "Furniture",
      category_lighting:   "Lighting",
      category_outdoor:    "Outdoor",
      category_accessories:"Accessories",
      category_textiles:   "Textiles"
    },
    editorial: {
      eyebrow:       "Selected works · 2007 — 2024",
      intro_title:   "Six projects to map a trajectory.",
      closing_label: "The full archive",
      closing_text:  "Projects shaped over 17 years of collaboration with the most relevant Italian design brands.",
      closing_cta:   "Discover all the projects"
    },
    about: {
      eyebrow:      "Designer",
      teaser_title: "Objects that tell stories",
      teaser_text:  "Paolo Cappello is an industrial designer based in Verona and Milan. His projects range from furniture to lighting, outdoor to accessories — always with a deep investigation of materials and user experience.",
      teaser_cta:   "Discover more",
      hero_title:   "Paolo Cappello",
      hero_subtitle:"Industrial Designer — Verona · Milan",
      bio_label:    "Biography",
      bio_p1: "Born in Verona, graduated in Industrial Design at Politecnico di Milano. After a three-year collaboration with Ludovica+Roberto Palomba in Milan, in 2007 he founded his own studio in Verona, where he works alongside other professionals in architecture, communication and graphics.",
      bio_p2: "He has received numerous international awards. Most recent: 2008 Promosedia International Design Competition · 2008 Greener Gadgets Design Competition · 2008 Swarovski Crystal Visions · 2009 Antoniolupi Design Competition · 2009 Progetto Deco Design Competition · 2009 Ossigeno Italiano Prize by Abitare Magazine · 2011 Young & Design Award 1st prize · 2011 ADI Young Talent Nominee · 2012 Young & Design Honour Mention · 2012 Elle Decor Young Designer Talent Italy · 2013 Giovane Talento delle Venezie · 2013 New Italian Blood Top 10 Designers · 2013 Top Young Designers New York · 2015 Young & Design Award with Caruso for Miniforms · 2015 Young & Design Award with Tilta for SlowWood · 2015 Contemporary Design Award first prize with Caruso for Miniforms · 2018 Design Intelligence Award China · 2018 European Product Design Award, Product Designer of the Year · 2020 Cleverest Award Getclever by Archdigest Magazine.",
      bio_p3: "His works have been exhibited in Rome, Milan, New York, Paris, Hangzhou, Shanghai, São Paulo, Miami, Dubai, London and Tel Aviv. Paolo also writes the design column for Rolling Stone magazine online.",
      bio_p4: "Paolo's work has been featured by leading international magazines and newspapers: NY Times, Herald Tribune, Abitare, Interni, Ottagono, Residence, Icon, Elle Decor, Rolling Stone.",
      awards_eyebrow: "Recognition",
      awards_title:   "Awards",
      award_tag_won:  "Won",
      award_tag_1st:  "1st Prize",
      award_1_name:    "Cleverest Award",                award_1_project:  "Getclever by Archdigest Magazine",
      award_2_name:    "European Product Design Award",  award_2_project:  "Product Designer of the Year",
      award_3_name:    "Design Intelligence Award",      award_3_project:  "China",
      award_4_name:    "Contemporary Design Award",      award_4_project:  "Caruso — Miniforms",
      award_5_name:    "Young & Design Award",           award_5_project:  "Caruso — Miniforms",
      award_6_name:    "Young & Design Award",           award_6_project:  "Tilta — SlowWood",
      award_7_name:    "Top Young Designers",            award_7_project:  "New York",
      award_8_name:    "New Italian Blood",              award_8_project:  "Top 10 Designers",
      award_9_name:    "Elle Decor Young Designer Talent", award_9_project: "Italy",
      award_10_name:   "Young & Design Award",           award_10_project: "1st Prize",
      award_11_name:   "Ossigeno Italiano Prize",        award_11_project: "Abitare Magazine",
      press_eyebrow: "Press coverage",
      press_title:   "Press",
      press_quote_1: "A designer who combines Italian craftsmanship with a contemporary vision.",
      press_quote_2: "Objects that tell stories — Cappello's work is deeply human.",
      press_quote_3: "The future of Italian design has Paolo Cappello's face.",
      exhibitions_eyebrow: "Exhibitions"
    },
    contact: {
      eyebrow:           "Get in touch",
      title:             "Let's create something together.",
      email_label:       "Email",
      email_field_label: "Email",
      name_label:        "Name",
      subject_label:     "Subject",
      message_label:     "Message",
      location_label:    "Studio",
      location_value:    "Milan, Italy",
      instagram_label:   "Instagram",
      social_label:      "Social",
      send_button:       "Send",
      success_message:   "Thank you for your message. I'll be in touch soon."
    },
    project: {
      details_label: "Details",
      prev:          "Previous",
      next:          "Next",
      all_works:     "All projects"
    },
    footer: {
      tagline: "Industrial Designer",
      rights:  "All rights reserved.",
      design:  "Design & Development"
    }
  }
};

function _loadTranslations(lang) {
  _translations = _TRANSLATIONS[lang] || _TRANSLATIONS['it'];
  return Promise.resolve();
}

function _getNestedValue(obj, keyPath) {
  return keyPath.split('.').reduce(function (acc, key) {
    return (acc && typeof acc === 'object') ? acc[key] : null;
  }, obj);
}

function _applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key   = el.dataset.i18n;
    var value = _getNestedValue(_translations, key);
    if (value == null) return;

    if (el.children.length === 0) {
      /* Pure text element */
      el.textContent = value;
    } else {
      /* Has child elements (e.g. <a><span>text</span><svg/></a>) */
      /* Try: first direct TEXT_NODE with actual content */
      var foundTextNode = false;
      for (var i = 0; i < el.childNodes.length; i++) {
        var node = el.childNodes[i];
        if (node.nodeType === 3 && node.textContent.trim().length > 0) {
          node.textContent = value;
          foundTextNode = true;
          break;
        }
      }
      if (!foundTextNode) {
        /* Fallback: update first direct <span> with no element children */
        var childSpans = el.querySelectorAll(':scope > span');
        for (var j = 0; j < childSpans.length; j++) {
          if (childSpans[j].children.length === 0) {
            childSpans[j].textContent = value;
            break;
          }
        }
      }
    }
  });

  /* Sync html[lang] */
  document.documentElement.lang = _currentLang;

  /* Sync .lang-option active class (desktop toggle) */
  document.querySelectorAll('.lang-option').forEach(function (opt) {
    opt.classList.toggle('active', opt.dataset.lang === _currentLang);
  });

  /* Sync .lang-toggle-mobile active class */
  document.querySelectorAll('.lang-toggle-mobile').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.lang === _currentLang);
  });

  /* Persist */
  localStorage.setItem('pc-lang', _currentLang);
}

function _setLanguage(lang) {
  _currentLang = lang;
  return _loadTranslations(lang).then(_applyTranslations);
}

/* ═══════════════════════════════════════════════════════════
   NAV SCROLL BEHAVIOUR
   ═══════════════════════════════════════════════════════════ */

function _initNavScroll() {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;

  /* page-inner pages (works, about, contact, project) start in scrolled state */
  if (document.body.classList.contains('page-inner')) {
    navbar.classList.add('scrolled');
  }

  var lastY = window.scrollY;

  window.addEventListener('scroll', function () {
    var y = window.scrollY;

    /* Frosted glass after 50px scroll */
    if (y > 50) {
      navbar.classList.add('scrolled');
    } else if (!document.body.classList.contains('page-inner')) {
      navbar.classList.remove('scrolled');
    }

    /* Hide on scroll down past 200px; show on scroll up
       Exception: don't hide while mobile menu is open */
    var overlay = document.getElementById('navMobileOverlay');
    var menuOpen = overlay && overlay.classList.contains('open');

    if (!menuOpen) {
      if (y > lastY && y > 200) {
        navbar.classList.add('hidden');
      } else {
        navbar.classList.remove('hidden');
      }
    }

    lastY = y;
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   ACTIVE LINK
   ═══════════════════════════════════════════════════════════ */

function _setActiveNavLink() {
  var currentFile = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach(function (link) {
    var href     = link.getAttribute('href') || '';
    var linkFile = href.split('/').pop().split('?')[0] || 'index.html';
    link.classList.toggle('active', linkFile === currentFile);
  });
}

/* ═══════════════════════════════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════════════════════════════ */

function _initMobileMenu() {
  var burger  = document.getElementById('navBurger');
  var overlay = document.getElementById('navMobileOverlay');
  if (!burger || !overlay) return;

  function openMenu() {
    overlay.classList.add('open');
    burger.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('open');
    burger.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (overlay.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  /* Close when a mobile link is clicked */
  overlay.querySelectorAll('.nav-mobile-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* Close on overlay backdrop click */
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeMenu();
  });

  /* Close on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   LANGUAGE TOGGLE
   ═══════════════════════════════════════════════════════════ */

function _initLangToggle() {
  /* Desktop: .lang-option[data-lang] spans inside .lang-toggle */
  document.querySelectorAll('.lang-option').forEach(function (opt) {
    opt.addEventListener('click', function () {
      var lang = opt.dataset.lang;
      if (lang && lang !== _currentLang) {
        _setLanguage(lang);
      }
    });
  });

  /* Mobile: .lang-toggle-mobile[data-lang] buttons */
  document.querySelectorAll('.lang-toggle-mobile').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.dataset.lang;
      if (lang && lang !== _currentLang) {
        _setLanguage(lang);
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   FOOTER YEAR
   ═══════════════════════════════════════════════════════════ */

function _setFooterYear() {
  var el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ═══════════════════════════════════════════════════════════
   SCROLL PROGRESS BAR
   ═══════════════════════════════════════════════════════════ */

function _initScrollProgress() {
  var bar = document.getElementById('navProgress');
  if (!bar) return;

  window.addEventListener('scroll', function () {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress  = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   NAV ENTRANCE ANIMATION
   ═══════════════════════════════════════════════════════════ */

function animateNavIn() {
  if (!window.gsap) return;
  var navbar = document.getElementById('navbar');
  if (!navbar) return;
  gsap.fromTo(navbar,
    { opacity: 0, y: -20 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 }
  );
}

/* ═══════════════════════════════════════════════════════════
   PUBLIC ENTRY POINT
   ═══════════════════════════════════════════════════════════ */

async function navInit() {
  /* Load translations and apply */
  await _loadTranslations(_currentLang);
  _applyTranslations();

  /* Wire up all nav behaviours */
  _initNavScroll();
  _setActiveNavLink();
  _initMobileMenu();
  _initLangToggle();
  _setFooterYear();
  _initScrollProgress();
}
