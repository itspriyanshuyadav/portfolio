/* ═══════════════════════════════════════════
   Particles — Canvas diagonal drift
   ═══════════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const colors = ['#c0392b', '#e67e22', '#8e44ad', '#7f8c8d', '#95a5a6', '#bdc3c7'];
  const PARTICLE_COUNT = 70;
  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth * devicePixelRatio;
    canvas.height = canvas.offsetHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function createParticle() {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      len: 14 + Math.random() * 22,
      angle: (Math.PI / 6) + Math.random() * (Math.PI / 6),   // ~30°–60°
      speed: 0.15 + Math.random() * 0.35,
      opacity: 0.05 + Math.random() * 0.10,
      color: colors[Math.floor(Math.random() * colors.length)],
      width: 1.5 + Math.random() * 1.5,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
  }

  function draw() {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;

      // Wrap around
      if (p.x > w + 30) p.x = -30;
      if (p.x < -30)    p.x = w + 30;
      if (p.y > h + 30) p.y = -30;
      if (p.y < -30)    p.y = h + 30;

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(
        p.x + Math.cos(p.angle) * p.len,
        p.y + Math.sin(p.angle) * p.len
      );
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();


/* ═══════════════════════════════════════════
   Reaction Time Game
   ═══════════════════════════════════════════ */
(function initReactionGame() {
  const btn = document.getElementById('reaction-btn');
  const result = document.getElementById('reaction-result');
  if (!btn || !result) return;

  let state = 'idle';        // idle | waiting | ready
  let timeoutId = null;
  let startTime = 0;

  function classify(ms) {
    if (ms < 200) return 'insane';
    if (ms < 250) return 'sharp';
    if (ms < 300) return 'quick';
    if (ms < 400) return 'decent';
    return 'slow';
  }

  btn.addEventListener('click', () => {
    if (state === 'idle') {
      // Start waiting
      state = 'waiting';
      btn.textContent = 'Wait...';
      btn.className = 'reaction-btn waiting';
      result.innerHTML = '';
      const delay = 1500 + Math.random() * 2500;
      timeoutId = setTimeout(() => {
        state = 'ready';
        btn.textContent = 'NOW!';
        btn.className = 'reaction-btn ready';
        startTime = performance.now();
      }, delay);
    } else if (state === 'waiting') {
      // Too early
      clearTimeout(timeoutId);
      state = 'idle';
      btn.textContent = 'Start — F1 test';
      btn.className = 'reaction-btn';
      result.innerHTML = 'Too early — try again';
    } else if (state === 'ready') {
      // Clicked!
      const ms = Math.round(performance.now() - startTime);
      state = 'idle';
      btn.textContent = 'Start — F1 test';
      btn.className = 'reaction-btn';
      result.innerHTML = `<span>${ms}ms</span> — ${classify(ms)}`;
    }
  });
})();



/* ═══════════════════════════════════════════
   Scroll Reveal — IntersectionObserver
   ═══════════════════════════════════════════ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  els.forEach(el => observer.observe(el));
})();
