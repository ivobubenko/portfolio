import saaBadge from '../assets/certifications/web/saa.png';
import ckaBadge from '../assets/certifications/web/cka.png';
import aceBadge from '../assets/certifications/web/ace.png';

export type Certification = {
  name: string;
  issuer: string;
  credentialUrl: string;
  badge: string;
};

export const certifications: readonly Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate (SAA)',
    issuer: 'Amazon Web Services',
    credentialUrl: 'https://www.credly.com/badges/c6f6cbf7-6b3d-4032-be97-329158eb6bf4/public_url',
    badge: saaBadge,
  },
  {
    name: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'The Linux Foundation / CNCF',
    credentialUrl: 'https://www.credly.com/badges/eab5c65e-3fd6-4ee7-85aa-a9a753d48850/public_url',
    badge: ckaBadge,
  },
  {
    name: 'Google Cloud Certified – Associate Cloud Engineer (ACE)',
    issuer: 'Google Cloud',
    credentialUrl: 'https://www.credly.com/badges/c6b7a23b-d31f-4529-b6a4-b081c2c99b39/public_url',
    badge: aceBadge,
  },
];
