(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'hero-neural';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const coarsePointer = matchMedia('(pointer: coarse)');
  const arcadeDialog = document.getElementById('pph-cinema');
  const pointer = { x: -1000, y: -1000 };
  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let frame = 0;
  let lastFrame = 0;
  let active = false;
  let heroVisible = true;

  function resize() {
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const density = coarsePointer.matches ? 26000 : 18000;
    const count = Math.min(76, Math.max(24, Math.round(width * height / density)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .34,
      vy: (Math.random() - .5) * .34,
      z: .18 + Math.random() * .82,
      radius: .8 + Math.random() * 1.6
    }));
    draw(0);
  }

  function draw(timestamp) {
    if (!active || document.hidden || reducedMotion.matches) return;
    const frameInterval = coarsePointer.matches ? 1000 / 24 : 1000 / 30;
    if (timestamp - lastFrame < frameInterval) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const delta = Math.min(.05, (timestamp - lastFrame) / 1000 || 1 / 30);
    lastFrame = timestamp;
    ctx.clearRect(0, 0, width, height);

    const dark = document.documentElement.dataset.theme === 'dark';
    const lineColor = dark ? '143,194,255' : '68,111,171';
    const dotColor = dark ? '164,207,255' : '75,119,180';
    const linkDistance = coarsePointer.matches ? 108 : 128;

    for (const node of nodes) {
      node.x += node.vx * delta * 30;
      node.y += node.vy * delta * 30;
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      const dx = node.x - pointer.x;
      const dy = node.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 1 && distance < 132) {
        const force = (132 - distance) / 132;
        node.x += dx / distance * force * delta * 44;
        node.y += dy / distance * force * delta * 44;
      }
    }

    ctx.lineWidth = 1;
    // A small parallax projection gives the connected systems map depth without WebGL.
    const tiltX = pointer.x < 0 ? 0 : (pointer.x / width - .5) * 14;
    const tiltY = pointer.y < 0 ? 0 : (pointer.y / height - .5) * 10;
    const points = nodes.map(node => ({
      x: node.x + (node.z - .5) * tiltX,
      y: node.y + (node.z - .5) * tiltY,
      scale: .84 + node.z * .32
    }));
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const pa = points[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const pb = points[j];
        const distance = Math.hypot(pa.x - pb.x, pa.y - pb.y);
        if (distance >= linkDistance) continue;
        const alpha = (dark ? .26 : .22) * (1 - distance / linkDistance) * (.68 + (a.z + b.z) * .16);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(${lineColor},${alpha})`;
        ctx.stroke();
        // Sparse light pulses travel along the active links like quiet circuit traffic.
        if ((i * 37 + j * 19) % 17 === 0) {
          const phase = (timestamp * .00018 + ((i * 13 + j * 7) % 97) / 97) % 1;
          ctx.beginPath();
          ctx.arc(pa.x + (pb.x - pa.x) * phase, pa.y + (pb.y - pa.y) * phase, 1.1 + a.z * .5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${dotColor},${dark ? .82 : .72})`;
          ctx.fill();
        }
      }
      ctx.beginPath();
      ctx.arc(pa.x, pa.y, a.radius * pa.scale, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotColor},${(dark ? .52 : .42) + a.z * .3})`;
      ctx.fill();
    }

    if (pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height) {
      const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 190);
      glow.addColorStop(0, dark ? 'rgba(112,143,255,.16)' : 'rgba(83,119,209,.12)');
      glow.addColorStop(1, 'rgba(112,143,255,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(pointer.x - 190, pointer.y - 190, 380, 380);
    }

    frame = requestAnimationFrame(draw);
  }

  function stop() {
    active = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  function start() {
    stop();
    if (!heroVisible || arcadeDialog?.open || document.hidden || reducedMotion.matches) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    active = true;
    lastFrame = 0;
    frame = requestAnimationFrame(draw);
  }

  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    pointer.x = -1000;
    pointer.y = -1000;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  addEventListener('portfolio-arcade-visibility', () => arcadeDialog?.open ? stop() : start());
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    heroVisible = entries[0]?.isIntersecting ?? true;
    heroVisible ? start() : stop();
  }, { threshold: 0.01 }).observe(hero);
  reducedMotion.addEventListener?.('change', start);
  coarsePointer.addEventListener?.('change', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(hero);
  else window.addEventListener('resize', resize, { passive: true });

  resize();
  start();
})();
