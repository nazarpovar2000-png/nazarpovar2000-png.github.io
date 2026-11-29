// "Popular" samples: shown first with a gold frame, everything else under "More samples".
// The owner (device opened once with ?ok=...) marks samples with the star in the corner.
(function () {
  const API = 'https://lbamryztsbmmprhcfsdg.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_BxrxaE95_p7IXEEfwZmYhA_G9mDDQ_H';
  const rpc = (fn, body) => fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.message) || ('HTTP ' + r.status)); return j; });
  const T = { en: { pop: 'Popular', more: n => `More samples (${n}) ▾`, less: 'Hide more samples ▴', star: 'Mark as popular', fail: 'Could not save, check the internet.' },
    ru: { pop: 'Популярное', more: n => `Ещё образцы (${n}) ▾`, less: 'Скрыть остальные ▴', star: 'Отметить как популярное', fail: 'Не удалось сохранить, проверьте интернет.' } };
  const css = document.createElement('style');
  css.textContent = `.nzp-pop{box-shadow:inset 0 0 0 2px #d4af37 !important}.nzp-star{position:absolute;top:3px;right:4px;font-size:15px;line-height:1;color:#d4af37;opacity:.55;cursor:pointer;z-index:2;padding:2px}.nzp-pop .nzp-star{opacity:1}
.nzp-has{position:relative}.nzp-h{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#d4af37;margin:6px 0 6px}.nzp-more{width:100%;margin:8px 0 4px;min-height:36px;border-radius:10px;border:1px dashed rgba(212,175,55,.6);background:transparent;color:#d4af37;font:600 13px system-ui,sans-serif;cursor:pointer}`;
  document.head.appendChild(css);
  let page = '', lang = 'en', set = new Set(), key = null; const open = {};
  try { key = localStorage.getItem('nezerOwnerKey'); } catch (e) {}
  const t = () => T[lang === 'ru' ? 'ru' : 'en'];
  // a sample button is identified by data-k + data-id (bath) or by its first data-* attribute (kitchen)
  function ident(b) { const d = b.dataset; if (d.k && d.id) return [d.k, d.id]; const e = Object.entries(d).find(([k]) => !k.startsWith('nz')); return e && !SKIP.includes(e[0]) ? e : null; }
  const SKIP = ['fgrp', 'zone', 'rpaint', 'tab', 't', 'v', 'lang', 'act', 'nav', 'rview'];
  async function load(p, l) { page = p; lang = l || lang; try { set = new Set(await rpc('popular_list', { p_page: page }) || []); } catch (e) { set = new Set(); } }
  let wired = new WeakSet();
  function decorate(root, rerender) {
    if (!wired.has(root)) { wired.add(root);
      root.addEventListener('click', async e => { const s = e.target.closest('.nzp-star'); if (s) { e.stopImmediatePropagation(); e.preventDefault(); const b = s.closest('button'), id = ident(b); if (!id) return; const k = id.join('|'), on = !set.has(k);
          try { await rpc('popular_set', { p_key: key, p_page: page, p_k: id[0], p_item: id[1], p_on: on }); on ? set.add(k) : set.delete(k); rerender(); } catch (x) { alert(t().fail); } return; }
        const m = e.target.closest('.nzp-more'); if (m) { e.stopImmediatePropagation(); open[m.dataset.g] = !open[m.dataset.g]; rerender(); } }, true); }
    for (const box of root.querySelectorAll('.sw, .list')) {
      if (box.dataset.nzp) continue; const btns = [...box.children].filter(b => b.tagName === 'BUTTON' && ident(b)); if (btns.length < 4) continue;
      const g = ident(btns[0])[0] + ':' + btns.length; box.dataset.nzp = '1';
      for (const b of btns) { const on = set.has(ident(b).join('|')); b.classList.toggle('nzp-pop', on); if (key) { b.classList.add('nzp-has'); b.insertAdjacentHTML('beforeend', `<span class="nzp-star" title="${t().star}">${on ? '★' : '☆'}</span>`); } }
      const pops = btns.filter(b => set.has(ident(b).join('|'))); if (!pops.length || pops.length === btns.length) continue;
      const top = box.cloneNode(false); top.dataset.nzp = '1'; pops.forEach(b => top.appendChild(b.cloneNode(true)));
      const h = document.createElement('div'); h.className = 'nzp-h'; h.textContent = '★ ' + t().pop;
      const more = document.createElement('button'); more.className = 'nzp-more'; more.dataset.g = g; more.textContent = open[g] ? t().less : t().more(btns.length);
      box.before(h, top, more); box.hidden = !open[g];
    }
  }
  window.nezerPop = { load, decorate, setLang: l => { lang = l; } };
})();
