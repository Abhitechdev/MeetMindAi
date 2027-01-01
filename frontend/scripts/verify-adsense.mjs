// Run after npm run build. Use --banner for an Adsterra-enabled build.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const root = '.next/server/app';
const banner = process.argv.includes('--banner');
const { headers } = JSON.parse(readFileSync('.next/routes-manifest.json', 'utf8'));
const bannerPolicies = headers.filter(rule => rule.headers.some(header =>
  header.key.toLowerCase() === 'content-security-policy' && header.value.includes('bauval.org')
));
assert.deepEqual(bannerPolicies.map(rule => rule.source), ['/api/article-banner']);
const publisher = readFileSync('public/ads.txt', 'utf8').match(/^google\.com, (pub-\d+), DIRECT,/m)?.[1];
assert.ok(publisher, 'Missing Google publisher in ads.txt');
const html = readdirSync(root, { recursive: true }).filter(file => file.endsWith('.html'));
assert.ok(html.includes('index.html') && html.includes('login.html'));
let articles = 0;
for (const file of html) {
  const page = readFileSync(join(root, file), 'utf8');
  const article = /^blog[\\/][^\\/]+\.html$/.test(file);
  const frames = page.match(/<iframe\b[^>]*src="\/api\/article-banner"[^>]*>/g) ?? [];
  assert.equal(frames.length, Number(banner && article), file);
  if (frames.length) {
    assert.match(frames[0], /referrerPolicy="no-referrer"/i, file);
    assert.match(frames[0], /width="300"/, file);
    assert.match(frames[0], /height="250"/, file);
  }
  assert.doesNotMatch(page, /abscloud\.org|bauval\.org/, file);
  if (article) articles++;
  if (file === 'index.html' || article) {
    assert.ok(page.includes(`name="google-adsense-account" content="ca-${publisher}"`), file);
  }
  assert.doesNotMatch(page, /adsbygoogle|googlesyndication\.com/, file);
  assert.doesNotMatch(page, /TOP_ARTICLE_SLOT|BOTTOM_ARTICLE_SLOT|ca-pub-XXX/, file);
}
assert.ok(articles > 0, 'No article pages found');
const route = readFileSync('app/api/article-banner/route.ts', 'utf8');
assert.match(route, /sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation"\s+src="data:text\/html;/);
assert.doesNotMatch(route, /allow-popups|window\.open\(|abscloud\.org|bauval\.org\/14\//);

// Exercise the banner's inline listener without contacting the ad network.
const listeners = {};
const document = { addEventListener(type, handler) { listeners[type] = handler; } };
runInNewContext(route.match(/<script>([\s\S]*?)<\/script>/)[1], { document });
listeners.load({ target: { tagName: 'IFRAME', contentDocument: document } });
for (const [isTrusted, protocol, expected] of [
  [false, 'https:', '_blank'],
  [true, 'javascript:', '_blank'],
  [true, 'https:', '_top'],
]) {
  const link = { protocol, target: '_blank' };
  listeners.click({ isTrusted, target: { closest: () => link } });
  assert.equal(link.target, expected);
}
console.log(`Checked ${html.length} static pages including ${articles} articles.`);
