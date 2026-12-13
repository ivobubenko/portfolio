import type { PortfolioContent } from '../i18n/portfolio';
import './FocusAreas.css';

const icons = {
  infrastructure: 'M6 19a4.5 4.5 0 0 1-.7-8.94 7 7 0 0 1 13.6-.86A5 5 0 0 1 18 19Z',
  kubernetes: 'M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10',
  delivery: 'M7 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM22 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM7 5h9a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h9',
  reliability: 'M2 12h5l3-9 4 18 3-9h5',
  security: 'M12 2 3.5 5.5V11q0 7 8.5 11 8.5-4 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5',
  efficiency: 'M3 7l9-5 9 5-9 5ZM3 12l9 5 9-5M3 17l9 5 9-5',
};

type FocusAreasProps = {
  areas: PortfolioContent['focusAreas'];
  labels: PortfolioContent['focusLabels'];
};

export default function FocusAreas({ areas, labels }: FocusAreasProps) {
  return (
    <div className="focus-grid">
      {areas.map(({ id, title, description, technologies, competencies }) => (
        <article key={id} id={id} tabIndex={-1}>
          <h3>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
              <path d={icons[id]} />
            </svg>
            {title}
          </h3>
          <p>{description}</p>
          <ul className="technologies" aria-label={labels.technologies}>
            {technologies.map(name => <li key={name}>{name}</li>)}
          </ul>
          <ul className="competencies" aria-label={labels.competencies}>
            {competencies.map(name => <li key={name} lang="en">{name}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
