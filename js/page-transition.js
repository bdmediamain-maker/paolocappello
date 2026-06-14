/**
 * page-transition.js — Editorial page-to-page overlay
 *
 * On internal link click: slide a dark overlay down to cover the
 * screen, then navigate. On new page load: slide it up off-screen.
 *
 * Skipped when:
 *   - Link uses target=_blank, modifier keys, or non-left-click
 *   - User prefers reduced motion
 *   - Link is anchor-only (#hash) or external
 */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* On touch devices skip the overlay entirely — it adds little value and
     creates failure modes (overlay stuck covering the screen) when the
     reveal animation is interrupted by browser back/forward or page swap */
  if (window.matchMedia('(pointer: coarse)').matches) return;

  /* Build the overlay element once */
  var overlay = document.createElement('div');
  overlay.className = 'page-transition';
  overlay.innerHTML = '<span class="page-transition-mark">PC</span>';
  overlay.style.transform = 'translateY(-100%)'; /* start off-screen */
  document.body.appendChild(overlay);

  var mark = overlay.querySelector('.page-transition-mark');

  /* Reveal — ensure overlay is off-screen on page load (safety net) */
  function reveal() {
    overlay.style.transition = 'transform 0.9s cubic-bezier(0.77, 0, 0.175, 1)';
    overlay.style.transform  = 'translateY(-100%)';
    /* Hard fallback: force off-screen after the transition would have ended */
    setTimeout(function () {
      overlay.style.transform = 'translateY(-100%)';
    }, 1200);
  }

  function isInternal(href) {
    if (!href) return false;
    if (href.startsWith('#')) return false;
    if (href.startsWith('mailto:')) return false;
    if (href.startsWith('tel:')) return false;
    if (href.startsWith('javascript:')) return false;
    try {
      var url = new URL(href, window.location.href);
      return url.origin === window.location.origin;
    } catch (e) {
      return false;
    }
  }

  function cover(href) {
    /* Slide DOWN to cover */
    overlay.style.transition = 'transform 0.6s cubic-bezier(0.77, 0, 0.175, 1)';
    overlay.style.transform  = 'translateY(0)';
    if (mark) {
      mark.style.transition = 'opacity 0.35s ease 0.25s';
      mark.style.opacity = '1';
    }
    setTimeout(function () { window.location.href = href; }, 650);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    var link = e.target.closest('a');
    if (!link) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download')) return;

    var href = link.getAttribute('href');
    if (!isInternal(href)) return;

    /* Same-page anchor — let browser handle */
    var url = new URL(href, window.location.href);
    if (url.pathname === window.location.pathname && url.hash) return;

    e.preventDefault();
    cover(url.href);
  });

  /* Reveal on initial load */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', reveal);
  } else {
    reveal();
  }

  /* Handle back/forward navigation */
  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted) reveal();
  });
})();
