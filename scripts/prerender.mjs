import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../node_modules/.tmp/portfolio/prerender.js';

const template = await readFile('dist/index.html', 'utf8');
for (const [language, file] of [['en', 'index.html'], ['sk', 'sk.html']]) {
  const { html, head } = render(language);
  const page = template
    .replace('<html lang="en">', '<html lang="' + language + '">')
    .replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
  await writeFile('dist/' + file, page);
}
