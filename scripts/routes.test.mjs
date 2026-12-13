import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const template = readFileSync('cloud_infrastructure/portfolio-cfn.yaml', 'utf8');
const domain = 'ivobubenko.com';

// Exercise the viewer-request function embedded in the deployment template.
function router(host) {
  const code = template.match(/FunctionCode: !Sub \|\n((?: {8}.*\n)+)/)[1];
  const handler = runInNewContext(code.replaceAll('${DomainName}', host) + '\nhandler');
  return (uri, value = host) => handler({ request: { uri, headers: { host: { value } } } });
}

test('CloudFront serves both canonical pages and leaves missing keys to the 404 handler', () => {
  const route = router(domain);
  assert.equal(route('/').uri, '/index.html');
  assert.equal(route('/sk/').uri, '/sk/index.html');
  for (const uri of ['/robots.txt', '/sitemap.xml', '/assets/main.js', '/404.html', '/unknown', '/sk/missing']) {
    assert.equal(route(uri).uri, uri);
  }
  for (const code of [403, 404]) {
    assert.ok(template.includes('ErrorCode: ' + code + '\n            ResponseCode: 404\n            ResponsePagePath: /404.html'));
  }
  assert.match(readFileSync('dist/404.html', 'utf8'), /404 · Page not found/);
});

test('legacy paths and alias hosts redirect to the canonical HTTPS origin', () => {
  const route = router(domain);
  for (const uri of ['/en', '/en/', '/en/index.html', '/index.html', '/sk', '/sk.html', '/sk/index.html']) {
    const response = route(uri);
    assert.equal(response.statusCode, 301);
    assert.equal(response.headers.location.value, 'https://' + domain + (uri.startsWith('/sk') ? '/sk/' : '/'));
  }
  for (const host of ['www.' + domain, 'example.cloudfront.net']) {
    assert.equal(route('/sk/', host).headers.location.value, 'https://' + domain + '/sk/');
  }
});

test('development pages are publicly routable on both hostnames', () => {
  const route = router('dev.example.com');
  assert.equal(route('/sk.html').headers.location.value, 'https://dev.example.com/sk/');
  assert.equal(route('/', 'example.cloudfront.net').uri, '/index.html');
  assert.equal(route('/sk/').uri, '/sk/index.html');
  assert.doesNotMatch(template, /Trusted(KeyGroups|Signers):/);
});

test('only the development CloudFront policy sends noindex', () => {
  assert.ok(template.includes('Production: !Equals [!Ref DomainName, ivobubenko.com]'));
  assert.match(template, /ResponseHeadersPolicyId: !Ref PortfolioHeaders/);
  assert.match(template, /!If\s+- Production\s+- !Ref AWS::NoValue\s+- Header: X-Robots-Tag\s+Value: 'noindex, nofollow'\s+Override: true/);
  assert.equal(template.match(/X-Robots-Tag/gi)?.length, 1);
});
