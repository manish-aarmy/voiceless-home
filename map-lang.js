// VL-4: carry the visitor's language from voiceless.in to the My District map (map.voiceless.in).
// The two sites do not share saved settings, so every link to the map gets ?lang=<code> for the active language.
// The map reads ?lang= (en, hi, kn, bn, mr, ta, te). Other home languages are passed too; the map ignores codes it does not have.
export const MAP_LANGS = ['en', 'hi', 'kn', 'bn', 'mr', 'ta', 'te', 'gu', 'ml', 'pa'];

/** Return href with ?lang=<lang> set, keeping any #hash. Non-map links and unknown languages are returned unchanged. */
export function withLang(href, lang, mapBase = 'https://map.voiceless.in', pageUrl = 'https://voiceless.in/') {
  if (!href || !MAP_LANGS.includes(lang)) return href;
  let u, base;
  try { u = new URL(href, pageUrl); base = new URL(mapBase, pageUrl); } catch { return href; }
  if (!/^https?:$/.test(u.protocol)) return href;
  const root = base.pathname.replace(/\/?$/, '/');
  // The map itself, a district page (/d/525/) or the open data API under the map root.
  const isMap = u.origin === base.origin && u.pathname.startsWith(root) && /^(|index\.html|d\/\d+\/?|api\/?.*)$/.test(u.pathname.slice(root.length));
  if (!isMap) return href;
  u.searchParams.set('lang', lang);
  return u.href;
}

/** Update every link on the page that points to the map. */
export function syncMapLinks(doc, lang, mapBase = 'https://map.voiceless.in') {
  doc.querySelectorAll('a[href]').forEach(a => {
    const cur = a.getAttribute('href');
    const next = withLang(cur, lang, mapBase, doc.baseURI || undefined);
    if (next !== cur) a.setAttribute('href', next);
  });
}

/** Keep links in sync when tiles, the dossier or other scripts add or rewrite map links later. */
export function watchMapLinks(doc, getLang, mapBase) {
  let busy = false;
  const run = () => { if (busy) return; busy = true; try { syncMapLinks(doc, getLang(), mapBase); } finally { busy = false; } };
  new MutationObserver(run).observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  run();
  return run;
}
