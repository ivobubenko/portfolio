import englishContent from './text-eng.json';
import slovakContent from './text-svk.json';
import { contributions } from './contributions';

export const supportedLanguages = ['en', 'sk'] as const;
export type Language = (typeof supportedLanguages)[number];
export type PortfolioContent = ReturnType<typeof withFocusAreas>;
export type Experience = PortfolioContent['experience'][number];
export const defaultLanguage: Language = 'en';
export const languagePaths: Record<Language, string> = { en: '/', sk: '/sk/' };

function withFocusAreas(content: typeof englishContent) {
  return {
    ...content,
    focusAreas: contributions.map(area => ({ ...area, ...content.focusAreas[area.id] })),
  };
}

export const portfolioContent: Record<Language, PortfolioContent> = {
  en: withFocusAreas(englishContent),
  sk: withFocusAreas(slovakContent),
};

export function getPortfolioContent(language: Language = defaultLanguage) {
  return portfolioContent[language];
}
