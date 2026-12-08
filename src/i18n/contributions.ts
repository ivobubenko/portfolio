
import type { Language } from './portfolio';

export type Contribution = {
  id: string;
  tech: readonly string[];
} & Record<Language, { title: string; description: string }>;

export const contributionCopy = {
  en: {
    title: 'Areas of Expertise',
    subtitle:
      'Cloud infrastructure, engineering automation, security and system reliability.',
  },
  sk: {
    title: 'Odborné zameranie',
    subtitle:
      'Cloudová infraštruktúra, automatizácia, bezpečnosť a spoľahlivosť systémov.',
  },
};

// Generalized professional experience.
// Publish only after disclosure approval.

export const contributions: readonly Contribution[] = [
  {
    id: 'infrastructure',
    tech: ['AWS', 'Terraform', 'IaC'],
    en: {
      title: 'Cloud Infrastructure',
      description:
        'Design and management of cloud infrastructure, development of reusable Terraform templates and automated resource provisioning.',
    },
    sk: {
      title: 'Cloudová infraštruktúra',
      description:
        'Návrh a správa cloudovej infraštruktúry, tvorba Terraform šablón a automatizácia nasadzovania cloudových zdrojov.',
    },
  },
  {
    id: 'platform',
    tech: ['Kubernetes', 'EKS', 'AKS', 'Helm'],
    en: {
      title: 'Kubernetes & Platform Engineering',
      description:
        'Management of Kubernetes environments, deployment of containerized applications and automation of platform operations.',
    },
    sk: {
      title: 'Kubernetes a platformové inžinierstvo',
      description:
        'Správa Kubernetes prostredí, nasadzovanie kontajnerových aplikácií a automatizácia prevádzky platforiem.',
    },
  },
  {
    id: 'delivery',
    tech: ['Git', 'CI/CD', 'GitHub Actions', 'GitLab CI'],
    en: {
      title: 'CI/CD & Software Delivery',
      description:
        'Development of CI/CD pipelines and improvement of engineering workflows, with a focus on automation, code quality and reliable deployments.',
    },
    sk: {
      title: 'CI/CD a vývojové procesy',
      description:
        'Tvorba CI/CD pipeline a zlepšovanie vývojových procesov s dôrazom na automatizáciu, kvalitu kódu a spoľahlivé nasadzovanie.',
    },
  },
  {
    id: 'observability',
    tech: ['Grafana', 'Prometheus', 'Loki', 'Alloy'],
    en: {
      title: 'Observability & Reliability',
      description:
        'Implementation of monitoring and logging solutions, troubleshooting of operational issues and improvements to infrastructure reliability.',
    },
    sk: {
      title: 'Monitoring a spoľahlivosť systémov',
      description:
        'Budovanie monitorovacích riešení, centralizovaný zber logov, diagnostika prevádzkových problémov a zvyšovanie spoľahlivosti infraštruktúry.',
    },
  },
  {
    id: 'security',
    tech: ['IAM', 'DevSecOps', 'Trivy', 'Cosign'],
    en: {
      title: 'Cloud Security & DevSecOps',
      description:
        'Cloud access management, infrastructure security and integration of automated security checks into CI/CD workflows.',
    },
    sk: {
      title: 'Cloudová bezpečnosť a DevSecOps',
      description:
        'Správa prístupových oprávnení, zabezpečenie cloudovej infraštruktúry a integrácia bezpečnostných kontrol do CI/CD.',
    },
  },
  {
    id: 'cost',
    tech: ['FinOps', 'Resource Management', 'Karpenter'],
    en: {
      title: 'Infrastructure & Cost Optimization',
      description:
        'Analysis of cloud resource utilization, capacity and operational costs to identify opportunities for infrastructure optimization.',
    },
    sk: {
      title: 'Optimalizácia infraštruktúry a nákladov',
      description:
        'Analýza využitia cloudových zdrojov, kapacít a prevádzkových nákladov s cieľom identifikovať možnosti optimalizácie.',
    },
  },
];
