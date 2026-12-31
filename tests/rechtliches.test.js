// Die Rechtsprüfung der öffentlichen Vorlage verlangt eigene Angaben für Kopien.
const { chromium } = require('playwright');
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const root = path.resolve(__dirname, '..');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
    await page.getByRole('link', { name: 'Impressum und Datenschutz' }).click();
    await assertVisible(page, 'Hinweis für eigene Kopien');
    assert.strictEqual(await page.locator('#fabian').isVisible(), false);
    await page.route('https://masterofdisaster3.github.io/faecherbuendel-vorlage/**', async route => {
      const name = new URL(route.request().url()).pathname.split('/').pop();
      const types = { 'rechtliches.html': 'text/html', 'rechtliches.js': 'text/javascript', 'app.css': 'text/css' };
      if (!types[name]) return route.abort();
      await route.fulfill({ contentType: types[name], body: fs.readFileSync(path.join(root, name)) });
    });
    await page.goto('https://masterofdisaster3.github.io/faecherbuendel-vorlage/rechtliches.html');
    await assertVisible(page, 'Impressum');
    assert.strictEqual(await page.locator('#vorlage').isVisible(), false);
    assert.strictEqual(await page.getByRole('link', { name: 'Impressum von Fabian Martin' }).getAttribute('href'), 'https://fabian-martin.at/impressum/');
    await assertVisible(page, 'Datenschutz');
    // Die Anfrage verlangt GitHubs Aufbewahrungskriterien und Rechte im sichtbaren Hinweis.
    const privacy = await page.locator('#fabian').innerText();
    for (const expected of ['31. Dezember 2026', 'IP-Adresse', 'Sicherheitszwecken',
      'keine feste Speicherfrist', 'Zweck der Erhebung und rechtlichen Pflichten',
      'USA', 'Standardvertragsklauseln', 'lokalen Speicher deines Browsers',
      'Auskunft, Berichtigung, Löschung']) {
      assert(privacy.includes(expected), `Datenschutzhinweis fehlt: ${expected}`);
    }
    await page.getByRole('link', { name: 'Zurück zum Fächerbündel' }).count().then(n => assert.strictEqual(n, 1));
    console.log('Rechtliches: lokale Kopie und öffentliche Vorlage geprüft.');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });

async function assertVisible(page, name) {
  assert.strictEqual(await page.getByRole('heading', { name, exact: true }).isVisible(), true);
}
