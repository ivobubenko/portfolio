# Search and publishing

## Static pages

Vite bundles the browser app and a separate build-only React renderer. `scripts/prerender.mjs` writes complete HTML for each entry in `src/i18n/portfolio.ts` to `dist/`. The server bundle stays in `node_modules/.tmp/`. React hydrates the same content visitors receive without JavaScript. Language and section links work without hydration.

| Language | Canonical URL | S3 key |
| --- | --- | --- |
| English and x-default | https://ivobubenko.com/ | index.html |
| Slovak | https://ivobubenko.com/sk/ | sk/index.html |

English keeps the original homepage URL. No browser language redirects apply. Each page has a self-canonical, reciprocal hreflang, localized metadata and social card. The production XML sitemap uses the same canonical URLs. Omit `lastmod` until significant content changes have reliable dates, per [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

The CloudFront viewer-request function redirects `/index.html`, `/en`, `/en/` and `/en/index.html` to `/`, and `/sk`, `/sk.html` and `/sk/index.html` to `/sk/` with 301. It rewrites both directory indexes internally. Unknown keys reach private S3. Both environments map missing-object 403 and 404 responses to HTTP 404 with `/404.html`. If known files start returning 404, also check S3 origin access and object permissions.

## Crawlers and search integrations

In both environments, `robots.txt` allows public pages and assets by default, including Googlebot, Bingbot, [OAI-SearchBot](https://developers.openai.com/api/docs/bots), [Claude-SearchBot](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [PerplexityBot](https://docs.perplexity.ai/guides/bots) and [Applebot](https://support.apple.com/en-ie/119829). GPTBot, ClaudeBot, CCBot, Applebot-Extended and Google-Extended receive `Disallow: /`. The [Google-Extended](https://developers.google.com/crawling/docs/google-extended) opt-out also limits some Gemini grounding while leaving Google Search available.

These instructions depend on voluntary compliance. They cannot control reuse of existing copies or guarantee indexing, AI citations or ranking. Review operator policies periodically. The two static pages already contain the text and evidence links. An [experimental llms.txt](https://llmstxt.org/) would duplicate this information. IndexNow is deferred for this small site. If adopted, use a real [verified key](https://www.indexnow.org/documentation), compare canonical content with the last successful production release and notify only actual changes after deployment and invalidation succeed.

1. The verification TXT record for `ivobubenko.com` was created manually. Keep it in DNS and confirm ownership in [Google Search Console](https://support.google.com/webmasters/answer/9008080).
2. In [Bing Webmaster Tools](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), import the verified Google property or add the HTTPS site and follow the provided DNS CNAME challenge.
3. After the production checks below, submit `https://ivobubenko.com/sitemap.xml` to both. Inspect both canonical URLs, compare selected canonicals, test live access and request indexing for new or substantially updated pages. Monitor crawl failures, excluded pages and search impressions.

## Deployment checklist

- Keep distinct AWS roles, domains and stacks in GitHub environments. The infrastructure role needs permissions for CloudFront Functions and response headers policies. Update the stack before the first site upload. The workflow checks its `PortfolioEnvironment` output against the branch. Keep S3 private with origin access control. The bucket is retained on stack replacement and deletion.
- Production uses `DOMAIN_NAME=ivobubenko.com`. The distribution host redirects to the apex. To add www, first cover both hostnames in the CloudFront ACM certificate in us-east-1, set the prod variable `ENABLE_WWW=true`, update the stack, then point www DNS to the distribution.
- Development is public. Use a separate domain and `PORTFOLIO_ENV=preview` on the dev branch. The stack-specific CloudFront response headers policy adds `X-Robots-Tag: noindex, nofollow` only outside production. Both localized dev pages also include the robots meta directive. Development omits the sitemap. [Search crawlers need access to read noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Keep sensitive information out of all builds.
- Check the CloudFormation change set for unintended deletions or replacements before release. This repo manages no DNS records and contains no Terraform configuration. If DNS is managed elsewhere with Terraform, review its plan separately. Preserve the existing Google verification value alongside any other apex TXT values. Do not apply a plan that overwrites or removes it.
- No WAF rules are defined here. Review any separately managed rules and sampled requests for challenges or denials of verified crawlers. Avoid bypasses based solely on a user-agent string.

## Verification

Run with Node 22 and Python 3. Pull requests validate production and preview artifacts. The upload workflow tests the actual target build before obtaining AWS credentials.

```sh
npm ci
npm run lint
PORTFOLIO_ENV=preview npm run build
PORTFOLIO_ENV=preview npm run validate:seo
npm test
npm run validate:seo
npm run preview
```

`npm test` rebuilds and type checks. The validator parses the emitted HTML, internal links, metadata, JSON-LD, robots and XML. It checks allowed artifacts and common private data patterns. Review content changes manually for confidential details. Check both locales with scripts disabled, then with keyboard navigation, theme changes and reduced motion enabled.

Vite dev sends `noindex, nofollow`. Local `npm run preview` mirrors the indexing policy of the last build. After a dev release and cache invalidation, set `DEV_URL` to the HTTPS development origin without a trailing slash. Check for HTTP 200 on both languages, the exclusion header and matching HTML metadata. Confirm search crawlers can fetch both pages and no sitemap is advertised.

```sh
for path in / /sk/; do
  curl -fsS -D - -o /dev/null "${DEV_URL}$path"
  curl -fsS "${DEV_URL}$path" | grep -o '<meta name="robots"[^>]*>'
done
curl -fsS "${DEV_URL}/robots.txt"
```

After a production release and cache invalidation, verify the live responses.

```sh
curl -sSI http://ivobubenko.com/
for path in / /sk/ /sk.html /robots.txt /sitemap.xml /missing-seo-check; do
  curl -sS --compressed -D - -o /dev/null "https://ivobubenko.com$path"
done
curl -fsS https://ivobubenko.com/robots.txt
curl -fsS https://ivobubenko.com/sitemap.xml
```

Expect HTTP to redirect to HTTPS, both pages to return 200 without noindex, the old Slovak URL to redirect permanently, robots to return text, the sitemap to return XML and the unknown path to return 404. Check HSTS, CSP, MIME types, compression of eligible responses and caching. Production fingerprinted assets get one year immutable. Mutable files require browser revalidation and allow five minutes at the CDN. Check that no production response carries a `noindex` directive, including the 404 page.

Inspect source for the full biography and credentials. Check both URLs in the [Schema Markup Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results). Compare mobile and desktop lab results with [PageSpeed Insights](https://pagespeed.web.dev/). Track field p75 LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 in Search Console or CrUX when traffic is sufficient. Synthetic interactions cannot establish field INP.

## Maintaining the profile

- Edit both locale JSON files in `src/i18n/`. Keep public profile links consistent. `src/prerender.tsx` links [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page) to the shared Person ID `https://ivobubenko.com/#person`. Only add a Person image after an approved public portrait appears on the page. Update both 1200×630 social cards in `public/` when branding changes.
- Check the [journal record](https://aip.vse.cz/corproof.php?tartkey=aip-000000-1614) before changing publication status. Update visible authors, status, link and journal in both locales. Add final dates, DOI or issue details to the visible citation and ScholarlyArticle only when verified. Update the preliminary-status test in `scripts/portfolio.test.mjs`.
- Update `src/i18n/certifications.ts` with official names, issuers and public verification URLs. Keep official originals under `src/assets/certifications/` and export matching 276×276 PNGs in `web/`. Verify each link and update the credential count and asset checks for new badges. Keep certification knowledge separate from professional experience.
