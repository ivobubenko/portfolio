import type { PortfolioContent } from '../i18n/portfolio';
import Icon from './Icon';

export default function Contact({ content }: { content: PortfolioContent }) {
  const { contact, heroCtas, profile } = content;
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="role mono"><span />{profile.location}</p>
        <h2 id="contact-title">{heroCtas.contact}</h2>
        <p>{contact.text}</p>
        <div className="actions">
          {contact.links.filter(({ title }) => title === 'LinkedIn').map(({ link }) => (
            <a className="button primary" href={link} key={link} target="_blank" rel="noreferrer">
              <Icon name="LinkedIn" />{contact.linkedin}<Icon name="upRight" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
