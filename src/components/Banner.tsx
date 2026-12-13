import type { PortfolioContent } from '../i18n/portfolio';
import Icon from './Icon';
import Topology from './Topology';
import './Banner.css';

export default function Banner({ content, paused, onPause }: {
  content: PortfolioContent; paused: boolean; onPause: () => void;
}) {
  const { profile, brand, heroCtas, contact, topology } = content;
  return (
    <section className="hero" aria-labelledby="engineer-name engineer-role">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p id="engineer-role" className="role mono"><span />{profile.role}</p>
          <h1 id="headline">{profile.headline[0]} <span>{profile.headline[1]}</span></h1>
          <p className="intro">{profile.intro}<strong id="engineer-name">{brand.displayName}</strong>. {profile.bio}</p>
          <div className="actions">
            <a className="button primary" href="#experience">{heroCtas.experience}<Icon name="down" /></a>
            <a className="button" href="#projects">{heroCtas.projects}<Icon name="upRight" /></a>
          </div>
          <div className="social">
            <span><Icon name="pin" size={16} />{profile.location}</span>
            {contact.links.map(({ title, link }) => (title === 'GitHub' || title === 'LinkedIn') &&
              <a key={link} href={link} target="_blank" rel="noreferrer" aria-label={title}>
                <Icon name={title} size={20} />
              </a>
            )}
          </div>
        </div>
        <div className="art">
          <Topology content={content} />
          <button className="pause" aria-label={paused ? topology.play : topology.pause} onClick={onPause}>
            <Icon name={paused ? 'play' : 'pause'} size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
