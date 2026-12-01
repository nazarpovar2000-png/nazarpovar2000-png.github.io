// Shared "Render" + "Renders" gallery for every room page (the kitchen has its own older copy).
// nezerRenders.init({ page, lang, mount, snap: async () => jpegDataURL, getCode, getMaterials, hq: () => void })
(function () {
  const T = { en: { render: 'Render', renders: 'Renders', working: 'Rendering…', saved: 'Saved in Renders.', mats: 'Materials', copyM: 'Copy materials', copyC: 'Copy design code', copied: 'Copied', dl: 'Download', hq: 'High quality photo', close: 'Close', none: 'No renders yet. Press Render.', del: 'Delete', hqTag: 'HQ' },
    ru: { render: 'Рендер', renders: 'Рендеры', working: 'Рендер…', saved: 'Сохранено во вкладке «Рендеры».', mats: 'Материалы', copyM: 'Скопировать материалы', copyC: 'Скопировать код дизайна', copied: 'Скопировано', dl: 'Скачать', hq: 'Фото высокого качества', close: 'Закрыть', none: 'Рендеров пока нет. Нажмите «Рендер».', del: 'Удалить', hqTag: 'HQ' } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = document.createElement('style');
  css.textContent = `#nzr{position:fixed;inset:0;background:rgba(15,10,7,.6);display:grid;place-items:center;z-index:30;padding:16px;font:14px/1.45 system-ui,-apple-system,sans-serif;color:#f3ece4}#nzr[hidden]{display:none}
#nzr .b{background:#24170f;border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:16px;width:min(1000px,100%);max-height:100%;overflow:auto}#nzr h3{margin:0 0 8px;font-size:17px}
#nzr img.m{width:100%;max-height:62vh;object-fit:contain;background:#000;border-radius:8px;display:block}#nzr pre{white-space:pre-wrap;font:12.5px/1.5 system-ui,sans-serif;background:#1a110b;border-radius:8px;padding:10px;margin:8px 0;color:#d9cfc4;max-height:30vh;overflow:auto}
#nzr .r{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}#nzr button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:#3a281c;color:#f3ece4;font:inherit;cursor:pointer}
#nzr button.pri{background:#c9a35a;border-color:#c9a35a;color:#241711;font-weight:600}#nzr .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}#nzr .g div{position:relative;cursor:pointer}#nzr .g img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;display:block}
#nzr .g div img{background:#000}.nzp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.nzp button{position:relative;padding:0;border:1px solid rgba(255,255,255,.14);border-radius:10px;overflow:hidden;background:#000;cursor:pointer;min-height:0}.nzp img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}.nzp span{position:absolute;left:6px;top:6px;background:#c9a35a;color:#241711;font:700 11px system-ui;border-radius:6px;padding:1px 6px}
#nzr .g span{position:absolute;left:6px;top:6px;background:#c9a35a;color:#241711;font:700 11px system-ui;border-radius:6px;padding:1px 6px}`;
  document.head.appendChild(css);
  // IndexedDB gallery, one store per page
  const db = new Promise(res => { try { const q = indexedDB.open('nezerRenders', 1); q.onupgradeneeded = () => q.result.createObjectStore('r', { keyPath: 'id' }); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } });
  const tx = async (mode, f) => { const d = await db; if (!d) return null; return new Promise(res => { const s = d.transaction('r', mode).objectStore('r'), q = f(s); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); };
  function init(o) {
    let lang = o.lang || 'en'; const t = () => T[lang === 'ru' ? 'ru' : 'en'];
    const ov = document.createElement('div'); ov.id = 'nzr'; ov.hidden = true; document.body.appendChild(ov);
    const show = h => { ov.innerHTML = `<div class="b">${h}</div>`; ov.hidden = false; };
    ov.addEventListener('click', e => { const b = e.target.closest('button'); if (e.target === ov || (b && b.dataset.a === 'x')) { ov.hidden = true; ov.innerHTML = ''; } });
    const putLocal = r => tx('readwrite', s => s.put(r));
    // every new render also goes to the shared cloud list, so everyone sees it
    const put = async r => { await putLocal(r); if (window.nezerShared) await nezerShared.add(o.page, { id: r.id, url: r.url, hq: r.hq, meta: { code: r.code || '', mats: r.mats || '' } }); if (o.onChange) o.onChange(); };
    const all = async () => { const loc = ((await tx('readonly', s => s.getAll())) || []).filter(r => r.page === o.page), ids = new Set(loc.map(r => Math.round(r.id)));
      const cl = window.nezerShared ? await nezerShared.list(o.page) : [], cids = new Set(cl.map(x => +x.id));
      if (window.nezerShared && !all.synced) { all.synced = true; for (const r of loc) if (r.url && !cids.has(Math.round(r.id))) nezerShared.add(o.page, { id: r.id, url: r.url, hq: r.hq, meta: { code: r.code || '', mats: r.mats || '' } }); }
      const sh = cl.filter(x => !ids.has(+x.id)).map(x => ({ id: +x.id, page: o.page, thumb: x.thumb, hq: x.hq, code: x.meta && x.meta.code, mats: x.meta && x.meta.mats, shared: true }));
      return loc.concat(sh).sort((a, b) => b.id - a.id); };
    const copy = async (txt, btn) => { try { await navigator.clipboard.writeText(txt); } catch (e) { prompt('', txt); } btn.textContent = t().copied; };
    let gList = [];
    async function open(r, msg) { const L = t(); if (!r.url && window.nezerShared) { show(`<h3>${L.renders}</h3><p>…</p>`); r.url = await nezerShared.get(r.id); if (!r.url) { ov.hidden = true; return; } }
      show(`<h3>${r.hq ? L.hq : L.render}</h3><img class="m" src="${r.url}" alt="">${msg ? `<p style="margin:6px 0;color:#d9cfc4">${msg}</p>` : ''}<b style="display:block;margin-top:8px">${L.mats}</b><pre>${esc(r.mats || '')}</pre>
        <div class="r"><button data-a="cm">${L.copyM}</button><button data-a="cc">${L.copyC}</button><button data-a="dl">${L.dl}</button>${r.hq ? '' : `<button class="pri" data-a="hq">${L.hq}</button>`}${r.shared ? '' : `<button data-a="del">${L.del}</button>`}<button data-a="x">${L.close}</button></div>`);
      const mi = ov.querySelector('img.m'); mi.style.cursor = 'zoom-in'; mi.onclick = () => { if (!window.nezerLightbox) return; const GU = gList.filter(x => x.url), L2 = GU.some(x => x.id === r.id) ? GU : [r]; nezerLightbox(L2.map(x => ({ url: x.url, label: x.hq ? t().hqTag : '' })), L2.findIndex(x => x.id === r.id)); };
      ov.querySelector('.r').onclick = async e => { const a = e.target.dataset.a; if (a === 'cm') copy(r.mats || '', e.target); if (a === 'cc') copy(r.code || '', e.target);
        if (a === 'dl') { const l = document.createElement('a'); l.href = r.url; l.download = `nezer-${o.page}-${r.id}.jpg`; document.body.appendChild(l); l.click(); l.remove(); }
        if (a === 'hq') { ov.hidden = true; o.hq && o.hq(r); }
        if (a === 'del') { await tx('readwrite', s => s.delete(r.id)); if (o.onChange) { ov.hidden = true; o.onChange(); } else gallery(); } }; }
    async function gallery() { const L = t(), list = await all(); gList = list;
      show(`<h3>${L.renders}</h3>${list.length ? `<div class="g">${list.map(r => `<div data-id="${r.id}"><img src="${r.thumb || r.url}" alt="" loading="lazy">${r.hq ? `<span>${L.hqTag}</span>` : ''}</div>`).join('')}</div>` : `<p>${L.none}</p>`}<div class="r"><button data-a="x">${L.close}</button></div>`);
      ov.querySelectorAll('.g [data-id]').forEach(el => el.onclick = () => open(list.find(r => r.id === +el.dataset.id))); }
    // the list of renders inside a side panel element (bathroom: opens first)
    async function panel(el) { const L = t(), list = await all(); gList = list; if (!el || !el.isConnected) return;
      el.innerHTML = `<h2>${L.renders}${list.length ? ' (' + list.length + ')' : ''}</h2>` + (list.length ? `<div class="nzp">${list.map(r => `<button data-id="${r.id}"><img src="${r.thumb || r.url}" alt="" loading="lazy">${r.hq ? `<span>${L.hqTag}</span>` : ''}</button>`).join('')}</div>` : `<p class="note">${L.none}</p>`);
      el.querySelectorAll('.nzp [data-id]').forEach(b => b.onclick = () => open(list.find(r => r.id === +b.dataset.id))); }
    let busy = false;
    async function render() { if (busy) return; busy = true; const L = t(); show(`<h3>${L.working}</h3>`); await new Promise(r => setTimeout(r, 30));
      try { const r = { id: Date.now(), page: o.page, url: await o.snap(), code: o.getCode(), mats: o.getMaterials ? o.getMaterials() : '' }; await put(r); open(r, L.saved); } finally { busy = false; } }
    const bar = o.mount; function paint() { if (!bar) return; bar.querySelectorAll('[data-nzr]').forEach(b => b.remove()); const L = t();
      bar.insertAdjacentHTML('beforeend', `<button data-nzr="r" style="background:#3a281c">${L.render}</button><button data-nzr="g">${L.renders}</button>`); }
    if (bar) bar.addEventListener('click', e => { const b = e.target.closest('[data-nzr]'); if (!b) return; e.stopImmediatePropagation(); b.dataset.nzr === 'r' ? render() : (o.onGallery ? o.onGallery() : gallery()); }, true);
    paint();
    return { render, gallery, panel, galleryIfAny: async () => { if ((await all()).length) gallery(); }, paint, addHQ: (url, meta) => put({ id: Date.now() + Math.random(), page: o.page, url, hq: true, code: meta && meta.code || o.getCode(), mats: meta && meta.mats || (o.getMaterials ? o.getMaterials() : '') }), setLang: l => { lang = l; paint(); } };
  }
  window.nezerRenders = { init };
})();
