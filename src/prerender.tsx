import { renderToString } from 'react-dom/server';
import App from './App';
import { certifications } from './i18n/certifications';
import {
  defaultLanguage, getPortfolioContent, languagePaths, supportedLanguages,
} from './i18n/portfolio';

export const origin = 'https://ivobubenko.com';
export const pages = supportedLanguages.map(language => ({
  language, path: languagePaths[language], url: origin + languagePaths[language],
}));

const locales = { en: 'en_US', sk: 'sk_SK' };
const personId = origin + '/#person';

export function render({ language, url }: typeof pages[number], production: boolean) {
  const { brand, contact, profile, publications, education, focusAreas, meta } = getPortfolioContent(language);
  const image = origin + '/social-' + language + '.png';
  const metadata = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': url + '#profile',
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: language,
        mainEntity: { '@id': personId },
        mentions: publications.map(({ link }) => ({ '@id': link })),
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: brand.displayName,
        alternateName: 'Ivo Bubenko',
        url: origin + '/',
        jobTitle: profile.role,
        description: profile.summary,
        sameAs: contact.links.map(({ link }) => link),
        alumniOf: { '@type': 'CollegeOrUniversity', name: education[0].school.split(' – ')[0] },
        knowsAbout: [
          ...focusAreas.map(({ title }) => title),
          ...focusAreas.flatMap(area => area.technologies.filter(name =>
            ['AWS', 'Microsoft Azure', 'Terraform', 'Kubernetes'].includes(name))),
        ],
        hasCredential: certifications.map(({ name, credentialUrl }) => ({
          '@type': 'EducationalOccupationalCredential', name, url: credentialUrl,
        })),
      },
      ...publications.map(({ title, authors, venue, link, status, datePublished }) => ({
        '@type': 'ScholarlyArticle',
        '@id': link,
        name: title,
        headline: title,
        url: link,
        creativeWorkStatus: status,
        datePublished,
        author: authors.map(name => name === 'Ivo Bubenko' ? { '@id': personId } : { '@type': 'Person', name }),
        isPartOf: { '@type': 'Periodical', name: venue },
      })),
    ],
  };

  return {
    html: renderToString(<App language={language} />),
    head: renderToString(
      <>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {!production && <meta name="robots" content="noindex, nofollow" />}
        <link rel="canonical" href={url} />
        {pages.map(page => <link key={page.language} rel="alternate" hrefLang={page.language} href={page.url} />)}
        <link rel="alternate" hrefLang="x-default" href={origin + languagePaths[defaultLanguage]} />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content={brand.displayName} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.social} />
        <meta property="og:url" content={url} />
        <meta property="og:locale" content={locales[language]} />
        {supportedLanguages.filter(code => code !== language).map(code =>
          <meta key={code} property="og:locale:alternate" content={locales[code]} />)}
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={meta.imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.social} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={meta.imageAlt} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(metadata).replace(/</g, '\\u003c'),
        }} />
      </>
    ),
  };
}
