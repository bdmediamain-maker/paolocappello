/**
 * smooth-scroll.js — Lenis smooth scroll integration
 *
 * Lenis is loaded via CDN. This file initialises it and ties its
 * RAF loop into the GSAP ticker so ScrollTrigger updates remain
 * in sync with the smoothed scroll position.
 *
 * Skipped when:
 *   - Lenis CDN failed to load
 *   - User prefers reduced motion
 *   - Touch device (Lenis is desktop-first for predictable feel)
 */
(function () {
  if (!window.Lenis) return;
  if (!window.gsap) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* Skip on touch devices — native scroll feels better and Lenis can
     freeze the page on iOS Safari in some configurations */
  if (window.matchMedia('(pointer: coarse)').matches) return;

  var lenis = new Lenis({
    duration:    1.15,
    easing:      function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smoothWheel: true,
    smoothTouch: false,
    touchMultiplier: 1.5,
  });

  /* Drive Lenis from the GSAP ticker — same clock as ScrollTrigger */
  gsap.ticker.add(function (time) {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  /* Refresh ScrollTrigger on every Lenis scroll event */
  if (window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
  }

  /* Expose for per-page control (e.g. pause during page transitions) */
  window.lenis = lenis;
})();
