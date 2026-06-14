/**
 * loader.js — Three.js 3D intro animation
 * Paolo Cappello Portfolio
 *
 * Loaded as a plain <script> after Three.js and GSAP CDN scripts.
 * Defines initLoader() globally; called by main.js on DOMContentLoaded.
 *
 * Animation sequence:
 *   t = 0.0 s  Three.js loop starts, shapes rotate
 *   t = 0.4 s  .loader-name-first fades in, then .loader-name-last (stagger 0.15s)
 *   t = 0.9 s  .loader-line grows (width 0→100%) over 0.6 s
 *   t = 1.8 s  #loader fades out over 0.5 s
 *   t = 2.4 s  .loader-hidden added, 'loaderComplete' event fired, rAF stopped
 */

/* global THREE, gsap */

function initLoader() {
  var loaderEl  = document.getElementById('loader');
  var canvasEl  = document.getElementById('loader-canvas');
  var nameFirst = document.querySelector('.loader-name-first');
  var nameLast  = document.querySelector('.loader-name-last');
  var lineEl    = document.querySelector('.loader-line');

  if (!loaderEl || !canvasEl) return;
  if (typeof THREE === 'undefined' || typeof gsap === 'undefined') {
    // Fallback: skip straight to loaderComplete if deps not loaded
    loaderEl.classList.add('loader-hidden');
    document.dispatchEvent(new CustomEvent('loaderComplete'));
    return;
  }

  /* Skip the loader only when the user has asked for reduced motion.
     For touch devices we still run the loader (WebGL works on iOS/Android)
     but trimmed down — see the mobile branch below.
     main.js has a 5s safety timeout that force-reveals the page if the
     'loaderComplete' event never fires.
     IMPORTANT: dispatch loaderComplete on the NEXT tick — main.js registers
     its listener AFTER calling initLoader(). */
  var isTouch       = window.matchMedia('(pointer: coarse)').matches;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    loaderEl.style.display = 'none';
    loaderEl.classList.add('loader-hidden');
    document.body.classList.remove('loading', 'is-loading');
    document.body.classList.add('loaded', 'is-loaded');
    setTimeout(function () {
      document.dispatchEvent(new CustomEvent('loaderComplete'));
    }, 0);
    return;
  }

  /* ── Renderer ──────────────────────────────────────────── */
  var renderer = new THREE.WebGLRenderer({
    canvas:    canvasEl,
    antialias: true,
    alpha:     true,   // transparent background — CSS #0A0A0A shows through
  });
  /* Cap pixel ratio: 2 on desktop, 1 on mobile to keep the GPU work light */
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0); // fully transparent clear

  /* ── Scene & Camera ────────────────────────────────────── */
  var scene  = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.z = 5;

  /* ── Geometry group ────────────────────────────────────── */
  var group = new THREE.Group();
  scene.add(group);

  // Central wireframe icosahedron — the main visual anchor
  var icoMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.3, 1),
    new THREE.MeshBasicMaterial({
      color:       0xC8A96E,
      wireframe:   true,
      transparent: true,
      opacity:     0.45,
    })
  );
  group.add(icoMesh);

  // Outer ring A — equatorial plane
  var ringA = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.005, 6, 128),
    new THREE.MeshBasicMaterial({
      color:       0xC8A96E,
      transparent: true,
      opacity:     0.22,
    })
  );
  group.add(ringA);

  // Outer ring B — tilted 90° on Y
  var ringB = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.005, 6, 128),
    new THREE.MeshBasicMaterial({
      color:       0xC8A96E,
      transparent: true,
      opacity:     0.16,
    })
  );
  ringB.rotation.y = Math.PI / 2;
  group.add(ringB);

  // Outer ring C — diagonal at 60°
  var ringC = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.005, 6, 128),
    new THREE.MeshBasicMaterial({
      color:       0xC8A96E,
      transparent: true,
      opacity:     0.10,
    })
  );
  ringC.rotation.x = Math.PI / 3;
  group.add(ringC);

  /* ── Particle system ───────────────────────────────────── */
  // 200 points on desktop / 80 on mobile, scattered in a spherical shell
  var PARTICLE_COUNT = isTouch ? 80 : 200;
  var positions      = new Float32Array(PARTICLE_COUNT * 3);

  for (var i = 0; i < PARTICLE_COUNT; i++) {
    // Uniform distribution on sphere surface, random radius 2.8–5.5
    var theta  = Math.random() * Math.PI * 2;
    var phi    = Math.acos(2 * Math.random() - 1);
    var radius = 2.8 + Math.random() * 2.7;
    positions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }

  var particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
  );

  var particleMesh = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      color:       0xC8A96E,  // --color-accent
      size:        0.035,
      transparent: true,
      opacity:     0.55,
      sizeAttenuation: true,
    })
  );
  scene.add(particleMesh);

  /* ── Resize handler ────────────────────────────────────── */
  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);

  /* ── Render loop ───────────────────────────────────────── */
  var animId;
  var startTime = performance.now();

  function animate() {
    animId = requestAnimationFrame(animate);
    var t = (performance.now() - startTime) / 1000; // seconds elapsed

    // Group rotates slowly on both axes
    group.rotation.x = t * 0.14;
    group.rotation.y = t * 0.20;

    // Particles drift independently, slightly slower
    particleMesh.rotation.y = t * 0.06;
    particleMesh.rotation.x = t * 0.03;

    renderer.render(scene, camera);
  }
  animate();

  /* ── Cleanup helper ────────────────────────────────────── */
  function stopRenderer() {
    cancelAnimationFrame(animId);
    renderer.dispose();
    window.removeEventListener('resize', onResize);
  }

  /* ── GSAP animation sequence ───────────────────────────── */
  // Lock initial states so there's no flash of unstyled content
  gsap.set([nameFirst, nameLast], { opacity: 0, y: 20 });
  gsap.set(lineEl, { width: 0 });

  var tl = gsap.timeline();

  // t = 0.4 s — PAOLO fades + rises in, then CAPPELLO follows
  tl.to([nameFirst, nameLast], {
    opacity:  1,
    y:        0,
    duration: 0.55,
    ease:     'power3.out',
    stagger:  0.15,
  }, 0.4);

  // t = 0.9 s — line grows left → right
  tl.to(lineEl, {
    width:    '100%',
    duration: 0.6,
    ease:     'power2.inOut',
  }, 0.9);

  // t = 1.8 s — entire loader fades to black
  tl.to(loaderEl, {
    opacity:  0,
    duration: 0.5,
    ease:     'power2.inOut',
  }, 1.8);

  // t = 2.4 s — disable, stop renderer, fire event
  tl.add(function () {
    loaderEl.classList.add('loader-hidden');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-loaded');
    stopRenderer();
    document.dispatchEvent(new CustomEvent('loaderComplete'));
  }, 2.4);
}
