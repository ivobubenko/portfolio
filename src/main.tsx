import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import './theme.css';
import './index.css';
import App from './App';
import { defaultLanguage, languagePaths, supportedLanguages } from './i18n/portfolio';

const root = document.getElementById('root')!;
const language = supportedLanguages.find(code => languagePaths[code] === location.pathname)
  ?? defaultLanguage;
document.documentElement.lang = language;
const page = <StrictMode><App language={language} /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
