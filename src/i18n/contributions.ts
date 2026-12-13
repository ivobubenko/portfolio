export const contributions = [
  {
    id: 'infrastructure',
    technologies: ['AWS', 'Microsoft Azure', 'Terraform', 'VPC', 'EC2', 'S3'],
    competencies: ['Infrastructure as Code', 'Cloud Networking', 'Infrastructure Automation'],
  },
  {
    id: 'kubernetes',
    technologies: ['Kubernetes', 'Amazon EKS', 'Azure AKS', 'Docker', 'Helm', 'Helmfile', 'Argo CD', 'Karpenter'],
    competencies: ['Container Orchestration', 'GitOps', 'Platform Engineering'],
  },
  {
    id: 'delivery',
    technologies: ['GitHub Actions', 'GitLab CI/CD', 'Git', 'Bash'],
    competencies: [
      'Continuous Integration', 'Continuous Delivery', 'Reusable Workflows',
      'Deployment Automation', 'Development Workflows',
    ],
  },
  {
    id: 'reliability',
    technologies: ['Prometheus', 'Grafana', 'Loki', 'Grafana Alloy', 'Alertmanager', 'CloudWatch'],
    competencies: [
      'Observability', 'Centralized Logging', 'Troubleshooting',
      'Incident Response', 'Infrastructure Recovery',
    ],
  },
  {
    id: 'security',
    technologies: ['AWS IAM', 'OIDC', 'Trivy', 'CodeQL', 'Cosign'],
    competencies: [
      'Least Privilege', 'SBOM', 'Artifact Signing', 'Vulnerability Scanning',
      'Software Supply Chain Security',
    ],
  },
  {
    id: 'efficiency',
    technologies: ['AWS Budgets', 'Karpenter', 'Amazon EC2'],
    competencies: ['FinOps', 'Cost Analysis', 'Resource Optimization', 'Capacity Analysis'],
  },
] as const;
