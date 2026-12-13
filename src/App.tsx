import { useEffect, useState } from 'react';
import Navbar from './layout/Navbar';
import Banner from './components/Banner';
import Contact from './components/Contact';
import ProjectsTimeline from './components/ProjectsTimeline';
import FocusAreas from './components/FocusAreas';
import Certifications from './components/Certifications';
import Research from './components/Research';
import Icon from './components/Icon';
import { getPortfolioContent, type Language } from './i18n/portfolio';

function useMotion() {
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle('visible', isIntersecting);
        if (isIntersecting && target.hasAttribute('data-reveal')) {
          target.classList.add('revealed');
          observer.unobserve(target);
        }
      }
    });
    document.querySelectorAll('.art, [data-reveal]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function App({ language }: { language: Language }) {
  const [paused, setPaused] = useState(false);
  const content = getPortfolioContent(language);
  const { sections, brand, education } = content;
  useMotion();

  return (
    <div className={paused ? 'paused' : undefined}>
      <Navbar content={content} language={language} />
      <main id="home" tabIndex={-1}>
        <Banner content={content} paused={paused} onPause={() => setPaused(!paused)} />
        <Certifications title={sections.certifications} verifyLabel={content.verifyCredential} />
        <div className="wrap">
          <section id="focus" className="section">
            <h2><span>01</span>{sections.focus}</h2>
            <FocusAreas areas={content.focusAreas} labels={content.focusLabels} />
          </section>
          <section id="experience" className="section">
            <h2 data-reveal><span>02</span>{sections.experience}</h2>
            <ProjectsTimeline experience={content.experience} />
          </section>
          <section id="projects" className="section">
            <h2 data-reveal><span>03</span>{sections.projects}</h2>
            <Research content={content} />
          </section>
          <section id="about" className="section">
            <h2 data-reveal><span>04</span>{sections.about}</h2>
            <div className="background" data-reveal>
              <div>
                <p>{content.about}</p>
                <h3 className="mono" id="languages">{sections.languages}</h3>
                <p>{content.languages.join(' · ')}</p>
              </div>
              <div id="education">
                <h3 className="mono">{sections.education}</h3>
                {education.map(({ program, school, period, details }) => (
                  <article key={program}>
                    <p className="period">{period}</p>
                    <h4>{program}</h4>
                    <p>{school}</p>
                    {details?.map(detail => <p key={detail}>{detail}</p>)}
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
        <Contact content={content} />
      </main>
      <footer className="wrap">
        <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {brand.copyrightName} · {content.footer.builtWith}</p>
        <a href="#home" aria-label={content.nav.home}><Icon name="up" /></a>
      </footer>
    </div>
  );
}
