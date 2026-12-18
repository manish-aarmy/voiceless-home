// VL-4: links from voiceless.in to the My District map carry the active language as ?lang=<code>.
// Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { withLang, syncMapLinks } from '../map-lang.js';

test('withLang adds ?lang= for Hindi and Kannada on map links', () => {
  assert.equal(withLang('https://map.voiceless.in/', 'hi'), 'https://map.voiceless.in/?lang=hi');
  assert.equal(withLang('https://map.voiceless.in/', 'kn'), 'https://map.voiceless.in/?lang=kn');
  assert.equal(withLang('https://map.voiceless.in/', 'en'), 'https://map.voiceless.in/?lang=en');
});
test('withLang keeps the district hash and existing query', () => {
  assert.equal(withLang('https://map.voiceless.in/#d=572', 'hi'), 'https://map.voiceless.in/?lang=hi#d=572');
  assert.equal(withLang('https://map.voiceless.in/d/525/', 'kn'), 'https://map.voiceless.in/d/525/?lang=kn');
  assert.equal(withLang('https://map.voiceless.in/?lang=en#district=525', 'kn'), 'https://map.voiceless.in/?lang=kn#district=525');
});
test('withLang leaves other links alone and ignores unknown languages', () => {
  assert.equal(withLang('check/', 'hi'), 'check/');
  assert.equal(withLang('https://www.myscheme.gov.in/', 'hi'), 'https://www.myscheme.gov.in/');
  assert.equal(withLang('privacy.html', 'kn'), 'privacy.html');
  assert.equal(withLang('https://map.voiceless.in/', 'xx'), 'https://map.voiceless.in/');
});
test('withLang handles a relative map base (previews inside the map repo)', () => {
  assert.equal(withLang('../', 'hi', '..', 'https://example.test/home/'), 'https://example.test/?lang=hi');
  assert.equal(withLang('../privacy.html', 'hi', '..', 'https://example.test/home/'), '../privacy.html');
});
test('syncMapLinks rewrites every map link in a minimal document', () => {
  const mk = href => ({ h: href, getAttribute() { return this.h; }, setAttribute(_, v) { this.h = v; } });
  const links = [mk('https://map.voiceless.in/'), mk('https://map.voiceless.in/#d=525'), mk('check/'), mk('https://map.voiceless.in/api/')];
  syncMapLinks({ querySelectorAll: () => links }, 'kn');
  assert.deepEqual(links.map(l => l.h), ['https://map.voiceless.in/?lang=kn', 'https://map.voiceless.in/?lang=kn#d=525', 'check/', 'https://map.voiceless.in/api/?lang=kn']);
});
test('home page loads the map-lang module through app.js and syncs on language change', async () => {
  const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(app, /from '\.\/map-lang\.js'/);
  assert.match(app, /syncMapLinks\(document, lang, MAP_BASE\)/);
  assert.match(app, /watchMapLinks\(document, \(\) => lang, MAP_BASE\)/);
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /id="mapLink" href="https:\/\/map\.voiceless\.in\/"/);
});
