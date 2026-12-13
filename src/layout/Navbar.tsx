import { useEffect, useRef, useState } from 'react';
import { languagePaths, supportedLanguages, type Language, type PortfolioContent } from '../i18n/portfolio';
import Icon from '../components/Icon';
import Appearance from './Appearance';

const pages = ['focus', 'experience', 'certifications', 'projects', 'about', 'education', 'contact'] as const;

export default function Navbar({ content, language }: { content: PortfolioContent; language: Language }) {
  const { brand, nav } = content;
  const [open, setOpen] = useState<'pages' | 'appearance' | null>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const appearanceToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const region = open === 'pages' ? '#pages, .menu-toggle' : '.appearance';
    function closeOutside(event: Event) {
      if (event.target instanceof Element && !event.target.closest(region)) setOpen(null);
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [open]);

  return (
    <header onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(null);
        (open === 'pages' ? menuToggle : appearanceToggle).current?.focus();
      }
    }}>
      <a className="skip" href="#home">{nav.skip}</a>
      <nav className="wrap" aria-label={nav.label}>
        <a className="brand" href="#home" onClick={() => setOpen(null)}>
          <svg width="31" height="31" viewBox="0 0 36 36" aria-hidden="true">
            <use href="/favicon.svg#logo" />
          </svg>
          {brand.displayName}
        </a>
        <button className="menu-toggle" ref={menuToggle} aria-label={nav.menu} aria-expanded={open === 'pages'}
          aria-controls="pages" onClick={() => setOpen(open === 'pages' ? null : 'pages')}>
          <Icon name={open === 'pages' ? 'close' : 'menu'} size={23} />
        </button>
        <div id="pages" className={open === 'pages' ? 'expanded' : ''}>
          {pages.map(page => <a key={page} href={'#' + page} onClick={() => setOpen(null)}>{nav[page]}</a>)}
        </div>
        <div className="locale">
          {supportedLanguages.map(code => (
            <a key={code} href={languagePaths[code]} lang={code} hrefLang={code}
              aria-label={code === 'en' ? 'English' : 'Slovenčina'}
              aria-current={language === code ? 'true' : undefined}>{code}</a>
          ))}
        </div>
        <Appearance labels={nav.appearance} open={open === 'appearance'} trigger={appearanceToggle}
          onToggle={() => setOpen(open === 'appearance' ? null : 'appearance')} />
        <a className="button nav-contact" href="#contact" onClick={() => setOpen(null)}>
          {nav.contact}<Icon name="upRight" size={16} />
        </a>
      </nav>
    </header>
  );
}
