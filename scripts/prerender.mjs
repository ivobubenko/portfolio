import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { origin, pages, render } from '../node_modules/.tmp/portfolio/prerender.js';

const environment = process.env.PORTFOLIO_ENV ?? 'production';
if (!['production', 'preview'].includes(environment)) throw new Error('Invalid PORTFOLIO_ENV');
const production = environment === 'production';
const template = await readFile('dist/index.html', 'utf8');

for (const page of pages) {
  const { html, head } = render(page, production);
  const output = template
    .replace('<html lang="en">', '<html lang="' + page.language + '">')
    .replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
  await mkdir('dist' + page.path, { recursive: true });
  await writeFile('dist' + page.path + 'index.html', output);
}

if (production) {
  const entries = pages.map(({ url }) => '  <url><loc>' + url + '</loc></url>').join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`);
}

const robots = `# Search crawlers need access to read indexing directives
User-agent: *
Allow: /

# Separate controls for model training and extended use
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
Disallow: /
`;
const sitemap = production ? '\nSitemap: ' + origin + '/sitemap.xml\n' : '';
await writeFile('dist/robots.txt', robots + sitemap);
