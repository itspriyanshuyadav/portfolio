/* ═══════════════════════════════════════════
   Particles — Canvas diagonal drift
   ═══════════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const colors = ['#d0d0d0', '#e0e0e0', '#e8e8e8', '#f0f0f0'];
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
      len: 12 + Math.random() * 16,
      angle: Math.PI / 2, // Straight down (90 degrees)
      speed: 1.0 + Math.random() * 1.5,
      opacity: 0.10 + Math.random() * 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
      width: 1.0 + Math.random() * 1.0,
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
