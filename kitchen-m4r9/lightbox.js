// Full-screen photo viewer: nezerLightbox([{url, label}], startIndex). Arrows, keyboard ← → Esc, swipe.
(function () {
  const css = document.createElement('style');
  css.textContent = `#nzlb{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;font:14px system-ui,-apple-system,sans-serif;color:#fff;touch-action:pan-y}#nzlb[hidden]{display:none}
#nzlb img{max-width:100vw;max-height:100vh;object-fit:contain;display:block;user-select:none}
#nzlb button{position:absolute;border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:999px;width:52px;height:52px;font-size:26px;line-height:1;cursor:pointer}#nzlb button:hover{background:rgba(255,255,255,.26)}
#nzlb .p{left:14px;top:50%;transform:translateY(-50%)}#nzlb .n{right:14px;top:50%;transform:translateY(-50%)}#nzlb .x{right:14px;top:14px;width:44px;height:44px;font-size:22px}
#nzlb .c{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(0,0,0,.55);padding:5px 12px;border-radius:999px;font-size:13px;white-space:nowrap}`;
  document.head.appendChild(css);
  let el, list = [], i = 0;
  function draw() { const r = list[i]; el.querySelector('img').src = r.url; el.querySelector('.c').textContent = (r.label ? r.label + ' · ' : '') + (i + 1) + ' / ' + list.length;
    el.querySelector('.p').hidden = el.querySelector('.n').hidden = list.length < 2; }
  const go = d => { if (list.length < 2) return; i = (i + d + list.length) % list.length; draw(); };
  const close = () => { el.hidden = true; el.querySelector('img').removeAttribute('src'); };
  function ensure() { if (el) return; el = document.createElement('div'); el.id = 'nzlb'; el.hidden = true;
    el.innerHTML = '<img alt=""><button class="p" aria-label="Previous">‹</button><button class="n" aria-label="Next">›</button><button class="x" aria-label="Close">✕</button><div class="c"></div>';
    document.body.appendChild(el);
    el.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.p')) go(-1); else if (e.target.closest('.n')) go(1); else if (e.target.closest('.x') || e.target === el) close(); });
    document.addEventListener('keydown', e => { if (el.hidden) return; if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'Escape') close(); else return; e.preventDefault(); e.stopPropagation(); }, true);
    let x0 = null; el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }); }
  window.nezerLightbox = (items, start) => { ensure(); list = items.filter(r => r && r.url); if (!list.length) return; i = Math.max(0, Math.min(start || 0, list.length - 1)); draw(); el.hidden = false; };
})();
