// Shared renders: every render (from Nazar or a client, any device) is saved to Supabase,
// so everyone who opens the page sees all renders made before. Used by the kitchen and the bathroom.
// nezerShared.list(page) -> [{ id, thumb, hq, meta }], .get(id) -> full image (data URL or link), .add(page, rec)
(function () {
  const API = 'https://lbamryztsbmmprhcfsdg.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_BxrxaE95_p7IXEEfwZmYhA_G9mDDQ_H';
  const rpc = (fn, body) => fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.message) || ('HTTP ' + r.status)); return j; });
  // re-encode as JPEG, at most `max` px on the long side; links that can't be read (CORS) are kept as they are
  const jpeg = (url, max, q) => new Promise(res => { if (!url) return res(null); const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { try { const s = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); } catch (e) { res(/^data:/.test(url) ? null : url); } };
    im.onerror = () => res(/^data:/.test(url) ? null : url); im.src = url; });
  const cache = {};
  window.nezerShared = {
    async list(page) { try { return (await rpc('room_renders_list', { p_page: page })) || []; } catch (e) { console.warn('shared renders: list failed', e); return []; } },
    async get(id) { if (cache[id]) return cache[id]; try { const u = await rpc('room_render_get', { p_id: id }); if (u) cache[id] = u; return u; } catch (e) { return null; } },
    async add(page, r) { try { const img = await jpeg(r.url, 1600, .86), thumb = await jpeg(r.thumb || r.url, 420, .8); if (!img) return false;
      await rpc('room_render_add', { p_page: page, p_id: Math.round(r.id), p_img: img, p_thumb: thumb, p_hq: !!r.hq, p_meta: r.meta || {} }); cache[Math.round(r.id)] = img; return true; }
      catch (e) { console.warn('shared renders: save failed', e); return false; } },
  };
})();
