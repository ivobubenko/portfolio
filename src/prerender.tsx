import { renderToString } from 'react-dom/server';
import App from './App';
import { certifications } from './i18n/certifications';
import { getPortfolioContent, type Language } from './i18n/portfolio';

export function render(language: Language) {
  const { brand, contact, profile, publications, meta } = getPortfolioContent(language);
  const url = 'https://ivobubenko.com/' + (language === 'sk' ? 'sk.html' : '');
  const metadata = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: brand.displayName,
        url,
        jobTitle: profile.role,
        description: profile.summary,
        sameAs: contact.links.map(({ link }) => link),
        hasCredential: certifications.map(({ name, credentialUrl }) => ({
          '@type': 'EducationalOccupationalCredential', name, url: credentialUrl,
        })),
      },
      ...publications.map(({ title, authors, venue, link }) => ({
        '@type': 'ScholarlyArticle',
        name: title,
        url: link,
        author: authors.map(name => ({ '@type': 'Person', name })),
        isPartOf: { '@type': 'Periodical', name: venue },
      })),
    ],
  };

  return {
    html: renderToString(<App language={language} />),
    head: renderToString(
      <>
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:locale" content={language === 'sk' ? 'sk_SK' : 'en_US'} />
        <meta name="description" content={meta.description} />
        <meta property="og:description" content={meta.social} />
        <meta name="twitter:description" content={meta.social} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(metadata).replace(/</g, '\\u003c'),
        }} />
      </>
    ),
  };
}
