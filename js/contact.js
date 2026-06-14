/**
 * contact.js — Contact page: entrance animations + form validation
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script>. Exposes contactInit() globally.
 * Called from main.js case 'contact' on DOMContentLoaded.
 */

/* global gsap, ScrollTrigger */

function contactInit() {

  /* ════════════════════════════════════════════════════════
     1. ENTRANCE ANIMATIONS
     ════════════════════════════════════════════════════════ */
  if (window.gsap) {
    gsap.set('.contact-title',      { opacity: 0, y: 50 });
    gsap.set('.section-eyebrow',    { opacity: 0, y: 10 });
    gsap.set('.contact-info-item',  { opacity: 0, y: 30 });
    gsap.set('.form-group',         { opacity: 0, y: 20 });
    gsap.set('.form-submit',        { opacity: 0 });

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl
      .to('.section-eyebrow',   { opacity: 1, y: 0, duration: 0.6 }, 0.2)
      .to('.contact-title',     { opacity: 1, y: 0, duration: 1.0 }, 0.4)
      .to('.contact-info-item', { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0.7)
      .to('.form-group',        { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, 0.9)
      .to('.form-submit',       { opacity: 1,       duration: 0.5 }, 1.5);
  }

  /* ════════════════════════════════════════════════════════
     2. FORM VALIDATION + SUBMIT
     ════════════════════════════════════════════════════════ */
  var form      = document.getElementById('contactForm');
  var successEl = document.getElementById('formSuccess');
  var submitBtn = document.getElementById('formSubmitBtn');

  if (!form) return;

  /* Remove error state when user starts typing */
  form.querySelectorAll('.form-input').forEach(function (input) {
    input.addEventListener('input', function () {
      var group = input.closest('.form-group');
      if (group) group.classList.remove('has-error');
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var isValid = true;

    /* Validate each required field */
    form.querySelectorAll('[required]').forEach(function (field) {
      var group    = field.closest('.form-group');
      var empty    = field.value.trim() === '';
      var badEmail = field.type === 'email'
        && field.value.trim() !== ''
        && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);

      if (empty || badEmail) {
        isValid = false;
        if (group) group.classList.add('has-error');
      } else {
        if (group) group.classList.remove('has-error');
      }
    });

    if (!isValid) return;

    /* Animate button out, show success */
    if (window.gsap && submitBtn) {
      gsap.to(submitBtn, {
        opacity: 0, y: -10, duration: 0.3, ease: 'power2.in',
        onComplete: function () {
          submitBtn.style.display = 'none';
          if (successEl) successEl.classList.add('visible');
        },
      });
    } else {
      if (submitBtn) submitBtn.style.display = 'none';
      if (successEl) successEl.classList.add('visible');
    }

    form.reset();
  });
}
