// Estimator by Nezer: intake page.
// With no Supabase config it runs as a local preview (nothing leaves the browser).
(() => {
  const CONFIG = Object.assign({ supabaseUrl: '', anonKey: '', bucket: 'estimator-uploads' }, window.ESTIMATOR_CONFIG || {});
  const LIVE = Boolean(CONFIG.supabaseUrl && CONFIG.anonKey);

  const T = {
    en: {},
    ru: {
      brandSub: 'NEZER Repair &amp; Remodeling · Эверетт, WA',
      heroTitle: 'Увидьте новую комнату до начала работ',
      heroText: 'Пришлите фото или 3D-скан. Мы построим 3D-модель вашей комнаты, вы попробуете цвета и планировки, а Назар пришлёт проверенную смету.',
      s1Title: 'Что будем делать?', kitchen: 'Кухня', kitchenSub: 'Шкафы, покраска, столешницы, пол',
      closet: 'Гардероб', bath: 'Ванная', other: 'Другие комнаты', soon: 'Скоро',
      s2Title: 'Фото или 3D-скан',
      s2Hint: 'Встаньте в каждый угол и сфотографируйте каждую стену, плюс крупно дверцы шкафов. Скан Polycam (экспорт GLB) даёт точные размеры.',
      dropTitle: 'Перетащите сюда фото или скан .glb', dropSub: 'или нажмите, чтобы выбрать · JPG, PNG, HEIC, GLB · до 50 МБ',
      filesErr: 'Добавьте минимум 3 фото или 1 скан.',
      s3Title: 'Что хотите изменить?', s3Hint: 'Выберите одно или несколько. В 3D-конфигураторе можно передумать.',
      scPaint: 'Только покраска', scPaintSub: 'Оставляем шкафы, перекрашиваем фасады в новый цвет',
      scSurf: 'Поверхности', scSurfSub: 'Столешницы, фартук, пол, покраска стен',
      scCons: 'Конструктор', scConsSub: 'Переставить любой шкаф или остров, новые фасады',
      scFull: 'Полный ремонт', scFullSub: 'Демонтаж и новая кухня: шкафы, поверхности, техника, свет',
      scopeErr: 'Выберите хотя бы один вариант.',
      s4Title: 'О вашей кухне', size: 'Размер кухни',
      sizeS: 'Маленькая<small>до 11 м²</small>', sizeM: 'Средняя<small>11–19 м²</small>', sizeL: 'Большая<small>больше 19 м²</small>',
      fronts: 'Дверцы и фасады ящиков (примерно)', frontsHint: 'Не уверены? Оставьте пустым, посчитаем по фото.',
      inside: 'Шкафы, которые красить внутри', fridge: 'Есть встроенный шкаф под холодильник', island: 'Есть остров',
      notes: 'Что-то ещё? (необязательно)', notesPh: 'Цвета, которые нравятся, сроки, бюджет...',
      s5Title: 'Куда прислать смету?', name: 'Имя', phone: 'Телефон', email: 'Email', zip: 'Почтовый индекс (ZIP)',
      contactErr: 'Укажите имя, телефон и ZIP.',
      howTitle: 'Что дальше',
      how1: 'Мы строим 3D-модель вашей комнаты, обычно за 1–2 дня.',
      how2: 'Вы получаете личную ссылку, где можно примерить цвета, фасады, столешницы и планировку.',
      how3: 'Назар сам проверяет каждую смету. Цену вы увидите после его подтверждения.',
      send: 'Отправить запрос', fine: 'Бесплатно и без обязательств. Контакты используем только для этой сметы.',
      doneTitle: 'Запрос отправлен', doneText: 'Спасибо! Фото получены. Назар напишет вам, когда 3D-кухня будет готова.',
      ref: 'Номер запроса', sending: 'Отправляем…',
    },
  };
  // Capture English from the page so EN text lives in one place.
  document.querySelectorAll('[data-i18n]').forEach((el) => { T.en[el.dataset.i18n] = el.innerHTML; });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { T.en[el.dataset.i18nPh] = el.placeholder; });
  T.en.sending = 'Sending…';

  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('nz_lang') || 'en';
  const t = (k) => (T[lang] && T[lang][k]) || T.en[k] || k;
  function setLang(l) {
    lang = T[l] ? l : 'en';
    localStorage.setItem('nz_lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  }
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // ---- files ----
  const MAX_BYTES = 50 * 1024 * 1024;
  const files = [];
  const isScan = (f) => /\.(glb|gltf|zip)$/i.test(f.name);
  const drop = document.getElementById('drop');
  const input = document.getElementById('files');
  const thumbs = document.getElementById('thumbs');

  function addFiles(list) {
    for (const f of list) {
      if (f.size > MAX_BYTES) { alert((lang === 'ru' ? 'Файл больше 50 МБ: ' : 'File is over 50 MB: ') + f.name); continue; }
      if (files.some((x) => x.name === f.name && x.size === f.size)) continue;
      files.push(f);
    }
    renderThumbs(); update();
  }
  function renderThumbs() {
    thumbs.innerHTML = '';
    files.forEach((f, i) => {
      const li = document.createElement('li');
      if (isScan(f)) { li.className = 'scan'; li.textContent = '3D · ' + f.name; }
      else if (f.type.startsWith('image/')) {
        const img = document.createElement('img'); img.alt = f.name; img.src = URL.createObjectURL(f); li.appendChild(img);
      } else li.textContent = f.name;
      const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove');
      x.onclick = () => { files.splice(i, 1); renderThumbs(); update(); };
      li.appendChild(x); thumbs.appendChild(li);
    });
  }
  input.addEventListener('change', () => { addFiles(input.files); input.value = ''; });
  ['dragenter', 'dragover'].forEach((e) => drop.addEventListener(e, (ev) => { ev.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((e) => drop.addEventListener(e, (ev) => { ev.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (ev) => addFiles(ev.dataTransfer.files));

  // ---- progress + validation ----
  const form = document.getElementById('intake');
  const stepper = document.getElementById('stepper');
  stepper.innerHTML = '<li></li>'.repeat(5);
  const filesOk = () => files.some(isScan) || files.filter((f) => !isScan(f)).length >= 3;
  const scopeOk = () => form.querySelectorAll('[name=sections]:checked').length > 0;
  const contactOk = () => ['name', 'phone', 'zip'].every((n) => form.elements[n].value.trim());
  function update() {
    const done = [true, filesOk(), scopeOk(), true, contactOk()];
    [...stepper.children].forEach((li, i) => li.classList.toggle('on', done[i]));
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);

  const num = (n) => { const v = parseInt(form.elements[n].value, 10); return Number.isFinite(v) && v >= 0 ? v : null; };
  function buildJob(id) {
    const fd = new FormData(form);
    return {
      id,
      lang,
      contact: { name: fd.get('name').trim(), phone: fd.get('phone').trim(), email: (fd.get('email') || '').trim(), zip: fd.get('zip').trim() },
      rooms: [{
        type: fd.get('room'),
        size: fd.get('size'),
        sections: fd.getAll('sections'),
        cabinets: { door_fronts: num('door_fronts'), inside_painted: num('inside_painted') ?? 0, fridge_cabinet: fd.has('fridge_cabinet') },
        island: fd.has('island'),
        notes: (fd.get('notes') || '').trim().slice(0, 2000),
      }],
      uploads: files.map((f) => ({ path: `jobs/${id}/${safe(f.name)}`, kind: isScan(f) ? 'scan' : 'photo', name: f.name, bytes: f.size })),
    };
  }
  const safe = (s) => s.replace(/[^\w.\-]+/g, '_').slice(-120);
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16); }));

  async function sendLive(job) {
    const h = { apikey: CONFIG.anonKey, Authorization: `Bearer ${CONFIG.anonKey}` };
    for (const [i, f] of files.entries()) {
      const r = await fetch(`${CONFIG.supabaseUrl}/storage/v1/object/${CONFIG.bucket}/${job.uploads[i].path}`,
        { method: 'POST', headers: { ...h, 'Content-Type': f.type || 'application/octet-stream' }, body: f });
      if (!r.ok) throw new Error('upload ' + r.status);
    }
    const r = await fetch(`${CONFIG.supabaseUrl}/rest/v1/estimator_jobs`, {
      method: 'POST', headers: { ...h, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ id: job.id, lang: job.lang, contact: job.contact, rooms: job.rooms, uploads: job.uploads }),
    });
    if (!r.ok) throw new Error('job ' + r.status);
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const checks = [['filesErr', filesOk()], ['scopeErr', scopeOk()], ['contactErr', contactOk()]];
    checks.forEach(([id, ok]) => { document.getElementById(id).hidden = ok; });
    const bad = checks.find(([, ok]) => !ok);
    if (bad) { document.getElementById(bad[0]).closest('.card').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }

    const btn = document.getElementById('send');
    btn.disabled = true; btn.firstElementChild.textContent = t('sending');
    const job = buildJob(uuid());
    try {
      if (LIVE) await sendLive(job);
      else { console.log('[Estimator preview] job that would be queued:', job); document.getElementById('demoNote').hidden = false; }
      form.hidden = true;
      document.getElementById('refNo').textContent = job.id.slice(0, 8).toUpperCase();
      document.getElementById('done').hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      console.error(e);
      alert(lang === 'ru' ? 'Не получилось отправить. Попробуйте ещё раз.' : 'Could not send. Please try again.');
    } finally {
      btn.disabled = false; btn.firstElementChild.textContent = t('send');
    }
  });

  setLang(lang);
  update();
})();
