import type { PortfolioContent } from '../i18n/portfolio';
import Icon from './Icon';

export default function Research({ content }: { content: PortfolioContent }) {
  const { projects, publications, projectCtas, sections } = content;
  return (
    <>
      {projects.map(({ title, description, outcome, link, technology, cta, architecture, architectureAlt, diagramWidth, diagramHeight }) => (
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
          <details className="architecture">
            <summary>{projectCtas.architecture}</summary>
            <a className="text-link" href={architecture} target="_blank" rel="noreferrer">
              <img src={architecture} alt={architectureAlt} width={diagramWidth} height={diagramHeight} loading="lazy" />
              <span>{projectCtas.fullSize} <Icon name="upRight" /></span>
            </a>
          </details>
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
