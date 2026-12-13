import type { Experience } from '../i18n/portfolio';

export default function ProjectsTimeline({ experience }: { experience: Experience[] }) {
  return (
    <ol className="timeline">
      {experience.map(({ company, period, role, details }) => (
        <li key={company} data-reveal>
          <div>
            <p className="period">{period}</p>
            <h3>{role}</h3>
            <p className="company">{company}</p>
          </div>
          <ul>{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </li>
      ))}
    </ol>
  );
}
