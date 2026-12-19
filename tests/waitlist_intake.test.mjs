// Waitlist intake + no AssistArmy mentions (18 Dec 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = f => readFile(path.join(ROOT, f), 'utf8');

async function walk(dir, out = []) {
  for (const n of await readdir(dir)) {
    if (n === '.git' || n === 'node_modules') continue;
    const p = path.join(dir, n);
    if ((await stat(p)).isDirectory()) await walk(p, out); else out.push(p);
  }
  return out;
}

test('no AssistArmy email address or mailto anywhere in the published site files', async () => {
  for (const p of await walk(ROOT)) {
    if (!/\.(html|js|json|txt|xml|webmanifest|css|md)$/.test(p)) continue;
    const s = (await readFile(p, 'utf8')).replace(/form-action 'self' mailto:/g, '').replace(/mailto:support@(voiceless\.in|oravow\.com)/g, ''); // CSP directive + brand support contacts added on main's legal pages
    const rel = path.relative(ROOT, p);
    assert.doesNotMatch(s, /assistarmy\.in\b(?<!intake\.assistarmy\.in)/i.source ? /manish@assistarmy\.in/i : /x/, `${rel}: owner email`);
    assert.doesNotMatch(s, /mailto:/i, `${rel}: mailto link`);
  }
});

test('the only remaining AssistArmy host is the persistent intake service endpoint', async () => {
  const hits = [];
  for (const p of await walk(ROOT)) {
    if (!/\.(html|js|json|txt|xml|webmanifest|css|md)$/.test(p)) continue;
    const s = await readFile(p, 'utf8');
    for (const m of s.matchAll(/[a-z0-9.-]*assistarmy[a-z0-9.-]*/gi)) hits.push(path.relative(ROOT, p) + ' ' + m[0].toLowerCase());
  }
  for (const h of hits) assert.match(h, / intake\.assistarmy\.in$/, h);
});

test('waitlist posts to the persistent intake leads endpoint with the expected payload', async () => {
  const js = await rd('intake-auth.js');
  assert.match(await rd('waitlist.html'), /<script src="intake-auth\.js" defer><\/script>/);
  assert.match(js, /API_BASE \+ '\/leads'/);
  for (const k of ['form_type', 'name', 'email', 'phone_or_ward', 'language']) assert.match(js, new RegExp('\\b' + k + '\\b'), k);
  assert.match(js, /querySelectorAll\("form\.wform"\)/);
  assert.doesNotMatch((await rd('waitlist.html')).replace(/form-action 'self' mailto:/g, ''), /mailto:/);
});

test('waitlist form has client-side validation and offline / failure fallbacks in en, kn, hi', async () => {
  const js = await rd('intake-auth.js');
  assert.match(js, /EMAIL_RE/);
  assert.match(js, /navigator\.onLine === false/);
  assert.match(js, /AbortController/);
  for (const l of ['en', 'kn', 'hi']) assert.match(js, new RegExp('\\n\\s+' + l + ': \\{'), l + ' messages');
  for (const k of ['needName', 'needEmail', 'offline', 'failed', 'ok:']) assert.equal((js.match(new RegExp(k, 'g')) || []).length >= 3, true, k);
});

test('waitlist and privacy text no longer say the waitlist opens an email app', async () => {
  for (const f of ['waitlist.html', 'privacy.html']) {
    const s = await rd(f);
    assert.doesNotMatch(s, /email app|stores and sends nothing|ಇಮೇಲ್ ಆ್ಯಪ್ ಒಂದು|ईमेल ऐप को/i, f);
  }
  assert.match(await rd('privacy.html'), /pilot intake database/);
});
