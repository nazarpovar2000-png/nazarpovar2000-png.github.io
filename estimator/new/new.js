// Estimator by Nezer: Nazar's phone page for a new project.
// Uploads photos to the private bucket estimator-uploads/jobs/<id>/ and inserts one
// estimator_jobs row (anon may only insert). Studio on the Mac pulls it into a project.
(() => {
  const CFG = Object.assign({ supabaseUrl: '', anonKey: '', bucket: 'estimator-uploads' }, window.ESTIMATOR_CONFIG || {});
  const f = document.getElementById('f');
  const thumbs = document.getElementById('thumbs');
  const files = [];
  const MAX = 50 * 1024 * 1024;

  function render() {
    thumbs.innerHTML = '';
    files.forEach((file, i) => {
      const d = document.createElement('div');
      if (file.type.startsWith('image/')) {
        const img = document.createElement('img'); img.src = URL.createObjectURL(file); img.alt = ''; d.append(img);
      } else d.textContent = file.name;
      const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Убрать');
      x.onclick = () => { files.splice(i, 1); render(); };
      d.append(x); thumbs.append(d);
    });
    const n = files.length;
    document.getElementById('count').textContent = n ? `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'файл' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? 'файла' : 'файлов'}` : 'Фото пока нет';
  }
  function add(list) {
    for (const file of list) {
      if (file.size > MAX) { alert(`${file.name}: больше 50 МБ, пропускаю`); continue; }
      if (!files.some((x) => x.name === file.name && x.size === file.size)) files.push(file);
    }
    render();
  }
  for (const id of ['cam', 'lib']) {
    const inp = document.getElementById(id);
    inp.onchange = () => { add(inp.files); inp.value = ''; };
  }

  const safe = (s) => s.replace(/[^\w.\-]+/g, '_').slice(-120);
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16); }));
  const res = document.getElementById('res');
  const show = (cls, text) => { res.hidden = false; res.className = 'res ' + cls; res.textContent = text; };

  f.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(f);
    const links = String(fd.get('links') || '').split(/\s+/).filter((s) => /^https?:\/\//.test(s)).slice(0, 10);
    if (!files.length && !links.length) return show('bad', 'Добавь хотя бы одно фото или ссылку Polycam.');
    if (!CFG.supabaseUrl || !CFG.anonKey) return show('bad', 'Страница не подключена к базе.');
    const btn = document.getElementById('send'); btn.disabled = true;
    const bar = document.getElementById('bar'); bar.hidden = false; const fill = bar.firstElementChild;
    const id = uuid();
    const used = new Set();
    const uploads = files.map((file, i) => {
      let name = safe(file.name || `photo_${i + 1}.jpg`);
      if (used.has(name)) name = `${i + 1}_${name}`; used.add(name);
      return { path: `jobs/${id}/${name}`, kind: /\.(glb|usdz|zip|obj)$/i.test(name) ? 'scan' : 'photo', name: file.name, bytes: file.size };
    });
    const h = { apikey: CFG.anonKey, Authorization: `Bearer ${CFG.anonKey}` };
    try {
      let done = 0; const total = files.reduce((s, x) => s + x.size, 0) || 1;
      for (const [i, file] of files.entries()) {
        btn.firstElementChild.textContent = `Загружаю ${i + 1} из ${files.length}…`;
        const r = await fetch(`${CFG.supabaseUrl}/storage/v1/object/${CFG.bucket}/${uploads[i].path}`,
          { method: 'POST', headers: { ...h, 'Content-Type': file.type || 'application/octet-stream' }, body: file });
        if (!r.ok) throw new Error(`фото ${i + 1}: ${r.status}`);
        done += file.size; fill.style.width = Math.round((done / total) * 100) + '%';
      }
      btn.firstElementChild.textContent = 'Создаю проект…';
      const room = fd.get('room');
      const r = await fetch(`${CFG.supabaseUrl}/rest/v1/estimator_jobs`, {
        method: 'POST', headers: { ...h, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({
          id, lang: 'ru',
          contact: { name: String(fd.get('name')).trim(), phone: String(fd.get('phone') || '').trim(), source: 'nazar' },
          rooms: [{ type: room, links, notes: String(fd.get('notes') || '').trim().slice(0, 2000) }],
          uploads,
        }),
      });
      if (!r.ok) throw new Error('проект: ' + r.status);
      fill.style.width = '100%';
      show('good', '✓ Отправлено. Мак заберёт фото в течение минуты и начнёт собирать модель. Код проекта придёт в ntfy.');
      files.length = 0; render(); f.reset();
    } catch (err) {
      show('bad', 'Не получилось: ' + err.message + '. Проверь интернет и нажми ещё раз.');
    } finally {
      btn.disabled = false; btn.firstElementChild.textContent = 'Отправить на Мак';
    }
  };
})();
