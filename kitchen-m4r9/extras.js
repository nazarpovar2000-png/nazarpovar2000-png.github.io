// Extras shared by room pages: draws wallpaper / decorative plaster textures (one repeat per canvas).
// nezerExtras.texture(THREE, item, kind) -> { map, rough, size }  size = repeat in meters
(function () {
  const cache = {};
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  const hash = str => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(r)},${f(g)},${f(b)})`; }
  function leaf(g, x, y, len, w, a) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -len * .5, 0, -len); g.quadraticCurveTo(-w, -len * .5, 0, 0); g.fill(); g.restore(); }
  function wallpaper(g, N, o, R) { const { c, c2 } = o; g.fillStyle = c; g.fillRect(0, 0, N, N);
    const p = o.p;
    if (p === 'wood' || p === 'shiplap' || p === 'beadboard') { const rows = p === 'wood' ? 6 : p === 'shiplap' ? 4 : 8; const h = N / rows;
      for (let i = 0; i < rows; i++) { if (p === 'wood') { g.fillStyle = shade(c, (R() - .5) * .25); g.fillRect(0, i * h, N, h); for (let k = 0; k < 14; k++) { g.strokeStyle = shade(c2, (R() - .5) * .3); g.globalAlpha = .35; g.lineWidth = 1 + R() * 2; const y = i * h + R() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(N * .3, y + (R() - .5) * 8, N * .6, y + (R() - .5) * 8, N, y); g.stroke(); } g.globalAlpha = 1; const cut = R() * N; g.fillStyle = shade(c2, -.3); g.fillRect(cut, i * h, 2, h); }
        g.fillStyle = shade(c2, p === 'beadboard' ? -.05 : -.2); g.fillRect(0, i * h, N, p === 'wood' ? 3 : 4); }
      if (p === 'beadboard') { g.fillStyle = 'rgba(0,0,0,.06)'; for (let i = 0; i < rows; i++) g.fillRect(0, i * h + 4, N, 6); }
      return; }
    if (p === 'brick') { const rows = 8, h = N / rows, w = N / 4; for (let i = 0; i < rows; i++) for (let j = -1; j < 5; j++) { g.fillStyle = shade(c, (R() - .5) * .14); g.fillRect(j * w + (i % 2) * w / 2 + 3, i * h + 3, w - 6, h - 6); }
      g.globalCompositeOperation = 'destination-over'; g.fillStyle = c2; g.fillRect(0, 0, N, N); g.globalCompositeOperation = 'source-over'; return; }
    if (p === 'stone') { for (let k = 0; k < 40; k++) { g.fillStyle = shade(c, (R() - .5) * .3); const x = R() * N, y = R() * N, r = 30 + R() * 70; g.beginPath(); g.ellipse(x, y, r, r * .6, R() * 3, 0, 7); g.fill(); g.strokeStyle = shade(c2, -.2); g.lineWidth = 3; g.stroke(); } return; }
    if (p === 'grass' || p === 'linen' || p === 'grassgeo' || p === 'rattan') {
      for (let y = 0; y < N; y += 2) { g.fillStyle = shade(p === 'linen' ? c : c2, (R() - .5) * (p === 'linen' ? .06 : .22)); g.globalAlpha = .7; g.fillRect(0, y, N, 1 + R() * 2); }
      if (p === 'linen') for (let x = 0; x < N; x += 3) { g.fillStyle = shade(c2, (R() - .5) * .08); g.globalAlpha = .35; g.fillRect(x, 0, 1, N); }
      g.globalAlpha = 1;
      if (p === 'grass') for (let x = 0; x < N; x += N / 4) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x, 0, 2, N); }
      if (p === 'grassgeo') { g.strokeStyle = shade(c2, .5); g.lineWidth = 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * N / 4, y = j * N / 4, s = N / 8; g.beginPath(); g.moveTo(x + s, y); g.lineTo(x + 2 * s, y + s); g.lineTo(x + s, y + 2 * s); g.lineTo(x, y + s); g.closePath(); g.stroke(); } }
      if (p === 'rattan') { g.strokeStyle = c2; g.lineWidth = 6; const s = N / 6; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) { g.beginPath(); g.arc(i * s, j * s, s * .45, 0, 7); g.stroke(); } }
      return; }
    if (p === 'dots') { g.fillStyle = c2; const s = N / 8; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.beginPath(); g.arc(i * s + s / 2 + (j % 2) * s / 2, j * s + s / 2, s * (.12 + R() * .08), 0, 7); g.fill(); } return; }
    if (p === 'stripe') { for (let x = 0; x < N; x += N / 6) { g.fillStyle = c2; g.globalAlpha = .55 + R() * .3; g.fillRect(x + R() * 6, 0, N / 14, N); } g.globalAlpha = 1; return; }
    if (p === 'plaid') { g.globalAlpha = .5; g.fillStyle = c2; for (let i = 0; i < 4; i++) { g.fillRect(i * N / 4, 0, N / 12, N); g.fillRect(0, i * N / 4, N, N / 12); } g.globalAlpha = .9; g.fillStyle = shade(c2, .3); for (let i = 0; i < 4; i++) { g.fillRect(i * N / 4 + N / 7, 0, 3, N); g.fillRect(0, i * N / 4 + N / 7, N, 3); } g.globalAlpha = 1; return; }
    if (p === 'herring' || p === 'marblechev') { const w = N / 8, l = N / 4; for (let i = -1; i < 9; i++) for (let j = -1; j < 6; j++) { g.save(); g.translate(i * w, j * l + (i % 2) * l / 2); g.rotate(i % 2 ? .78 : -.78); g.fillStyle = shade(p === 'herring' ? c2 : c, (R() - .5) * .25); g.fillRect(0, 0, l * .7, w * .7); g.restore(); }
      if (p === 'marblechev') { g.strokeStyle = shade(c2, -.2); g.globalAlpha = .4; for (let k = 0; k < 10; k++) { g.beginPath(); g.moveTo(R() * N, 0); g.bezierCurveTo(R() * N, N / 3, R() * N, N * .66, R() * N, N); g.stroke(); } g.globalAlpha = 1; } return; }
    if (p === 'geo' || p === 'deco') { g.strokeStyle = c2; g.lineWidth = p === 'deco' ? 5 : 3; const s = N / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * s, y = j * s;
        if (p === 'deco') { for (let r = s * .2; r < s * .7; r += s * .14) { g.beginPath(); g.arc(x + s / 2, y + s, r, Math.PI, 0); g.stroke(); } }
        else { g.beginPath(); g.moveTo(x, y + s / 2); g.lineTo(x + s / 2, y); g.lineTo(x + s, y + s / 2); g.lineTo(x + s / 2, y + s); g.closePath(); g.stroke(); g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .12, 0, 7); g.stroke(); } } return; }
    if (p === 'waves') { g.strokeStyle = c2; g.lineWidth = 6; for (let y = 0; y < N + 40; y += N / 8) { g.beginPath(); for (let x = 0; x <= N; x += 8) g.lineTo(x, y + Math.sin(x / N * Math.PI * 4) * N / 22); g.stroke(); } return; }
    if (p === 'damask') { g.fillStyle = c2; const s = N / 2; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = i * s + s / 2 + (j % 2) * s / 2, y = j * s + s / 2;
        for (let a = 0; a < 8; a++) leaf(g, x, y, s * .38, s * .1, a * Math.PI / 4); g.beginPath(); g.arc(x, y, s * .06, 0, 7); g.fill(); } return; }
    if (p === 'floral') { const s = N / 3; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = i * s + s / 2 + (j % 2) * s / 3, y = j * s + s / 2; g.fillStyle = c2;
        for (let a = 0; a < 6; a++) { g.beginPath(); g.ellipse(x + Math.cos(a) * s * .13, y + Math.sin(a) * s * .13, s * .12, s * .07, a, 0, 7); g.fill(); }
        g.fillStyle = shade(c2, -.35); g.beginPath(); g.arc(x, y, s * .06, 0, 7); g.fill(); g.fillStyle = shade(c2, -.15); leaf(g, x + s * .2, y + s * .25, s * .25, s * .07, 2.4); leaf(g, x - s * .2, y + s * .28, s * .22, s * .06, -2.3); } return; }
    if (p === 'leaves' || p === 'palm') { g.fillStyle = c2; const n = p === 'palm' ? 7 : 14;
      for (let k = 0; k < n; k++) { const x = R() * N, y = R() * N, a = R() * 6.28, L = N * (p === 'palm' ? .35 : .16);
        if (p === 'palm') { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = c2; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); g.stroke(); for (let t = .15; t < 1; t += .08) { leaf(g, 0, -L * t, L * .32 * (1 - t * .5), L * .03, 1.1); leaf(g, 0, -L * t, L * .32 * (1 - t * .5), L * .03, -1.1); } g.restore(); }
        else for (let d of [-1, 0, 1]) for (let e of [-1, 0, 1]) leaf(g, x + d * N, y + e * N, L, L * .3, a); }
      return; }
  }
  function plaster(g, N, o, R) { const p = o.p, c = o.c; g.fillStyle = c; g.fillRect(0, 0, N, N);
    const blots = { venetian: [220, .1, 60], metallic: [220, .14, 60], clay: [260, .08, 90], lime: [320, .1, 120], micro: [400, .06, 30], tadelakt: [200, .09, 70], marmorino: [500, .05, 25] }[p] || [200, .08, 60];
    for (let k = 0; k < blots[0]; k++) { const x = R() * N, y = R() * N, r = blots[2] * (.4 + R()); const gr = g.createRadialGradient(x, y, 0, x, y, r); const col = shade(c, (R() - .5) * blots[1] * 2); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalAlpha = .45; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
      for (const [dx, dy] of [[N, 0], [-N, 0], [0, N], [0, -N]]) g.fillRect(x - r + dx, y - r + dy, 2 * r, 2 * r); }
    g.globalAlpha = 1;
    if (p === 'venetian' || p === 'metallic' || p === 'tadelakt') { for (let k = 0; k < 60; k++) { g.strokeStyle = shade(c, (R() - .5) * .25); g.globalAlpha = .25; g.lineWidth = 2 + R() * 8; const x = R() * N, y = R() * N; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + R() * 80 - 40, y + R() * 40, x + R() * 160 - 80, y + R() * 60 - 30); g.stroke(); } g.globalAlpha = 1; }
    if (p === 'micro' || p === 'marmorino') { for (let k = 0; k < 3000; k++) { g.fillStyle = shade(c, (R() - .5) * .3); g.globalAlpha = .3; g.fillRect(R() * N, R() * N, 1.5, 1.5); } g.globalAlpha = 1; } }
  const ROUGH = { venetian: .22, metallic: .25, clay: .7, lime: .95, micro: .6, tadelakt: .3, marmorino: .45 };
  function texture(THREE, o, kind) { const k = kind + o.id; if (cache[k]) return cache[k]; const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), R = rng(hash(o.id));
    if (kind === 'wp') wallpaper(g, N, o, R); else plaster(g, N, o, R);
    const T = new THREE.CanvasTexture(cv); T.colorSpace = THREE.SRGBColorSpace; T.wrapS = T.wrapT = THREE.RepeatWrapping; T.anisotropy = 4;
    const size = kind === 'wp' ? (o.s || 12) * .0254 : 1.2; T.repeat.set(1 / size, 1 / size);
    return (cache[k] = { map: T, rough: kind === 'wp' ? (o.p === 'grass' || o.p === 'linen' ? .9 : .75) : ROUGH[o.p] ?? .6, metal: o.p === 'metallic' ? .35 : 0, size }); }
  function thumb(o, kind) { const k = 't' + kind + o.id; if (cache[k]) return cache[k]; const N = 160, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), R = rng(hash(o.id));
    g.scale(N / 512, N / 512); if (kind === 'wp') wallpaper(g, 512, o, R); else plaster(g, 512, o, R); return (cache[k] = cv.toDataURL('image/jpeg', .8)); }
  window.nezerExtras = { texture, thumb };
})();
