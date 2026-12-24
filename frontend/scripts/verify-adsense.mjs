// Run after npm run build. Pass --approved for an ad-enabled build.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = '.next/server/app';
const approved = process.argv.includes('--approved');
const publisher = readFileSync('public/ads.txt', 'utf8').match(/^google\.com, (pub-\d+), DIRECT,/m)?.[1];
assert.ok(publisher, 'Missing Google publisher in ads.txt');
const html = readdirSync(root, { recursive: true }).filter(file => file.endsWith('.html'));
assert.ok(html.includes('index.html') && html.includes('login.html'));
let articles = 0;
for (const file of html) {
  const page = readFileSync(join(root, file), 'utf8');
  const article = /^blog[\\/][^\\/]+\.html$/.test(file);
  if (article) articles++;
  if (file === 'index.html' || article) {
    assert.ok(page.includes(`name="google-adsense-account" content="ca-${publisher}"`), file);
  }
  assert.equal(page.includes('adsbygoogle.js'), approved && article, file);
  if (approved && article) assert.ok(page.includes(`adsbygoogle.js?client=ca-${publisher}`), file);
  assert.doesNotMatch(page, /TOP_ARTICLE_SLOT|BOTTOM_ARTICLE_SLOT|ca-pub-XXX/, file);
}
assert.ok(articles > 0, 'No article pages found');
console.log(`Checked ${html.length} static pages including ${articles} articles.`);
