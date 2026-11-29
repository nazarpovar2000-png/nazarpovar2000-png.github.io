// Owner-only notes pinned on the 3D model ("change this here"). Shown only on devices opened once with the owner link (?ok=...).
(function () {
  const API = 'https://lbamryztsbmmprhcfsdg.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_BxrxaE95_p7IXEEfwZmYhA_G9mDDQ_H';
  const rpc = (fn, body) => fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.message) || ('HTTP ' + r.status)); return j; });
  const T = { en: { btn: 'Note', list: 'Notes', hint: 'Tap the spot on the model', ph: 'What should change here?', pic: 'Add a picture (Pinterest etc.): choose a file or paste it here', save: 'Save', cancel: 'Cancel', del: 'Delete', done: 'Done', undone: 'Not done', go: 'Show', none: 'No notes yet.', close: 'Close', fail: 'Could not save, check the internet.' },
    ru: { btn: 'Заметка', list: 'Заметки', hint: 'Нажмите на место на модели', ph: 'Что здесь изменить?', pic: 'Добавить картинку (Pinterest и т. п.): выберите файл или вставьте сюда', save: 'Сохранить', cancel: 'Отмена', del: 'Удалить', done: 'Сделано', undone: 'Не сделано', go: 'Показать', none: 'Заметок пока нет.', close: 'Закрыть', fail: 'Не удалось сохранить, проверьте интернет.' } };
  function shrink(file) { return new Promise(res => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .85)); }; im.onerror = () => res(null); im.src = fr.result; }; fr.onerror = () => res(null); fr.readAsDataURL(file); }); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function init(o) {
    let key = null; try { key = localStorage.getItem('nezerOwnerKey'); } catch (e) {}
    if (!key) return null;
    const { THREE, scene, camera, dom, controls, page } = o; let lang = o.lang || 'en'; const t = () => T[lang === 'ru' ? 'ru' : 'en'];
    const css = document.createElement('style');
    css.textContent = `.nzn-bar{position:fixed;left:12px;top:58px;z-index:6;display:flex;gap:6px}.nzn-bar button{min-height:38px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(35,22,15,.88);color:#f3ece4;font:600 13px system-ui,sans-serif;cursor:pointer}
.nzn-bar button[aria-pressed=true]{background:#d9534f;border-color:#d9534f}.nzn-pin{position:fixed;z-index:5;transform:translate(-50%,-100%);background:#d9534f;color:#fff;font:700 12px system-ui,sans-serif;min-width:22px;height:22px;border-radius:11px 11px 11px 2px;display:grid;place-items:center;padding:0 6px;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.4)}
.nzn-pin.done{background:#5b8a5b}.nzn-dlg{position:fixed;inset:0;z-index:42;background:rgba(15,10,7,.5);display:grid;place-items:center;padding:16px;font:14px/1.45 system-ui,sans-serif;color:#f3ece4}.nzn-box{background:#24170f;border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:16px;width:min(420px,100%);max-height:90vh;overflow:auto}
.nzn-box textarea{width:100%;min-height:90px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:#1a110b;color:#f3ece4;font:inherit;padding:8px;box-sizing:border-box}.nzn-box .r{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.nzn-box button{min-height:38px;padding:0 14px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:#3a281c;color:#f3ece4;font:inherit;cursor:pointer}
.nzn-box button.pri{background:#c9a35a;border-color:#c9a35a;color:#241711;font-weight:600}.nzn-it{border-top:1px solid rgba(255,255,255,.1);padding:8px 0}.nzn-it b{color:#d9534f}.nzn-it.done{opacity:.6}.nzn-hint{position:fixed;left:50%;top:60px;transform:translateX(-50%);z-index:6;background:#d9534f;color:#fff;border-radius:999px;padding:8px 16px;font:600 13px system-ui,sans-serif}`;
    document.head.appendChild(css);
    const bar = document.createElement('div'); bar.className = 'nzn-bar'; document.body.appendChild(bar);
    let notes = [], adding = false, pins = [], hint = null;
    const paint = () => { bar.innerHTML = `<button data-n="add" aria-pressed="${adding}">📍 ${t().btn}</button><button data-n="list">${t().list} (${notes.filter(n => !n.done).length})</button>`; };
    const dlg = html => { const d = document.createElement('div'); d.className = 'nzn-dlg'; d.innerHTML = `<div class="nzn-box">${html}</div>`; document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.remove(); }); return d; };
    const viewNow = () => ({ cam: camera.position.toArray(), tgt: controls ? controls.target.toArray() : null });
    const goView = v => { if (!v) return; camera.position.fromArray(v.cam); if (controls && v.tgt) { controls.target.fromArray(v.tgt); controls.update(); } if (o.onView) o.onView(); };
    async function load() { try { notes = await rpc('notes_list', { p_key: key, p_page: page }) || []; } catch (e) { notes = []; } draw(); }
    function draw() { pins.forEach(p => p.el.remove()); pins = notes.map((n, i) => { const el = document.createElement('div'); el.className = 'nzn-pin' + (n.done ? ' done' : ''); el.textContent = i + 1; el.onclick = () => openNote(n, i); document.body.appendChild(el); return { el, v: new THREE.Vector3(n.pos.x, n.pos.y, n.pos.z) }; }); paint(); }
    function place() { const r = dom.getBoundingClientRect(), v = new THREE.Vector3();
      for (const p of pins) { v.copy(p.v).project(camera); const vis = v.z < 1 && v.x > -1.05 && v.x < 1.05 && v.y > -1.05 && v.y < 1.05; p.el.style.display = vis ? '' : 'none'; if (vis) { p.el.style.left = (r.left + (v.x + 1) / 2 * r.width) + 'px'; p.el.style.top = (r.top + (1 - v.y) / 2 * r.height) + 'px'; } }
      requestAnimationFrame(place); }
    requestAnimationFrame(place);
    function openNote(n, i) { const L = t(); const d = dlg(`<b>${i + 1}.</b> <span style="opacity:.7;font-size:12px">${new Date(n.at).toLocaleString()}</span><textarea>${esc(n.body)}</textarea>${n.view && n.view.image ? `<img src="${n.view.image}" style="width:100%;border-radius:8px;margin-top:8px">` : ''}<div class="r"><button class="pri" data-a="save">${L.save}</button><button data-a="done">${n.done ? L.undone : L.done}</button><button data-a="go">${L.go}</button><button data-a="del">${L.del}</button><button data-a="x">${L.close}</button></div>`);
      d.onclick = async e => { const a = e.target.dataset && e.target.dataset.a; if (!a) return; if (a === 'x') return d.remove(); if (a === 'go') { goView(n.view); return d.remove(); }
        try { await rpc('notes_save', { p_key: key, p_page: page, p_id: n.id, p_pos: null, p_view: null, p_body: d.querySelector('textarea').value.trim() || n.body, p_done: a === 'done' ? !n.done : n.done, p_delete: a === 'del' }); d.remove(); load(); } catch (x) { alert(L.fail); } }; }
    function list() { const L = t(); const d = dlg(`<h3 style="margin:0 0 6px">${L.list}</h3>${notes.length ? notes.map((n, i) => `<div class="nzn-it${n.done ? ' done' : ''}"><b>${i + 1}.</b> ${esc(n.body)}${n.view && n.view.image ? ' 🖼' : ''} <button data-i="${i}" style="min-height:28px;padding:0 10px;margin-left:6px">${L.go}</button></div>`).join('') : `<p>${L.none}</p>`}<div class="r"><button data-a="x">${L.close}</button></div>`);
      d.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { goView(notes[+b.dataset.i].view); d.remove(); openNote(notes[+b.dataset.i], +b.dataset.i); } else d.remove(); }; }
    bar.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n === 'list') return list(); adding = !adding; paint();
      if (hint) { hint.remove(); hint = null; } if (adding) { hint = document.createElement('div'); hint.className = 'nzn-hint'; hint.textContent = t().hint; document.body.appendChild(hint); } };
    let down = null; dom.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
    dom.addEventListener('pointerup', e => { if (!adding || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
      const r = dom.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
      const shown = ob => { for (let x = ob; x; x = x.parent) if (!x.visible) return false; return true; };
      const hit = ray.intersectObjects(scene.children, true).find(h => h.object.isMesh && shown(h.object) && !(h.object.material && h.object.material.transparent && h.object.material.opacity < .3)); if (!hit) return;
      adding = false; paint(); if (hint) { hint.remove(); hint = null; } const L = t(), p = hit.point;
      let pic = null; const d = dlg(`<textarea placeholder="${L.ph}"></textarea><label style="display:block;margin-top:8px;font-size:12.5px;opacity:.85">${L.pic}<input type="file" accept="image/*" style="display:block;margin-top:4px"></label><img hidden style="width:100%;border-radius:8px;margin-top:8px"><div class="r"><button class="pri" data-a="save">${L.save}</button><button data-a="x">${L.cancel}</button></div>`); d.querySelector('textarea').focus();
      const setPic = async f => { if (!f) return; pic = await shrink(f); const im = d.querySelector('img'); if (pic) { im.src = pic; im.hidden = false; } };
      d.querySelector('input').onchange = e2 => setPic(e2.target.files[0]);
      d.addEventListener('paste', e2 => { const it = [...(e2.clipboardData || {}).items || []].find(x => x.type.startsWith('image/')); if (it) { e2.preventDefault(); setPic(it.getAsFile()); } });
      d.onclick = async ev => { const a = ev.target.dataset && ev.target.dataset.a; if (!a) return; if (a === 'x') return d.remove(); const body = d.querySelector('textarea').value.trim() || (pic ? '🖼' : ''); if (!body) return;
        try { await rpc('notes_save', { p_key: key, p_page: page, p_id: null, p_pos: { x: +p.x.toFixed(3), y: +p.y.toFixed(3), z: +p.z.toFixed(3) }, p_view: { ...viewNow(), image: pic }, p_body: body }); d.remove(); load(); } catch (x) { alert(L.fail); } }; });
    load(); return { setLang: l => { lang = l; paint(); } };
  }
  window.nezerNotes = { init };
})();
