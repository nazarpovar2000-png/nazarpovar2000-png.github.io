// Estimator by Nezer: client 3D configurator. Access by link only (#token).
// Choices autosave to the project; "Render" queues a variant and gives Nazar the project code.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const CFG = window.ESTIMATOR_CONFIG || {};
const $ = (id) => document.getElementById(id);
const token = (location.hash.slice(1) || new URLSearchParams(location.search).get('t') || '').trim();
const DEMO = token === 'demo';

// ---------- options (no prices here: the client sees only what Nazar confirmed) ----------
const O = {
  front: [
    ['white', 'White Dove', 'Белый', '#efede6'], ['greige', 'Repose Gray', 'Серо-бежевый', '#c9c4ba'],
    ['sage', 'Sage', 'Шалфей', '#9aac87'], ['navy', 'Naval', 'Тёмно-синий', '#2e3d55'],
    ['black', 'Tricorn Black', 'Чёрный', '#252525'], ['oak', 'Natural oak', 'Натуральный дуб', '#b88a5c'],
  ],
  door: [['shaker', 'Shaker', 'Шейкер'], ['slab', 'Flat slab', 'Гладкий'], ['double', 'Double frame', 'Двойная рамка']],
  hardware: [['black', 'Matte black', 'Чёрная', '#1d1d1d'], ['brass', 'Brass', 'Латунь', '#b8913f'], ['nickel', 'Nickel', 'Никель', '#b9bcbf']],
  counter: [
    ['quartz', 'White quartz', 'Белый кварц', '#ecebe6'], ['calacatta', 'Calacatta look', 'Под калакатту', '#f3f1ec'],
    ['granite', 'Black granite', 'Чёрный гранит', '#2b2b2c'], ['butcher', 'Butcher block', 'Массив дерева', '#a8743f'],
  ],
  backsplash: [
    ['subway', 'White subway', 'Белый кабанчик', '#f2f1ec'], ['zellige', 'Green zellige', 'Зелёный зеллидж', '#7f9a88'],
    ['gray', 'Gray tile', 'Серая плитка', '#b4b3ad'], ['none', 'Paint only', 'Без плитки', null],
  ],
  floor: [['loak', 'Light oak', 'Светлый дуб', '#cfae84'], ['walnut', 'Walnut', 'Орех', '#6b4a33'], ['tile', 'Gray tile', 'Серая плитка', '#a5a49f'], ['keep', 'Keep current', 'Оставить как есть', '#b9a58c']],
  wall: [['alabaster', 'Alabaster', 'Алебастр', '#ede6d6'], ['agreeable', 'Agreeable Gray', 'Серый', '#d1cbc1'], ['seasalt', 'Sea Salt', 'Морская соль', '#cbd5c9'], ['naval', 'Naval', 'Тёмно-синий', '#2f3d4c']],
};
const SECTIONS = [
  ['paint', 'Paint only', 'Только покраска', 'Keep cabinets, new color', 'Шкафы те же, новый цвет', ['front', 'hardware', 'wall']],
  ['surfaces', 'Surfaces', 'Поверхности', 'Counters, tile, floor', 'Столешница, плитка, пол', ['counter', 'backsplash', 'floor', 'wall']],
  ['constructor', 'Constructor', 'Конструктор', 'Move cabinets, new fronts', 'Двигать шкафы, фасады', ['move', 'front', 'door', 'hardware']],
  ['full', 'Full remodel', 'Полный ремонт', 'Everything', 'Всё вместе', ['move', 'front', 'door', 'hardware', 'counter', 'backsplash', 'floor', 'wall', 'fullnote']],
];
const TXT = {
  en: { front: 'Cabinet color', door: 'Door style', hardware: 'Handles', counter: 'Countertop', backsplash: 'Backsplash', floor: 'Floor', wall: 'Wall paint',
    move: 'Layout', moveHelp: 'Tap any cabinet or the island, then drag it. Wall cabinets slide along the wall.', resetAll: 'Put everything back',
    fullnote: 'Full remodel also covers demo, appliances, lighting and plumbing. Nazar will go over those with you.',
    render: 'Render this design', rendersLeft: (n) => `${n} render${n === 1 ? '' : 's'} left`, noRenders: 'No renders left. Contact NEZER for more.',
    queued: (c, l) => `Render requested: variant ${l}. Your project code is ${c}. The picture will appear below, usually within a day.`,
    saved: 'Your choices are saved', saving: 'Saving…', estimate: 'Your estimate', estNote: 'Confirmed by NEZER for this project.',
    yourRenders: 'Your renders', variant: 'Variant', rendering: 'Rendering…', failed: 'Could not render, NEZER will redo it.',
    rotate: 'Rotate', reset: 'Put back', done: 'Done', topView: 'Top', hintIdle: 'Drag to look around · pinch to zoom',
    hintMove: 'Tap a cabinet to move it', total: 'Total', notFound: 'This link is not active', notFoundText: 'Ask NEZER Repair & Remodeling for a new link: (425) 287-4342.',
    error: 'Something went wrong. Please try again.' },
  ru: { front: 'Цвет шкафов', door: 'Стиль дверей', hardware: 'Ручки', counter: 'Столешница', backsplash: 'Фартук', floor: 'Пол', wall: 'Цвет стен',
    move: 'Планировка', moveHelp: 'Нажмите на любой шкаф или остров и перетащите. Верхние шкафы двигаются вдоль стены.', resetAll: 'Вернуть всё на место',
    fullnote: 'Полный ремонт включает демонтаж, технику, свет и сантехнику. Назар обсудит это с вами.',
    render: 'Отрендерить этот дизайн', rendersLeft: (n) => `Осталось рендеров: ${n}`, noRenders: 'Рендеры закончились. Напишите NEZER, чтобы добавить.',
    queued: (c, l) => `Рендер заказан: вариант ${l}. Код вашего проекта ${c}. Картинка появится ниже, обычно в течение дня.`,
    saved: 'Ваш выбор сохранён', saving: 'Сохраняем…', estimate: 'Ваша смета', estNote: 'Подтверждено NEZER для этого проекта.',
    yourRenders: 'Ваши рендеры', variant: 'Вариант', rendering: 'Рендерим…', failed: 'Не получилось, NEZER переделает.',
    rotate: 'Повернуть', reset: 'Вернуть', done: 'Готово', topView: 'Сверху', hintIdle: 'Тяните, чтобы осмотреться · щипок для зума',
    hintMove: 'Нажмите на шкаф, чтобы передвинуть', total: 'Итого', notFound: 'Ссылка не активна', notFoundText: 'Попросите новую ссылку у NEZER Repair & Remodeling: (425) 287-4342.',
    error: 'Что-то пошло не так. Попробуйте ещё раз.' },
};
let lang = localStorage.getItem('nz_lang') || 'en';
const t = (k, ...a) => { const v = (TXT[lang] || TXT.en)[k] ?? TXT.en[k]; return typeof v === 'function' ? v(...a) : v; };
const label = (row) => (lang === 'ru' ? row[2] : row[1]);

// ---------- demo kitchen (until the Mac builds the real one) ----------
const DEMO_PROJECT = {
  code: 'NZ-DEMO', title: 'Demo kitchen', room_type: 'kitchen', renders_left: 5, variants: [], estimate: null, choices: {},
  config: {
    room: { width: 4.6, depth: 3.8, height: 2.5 },
    cabinets: [
      { id: 'B1', kind: 'base', x: -1.9, z: -1.6, w: 0.6, fronts: 2 }, { id: 'B2', kind: 'sink', x: -1.2, z: -1.6, w: 0.8, fronts: 2 },
      { id: 'B3', kind: 'drawers', x: -0.5, z: -1.6, w: 0.6, fronts: 3 }, { id: 'R1', kind: 'range', x: 0.25, z: -1.6, w: 0.76 },
      { id: 'B4', kind: 'drawers', x: 0.98, z: -1.6, w: 0.7, fronts: 3 }, { id: 'T1', kind: 'fridge', x: 1.85, z: -1.55, w: 0.9, d: 0.7, h: 2.3, fronts: 3 },
      { id: 'W1', kind: 'wall', x: -1.9, z: -1.73, w: 0.6, fronts: 1 }, { id: 'W2', kind: 'wall', x: -1.2, z: -1.73, w: 0.8, fronts: 2 },
      { id: 'W3', kind: 'wall', x: -0.5, z: -1.73, w: 0.6, fronts: 1 }, { id: 'H1', kind: 'hood', x: 0.25, z: -1.73, w: 0.76 },
      { id: 'W4', kind: 'wall', x: 0.98, z: -1.73, w: 0.7, fronts: 2 },
      { id: 'L1', kind: 'base', x: -2.0, z: -0.85, w: 0.6, rot: 90, fronts: 2 }, { id: 'L2', kind: 'base', x: -2.0, z: -0.15, w: 0.8, rot: 90, fronts: 2 },
      { id: 'ISL', kind: 'island', x: 0.1, z: 0.35, w: 2.0, d: 0.95, fronts: 4 },
    ],
  },
};
const DEF = { section: 'paint', front: 'white', door: 'shaker', hardware: 'black', counter: 'quartz', backsplash: 'subway', floor: 'keep', wall: 'alabaster', pos: {} };

// ---------- data ----------
async function rpc(fn, args) {
  const r = await fetch(`${CFG.supabaseUrl}/rest/v1/rpc/${fn}`, {
    method: 'POST', headers: { apikey: CFG.anonKey, Authorization: `Bearer ${CFG.anonKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!r.ok) throw new Error(fn + ' ' + r.status);
  return r.json();
}
let P = null; // project
let C = { ...DEF };

async function load() {
  if (window.ESTIMATOR_PREVIEW) { P = window.ESTIMATOR_PREVIEW; P.preview = true; return P; }
  if (DEMO) { P = structuredClone(DEMO_PROJECT); const s = localStorage.getItem('nz_demo'); if (s) P.choices = JSON.parse(s); return P; }
  if (!token) return null;
  P = await rpc('est_get', { p_token: token });
  return P;
}
let saveTimer = null;
function scheduleSave() {
  $('saved').textContent = t('saving');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      if (P.preview) { /* Studio preview: nothing is saved */ }
      else if (DEMO) localStorage.setItem('nz_demo', JSON.stringify(C));
      else await rpc('est_save_choices', { p_token: token, p_choices: C });
      $('saved').textContent = '✓ ' + t('saved');
    } catch { $('saved').textContent = t('error'); }
  }, 900);
}

// ---------- 3D ----------
const KIND = {
  base: { d: 0.6, h: 0.88, y: 0 }, sink: { d: 0.6, h: 0.88, y: 0 }, drawers: { d: 0.6, h: 0.88, y: 0 },
  range: { d: 0.64, h: 0.92, y: 0 }, fridge: { d: 0.7, h: 2.3, y: 0 }, tall: { d: 0.6, h: 2.3, y: 0 },
  wall: { d: 0.34, h: 0.76, y: 1.42 }, hood: { d: 0.5, h: 0.5, y: 1.62 }, island: { d: 0.95, h: 0.9, y: 0 },
};
const SLIDE_ONLY = new Set(['wall', 'hood']);
let renderer, scene, camera, controls, room = {}, cabGroup, mats = {}, cabinets = [], selected = null;
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

function mat(color, rough = 0.6, metal = 0) { return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }); }
function initScene(config) {
  const el = $('three');
  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  el.appendChild(renderer.domElement);
  scene = new THREE.Scene(); scene.background = new THREE.Color('#e9e6e0');
  camera = new THREE.PerspectiveCamera(48, 1, 0.05, 60);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.49; controls.minDistance = 1.5; controls.maxDistance = 12;
  scene.add(new THREE.HemisphereLight('#ffffff', '#b9a68c', 0.9));
  const sun = new THREE.DirectionalLight('#fff6e8', 1.6); sun.position.set(2.5, 5, 3.5); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); sun.shadow.bias = -0.0005;
  scene.add(sun);

  const R = config.room; room = R;
  mats.floor = mat('#b9a58c', 0.8); mats.wall = mat('#ede6d6', 0.95); mats.front = mat('#efede6', 0.45);
  mats.box = mat('#efede6', 0.6); mats.counter = mat('#ecebe6', 0.25); mats.splash = mat('#f2f1ec', 0.3);
  mats.hw = mat('#1d1d1d', 0.35, 0.8); mats.steel = mat('#c9ccd0', 0.3, 0.9); mats.dark = mat('#202225', 0.5, 0.3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(R.width, R.depth), mats.floor);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(R.width, R.height), mats.wall); back.position.set(0, R.height / 2, -R.depth / 2); back.receiveShadow = true; scene.add(back);
  const left = new THREE.Mesh(new THREE.PlaneGeometry(R.depth, R.height), mats.wall); left.rotation.y = Math.PI / 2; left.position.set(-R.width / 2, R.height / 2, 0); left.receiveShadow = true; scene.add(left);
  const splash = new THREE.Mesh(new THREE.PlaneGeometry(R.width - 0.02, 0.54), mats.splash); splash.position.set(0, 0.92 + 0.27, -R.depth / 2 + 0.005); scene.add(splash);
  const splashL = new THREE.Mesh(new THREE.PlaneGeometry(R.depth * 0.6, 0.54), mats.splash); splashL.rotation.y = Math.PI / 2; splashL.position.set(-R.width / 2 + 0.005, 1.19, -R.depth * 0.2); scene.add(splashL);
  room.splash = [splash, splashL];

  cabGroup = new THREE.Group(); scene.add(cabGroup);
  for (const c of config.cabinets) cabinets.push(buildCabinet(c));
  setView('persp');
  addEventListener('resize', resize); resize();
  renderer.domElement.addEventListener('pointerdown', onDown);
  renderer.domElement.addEventListener('pointermove', onMove);
  addEventListener('pointerup', onUp);
  (function loop() { requestAnimationFrame(loop); controls.update(); renderer.render(scene, camera); })();
}
function resize() {
  const el = $('three'), w = el.clientWidth, h = el.clientHeight;
  renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
}
function setView(v) {
  const R = room;
  if (v === 'top') { camera.position.set(0, 7.5, 0.01); controls.target.set(0, 0, 0); }
  else {
    const k = camera.aspect < 1 ? 1.25 / camera.aspect ** 0.5 : 1; // phones: step back so the whole kitchen fits
    camera.position.set(R.width * 0.55 * k, 2.6 * Math.min(k, 1.4), R.depth * 0.95 * k); controls.target.set(-0.2, 0.9, -0.6);
  }
  document.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === v));
}

function frontGeo(w, h, style) {
  const g = new THREE.Group();
  const slab = new THREE.Mesh(new THREE.BoxGeometry(w - 0.006, h - 0.006, 0.019), mats.front);
  slab.castShadow = true; g.add(slab);
  if (style !== 'slab') {
    const inset = style === 'double' ? [0.07, 0.11] : [0.07];
    for (const m of inset) {
      if (w < m * 2.6 || h < m * 2.6) continue;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(w - m * 2, h - m * 2, 0.006), mats.front);
      panel.position.z = 0.0065 - (m > 0.08 ? 0.003 : 0.008); g.add(panel);
      // a thin groove reads as the frame edge
      const edge = new THREE.Mesh(new THREE.BoxGeometry(w - m * 2 + 0.01, h - m * 2 + 0.01, 0.002), mats.dark);
      edge.position.z = panel.position.z - 0.003; g.add(edge);
    }
  }
  return g;
}
function handle(len, vertical) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, len, 10), mats.hw);
  if (!vertical) m.rotation.z = Math.PI / 2;
  return m;
}
function buildCabinet(c) {
  const k = KIND[c.kind] || KIND.base;
  const d = c.d || k.d, h = c.h || k.h, w = c.w;
  const g = new THREE.Group(); g.userData = { c, d, h, w, home: { x: c.x, z: c.z, rot: c.rot || 0 } };
  const toeH = ['wall', 'hood'].includes(c.kind) ? 0 : 0.1;
  if (c.kind === 'hood') {
    const hood = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.35, d), mats.box); hood.position.set(0, h * 0.17, 0); g.add(hood);
    const chim = new THREE.Mesh(new THREE.BoxGeometry(w * 0.4, room.height - k.y - h * 0.35, d * 0.5), mats.box);
    chim.position.set(0, h * 0.35 + (room.height - k.y - h * 0.35) / 2, -d * 0.2); g.add(chim);
    g.userData.paint = [hood, chim];
  } else if (c.kind === 'range') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(w - 0.01, h, d), mats.steel); body.position.y = h / 2; body.castShadow = true; g.add(body);
    const top = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, 0.02, d - 0.04), mats.dark); top.position.y = h + 0.01; g.add(top);
    const door = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, h * 0.5, 0.01), mats.dark); door.position.set(0, h * 0.42, d / 2 + 0.005); g.add(door);
  } else {
    const box = new THREE.Mesh(new THREE.BoxGeometry(w - 0.004, h - toeH, d - 0.02), mats.box);
    box.position.set(0, toeH + (h - toeH) / 2, -0.01); box.castShadow = true; box.receiveShadow = true; g.add(box);
    if (toeH) { const toe = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, toeH, d - 0.1), mats.dark); toe.position.set(0, toeH / 2, -0.05); g.add(toe); }
    g.userData.fronts = new THREE.Group(); g.add(g.userData.fronts);
    if (!['wall', 'fridge', 'tall', 'hood'].includes(c.kind)) {
      const ct = new THREE.Mesh(new THREE.BoxGeometry(w + (c.kind === 'island' ? 0.06 : 0.002), 0.03, d + 0.03), mats.counter);
      ct.position.set(0, h + 0.015, c.kind === 'island' ? 0 : 0.005); ct.castShadow = true; g.add(ct);
    }
    if (c.kind === 'sink') { const s = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, 0.012, d * 0.5), mats.steel); s.position.set(0, h + 0.032, 0); g.add(s); }
    if (c.kind === 'island') { box.material = mats.box; }
  }
  g.position.set(c.x, k.y, c.z); g.rotation.y = THREE.MathUtils.degToRad(c.rot || 0);
  cabGroup.add(g);
  return g;
}
function layoutFronts(g) {
  const { c, w, h, d } = g.userData; const f = g.userData.fronts; if (!f) return;
  f.clear();
  const toeH = c.kind === 'wall' ? 0 : 0.1, fh = h - toeH, n = c.fronts || 1, z = d / 2 - 0.0;
  const add = (fw, fhh, x, y, vertical) => {
    const fr = frontGeo(fw, fhh, C.door); fr.position.set(x, y, z); f.add(fr);
    const hl = handle(vertical ? Math.min(0.16, fhh * 0.4) : Math.min(0.16, fw * 0.4), vertical);
    hl.position.set(x + (vertical ? fw / 2 - 0.05 : 0), y + (vertical ? (c.kind === 'wall' ? -fhh / 2 + 0.1 : fhh / 2 - 0.12) : fhh / 2 - 0.05), z + 0.03);
    f.add(hl);
  };
  if (c.kind === 'drawers') { const each = fh / n; for (let i = 0; i < n; i++) add(w, each, 0, toeH + each * (i + 0.5), false); }
  else if (c.kind === 'fridge' || c.kind === 'tall') { add(w, fh * 0.62, 0, toeH + fh * 0.31, true); add(w / 2, fh * 0.38, -w / 4, toeH + fh * 0.81, true); add(w / 2, fh * 0.38, w / 4, toeH + fh * 0.81, true); }
  else if (c.kind === 'island') { const each = w / n; for (let i = 0; i < n; i++) add(each, fh, -w / 2 + each * (i + 0.5), toeH + fh / 2, true); }
  else if (n === 1) add(w, fh, 0, toeH + fh / 2, true);
  else { const each = w / n; for (let i = 0; i < n; i++) add(each, fh, -w / 2 + each * (i + 0.5), toeH + fh / 2, true); }
}
const opt = (k, id) => O[k].find((r) => r[0] === id) || O[k][0];
function applyChoices() {
  const fr = opt('front', C.front);
  mats.front.color.set(fr[3]); mats.box.color.set(fr[3]); mats.front.roughness = C.front === 'oak' ? 0.7 : 0.45;
  mats.hw.color.set(opt('hardware', C.hardware)[3]);
  mats.counter.color.set(opt('counter', C.counter)[3]); mats.counter.roughness = C.counter === 'butcher' ? 0.6 : 0.2;
  const sp = opt('backsplash', C.backsplash);
  room.splash.forEach((m) => { m.visible = !!sp[3]; if (sp[3]) m.material.color.set(sp[3]); });
  mats.floor.color.set(opt('floor', C.floor)[3]);
  mats.wall.color.set(opt('wall', C.wall)[3]);
  for (const g of cabinets) {
    layoutFronts(g);
    const p = C.pos[g.userData.c.id] || g.userData.home;
    g.position.x = p.x; g.position.z = p.z; g.rotation.y = THREE.MathUtils.degToRad(p.rot || 0);
  }
}

// ---------- moving cabinets ----------
const canMove = () => ['constructor', 'full'].includes(C.section);
let dragging = false, dragOff = new THREE.Vector3();
function pick(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  ptr.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
}
function rootOf(o) { while (o && o.parent !== cabGroup) o = o.parent; return o; }
function onDown(ev) {
  if (!canMove()) return;
  pick(ev);
  const hit = ray.intersectObjects(cabGroup.children, true)[0];
  if (!hit) return;
  const g = rootOf(hit.object); select(g);
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -g.position.y);
  const p = new THREE.Vector3(); ray.ray.intersectPlane(plane, p);
  dragOff.copy(p).sub(g.position); dragging = true; controls.enabled = false;
}
function onMove(ev) {
  if (!dragging || !selected) return;
  pick(ev);
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -selected.position.y);
  const p = new THREE.Vector3(); if (!ray.ray.intersectPlane(plane, p)) return;
  p.sub(dragOff);
  const snap = (v) => Math.round(v * 20) / 20, { w, d, c } = selected.userData;
  const hw = room.width / 2, hd = room.depth / 2;
  let x = snap(THREE.MathUtils.clamp(p.x, -hw + w / 2, hw - w / 2));
  let z = SLIDE_ONLY.has(c.kind) ? selected.position.z : snap(THREE.MathUtils.clamp(p.z, -hd + d / 2, hd - d / 2));
  selected.position.x = x; selected.position.z = z;
}
function onUp() {
  if (!dragging) return;
  dragging = false; controls.enabled = true;
  if (selected) savePos(selected);
}
function savePos(g) {
  C.pos[g.userData.c.id] = { x: +g.position.x.toFixed(2), z: +g.position.z.toFixed(2), rot: Math.round(THREE.MathUtils.radToDeg(g.rotation.y)) % 360 };
  scheduleSave();
}
function select(g) {
  if (selected) selected.traverse((o) => { if (o.isMesh && o.userData.em) { o.material = o.userData.em; delete o.userData.em; } });
  selected = g;
  $('selbar').hidden = !g;
  if (!g) return;
  $('selName').textContent = g.userData.c.id;
  g.traverse((o) => { if (o.isMesh) { o.userData.em = o.material; o.material = o.material.clone(); o.material.emissive = new THREE.Color('#c8873a'); o.material.emissiveIntensity = 0.25; } });
}
$('rotBtn').onclick = () => { if (!selected || SLIDE_ONLY.has(selected.userData.c.kind)) return; selected.rotation.y += Math.PI / 2; savePos(selected); };
$('resetBtn').onclick = () => { if (!selected) return; const h = selected.userData.home; selected.position.set(h.x, selected.position.y, h.z); selected.rotation.y = THREE.MathUtils.degToRad(h.rot); delete C.pos[selected.userData.c.id]; scheduleSave(); };
$('doneBtn').onclick = () => select(null);
document.querySelectorAll('[data-view]').forEach((b) => b.onclick = () => setView(b.dataset.view));

// ---------- panel ----------
function renderPanel() {
  $('sections').innerHTML = SECTIONS.map((s) => `<button type="button" data-s="${s[0]}" class="${C.section === s[0] ? 'on' : ''}">${lang === 'ru' ? s[2] : s[1]}<small>${lang === 'ru' ? s[4] : s[3]}</small></button>`).join('');
  $('sections').querySelectorAll('button').forEach((b) => b.onclick = () => { C.section = b.dataset.s; if (!canMove()) select(null); renderPanel(); scheduleSave(); });
  const keys = SECTIONS.find((s) => s[0] === C.section)[5];
  $('opts').innerHTML = keys.map((k) => {
    if (k === 'move') return `<div class="opt"><h4>${t('move')}</h4><p class="note">${t('moveHelp')}</p><button type="button" class="btn" id="resetAll">${t('resetAll')}</button></div>`;
    if (k === 'fullnote') return `<div class="opt"><p class="note">${t('fullnote')}</p></div>`;
    const rows = O[k];
    if (rows[0][3] !== undefined) return `<div class="opt"><h4>${t(k)}</h4><div class="sw">${rows.map((r) =>
      `<button type="button" data-k="${k}" data-v="${r[0]}" class="${C[k] === r[0] ? 'on' : ''}"><i style="background:${r[3] || 'repeating-linear-gradient(45deg,#fff 0 6px,#eee 6px 12px)'}"></i>${label(r)}</button>`).join('')}</div></div>`;
    return `<div class="opt"><h4>${t(k)}</h4><div class="chips">${rows.map((r) => `<button type="button" data-k="${k}" data-v="${r[0]}" class="${C[k] === r[0] ? 'on' : ''}">${label(r)}</button>`).join('')}</div></div>`;
  }).join('');
  $('opts').querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { C[b.dataset.k] = b.dataset.v; applyChoices(); renderPanel(); scheduleSave(); });
  const ra = $('resetAll'); if (ra) ra.onclick = () => { C.pos = {}; select(null); applyChoices(); scheduleSave(); };
  $('hint3d').textContent = canMove() ? t('hintMove') : t('hintIdle');
  $('rotBtn').textContent = t('rotate'); $('resetBtn').textContent = t('reset'); $('doneBtn').textContent = t('done');
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  renderRenderInfo(); renderPrice(); renderVariants();
}
function designCode() {
  const moved = Object.entries(C.pos).map(([id, p]) => `${id}(${p.x},${p.z},${p.rot})`).join(' ');
  return `KITCHEN: section=${C.section}; front=${C.front}; door=${C.door}; hw=${C.hardware}; counter=${C.counter}; splash=${C.backsplash}; floor=${C.floor}; wall=${C.wall}` + (moved ? `; moved=${moved}` : '');
}
function renderRenderInfo() {
  const left = P.renders_left;
  $('renderBtn').disabled = left <= 0;
  $('renderInfo').textContent = left > 0 ? t('rendersLeft', left) : t('noRenders');
}
const money = (n) => '$' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
function renderPrice() {
  const e = P.estimate; $('pricebox').hidden = !e;
  if (!e) return;
  const rows = (e.lines || []).map(() => '<tr><td></td><td class="r"></td></tr>').join('') + `<tr class="tot"><td>${t('total')}</td><td class="r">${money(e.total)}</td></tr>`;
  $('plines').innerHTML = rows;
  [...$('plines').querySelectorAll('tr:not(.tot)')].forEach((tr, i) => { tr.cells[0].textContent = e.lines[i].label; tr.cells[1].textContent = money(e.lines[i].amount); });
}
function renderVariants() {
  const vs = P.variants || []; $('variants').hidden = vs.length === 0;
  $('vlist').innerHTML = vs.slice().reverse().map((v) => {
    const r = (v.renders || [])[v.renders.length - 1] || {};
    const body = r.status === 'done' && r.image_url ? `<img src="${encodeURI(r.image_url)}" alt="">` : `<div class="st">${r.status === 'error' ? t('failed') : t('rendering')}</div>`;
    return `<div class="vitem"><b>${t('variant')} ${v.letter}</b> <span class="st">· ${new Date(v.created_at).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US')}</span>${body}</div>`;
  }).join('');
  $('vlist').querySelectorAll('img').forEach((img) => img.onclick = () => { $('lightbox').querySelector('img').src = img.src; $('lightbox').hidden = false; });
}
$('lightbox').onclick = () => { $('lightbox').hidden = true; };
$('renderBtn').onclick = async () => {
  const btn = $('renderBtn'); btn.disabled = true;
  try {
    let res;
    if (DEMO || P.preview) {
      const letter = String.fromCharCode(65 + P.variants.length);
      P.variants.push({ letter, choices: structuredClone(C), created_at: new Date().toISOString(), renders: [{ status: 'queued' }] });
      P.renders_left -= 1; res = { ok: true, code: P.code, letter };
    } else {
      res = await rpc('est_request_render', { p_token: token, p_choices: C, p_design_code: designCode() });
      if (res.ok) P = Object.assign(P, await rpc('est_get', { p_token: token }));
    }
    if (!res.ok) { if (res.reason === 'over_limit') P.renders_left = 0; renderRenderInfo(); return; }
    $('renderInfo').textContent = t('queued', res.code, res.letter);
    renderVariants(); setTimeout(renderRenderInfo, 8000);
    poll();
  } catch { $('renderInfo').textContent = t('error'); btn.disabled = false; }
};
let pollTimer;
function poll() {
  clearTimeout(pollTimer);
  if (DEMO) return;
  const waiting = (P.variants || []).some((v) => (v.renders || []).some((r) => r.status === 'queued' || r.status === 'rendering'));
  if (!waiting) return;
  pollTimer = setTimeout(async () => { try { P = Object.assign(P, await rpc('est_get', { p_token: token })); renderVariants(); } catch {} poll(); }, 30000);
}

function setLang(l) {
  lang = l; localStorage.setItem('nz_lang', l); document.documentElement.lang = l;
  document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === l));
  if (P && P.config) renderPanel();
}
document.querySelectorAll('.lang button').forEach((b) => b.onclick = () => setLang(b.dataset.lang));

function notFound() {
  $('msg').hidden = false; $('layout').hidden = true;
  $('msgTitle').textContent = t('notFound'); $('msgText').textContent = t('notFoundText');
}

(async () => {
  setLang(lang);
  let p = null;
  try { p = await load(); } catch (e) { console.error(e); }
  if (!p || !p.config) return notFound();
  if (!localStorage.getItem('nz_lang') && p.lang) setLang(p.lang);
  C = { ...DEF, ...(p.choices || {}) }; C.pos = C.pos || {};
  $('pcode').textContent = p.code; $('ptitle').textContent = p.title;
  document.title = `${p.title} · Estimator by Nezer`;
  $('layout').hidden = false;
  initScene(p.config); setView('persp'); applyChoices(); renderPanel(); poll();
  $('saved').textContent = Object.keys(p.choices || {}).length ? '✓ ' + t('saved') : '';
  window.__nz = { C, designCode, P: () => P };
})();
