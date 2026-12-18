// Pilot regressions for the standalone voiceless.in site. Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { loadStrings } from '../langs.js';
import { localName } from '../district-names.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = f => readFile(path.join(ROOT, f), 'utf8');
const latin = s => { const L = s.replace(/https?:\/\/\S+/g, '').match(/\p{L}/gu) || []; return L.filter(c => /[A-Za-z]/.test(c)).length / Math.max(1, L.length); };

test('the hidden full-chat link gets no href when chat-page is none', async () => {
  assert.match(await rd('index.html'), /<meta name="chat-page" content="none">/);
  assert.match(await rd('app.js'), /CHAT_PAGE === 'none'\) \$\('#chatLink'\)\.removeAttribute\('href'\)/);
});

test('Kannada Ration, Pension and Complaint tile strings are in Kannada', async () => {
  const S = await loadStrings('kn', c => import('../strings/' + c + '.js'));
  const keys = Object.keys(S).filter(k => /^ans_(ration|pension|complain)/.test(k));
  assert.ok(keys.length >= 3, 'expected ration/pension/complaint keys');
  for (const k of keys) {
    const v = S[k];
    const txt = typeof v === 'function' ? String(v('Karnataka', 'ಬೆಂಗಳೂರು ನಗರ')) : Array.isArray(v) ? v.join(' ') : String(v);
    assert.ok(/[\u0C80-\u0CFF]/.test(txt), k + ' has no Kannada');
  }
});

test('no pension money figure in en/hi/kn strings or waitlist/privacy', async () => {
  const money = /(pension|पेंशन|ಪಿಂಚಣಿ)[^\n]{0,80}(₹|Rs\.?)\s*[\d,]+|(₹|Rs\.?)\s*[\d,]+[^\n]{0,60}(pension|पेंशन|ಪಿಂಚಣಿ)/i;
  for (const f of ['strings/en.js', 'strings/hi.js', 'strings/kn.js', 'waitlist.html', 'privacy.html']) assert.doesNotMatch(await rd(f), money, f);
});

test('district names are shown in the chosen script', () => {
  assert.match(localName('kn', 'district', 525, 'Bengaluru Urban'), /[\u0C80-\u0CFF]/);
  assert.match(localName('hi', 'district', 525, 'Bengaluru Urban'), /[\u0900-\u097F]/);
  assert.equal(localName('kn', 'district', 999999, 'Somewhere'), 'Somewhere');
});

test('privacy page covers 30-day ids-only logs and under-18; disclaimer kept', async () => {
  const p = await rd('privacy.html');
  assert.match(p, /30 days/);
  assert.match(p, /under 18|under-18/i);
  assert.match(await rd('index.html'), /AI[- ]built/i);
});

test('waitlist inline script parses', async () => {
  const s = await rd('waitlist.html');
  for (const m of s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)) new Function(m[1]);
});
