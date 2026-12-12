import { PROJECTS, renderProjectCardCanvas } from './data.js';

let THREE = null;

const section = document.querySelector('[data-orbit]');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const RADIUS = 6;
const CAMERA_Z = 19;
const CARD_W = 5.6;
const CARD_H = CARD_W / 1.6;
const STEP = 1.2;
const TILT = 0.2;
const LEAN_BACK = 0.1;
const TIP_BACK = 2;
const LEAN_SPEED = 0.02;
const FADE_FROM = 1.15;
const FADE_TO = 1.62;
const SEG_X = 64;

const VERT = /* glsl */ `
uniform float uAlong;
uniform float uSpan;
varying vec2 vUv;
varying float vEdge;
void main() {
  vUv = uv;
  vEdge = abs(uAlong + (uv.x - 0.5) * uSpan);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform float uAspect;
uniform float uRadius;
uniform float uHover;
uniform float uReady;
uniform vec2 uFade;
uniform float uCell;
uniform vec3 uDot;
varying vec2 vUv;
varying float vEdge;
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float hash(vec2 c) { return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float d = roundedBox(p, vec2(uAspect, 1.0) * 0.5, uRadius);
  float aa = fwidth(d);
  float mask = 1.0 - smoothstep(-aa, aa, d);
  vec4 tex = texture2D(uTex, vUv);
  float cover = (1.0 - smoothstep(uFade.x, uFade.y, vEdge)) * uReady;
  vec2 cell = floor(gl_FragCoord.xy / uCell);
  vec2 f = fract(gl_FragCoord.xy / uCell) - 0.5;
  float v = cover * 1.5 - hash(cell) * 0.45;
  float side = v >= 1.0 ? 1.0 : (v > 0.0 ? mix(0.5, 1.0, v) : 0.0);
  float inDot = side > 0.0 ? step(max(abs(f.x), abs(f.y)), side * 0.5) : 0.0;
  vec3 col = v >= 1.0 ? tex.rgb : uDot;
  gl_FragColor = vec4(col, mask * inDot);
  #include <colorspace_fragment>
  float sheen = smoothstep(0.55, 0.0, abs(vUv.x - vUv.y * 0.35 - 0.45)) * 0.09;
  float rim = 1.0 - smoothstep(0.0, 0.012, -d);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.9, rim * 0.5) + sheen;
  if (gl_FragColor.a < 0.002) discard;
}`;

function screenGeometry() {
  const span = CARD_W / RADIUS;
  const g = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= SEG_X; i++) {
    const u = i / SEG_X;
    const a = (u - 0.5) * span;
    const x = RADIUS * Math.sin(a);
    const z = RADIUS * Math.cos(a) - RADIUS;
    pos.push(x, -CARD_H / 2, z, x, CARD_H / 2, z);
    uv.push(u, 0, u, 1);
  }
  for (let i = 0; i < SEG_X; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function webglOk() {
  return 'WebGL2RenderingContext' in window || 'WebGLRenderingContext' in window;
}

function openItem(project) {
  if (project.slot) {
    const target = document.getElementById('contact');
    if (window.miscLenis) window.miscLenis.scrollTo(target);
    else target?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  window.openCaseStudy?.(project);
}

function init() {
  const stage = section.querySelector('.work-orbit__stage');
  const canvas = section.querySelector('.work-orbit__canvas');
  if (!PROJECTS.length) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    section.classList.remove('is-orbit');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, CAMERA_Z);

  const bottle = new THREE.Group();
  bottle.rotation.order = 'ZXY';
  bottle.rotation.z = -TILT;
  bottle.rotation.x = LEAN_BACK;
  scene.add(bottle);
  bottle.updateMatrixWorld();

  let lean = 0;
  const yAxis = new THREE.Vector3(0, 1, 0);
  const qUpright = new THREE.Quaternion();
  const qTipped = new THREE.Quaternion();
  const qForward = new THREE.Quaternion().setFromEuler(new THREE.Euler(LEAN_BACK, 0, TILT, 'ZXY'));
  const qBack = new THREE.Quaternion().setFromEuler(new THREE.Euler(LEAN_BACK, 0, -TILT * TIP_BACK, 'ZXY'));

  section.classList.add('is-orbit');

  const geometry = screenGeometry();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const meshes = PROJECTS.map((project, i) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      extensions: { derivatives: true },
      uniforms: {
        uTex: { value: null },
        uAspect: { value: CARD_W / CARD_H },
        uRadius: { value: 0.045 },
        uHover: { value: 0 },
        uReady: { value: 0 },
        uFade: { value: new THREE.Vector2(FADE_FROM, FADE_TO) },
        uAlong: { value: 0 },
        uSpan: { value: CARD_W / RADIUS },
        uCell: { value: ((window.miscDots && window.miscDots.GAP) || 4) * renderer.getPixelRatio() },
        uDot: { value: new THREE.Color(window.miscDots ? window.miscDots.color(canvas) : '#0022ff') },
      },
    });
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.userData = { index: i, hover: 0, ready: 0, loaded: false };
    scene.add(mesh);

    const buildTex = () => {
      const cardCanvas = renderProjectCardCanvas(project);
      const tex = new THREE.CanvasTexture(cardCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      mat.uniforms.uTex.value = tex;
      mesh.userData.loaded = true;
      wake();
    };

    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fonts.then(buildTex, buildTex);
    return mesh;
  });

  const elIndex = section.querySelector('[data-orbit-index]');
  const elTotal = section.querySelector('[data-orbit-total]');
  const elTitle = section.querySelector('[data-orbit-title]');
  const elTag = section.querySelector('[data-orbit-tag]');
  const elOpenBtn = section.querySelector('[data-orbit-open]');
  const cursor = section.querySelector('.work-orbit__cursor');
  const pad = (n) => String(n).padStart(2, '0');
  if (elTotal) elTotal.textContent = pad(PROJECTS.length);

  const span = (PROJECTS.length - 1) * STEP;
  const lead = CARD_W / RADIUS / 2 + FADE_TO + 0.05;
  let scrollRot = -lead;
  let drag = 0;
  let dragTarget = 0;
  let rot = -lead;
  let current = -1;
  let running = false;
  let visible = false;
  const pointer = new THREE.Vector2(-9, -9);
  let hovered = null;

  const readScroll = () => {
    const r = section.getBoundingClientRect();
    const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
    const total = r.height - padTop - window.innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -(r.top + padTop) / total)) : 0;
    scrollRot = -lead + p * (span + lead * 2);
  };

  const resize = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 1 ? 58 : 32;
    camera.updateProjectionMatrix();
    wake();
  };

  const nearest = (angle) => Math.min(PROJECTS.length - 1, Math.max(0, Math.round(angle / STEP)));

  const setCaption = (i) => {
    if (i === current) return;
    current = i;
    const item = PROJECTS[i];
    if (elIndex) elIndex.textContent = pad(i + 1);
    if (elTitle) elTitle.textContent = item.title;
    if (elTag) elTag.textContent = item.tag;
    if (elOpenBtn) {
      elOpenBtn.querySelectorAll('.btn__label').forEach((l) => {
        l.textContent = item.slot ? 'Start a project' : 'View case study';
      });
    }
    section.classList.remove('is-switch');
    void section.offsetWidth;
    section.classList.add('is-switch');
  };

  elOpenBtn?.addEventListener('click', () => {
    const item = PROJECTS[Math.max(0, current)];
    if (item) openItem(item);
  });

  const raycaster = new THREE.Raycaster();
  const pick = () => {
    if (pointer.x < -2) return null;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(meshes, false);
    for (const h of hits) {
      const u = h.object.material.uniforms;
      const a = Math.abs(u.uAlong.value + (h.uv.x - 0.5) * u.uSpan.value);
      if (a < FADE_FROM) return h.object;
    }
    return null;
  };

  const frame = () => {
    if (!running) return;
    readScroll();
    drag += (dragTarget - drag) * 0.12;
    const goal = scrollRot + drag;
    const before = rot;
    rot += (goal - rot) * 0.14;

    const want = Math.max(-1, Math.min(1, (rot - before) / LEAN_SPEED));
    lean += (want - lean) * (Math.abs(want) > Math.abs(lean) ? 0.12 : 0.045);
    if (Math.abs(lean) < 0.0005 && want === 0) lean = 0;

    meshes.forEach((m, i) => {
      const along = i * STEP - rot;
      m.position.set(RADIUS * Math.sin(along), 0, RADIUS * Math.cos(along)).applyQuaternion(bottle.quaternion);
      qUpright.setFromAxisAngle(yAxis, along);
      qTipped.copy(lean < 0 ? qBack : qForward).multiply(qUpright);
      m.quaternion.copy(qUpright).slerp(qTipped, Math.abs(lean));
      m.material.uniforms.uAlong.value = along;
      m.renderOrder = Math.round(Math.cos(along) * 100);
      const u = m.material.uniforms;
      const isHover = m === hovered;
      m.userData.hover += ((isHover ? 1 : 0) - m.userData.hover) * 0.15;
      u.uHover.value = m.userData.hover;
      const s = 1 + m.userData.hover * 0.035;
      m.scale.set(s, s, s);
      if (m.userData.loaded) m.userData.ready += (1 - m.userData.ready) * 0.06;
      u.uReady.value = m.userData.ready;
    });

    setCaption(nearest(rot));
    section.classList.toggle('is-empty', Math.abs(rot - nearest(rot) * STEP) > STEP * 0.75);
    hovered = dragging ? null : pick();
    stage.classList.toggle('is-pointing', !!hovered);
    if (cursor) cursor.classList.toggle('is-on', !!hovered);

    renderer.render(scene, camera);

    const settled =
      Math.abs(goal - rot) < 0.0005 &&
      Math.abs(dragTarget - drag) < 0.0005 &&
      Math.abs(lean) < 0.001 &&
      meshes.every((m) => (!m.userData.loaded || m.userData.ready > 0.995) && Math.abs(m.userData.hover - (m === hovered ? 1 : 0)) < 0.005) &&
      meshes.every((m) => m.userData.loaded);
    if (settled || !visible) { running = false; return; }
    requestAnimationFrame(frame);
  };

  function wake() {
    if (running || !visible) return;
    running = true;
    requestAnimationFrame(frame);
  }

  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) wake();
    },
    { rootMargin: '10% 0px' },
  ).observe(stage);
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', resize);
  resize();

  let dragging = false;
  let startX = 0;
  let lastX = 0;
  let moved = 0;
  let vel = 0;
  let lastT = 0;
  const toNdc = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (cursor) cursor.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
  };

  const settleTo = (to) => {
    const r = section.getBoundingClientRect();
    const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
    const total = r.height - padTop - window.innerHeight;
    const into = -(r.top + padTop);
    if (total <= 0 || into < -1 || into > total + 1) {
      dragTarget += to - (scrollRot + dragTarget);
      wake();
      return;
    }
    const p = Math.min(1, Math.max(0, (to + lead) / (span + lead * 2)));
    const y = window.scrollY + (p * total - into);
    const goalNow = scrollRot + drag;
    if (window.miscLenis) window.miscLenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
    readScroll();
    drag = goalNow - scrollRot;
    dragTarget = 0;
    wake();
  };

  const snap = () => settleTo(nearest(scrollRot + dragTarget) * STEP);

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = lastX = e.clientX;
    moved = 0;
    vel = 0;
    lastT = performance.now();
    canvas.setPointerCapture(e.pointerId);
    stage.classList.add('is-dragging');
    wake();
  });
  canvas.addEventListener('pointermove', (e) => {
    toNdc(e);
    if (dragging) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      const k = (STEP * 1.5) / stage.clientWidth;
      dragTarget -= dx * k;
      const now = performance.now();
      vel = (-dx * k) / Math.max(1, now - lastT) * 16;
      lastT = now;
    }
    wake();
  });
  const release = (e) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    if (moved < 6) {
      const hit = pick();
      if (hit) {
        openItem(PROJECTS[hit.userData.index]);
        return;
      }
    }
    if (performance.now() - lastT < 90) dragTarget += vel * 10;
    snap();
    wake();
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', () => { pointer.set(-9, -9); wake(); });

  const step = (dir) => {
    const to = Math.min(PROJECTS.length - 1, Math.max(0, nearest(scrollRot + dragTarget) + dir));
    settleTo(to * STEP);
  };
  section.querySelectorAll('[data-orbit-step]').forEach((b) => {
    b.addEventListener('click', () => step(Number(b.getAttribute('data-orbit-step'))));
  });
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  setCaption(0);
}

if (section && !reduced && webglOk()) {
  section.classList.add('is-orbit');
  const near = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      near.disconnect();
      import('three').then(
        (mod) => {
          THREE = mod;
          init();
        },
        () => {
          section.classList.remove('is-orbit');
        },
      );
    },
    { rootMargin: '120% 0px' },
  );
  near.observe(section);
}
