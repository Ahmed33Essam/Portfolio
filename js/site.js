import { PROFILE, SKILLS_MARQUEE, FEATURED_SKILLS, PROJECTS, renderProjectCardCanvas } from './data.js';

(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Populate Skills Marquee
  const track1 = document.getElementById('marquee-track-1');
  const track2 = document.getElementById('marquee-track-2');
  if (track1 && track2) {
    const buildChips = (target) => {
      SKILLS_MARQUEE.forEach((skill) => {
        const li = document.createElement('li');
        li.className = FEATURED_SKILLS.includes(skill) ? 'chip chip--featured' : 'chip';
        li.textContent = skill;
        target.appendChild(li);
      });
    };
    buildChips(track1);
    buildChips(track2);
  }

  // Populate Fallback Work Grid (also serves as DOM source for reduced-motion / no-WebGL)
  const workGrid = document.getElementById('work-grid');
  if (workGrid) {
    PROJECTS.forEach((project, idx) => {
      const li = document.createElement('li');
      li.setAttribute('data-reveal', '');
      if (idx % 2 === 1) li.style.setProperty('--d', '1');

      if (project.slot) {
        const a = document.createElement('a');
        a.className = 'work work--slot';
        a.href = '#contact';
        a.innerHTML = `
          <span class="work__media">
            <span class="work__plus" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>
            </span>
            <span class="t-heading">Your project.<br><span class="soft">Could be next.</span></span>
          </span>
          <span class="work__meta">
            <span class="work__title">${project.title}</span>
            <span class="work__tag">${project.tag}</span>
          </span>`;
        li.appendChild(a);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'work';
        const previewSrc = renderProjectCardCanvas(project).toDataURL('image/webp', 0.85);
        btn.innerHTML = `
          <span class="work__media">
            <img data-parallax src="${previewSrc}" alt="${project.title}" width="1600" height="1000" loading="lazy" decoding="async" />
            <span class="work__go" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </span>
          </span>
          <span class="work__meta">
            <span class="work__title">${project.title}</span>
            <span class="work__tag">${project.tag}</span>
          </span>`;
        btn.addEventListener('click', () => window.openCaseStudy?.(project));
        li.appendChild(btn);
      }
      workGrid.appendChild(li);
    });
  }

  // Case Study Drawer
  const csModal = document.getElementById('cs-modal');
  const csClose = document.getElementById('cs-close');
  const csIndex = document.getElementById('cs-index');
  const csMeta = document.getElementById('cs-meta');
  const csTitle = document.getElementById('cs-title');
  const csSubtitle = document.getElementById('cs-subtitle');
  const csPreview = document.getElementById('cs-preview');
  const csBrief = document.getElementById('cs-brief');
  const csApproach = document.getElementById('cs-approach');
  const csHighlights = document.getElementById('cs-highlights');
  const csStack = document.getElementById('cs-stack');
  const csLinkWrap = document.getElementById('cs-link-wrap');
  let lastFocus = null;

  window.openCaseStudy = (project) => {
    if (!csModal || !project) return;
    lastFocus = document.activeElement;
    csIndex.textContent = `${project.index} / Case study`;
    csMeta.textContent = project.tag;
    csTitle.textContent = project.title;
    csSubtitle.textContent = project.subtitle;
    csBrief.textContent = project.brief;
    csApproach.textContent = project.approach;

    csPreview.innerHTML = '';
    const img = document.createElement('img');
    img.src = renderProjectCardCanvas(project).toDataURL('image/webp', 0.9);
    img.alt = `${project.title} preview`;
    csPreview.appendChild(img);

    csHighlights.innerHTML = '';
    project.highlights.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      csHighlights.appendChild(li);
    });

    csStack.innerHTML = '';
    project.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'cs-tag';
      span.textContent = tech;
      csStack.appendChild(span);
    });

    csLinkWrap.innerHTML = '';
    if (project.link) {
      const a = document.createElement('a');
      a.className = 'btn btn--compact';
      a.setAttribute('data-variant', 'primary');
      a.href = project.link.url;
      a.target = '_blank';
      a.rel = 'noreferrer';
      a.innerHTML = `
        <span class="btn__copy"><span class="btn__label">${project.link.label}</span></span>
        <span class="btn__reveal" aria-hidden="true"><span class="btn__copy"><span class="btn__label">${project.link.label}</span></span></span>
        <span class="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>`;
      csLinkWrap.appendChild(a);
    }

    csModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (window.miscLenis) window.miscLenis.stop();
    csClose?.focus();
  };

  const closeCaseStudy = () => {
    if (!csModal || csModal.hidden) return;
    csModal.hidden = true;
    document.body.style.overflow = '';
    if (window.miscLenis) window.miscLenis.start();
    lastFocus?.focus?.();
  };
  csClose?.addEventListener('click', closeCaseStudy);
  csModal?.addEventListener('click', (e) => {
    if (e.target === csModal) closeCaseStudy();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCaseStudy();
  });

  // Native <dialog> Menu
  const menu = document.querySelector('[data-menu]');
  const openers = document.querySelectorAll('[data-menu-open]');
  if (menu && menu.showModal) {
    const setExpanded = (v) => openers.forEach((b) => b.setAttribute('aria-expanded', String(v)));
    openers.forEach((btn) =>
      btn.addEventListener('click', () => {
        menu.showModal();
        setExpanded(true);
      }),
    );
    menu.addEventListener('close', () => setExpanded(false));
    menu.addEventListener('click', (e) => {
      if (e.target === menu || e.target.closest('[data-menu-close]') || e.target.closest('a')) menu.close();
    });
  }

  // Menu highlight gliding pill
  const linkList = document.querySelector('.menu__links');
  if (linkList) {
    const hl = document.createElement('span');
    hl.className = 'menu__highlight';
    hl.setAttribute('aria-hidden', 'true');
    linkList.prepend(hl);
    const moveTo = (a) => {
      hl.style.transform = `translateY(${a.offsetTop}px)`;
      hl.style.height = `${a.offsetHeight}px`;
      hl.style.opacity = '1';
    };
    linkList.querySelectorAll('a').forEach((a) => {
      a.addEventListener('pointerenter', () => moveTo(a));
      a.addEventListener('focus', () => moveTo(a));
    });
    linkList.addEventListener('pointerleave', () => { hl.style.opacity = '0'; });
    linkList.addEventListener('focusout', (e) => {
      if (!linkList.contains(e.relatedTarget)) hl.style.opacity = '0';
    });
  }

  // Local time in Minya, Egypt
  const clocks = document.querySelectorAll('[data-local-time]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: PROFILE.timezone });
    const tick = () => clocks.forEach((el) => { el.textContent = fmt.format(new Date()); });
    tick();
    setInterval(tick, 15000);
  }
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Reveal on scroll
  const revealables = document.querySelectorAll('[data-reveal]');
  if (revealables.length) {
    if (!('IntersectionObserver' in window) || reduced) {
      revealables.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
      );
      revealables.forEach((el) => io.observe(el));
    }
  }

  // Intro Loader + 4 Shutters choreography
  const root = document.documentElement;
  const introDelay = root.hasAttribute('data-intro') ? 1050 : 0;
  let introGo;
  window.miscIntro = new Promise((resolve) => { introGo = resolve; });
  const startShutters = () => {
    root.setAttribute('data-intro', 'go');
    introGo();
    setTimeout(() => {
      const intro = document.querySelector('.intro');
      if (intro) intro.remove();
    }, 2400);
  };
  const loaderEl = document.getElementById('loader');
  if (!introDelay) {
    if (loaderEl) loaderEl.remove();
    introGo();
  }

  // Smooth scroll (Lenis)
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new window.Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.miscLenis = lenis;
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    if (menu) {
      menu.addEventListener('close', () => lenis.start());
      openers.forEach((b) => b.addEventListener('click', () => lenis.stop()));
    }
  }

  // Glass Reveal Loader
  if (introDelay && loaderEl) {
    if (lenis) lenis.stop();
    const stage = loaderEl.querySelector('.loader__stage');
    const lockup = loaderEl.querySelector('.loader__lockup');
    const words = loaderEl.querySelector('.loader__words');
    const ease = 'cubic-bezier(.65, 0, .35, 1)';
    let reveal = null;
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      startShutters();
      loaderEl.classList.add('is-leaving');
      setTimeout(() => {
        if (reveal) reveal.dispose();
        loaderEl.remove();
        if (lenis) lenis.start();
      }, 460);
    };

    const showName = () => {
      const tile = 2 * parseFloat(getComputedStyle(stage).getPropertyValue('--glass-icon-half') || '90');
      const width = tile + lockup.offsetWidth;
      const scale = Math.min(1, (window.innerWidth * 0.86) / width);
      stage.animate(
        [{ transform: 'none' }, { transform: `translateX(${(-scale * (width - tile)) / 2}px) scale(${scale})` }],
        { duration: 1100, easing: ease, fill: 'forwards' },
      );
      words.animate(
        [{ transform: 'translateX(-100%)' }, { transform: 'translateX(0)' }],
        { duration: 1100, delay: 100, easing: ease, fill: 'forwards' },
      );
      setTimeout(dismiss, 2200);
    };

    const aeMarkSvg =
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#ffffff" d="M44 188L92 64h26l48 124h-26l-10-28H80l-10 28H44zm43-50h36l-18-50-18 50zM168 64h54v22h-30v28h27v22h-27v30h32v22h-56V64z"/></svg>',
      );

    if (window.playGlassReveal) {
      reveal = window.playGlassReveal(stage, {
        logo: aeMarkSvg,
        background: '#141414',
        plateColor: '#0022ff',
        onDone: () => setTimeout(showName, 250),
      });
    }
    if (!reveal) {
      const fallback = loaderEl.querySelector('.loader__fallback');
      if (fallback) {
        fallback.hidden = false;
        stage.style.setProperty('--glass-icon-half', fallback.getBoundingClientRect().width * 0.345 + 'px');
      }
      setTimeout(showName, 750);
    }
    setTimeout(dismiss, 9500);
  }

  // Smooth anchor scrolling
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const target = url.hash === '#top' ? document.body : document.getElementById(url.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    const go = () => {
      if (lenis) {
        lenis.start();
        lenis.scrollTo(target === document.body ? 0 : target, { offset: 0 });
      } else {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      history.pushState(null, '', url.hash);
    };
    if (menu && menu.open) requestAnimationFrame(go);
    else go();
  });

  // Scroll-linked effects
  const scrollers = [];
  let scrollQueued = false;
  const runScrollers = () => {
    scrollQueued = false;
    const vh = window.innerHeight;
    scrollers.forEach((fn) => fn(vh));
  };
  const queueScroll = () => {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(runScrollers); }
  };

  // Wordmark Fit & 3D Letter Turn
  const turnOut = document.querySelector('.wordmark__word[data-turn="out"]');
  const turnIn = document.querySelector('.wordmark__word[data-turn="in"]');
  if (turnOut) {
    const words = [turnOut, turnIn].filter(Boolean);
    const row = turnOut.parentElement;
    const fitWordmark = () => {
      words.forEach((w) => { w.style.fontSize = ''; });
      const avail = row.getBoundingClientRect().width;
      const need = Array.from(turnOut.children).reduce((sum, s) => sum + s.getBoundingClientRect().width, 0);
      if (!avail || need <= avail) return;
      const size = parseFloat(getComputedStyle(turnOut).fontSize) * (avail / need) * 0.99;
      words.forEach((w) => { w.style.fontSize = `${size}px`; });
    };
    fitWordmark();
    if (document.fonts) document.fonts.ready.then(fitWordmark);
    if ('ResizeObserver' in window) new ResizeObserver(fitWordmark).observe(row);
    else window.addEventListener('resize', fitWordmark);
  }

  if (turnOut && turnIn && !reduced) {
    const outs = Array.from(turnOut.children);
    const ins = Array.from(turnIn.children);
    scrollers.push((vh) => {
      const reach = vh * 1.0;
      const y = window.scrollY - vh * 0.1;
      outs.forEach((el, i) => {
        const start = reach * i * 0.04;
        const end = reach * (0.55 + i * 0.04);
        const t = Math.min(1, Math.max(0, (y - start) / (end - start)));
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        el.style.setProperty('--t', eased.toFixed(4));
        ins[i].style.setProperty('--t', eased.toFixed(4));
      });
    });
  }

  // Parallax images
  const parallax = Array.from(document.querySelectorAll('[data-parallax]'));
  if (parallax.length && !reduced) {
    scrollers.push((vh) => {
      parallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        el.style.setProperty('--py', `${(p * 5).toFixed(2)}%`);
      });
    });
  }

  // Statement Word Sweep
  document.querySelectorAll('[data-sweep]').forEach((el) => {
    const words = [];
    const wrap = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span');
            w.className = 'w' + (node.classList && node.classList.contains('accent') ? ' w--accent' : '');
            w.textContent = part;
            words.push(w);
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) {
          wrap(child);
        }
      });
    };
    wrap(el);
    if (reduced) { words.forEach((w) => w.classList.add('is-lit')); return; }
    scrollers.push((vh) => {
      const r = el.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.35;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    });
  });

  if (scrollers.length) {
    window.addEventListener('scroll', queueScroll, { passive: true });
    window.addEventListener('resize', queueScroll);
    runScrollers();
  }

  // Rolling Digits ([data-ticker])
  document.querySelectorAll('[data-ticker]').forEach((el) => {
    if (reduced) return;
    const text = el.textContent;
    el.textContent = '';
    el.classList.add('ticker');
    const src = document.createElement('span');
    src.className = 'ticker__src';
    src.textContent = text;
    const vis = document.createElement('span');
    vis.className = 'ticker__vis';
    vis.setAttribute('aria-hidden', 'true');
    let d = 0;
    for (const ch of text) {
      if (/\d/.test(ch)) {
        const col = document.createElement('span');
        col.className = 'ticker__col';
        const reel = document.createElement('span');
        reel.className = 'ticker__reel';
        const n = 10 + Number(ch);
        reel.style.setProperty('--n', n);
        reel.style.setProperty('--i', d++);
        for (let k = 0; k <= n; k++) {
          const s = document.createElement('span');
          s.textContent = k % 10;
          reel.appendChild(s);
        }
        col.appendChild(reel);
        vis.appendChild(col);
      } else {
        const s = document.createElement('span');
        s.textContent = ch;
        vis.appendChild(s);
      }
    }
    el.append(src, vis);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries[0].isIntersecting) return;
          io.disconnect();
          setTimeout(() => el.classList.add('is-rolled'), 150);
        },
        { threshold: 0.6 },
      );
      io.observe(el);
    } else {
      el.classList.add('is-rolled');
    }
  });

  // Menu active section spy
  const menuLinks = Array.from(document.querySelectorAll('.menu__links a[href^="#"]'));
  if (menuLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map(menuLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = byId.get(entry.target.id);
          if (link) link.classList.toggle('is-here', entry.isIntersecting);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    byId.forEach((_, id) => {
      const s = document.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  // Cursor halo dot trail
  if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;mix-blend-mode:difference';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const G = 4, R = 40, LIFE = 750, STEP = 6, MAX = 90, ALPHA = 0.22;
    const rand = (x, y) => {
      const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return v - Math.floor(v);
    };
    let dpr = 1, cols = 0, rows = 0, field = new Float32Array(0);
    const touched = [], stamps = [];
    let last = null, running = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      cols = Math.ceil(window.innerWidth / G) + 1;
      rows = Math.ceil(window.innerHeight / G) + 1;
      field = new Float32Array(cols * rows);
    };
    resize();
    window.addEventListener('resize', resize);

    const frame = (now) => {
      while (stamps.length && now - stamps[0].born >= LIFE) stamps.shift();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (!stamps.length) { running = false; return; }
      for (const st of stamps) {
        const k = 1 - (now - st.born) / LIFE;
        const r = R * (0.3 + 0.7 * k);
        const s = k * k;
        const c0 = Math.max(0, Math.floor((st.x - r) / G));
        const c1 = Math.min(cols - 1, Math.floor((st.x + r) / G));
        const r0 = Math.max(0, Math.floor((st.y - r) / G));
        const r1 = Math.min(rows - 1, Math.floor((st.y + r) / G));
        for (let cy = r0; cy <= r1; cy++) {
          for (let cx = c0; cx <= c1; cx++) {
            const d = Math.hypot(cx * G + G / 2 - st.x, cy * G + G / 2 - st.y) / r;
            if (d >= 1) continue;
            const v = s * (1 - d);
            const i = cy * cols + cx;
            if (field[i] === 0) touched.push(i);
            if (v > field[i]) field[i] = v;
          }
        }
      }
      ctx.globalAlpha = ALPHA;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      for (const i of touched) {
        const cx = (i % cols) * G;
        const cy = Math.floor(i / cols) * G;
        const v = field[i] * 1.35 - rand(cx, cy) * 0.6;
        field[i] = 0;
        if (v <= 0) continue;
        const s = v >= 0.7 ? 3 : 2;
        ctx.rect(cx, cy, s, s);
      }
      touched.length = 0;
      ctx.fill();
      requestAnimationFrame(frame);
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        const x = e.clientX, y = e.clientY, now = performance.now();
        if (!last) { last = { x, y }; stamps.push({ x, y, born: now }); }
        else {
          const dx = x - last.x, dy = y - last.y, dist = Math.hypot(dx, dy);
          const n = Math.floor(dist / STEP);
          for (let s = 1; s <= n; s++) {
            const f = (s * STEP) / dist;
            stamps.push({ x: last.x + dx * f, y: last.y + dy * f, born: now });
          }
          if (n) last = stamps[stamps.length - 1];
        }
        const head = stamps[stamps.length - 1];
        if (head) head.born = now;
        if (stamps.length > MAX) stamps.splice(0, stamps.length - MAX);
        if (!running) { running = true; requestAnimationFrame(frame); }
      },
      { passive: true },
    );
    document.documentElement.addEventListener('pointerleave', () => { last = null; });
  }

  // Copy toast buttons
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200);
  };
  document.querySelectorAll('.inline-copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      try { await navigator.clipboard.writeText(val); } catch {}
      showToast(`Copied: ${val}`);
    });
  });

  // Animated Contact Form
  const form = document.getElementById('contact-form');
  if (form) {
    const submitBtn = form.querySelector('.cform__submit');
    const statusEl = form.querySelector('.cform__status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const first = form.querySelector('#cf-first');
      const email = form.querySelector('#cf-email');
      const msg = form.querySelector('#cf-message');

      let valid = true;
      [
        [first, 'Please enter your name'],
        [email, 'Please enter a valid email'],
        [msg, 'Please write a short message'],
      ].forEach(([input, errText]) => {
        const wrap = input.closest('.cfield');
        const err = wrap.querySelector('.cfield__error');
        const ok = input.type === 'email' ? /\S+@\S+\.\S+/.test(input.value) : input.value.trim().length > 0;
        wrap.classList.toggle('is-invalid', !ok);
        if (err) err.textContent = ok ? '' : errText;
        if (!ok) valid = false;
      });

      if (!valid) {
        submitBtn.classList.add('is-error');
        setTimeout(() => submitBtn.classList.remove('is-error'), 500);
        return;
      }

      const areas = Array.from(form.querySelectorAll('input[name="service"]:checked')).map((c) => c.value);
      const company = form.querySelector('#cf-company')?.value.trim();
      const last = form.querySelector('#cf-last')?.value.trim();
      const fullName = [first.value.trim(), last].filter(Boolean).join(' ');

      submitBtn.disabled = true;
      submitBtn.classList.add('is-sending');

      setTimeout(() => {
        submitBtn.classList.remove('is-sending');
        submitBtn.classList.add('is-sent');
        if (statusEl) {
          statusEl.textContent = 'Opening your email app with the message ready.';
          statusEl.className = 'cform__status is-success';
        }
        const subject = `Portfolio Inquiry — ${fullName}${company ? ` (${company})` : ''}`;
        const body = `Hi Ahmed,\n\n${msg.value.trim()}\n\nFocus: ${areas.join(', ') || 'General'}\nReply to: ${email.value.trim()}\n\nBest,\n${fullName}`;
        window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-sent');
        }, 3500);
      }, 950);
    });
  }
})();
