"""Check the exact static artifact that will be uploaded. Uses only Python's standard library."""
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

DIST = Path('dist')
ORIGIN = 'https://ivobubenko.com'
PAGES = {'en': '/', 'sk': '/sk/'}
PUBLIC = os.getenv('PORTFOLIO_ENV', 'production') == 'production'


def check(ok, message):
    if not ok:
        raise ValueError(message)


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = {}
        self.text = []
        self.record = None
        self.title = ''
        self.payload = ''
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, name, attrs):
        attrs = dict(attrs)
        self.tags.setdefault(name, []).append(attrs)
        if name == 'title':
            self.record = 'title'
        elif name == 'script' and attrs.get('type') == 'application/ld+json':
            self.record = 'payload'
        elif name == 'body':
            self.record = 'body'

    def handle_endtag(self, name):
        if name in ('title', 'body', 'script'):
            self.record = None

    def handle_data(self, value):
        if self.record == 'body':
            self.text.append(value)
        elif self.record:
            setattr(self, self.record, getattr(self, self.record) + value)


def check_pages():
    for lang, path in PAGES.items():
        page = Page(DIST / path.strip('/') / 'index.html')
        url = ORIGIN + path
        tags = page.tags
        links = tags['link']
        meta = {tag.get('name') or tag.get('property'): tag.get('content') for tag in tags['meta']}
        check(tags['html'][0]['lang'] == lang and len(tags['h1']) == 1, url + ' language or heading')
        check(len(tags['main']) == 1 and len(tags['title']) == 1 and 'Ivo Bubeňko' in page.title, url + ' title')
        check('keywords' not in meta and meta.get('description'), url + ' description')
        directives = {word for tag in tags['meta']
                      if tag.get('name', '').lower() in ('robots', 'googlebot', 'bingbot')
                      for word in re.split(r'[,\s]+', tag.get('content', '').lower())}
        if PUBLIC:
            check(not directives.intersection({'noindex', 'none', 'nofollow'}), url + ' blocked indexing')
        else:
            check({'noindex', 'nofollow'}.issubset(directives), url + ' preview robots directives')
        check([x['href'] for x in links if x['rel'] == 'canonical'] == [url], url + ' canonical')
        alternates = {x['hreflang']: x['href'] for x in links if x['rel'] == 'alternate'}
        check(alternates == {k: ORIGIN + v for k, v in {**PAGES, 'x-default': '/'}.items()}, url + ' hreflang')
        check(meta['og:url'] == url and meta['og:locale'].startswith(lang + '_'), url + ' Open Graph')
        for prefix in ('og', 'twitter'):
            check(meta[prefix + ':title'] == page.title and meta[prefix + ':description'], url + ' social copy')
            image = '/social-' + lang + '.png'
            check(meta[prefix + ':image'] == ORIGIN + image and (DIST / image[1:]).is_file(), url + ' social image')
            check(meta[prefix + ':image:alt'], url + ' image description')
        check(meta['twitter:card'] == 'summary_large_image', url + ' Twitter card')

        ids = {x['id'] for elements in tags.values() for x in elements if 'id' in x}
        refs = {tag[attr] for elements in tags.values() for tag in elements for attr in ('src', 'href') if attr in tag}
        anchors = {tag['href'] for tag in tags['a'] if 'href' in tag}
        check(set(PAGES.values()).issubset(anchors), url + ' language links')
        for ref in refs:
            resolved = urlsplit(urljoin(url, ref))
            check(resolved.scheme == 'https' and resolved.hostname, 'Unexpected URL ' + ref)
            if resolved.hostname != 'ivobubenko.com':
                continue
            if resolved.path in PAGES.values():
                if resolved.fragment:
                    check(resolved.fragment in ids, 'Missing anchor ' + ref)
            else:
                check((DIST / resolved.path.lstrip('/')).is_file(), 'Missing file ' + ref)

        data = json.loads(page.payload)
        check(data['@context'] == 'https://schema.org', url + ' schema context')
        graph = data['@graph']
        profile, = [node for node in graph if node['@type'] == 'ProfilePage']
        person, = [node for node in graph if node['@type'] == 'Person']
        check(profile['url'] == url and profile['inLanguage'] == lang, url + ' profile language')
        check(profile['mainEntity']['@id'] == person['@id'] == ORIGIN + '/#person', url + ' entity identity')
        check(person['alternateName'] == 'Ivo Bubenko' and len(person['sameAs']) == 2, url + ' profiles')
        check(set(person['sameAs']).issubset(anchors), url + ' sameAs differs from visible links')
        text = ' '.join(''.join(page.text).split())
        locale = 'eng' if lang == 'en' else 'svk'
        copy = json.loads(Path('src/i18n/text-' + locale + '.json').read_text(encoding='utf-8'))
        check(page.title == copy['meta']['title'] and meta['description'] == copy['meta']['description'],
              url + ' localized metadata')
        check(person['name'] == copy['brand']['displayName'] and person['jobTitle'] == copy['profile']['role'],
              url + ' person identity')
        required = [person['name'], person['jobTitle'], person['alumniOf']['name'], *person['knowsAbout']]
        required.extend(detail for item in copy['experience'] for detail in item['details'])
        required.extend(area['description'] for area in copy['focusAreas'].values())
        for items, keys in [('experience', ['company', 'role', 'period']), ('education', ['school', 'program']),
                            ('projects', ['title', 'description', 'outcome']), ('publications', ['title', 'venue', 'status'])]:
            required.extend(item[key] for item in copy[items] for key in keys)
        for project in copy['projects']:
            check(project['link'] in anchors, url + ' missing project link')
        for credential in person['hasCredential']:
            required.append(credential['name'])
            check(credential['url'] in anchors, url + ' credential evidence')
        for value in required:
            check(value in text, url + ' missing visible text: ' + value)
        articles = [node for node in graph if node['@type'] == 'ScholarlyArticle']
        check(len(articles) == len(copy['publications']), url + ' publication count')
        for article in articles:
            check(article['url'] in anchors and article['headline'] in text, url + ' publication evidence')
            check({'@id': article['@id']} in profile['mentions'], url + ' article relationship')
            check(article['creativeWorkStatus'] in text and article['isPartOf']['name'] in text, url + ' status')
            check({'@id': person['@id']} in article['author'], url + ' author relationship')
        print('Validated', url, 'including visible content, links and JSON-LD')


def check_discovery():
    robots = RobotFileParser()
    robots.parse((DIST / 'robots.txt').read_text().splitlines())
    for agent in ('Googlebot', 'bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Applebot'):
        for path in [*PAGES.values(), '/assets/main.css', '/appearance.js', '/social-en.png']:
            check(robots.can_fetch(agent, ORIGIN + path), agent + ' access to ' + path)
    for agent in ('GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'):
        check(not robots.can_fetch(agent, ORIGIN + '/'), agent + ' training policy')
    sitemap = DIST / 'sitemap.xml'
    if not PUBLIC:
        check(not sitemap.exists() and not robots.site_maps(), 'Preview leaked sitemap')
        return
    check(robots.site_maps() == [ORIGIN + '/sitemap.xml'], 'Sitemap directive')
    root = ElementTree.parse(sitemap).getroot()
    ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
    check(root.tag == ns + 'urlset', 'Invalid sitemap root')
    urls = [node.findtext(ns + 'loc') for node in root.findall(ns + 'url')]
    check(sorted(urls) == sorted(ORIGIN + path for path in PAGES.values()), 'Invalid sitemap URLs')


def check_files():
    allowed = {'index.html', 'sk/index.html', '404.html', 'robots.txt', 'favicon.svg', 'site.webmanifest',
               'appearance.js', 'social-en.png', 'social-sk.png', 'icon-180.png', 'icon-192.png', 'icon-512.png',
               'terrasvk.svg', 'asphalesqr.svg'}
    if PUBLIC:
        allowed.add('sitemap.xml')
    for file in DIST.rglob('*'):
        if file.is_dir():
            continue
        name = file.relative_to(DIST).as_posix()
        asset = re.fullmatch(r'assets/(?:index|manrope-[\w-]+|ace|cka|saa)-[\w-]{8}\.(?:js|css|woff2|png)', name)
        check(not file.is_symlink() and (name in allowed or asset), 'Unexpected public artifact ' + name)
        if PUBLIC and file.suffix == '.html':
            check('noindex' not in file.read_text(encoding='utf-8').lower(), 'Production noindex in ' + name)
        if file.suffix in ('.html', '.js', '.css', '.txt', '.xml', '.webmanifest'):
            check(not re.search(r'mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}|-----BEGIN .*PRIVATE KEY|/Users/|AKIA[A-Z0-9]{16}',
                                file.read_text(encoding='utf-8'), re.I), 'Potential private information in ' + name)
    check(all((DIST / file).is_file() for file in allowed), 'Missing public file')


check_pages()
check_discovery()
check_files()
print('SEO checks passed for', 'production' if PUBLIC else 'preview')
