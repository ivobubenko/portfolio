import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
for (const [lang, file, locale] of [['en', 'index.html', 'eng'], ['sk', 'sk/index.html', 'svk']]) {
  const page = read('dist/' + file);
  const content = JSON.parse(read('src/i18n/text-' + locale + '.json'));
  const metadata = JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  const person = metadata['@graph'].find(node => node['@type'] === 'Person');
  const article = metadata['@graph'].find(node => node['@type'] === 'ScholarlyArticle');

  test(lang + ' renders crawlable content and navigation', () => {
    assert.ok(page.includes('<html lang="' + lang + '">'));
    assert.equal(person.name, 'Ivo Bubeňko');
    for (const { company, period } of content.experience) {
      assert.ok(page.includes(company) && page.includes(period));
    }
    const ids = [...page.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const [, target] of page.matchAll(/ href="#([^"]+)"/g)) assert.ok(ids.includes(target), target);
    for (const [, asset] of page.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) assert.ok(existsSync('dist' + asset), asset);
  });

  test(lang + ' keeps the credentials and published article separate', () => {
    assert.equal(person.hasCredential.length, 3);
    for (const { url } of person.hasCredential) {
      assert.match(url, /^https:\/\/www\.credly\.com\/badges\/[a-f0-9-]+\/public_url$/);
      assert.ok(page.includes('href="' + url + '"'));
    }
    assert.equal(article.url, 'https://doi.org/10.18267/j.aip.331');
    assert.ok(page.includes('href="' + article.url + '"'));
    assert.ok(page.includes(content.publications[0].status));
    assert.equal(article.datePublished, '2026-12-07');
    assert.ok(page.includes('<time dateTime="' + article.datePublished + '">'));
    assert.equal(article.creativeWorkStatus, lang === 'sk' ? 'Publikované online' : 'Published online');
  });

  test(lang + ' links each project to its architecture diagram', () => {
    for (const project of content.projects) {
      const card = page.split('<article class="project"').find(part => part.includes('<h3>' + project.title + '</h3>'));
      assert.ok(card?.includes('href="' + project.architecture + '"'));
      assert.ok(!card.includes('src="' + project.architecture + '"'), 'Defer image requests until expansion');
      assert.ok(project.architectureAlt.trim());
      assert.ok(read('dist' + project.architecture).includes('viewBox="0 0 ' + project.diagramWidth + ' ' + project.diagramHeight + '"'));
      assert.ok(existsSync('dist' + project.architecture));
    }
  });

  test(lang + ' embeds the terraSVK overview once', () => {
    const frames = page.match(/<iframe[^>]+>/g) ?? [];
    assert.equal(frames.length, 1);
    assert.ok(frames[0].includes('loading="lazy"'));
    assert.ok(frames[0].includes('src="https://terrasvk.com/?view=overview&amp;cam=0%2C0%2C0%2C-0.000003%2C0.808019%2C0.589156&amp;embed=1"'));
  });

  test(lang + ' uses LinkedIn for contact', () => {
    const section = page.match(/<section id="contact".*?<\/section>/s)[0];
    const linkedIn = content.contact.links.find(item => item.title === 'LinkedIn').link;
    assert.equal(new URL(linkedIn).hostname, 'www.linkedin.com');
    assert.ok(section.includes('href="' + linkedIn + '"'));
    assert.doesNotMatch(page, /mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  });
}

test('client bundles contain no email address or mail link', () => {
  for (const file of readdirSync('dist/assets').filter(name => name.endsWith('.js'))) {
    assert.doesNotMatch(read('dist/assets/' + file), /mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  }
});
