import type { PortfolioContent } from '../i18n/portfolio';
import Icon from './Icon';

export default function Research({ content }: { content: PortfolioContent }) {
  const { projects, publications, projectCtas, sections } = content;
  return (
    <>
      {projects.map(({ title, description, outcome, link, technology, cta }) => (
        <article className="project" key={title} data-reveal>
          <div>
            <span className="mono">{sections.project} / {technology}</span>
            <h3>{title}</h3>
          </div>
          <div>
            <p>{description}</p>
            <p>{outcome}</p>
            <a className="button" href={link} target="_blank" rel="noreferrer">{cta}<Icon name="upRight" /></a>
          </div>
          {link === 'https://terrasvk.com/' && (
            <iframe
              className="project-map"
              title="terraSVK – interaktívna 3D mapa Slovenska"
              src="https://terrasvk.com/?view=overview&amp;cam=0%2C0%2C0%2C-0.000003%2C0.808019%2C0.589156&amp;embed=1"
              loading="lazy"
            />
          )}
        </article>
      ))}
      {publications.map(({ title, venue, authors, status, link }) => (
        <article className="paper" key={title} data-reveal>
          <div>
            <span className="mono">{sections.publication}</span>
            <p>{venue}</p>
            <small>{status}</small>
          </div>
          <div>
            <h3 lang="en">{title}</h3>
            <p>{authors.join(', ')}</p>
            <a className="text-link" href={link} target="_blank" rel="noreferrer">{projectCtas.publication}<Icon name="upRight"/></a>
          </div>
        </article>
      ))}
    </>
  );
}
