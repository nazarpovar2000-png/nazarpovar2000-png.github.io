// Rooms of this client's project. Add a line here to add a room: the switcher on every page grows by itself.
window.NEZER_ROOMS = [
  { id: 'kitchen', ru: 'Кухня', en: 'Kitchen', href: './' },
  { id: 'bath', ru: 'Ванная', en: 'Bathroom', href: './bath.html' },
];
window.nezerRooms = function (el, current, lang){
  const R = window.NEZER_ROOMS || []; if (!el) return; if (R.length < 2){ el.hidden = true; return; }
  el.innerHTML = R.map(r => `<button data-room="${r.id}" aria-pressed="${r.id === current}">${lang === 'en' ? r.en : r.ru}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('[data-room]'); if (!b || b.dataset.room === current) return; const r = R.find(x => x.id === b.dataset.room); if (r) location.href = r.href; };
};
