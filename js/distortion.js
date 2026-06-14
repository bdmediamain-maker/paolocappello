/**
 * distortion.js — SVG liquid-warp on image hover
 *
 * Injects a single SVG <filter> into the document and binds hover
 * handlers to every image surface that should liquefy on cursor:
 *   - .work-card-image / .work-card-slide  (works grid cards)
 *   - .scene-bg                            (editorial home scenes)
 *   - .scene-detail                        (editorial home sketch insets)
 *   - .gallery-img                         (project page gallery)
 *
 * Cross-origin safe (SVG filter operates on the rendered element, not
 * the pixel data), GPU-accelerated. Skipped on touch devices and when
 * the user prefers reduced motion.
 */

/* global gsap */

(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ── Inject filter SVG once ──────────────────────────────── */
  var svgMarkup = ''
    + '<svg class="distortion-defs" aria-hidden="true" focusable="false" '
    +   'style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none">'
    +   '<defs>'
    +     '<filter id="liquidWarp" x="-10%" y="-10%" width="120%" height="120%">'
    +       '<feTurbulence type="fractalNoise" baseFrequency="0.013 0.020" numOctaves="2" seed="3" result="t"/>'
    +       '<feDisplacementMap in="SourceGraphic" in2="t" scale="0" xChannelSelector="R" yChannelSelector="G"/>'
    +     '</filter>'
    +   '</defs>'
    + '</svg>';

  function init() {
    if (document.querySelector('.distortion-defs')) return; // already injected
    document.body.insertAdjacentHTML('beforeend', svgMarkup);
    var dispMap = document.querySelector('#liquidWarp feDisplacementMap');
    if (!dispMap || !window.gsap) return;

    bindAll(dispMap);

    /* Editorial home renders scenes after editorial.js runs;
       project.html renders gallery items after project.js runs.
       Wait one frame, then bind anything dynamic. */
    requestAnimationFrame(function () { bindAll(dispMap); });
    setTimeout(function () { bindAll(dispMap); }, 600);
  }

  function bindAll(dispMap) {
    var selector = '.work-card-image, .work-card-slide, .scene-bg, .scene-detail, .gallery-img';
    document.querySelectorAll(selector).forEach(function (el) {
      if (el.dataset.warpBound) return;
      el.dataset.warpBound = '1';
      bind(el, dispMap);
    });
  }

  function bind(el, dispMap) {
    var state = { v: 0 };

    function paint() { dispMap.setAttribute('scale', state.v); }

    el.addEventListener('mouseenter', function () {
      el.style.filter = 'url(#liquidWarp)';
      el.style.willChange = 'filter';
      gsap.to(state, {
        v: 24,
        duration: 0.55,
        ease: 'power3.out',
        onUpdate: paint
      });
    });

    el.addEventListener('mouseleave', function () {
      gsap.to(state, {
        v: 0,
        duration: 0.5,
        ease: 'power2.inOut',
        onUpdate: paint,
        onComplete: function () {
          el.style.filter = '';
          el.style.willChange = '';
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
