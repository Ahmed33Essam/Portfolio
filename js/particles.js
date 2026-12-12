// ------------------------------------------------------------------
// Particles — the 2px square dot on a 4px grid across the entire site:
// Hero AE emblem, Surface Dissolution Seams, and Footer AHMED ESSAM wordmark.
// ------------------------------------------------------------------
window.miscDots = {
  GAP: 4,
  DOT: 2,
  REACH: 175,
  PUSH: 6500,
  color(el) {
    return (
      getComputedStyle(el).getPropertyValue('--dot-color').trim() ||
      getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() ||
      '#0022ff'
    );
  },
  reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
};

window.initParticles = function (options) {
  const D = window.miscDots;
  const o = Object.assign(
    {
      canvas: '.hero__particles',
      container: '.hero',
      source: null,
      gap: D.GAP,
      dot: D.DOT,
      mode: 'threshold',
      threshold: 0.45,
      spring: 0.02,
      friction: 0.93,
      assemble: null,
    },
    options || {},
  );

  const pick = (v) => (typeof v === 'string' ? document.querySelector(v) : v);
  const canvas = pick(o.canvas);
  const host = pick(o.container);
  if (!canvas || !host || !canvas.getContext || !o.source) return null;

  const ctx = canvas.getContext('2d');
  const reduced = D.reduced;
  const REACH = D.REACH;
  const PUSH = D.PUSH;

  let n = 0;
  let hx, hy, sx, sy, ox, oy, vx, vy, dl, bx, by;
  let width = 0;
  let height = 0;
  let fieldSize = 0;
  let bounds = null;
  let visible = false;
  let running = false;
  let held = !!o.assemble && !reduced;
  let formAt = -1;
  let formFrom = null;
  const FORM = 1500;
  const STAGGER = 650;
  const pointer = { x: -9999, y: -9999 };

  const build = () => {
    n = 0;
    if (!canvas.offsetParent && getComputedStyle(canvas).display === 'none') return;
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const size = Math.round(width);
    const sizeY = Math.round(height);
    if (size < 40 || sizeY < 20) return;
    fieldSize = Math.max(size, sizeY);

    const off = document.createElement('canvas');
    off.width = size;
    off.height = sizeY;
    const octx = off.getContext('2d', { willReadFrequently: true });
    o.source(octx, size, sizeY);

    const data = octx.getImageData(0, 0, size, sizeY).data;
    const px = [];
    const py = [];
    for (let y = 0; y < sizeY; y += o.gap) {
      for (let x = 0; x < size; x += o.gap) {
        const i = (y * size + x) * 4;
        if (data[i + 3] < 128) continue;
        const lum = (data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722) / 255;
        if (lum < o.threshold) continue;
        px.push(x);
        py.push(y);
      }
    }

    n = px.length;
    hx = Float32Array.from(px);
    hy = Float32Array.from(py);
    sx = new Float32Array(n);
    sy = new Float32Array(n);
    ox = new Float32Array(n);
    oy = new Float32Array(n);
    vx = new Float32Array(n);
    vy = new Float32Array(n);
    dl = new Float32Array(n);
    bx = new Float32Array(n);
    by = new Float32Array(n);

    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.35 + Math.random() * 0.65;
      bx[i] = Math.cos(a) * r;
      by[i] = Math.sin(a) * r;
      dl[i] = Math.random() * STAGGER;
      if (hx[i] < x0) x0 = hx[i];
      if (hx[i] > x1) x1 = hx[i];
      if (hy[i] < y0) y0 = hy[i];
      if (hy[i] > y1) y1 = hy[i];
    }
    bounds = n ? { x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) } : null;
    if (formAt >= 0) placeStarts();
  };

  const placeStarts = () => {
    const hr = host.getBoundingClientRect();
    const r = formFrom;
    for (let i = 0; i < n; i++) {
      if (r && bounds) {
        sx[i] = r.left - hr.left + ((hx[i] - bounds.x) / bounds.w) * r.width;
        sy[i] = r.top - hr.top + ((hy[i] - bounds.y) / bounds.h) * r.height;
      } else {
        sx[i] = hx[i] + bx[i] * fieldSize * 0.55;
        sy[i] = hy[i] + by[i] * fieldSize * 0.55;
      }
    }
  };

  const dotColor = D.color(canvas);
  const easeOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const draw = (now, physics) => {
    ctx.clearRect(0, 0, width, height);
    if (held || !n) return false;
    let busy = false;
    const forming = formAt >= 0;
    const at = forming ? now - formAt : 0;
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      let x = hx[i];
      let y = hy[i];
      if (forming) {
        const t = Math.min(1, Math.max(0, (at - dl[i]) / FORM));
        if (t < 1) {
          busy = true;
          const e = easeOut(t);
          x = sx[i] + (x - sx[i]) * e;
          y = sy[i] + (y - sy[i]) * e;
        }
      }
      if (physics) {
        const dx = x + ox[i] - pointer.x;
        const dy = y + oy[i] - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < REACH * REACH) {
          const force = PUSH / Math.max(d2, 400);
          const d = Math.sqrt(d2) || 1;
          vx[i] += (dx / d) * force;
          vy[i] += (dy / d) * force;
        }
        vx[i] = (vx[i] - ox[i] * o.spring) * o.friction;
        vy[i] = (vy[i] - oy[i] * o.spring) * o.friction;
        ox[i] += vx[i];
        oy[i] += vy[i];
        if (!busy && (vx[i] > 0.02 || vx[i] < -0.02 || vy[i] > 0.02 || vy[i] < -0.02)) busy = true;
      }
      ctx.rect(x + ox[i], y + oy[i], o.dot, o.dot);
    }
    ctx.fill();
    if (forming && at > FORM + STAGGER) formAt = -1;
    return busy;
  };

  const step = (now) => {
    if (!running) return;
    const busy = draw(now, !reduced);
    if (!visible || !busy) { running = false; return; }
    requestAnimationFrame(step);
  };
  const wake = () => {
    if (running || reduced || !visible || !n) return;
    running = true;
    requestAnimationFrame(step);
  };

  const form = (from) => {
    if (!held) return;
    held = false;
    if (reduced) { draw(performance.now()); return; }
    formFrom = from && from.width ? from : null;
    formAt = performance.now();
    placeStarts();
    wake();
  };

  host.addEventListener('pointermove', (e) => {
    const rect = host.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    wake();
  });
  host.addEventListener('pointerleave', () => { pointer.x = -9999; pointer.y = -9999; });

  let ready = false;
  let viewed = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && entries[0].intersectionRatio > 0) viewed = true;
      if (visible && ready && o.assemble === 'view') form(null);
      if (visible) wake();
    }, { threshold: [0, 0.25] }).observe(host);
  } else {
    visible = true;
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { build(); draw(performance.now()); wake(); }, 200);
  });

  const begin = () => {
    build();
    ready = true;
    draw(performance.now());
    if (o.assemble === 'view') {
      if (viewed || !('IntersectionObserver' in window)) form(null);
    } else if (o.assemble && typeof o.assemble.then === 'function') {
      o.assemble.then(form, () => form(null));
    }
    wake();
  };

  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fonts.then(begin, begin);

  return { form, wake };
};

// Hero: Geometric "AE" mark on the right side of the hero, scattering on hover
if (document.querySelector('.hero__particles')) {
  const loaderIcon = () => {
    const stage = document.querySelector('#loader .loader__stage');
    if (!stage) return null;
    const r = stage.getBoundingClientRect();
    const half = parseFloat(getComputedStyle(stage).getPropertyValue('--glass-icon-half')) || 0;
    if (!half || !r.width) return null;
    const scale = r.width / window.innerWidth;
    const m = half * scale * 0.704;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2 + half * scale * 0.078;
    return new DOMRect(cx - m, cy - m, m * 2, m * 2);
  };

  const intro = window.miscIntro || Promise.resolve();
  window.initParticles({
    canvas: '.hero__particles',
    container: '.hero',
    assemble: intro.then(loaderIcon),
    source: (ctx, w, h) => {
      const size = w < 1024 ? Math.min(h * 0.95, w * 1.1) : Math.min(h * 1.45, w * 0.76);
      const inset = w < 1024 ? -w * 0.16 : -w * 0.12;
      const ox = w - size - inset;
      const oy = (h - size) / 2;

      ctx.fillStyle = '#ffffff';
      // Bold architectural "AE" mark inside a rounded squircle ring
      const cx = ox + size * 0.5;
      const cy = oy + size * 0.5;
      const r = size * 0.42;

      ctx.save();
      ctx.translate(cx, cy);
      // Outer architectural frame arcs
      ctx.lineWidth = size * 0.065;
      ctx.strokeStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-r, -r, r * 2, r * 2, r * 0.44);
      ctx.stroke();

      // Bold AE monogram
      ctx.font = `700 ${Math.round(size * 0.46)}px "Space Grotesk", "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if ('letterSpacing' in ctx) ctx.letterSpacing = `${(-0.06 * size * 0.46).toFixed(1)}px`;
      ctx.fillText('AE', 0, size * 0.025);
      ctx.restore();
    },
  });
}

// Footer: giant "AHMED ESSAM" dot-particle wordmark
const footerMark = document.querySelector('.footer__particles');
if (footerMark) {
  const initFooterMark = () =>
    window.initParticles({
      canvas: footerMark,
      container: '.footer__mark',
      assemble: 'view',
      source: (ctx, w, h) => {
        const word = 'AHMED ESSAM';
        let size = h * 0.85;
        ctx.font = `600 ${size}px "Space Grotesk", "Segoe UI", sans-serif`;
        if ('letterSpacing' in ctx) ctx.letterSpacing = `${(-0.05 * size).toFixed(1)}px`;
        const tw = ctx.measureText(word).width;
        if (tw > w * 0.94) {
          size *= (w * 0.94) / tw;
          ctx.font = `600 ${size}px "Space Grotesk", "Segoe UI", sans-serif`;
          if ('letterSpacing' in ctx) ctx.letterSpacing = `${(-0.05 * size).toFixed(1)}px`;
        }
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(word, w / 2, h / 2 + size * 0.05);
      },
    });

  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        near.disconnect();
        initFooterMark();
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(footerMark);
  } else {
    initFooterMark();
  }
}

// Surface Dissolution Seams ([data-seam])
(() => {
  const D = window.miscDots;
  document.querySelectorAll('[data-seam]').forEach((section) => {
    const prev = section.previousElementSibling;
    if (!prev) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'seam';
    canvas.setAttribute('aria-hidden', 'true');
    section.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const G = D.GAP;
    const ph1 = Math.random() * 6.28;
    const ph2 = Math.random() * 6.28;
    const rand = (x, y) => {
      const v = Math.sin(x * 12.9898 + y * 78.233 + ph1 * 37.719) * 43758.5453;
      return v - Math.floor(v);
    };

    const draw = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = r.width;
      const H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = getComputedStyle(prev).backgroundColor;
      ctx.fillRect(0, 0, W, G);
      ctx.beginPath();
      for (let y = G; y < H; y += G) {
        for (let x = 0; x < W; x += G) {
          const reach = 0.72 + 0.28 * Math.sin(x * 0.011 + ph1) * Math.sin(x * 0.0043 + ph2);
          const t = y / (H * reach);
          const v = (1 - t) * 1.5 - rand(x, y) * 0.55;
          if (v <= 0) continue;
          const s = v >= 0.85 ? G : v >= 0.45 ? 3 : D.DOT;
          ctx.rect(x, y, s, s);
        }
      }
      ctx.fill();
    };

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(draw, 200);
    });
    draw();
  });
})();
