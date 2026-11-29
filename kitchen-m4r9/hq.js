// High quality photo render: the page sends a snapshot + design code to a queue (Supabase),
// NEZER's render computer turns it into a photo and the result comes back here.
(function () {
  const API = 'https://lbamryztsbmmprhcfsdg.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_BxrxaE95_p7IXEEfwZmYhA_G9mDDQ_H';
  const rpc = (fn, body) => fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.message) || ('HTTP ' + r.status)); return j; });
  try { const q = new URLSearchParams(location.search), ok = q.get('ok'); if (ok) { localStorage.setItem('nezerOwnerKey', ok); localStorage.setItem('closetOwner', '1'); q.delete('ok'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } } catch (e) {}
  const ownerKey = () => { try { return localStorage.getItem('nezerOwnerKey') || null; } catch (e) { return null; } };
  const T = {
    en: { title: 'High quality photo', ask: 'We turn your design into realistic photos from several angles. It takes a few minutes, and you can keep working meanwhile.', left: (u, m) => `Photos used: ${u} of ${m}.`, owner: 'Owner device: no limit.',
      send: 'Make the photo', cancel: 'Cancel', close: 'Close', sending: 'Sending…', queued: n => n > 0 ? `In line, ${n} ahead of you…` : 'In line, starting soon…', working: 'Making the photo, about 1–3 minutes…',
      done: 'Your photo is ready.', failed: 'The photo did not work this time. Please try again or contact NEZER.', limit: m => `This link has used all ${m} photo renders. Contact NEZER to get more.`,
      busy: 'Too many photos in line right now. Please try again in a few minutes.', err: 'Could not send. Check the internet connection and try again.', dl: 'Download', note: 'AI photo from your design: small details can differ from the 3D model.', toast: 'Your HQ photo is ready', open: 'Open', left2: (m, s, at) => `About ${m}:${String(s).padStart(2, '0')} left · ready around ${at}`, almost: 'Almost ready…', count: (d, n) => `${d} of ${n} photos ready`, views: n => `${n} photos from different angles, one after another.`, stuck: 'Waiting for the render computer to pick it up…' },
    ru: { title: 'Фото высокого качества', ask: 'Превратим ваш дизайн в реалистичные фото с нескольких ракурсов. Это займёт несколько минут, можно продолжать работать.', left: (u, m) => `Использовано фото: ${u} из ${m}.`, owner: 'Ваше устройство: без лимита.',
      send: 'Сделать фото', cancel: 'Отмена', close: 'Закрыть', sending: 'Отправляю…', queued: n => n > 0 ? `В очереди, перед вами ${n}…` : 'В очереди, скоро начнём…', working: 'Делаю фото, примерно 1–3 минуты…',
      done: 'Фото готово.', failed: 'Фото не получилось. Попробуйте ещё раз или напишите NEZER.', limit: m => `По этой ссылке использованы все ${m} фото. Напишите NEZER, чтобы добавить.`,
      busy: 'Сейчас слишком много фото в очереди. Попробуйте через несколько минут.', err: 'Не удалось отправить. Проверьте интернет и попробуйте ещё раз.', dl: 'Скачать', note: 'Фото сделано ИИ по вашему дизайну: мелкие детали могут отличаться от 3D.', toast: 'HQ фото готово', open: 'Открыть', left2: (m, s, at) => `Осталось примерно ${m}:${String(s).padStart(2, '0')} · готово около ${at}`, almost: 'Почти готово…', count: (d, n) => `Готово ${d} из ${n}`, views: n => `${n} фото с разных ракурсов, по очереди.`, stuck: 'Ждём, когда компьютер для рендера возьмёт фото…' } };
  const css = document.createElement('style');
  css.textContent = `#hqov{position:fixed;inset:0;background:rgba(15,10,7,.6);display:grid;place-items:center;z-index:40;padding:16px;font:14px/1.45 system-ui,-apple-system,sans-serif;color:#f3ece4}
#hqov[hidden]{display:none}#hqov .hb{background:#24170f;border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:18px;width:min(420px,100%);max-height:100%;overflow:auto}
#hqov .hb.wide{width:min(1100px,100%)}#hqov h3{margin:0 0 8px;font-size:17px}#hqov p{margin:6px 0;color:#d9cfc4}#hqov img{width:100%;max-height:72vh;object-fit:contain;background:#000;border-radius:8px;display:block;margin:6px 0}
#hqov .hr{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#hqov button{min-height:40px;padding:0 16px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:#3a281c;color:#f3ece4;font:inherit;cursor:pointer}
#hqov button.pri{background:#c9a35a;border-color:#c9a35a;color:#241711;font-weight:600}#hqov .sp{display:inline-block;width:14px;height:14px;border:2px solid #c9a35a;border-right-color:transparent;border-radius:50%;animation:hqs 1s linear infinite;vertical-align:-2px;margin-right:8px}
#hqov .bar{height:10px;border-radius:5px;background:rgba(255,255,255,.12);overflow:hidden;margin:10px 0 4px}#hqov .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c9a35a,#e7c98a);border-radius:5px;transition:width 1s linear}#hqov .eta{font-size:13px;color:#e7c98a;margin:2px 0 6px}
@keyframes hqs{to{transform:rotate(360deg)}}#hqtoast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:41;background:#c9a35a;color:#241711;border-radius:999px;padding:10px 18px;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}`;
  document.head.appendChild(css);
  const ov = document.createElement('div'); ov.id = 'hqov'; ov.hidden = true; document.body.appendChild(ov);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const jobsKey = 'nezerHQjobs';
  const jobs = () => { try { return JSON.parse(localStorage.getItem(jobsKey) || '[]'); } catch (e) { return []; } };
  const saveJobs = L => { try { localStorage.setItem(jobsKey, JSON.stringify(L.slice(-20))); } catch (e) {} };
  function shrink(url, max = 1600, q = .86) { return new Promise(res => { const im = new Image(); im.onload = () => { const s = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); }; im.onerror = () => res(url); im.src = url; }); }
  let cfg = { lang: 'en' }; const t = () => T[cfg.lang === 'ru' ? 'ru' : 'en'];
  const show = (html, wide) => { ov.innerHTML = `<div class="hb${wide ? ' wide' : ''}">${html}</div>`; ov.hidden = false; };
  ov.addEventListener('click', e => { const b = e.target.closest('button'); if (e.target === ov || (b && b.dataset.hq === 'close')) { ov.hidden = true; ov.innerHTML = ''; } });
  // a job = one click; it can hold several photos (views) rendered one after another
  const idsOf = j => j.ids || [j.id];
  function showDone(res, id) { const L = t(), list = Array.isArray(res) ? res : [{ url: res }], many = list.length > 1;
    show(`<h3>${L.done}</h3>${many ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px">` : ''}${list.map((r, i) => `<div>${r.label && many ? `<p style="margin:2px 0;font-size:12.5px">${esc(r.label)}</p>` : ''}<img src="${r.url}" alt="" data-i="${i}" style="${many ? 'max-height:40vh;cursor:zoom-in' : ''}"></div>`).join('')}${many ? '</div>' : ''}<p style="font-size:12.5px">${L.note}</p><div class="hr"><button class="pri" data-hq="dl">${L.dl}${many ? ` (${list.length})` : ''}</button><button data-hq="close">${L.close}</button></div>`, true);
    ov.querySelectorAll('img[data-i]').forEach(im => { im.style.cursor = 'zoom-in'; im.onclick = () => window.nezerLightbox && nezerLightbox(list, +im.dataset.i); });
    ov.querySelector('[data-hq="dl"]').onclick = () => list.forEach((r, i) => setTimeout(() => { const a = document.createElement('a'); a.href = r.url; a.download = `nezer-photo-${String(id).slice(0, 8)}${many ? '-' + (i + 1) : ''}.jpg`; document.body.appendChild(a); a.click(); a.remove(); }, i * 400)); }
  const watching = new Set(), info = {};
  // progress bar + countdown: estimate from server timing (avg of recent renders, queue position)
  function eta1(i) { const run = Math.max(i.avg || 60, 20), since = (Date.now() - i.at) / 1000;
    const rem = i.status === 'working' ? run - i.elapsed - since : (i.ahead + 1) * run + 10 - since;
    return { rem: Math.max(0, rem), stuck: i.status === 'queued' && i.elapsed + since > (i.ahead + 1) * run + 90 }; }
  function eta(job) { const I = info[job]; if (!I) return null; const live = Object.values(I.s); if (!live.length) return null;
    const es = live.map(eta1), rem = Math.max(...es.map(e => e.rem)), sp = (Date.now() - I.t0) / 1000;
    return { rem, frac: Math.min(.97, sp / (sp + Math.max(rem, 3))), stuck: es.every(e => e.stuck), done: I.done, n: I.n }; }
  setInterval(() => { const id = ov.dataset.job; if (ov.hidden || !id) return; const bar = ov.querySelector('.bar i'), el = ov.querySelector('.eta'), e = eta(id); if (!bar || !el || !e) return; const L = t();
    bar.style.width = (e.frac * 100).toFixed(1) + '%'; const cnt = e.n > 1 ? L.count(e.done, e.n) + ' · ' : '';
    if (e.stuck) el.textContent = cnt + L.stuck; else if (e.rem < 4) el.textContent = cnt + L.almost; else { const r = Math.ceil(e.rem), at = new Date(Date.now() + r * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); el.textContent = cnt + L.left2(Math.floor(r / 60), r % 60, at); } }, 1000);
  async function watch(job, visible) {
    if (watching.has(job.id)) return; watching.add(job.id);
    const ids = idsOf(job), labels = job.labels || [], res = {}, bad = new Set();
    info[job.id] = info[job.id] || { s: {}, t0: job.t, n: ids.length, done: 0 };
    for (let i = 0; i < 400; i++) {
      for (const id of ids) { if (res[id] || bad.has(id)) continue;
        let s = null; try { s = await rpc('render_status', { p_id: id }); } catch (e) {} if (!s) continue;
        if (s.status === 'done' && s.result) { res[id] = s.result; delete info[job.id].s[id]; if (cfg.onDone) try { await cfg.onDone(s.result, job); } catch (e) {} }
        else if (s.status === 'failed' || !s.status) { bad.add(id); delete info[job.id].s[id]; }
        else info[job.id].s[id] = { status: s.status, ahead: s.ahead || 0, avg: s.avg, elapsed: s.elapsed || 0, at: Date.now() }; }
      info[job.id].done = Object.keys(res).length;
      const L = t(), open = visible && !ov.hidden && ov.dataset.job === job.id, left = ids.filter(x => !res[x] && !bad.has(x));
      if (!left.length) { saveJobs(jobs().filter(x => x.id !== job.id)); watching.delete(job.id);
        const out = ids.map((x, k) => res[x] && { url: res[x], label: labels[k] }).filter(Boolean);
        if (!out.length) { if (open) show(`<h3>${L.title}</h3><p>${L.failed}</p><div class="hr"><button data-hq="close">${L.close}</button></div>`); return; }
        if (open) showDone(out, job.id); else toast(out, job.id); return; }
      const st = ov.querySelector('.st'), w = Object.values(info[job.id].s).some(x => x.status === 'working');
      if (open && st) st.innerHTML = `<span class="sp"></span>${w ? L.working : L.queued(Math.min(...Object.values(info[job.id].s).map(x => x.ahead)))}`;
      await new Promise(r => setTimeout(r, 6000));
    }
    watching.delete(job.id);
  }
  function toast(res, id) { const L = t(); let el = document.getElementById('hqtoast'); if (el) el.remove(); el = document.createElement('div'); el.id = 'hqtoast'; el.textContent = `${L.toast} · ${L.open}`; document.body.appendChild(el); el.onclick = () => { el.remove(); showDone(res, id); }; }
  async function start(o) {
    cfg = { ...cfg, ...o }; const L = t(); show(`<h3>${L.title}</h3><p><span class="sp"></span>…</p>`);
    let q = null; try { q = await rpc('render_quota', { p_page: o.page }); } catch (e) {}
    const own = !!ownerKey(), lim = q && !own && q.used >= q.max;
    show(`<h3>${L.title}</h3><p>${L.ask}</p><p>${own ? L.owner : q ? L.left(q.used, q.max) : ''}</p>${lim ? `<p><b>${L.limit(q.max)}</b></p>` : ''}<div class="hr">${lim ? '' : `<button class="pri" data-hq="go">${L.send}</button>`}<button data-hq="close">${L.cancel}</button></div>`);
    const go = ov.querySelector('[data-hq="go"]'); if (!go) return;
    go.onclick = async () => {
      show(`<h3>${L.title}</h3><p class="st"><span class="sp"></span>${L.sending}</p>`);
      try {
        let vid = ''; try { vid = localStorage.getItem('closetVisitor') || ''; } catch (e) {}
        const base = { p_page: o.page, p_visitor: vid, p_code: o.getCode(), p_materials: o.getMaterials ? o.getMaterials() : '', p_owner_key: ownerKey() };
        let r, labels = [];
        if (o.getSnapshots) { const shots = await o.getSnapshots(); labels = shots.map(x => x.label || '');
          const imgs = []; for (const x of shots) imgs.push({ label: x.label || '', img: await shrink(x.url) });
          r = await rpc('request_render_set', { ...base, p_snapshots: imgs }); if (r && r.ids) r.id = r.ids[0]; }
        else r = await rpc('request_render', { ...base, p_snapshot: await shrink(await o.getSnapshot()) });
        if (r && r.error) { show(`<h3>${L.title}</h3><p>${r.error === 'limit' ? L.limit(r.max) : L.busy}</p><div class="hr"><button data-hq="close">${L.close}</button></div>`); return; }
        const job = { id: r.id, ids: r.ids || [r.id], labels, page: o.page, t: Date.now(), meta: o.meta || null }; saveJobs([...jobs(), job]);
        show(`<h3>${L.title}</h3><p class="st"><span class="sp"></span>${L.queued(0)}</p>${job.ids.length > 1 ? `<p style="font-size:12.5px">${L.views(job.ids.length)}</p>` : ''}<div class="bar"><i></i></div><p class="eta"></p><p style="font-size:12.5px">${own ? L.owner : L.left(r.used, r.max)}</p><div class="hr"><button data-hq="close">${L.close}</button></div>`);
        ov.dataset.job = r.id; watch(job, true);
      } catch (e) { show(`<h3>${L.title}</h3><p>${L.err}</p><p style="font-size:12px;opacity:.7">${esc(e.message || e)}</p><div class="hr"><button data-hq="close">${L.close}</button></div>`); }
    };
  }
  // pick up photos that finished while the page was closed
  function resume(o) { cfg = { ...cfg, ...o }; for (const j of jobs()) if (j.page === o.page && Date.now() - j.t < 2 * 864e5) watch(j, false); }
  window.nezerHQ = { start, resume, setLang: l => { cfg.lang = l; } };
})();
