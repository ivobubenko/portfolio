import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import './theme.css';
import './index.css';
import App from './App';

const root = document.getElementById('root')!;
const language = location.pathname === '/sk.html' ? 'sk' : 'en';
document.documentElement.lang = language;
const page = <StrictMode><App language={language} /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
