import { certifications } from '../i18n/certifications';
import Icon from './Icon';

export default function Certifications({ title, verifyLabel }: { title: string; verifyLabel: string }) {
  return (
    <section className="credentials wrap" id="certifications" aria-labelledby="cert-heading">
      <h2 className="mono" id="cert-heading">{title}</h2>
      <div>
        {certifications.map(({ name, issuer, credentialUrl, badge }) => (
          <a key={name} href={credentialUrl} target="_blank" rel="noreferrer" aria-label={verifyLabel + ' — ' + name}>
            <img src={badge} alt={issuer} width="82" height="82" loading="lazy" decoding="async" fetchPriority="low" />
            <div>
              <h3>{name}</h3>
              <span>{verifyLabel}<Icon name="upRight" size={14} /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
