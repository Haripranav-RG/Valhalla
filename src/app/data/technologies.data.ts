import { EcosystemPlatform, TechnologyCategory } from '../core/models/technology.model';

// Technology ecosystem platforms displayed for architectural context.
// These entries do not imply official partnerships, endorsements, or client relationships.
export const ECOSYSTEM_PLATFORMS: readonly EcosystemPlatform[] = [
  { id: 'siemens', name: 'Siemens', domain: 'Industrial & Digital Systems Ecosystem' },
  { id: 'microsoft', name: 'Microsoft', domain: 'Enterprise Cloud & Developer Ecosystem' },
  { id: 'aws', name: 'AWS', domain: 'Cloud Infrastructure Ecosystem' },
  { id: 'google-cloud', name: 'Google Cloud', domain: 'Cloud & AI Platform Ecosystem' },
  { id: 'oracle', name: 'Oracle', domain: 'Enterprise Data Ecosystem' },
  { id: 'nvidia', name: 'NVIDIA', domain: 'Accelerated Compute & AI Ecosystem' },
  { id: 'adobe', name: 'Adobe', domain: 'Digital Experience Ecosystem' }
];

// Editable modern engineering stack categories (non-exhaustive reference architecture).
export const TECHNOLOGY_CATEGORIES: readonly TechnologyCategory[] = [
  {
    id: 'backend-engineering',
    code: '01',
    title: 'Backend Engineering',
    summary: 'Strongly typed APIs, event-driven workers, and deterministic business logic.',
    icon: 'server',
    stack: ['Node.js', 'TypeScript', 'Python', 'Go / JVM', 'GraphQL & REST']
  },
  {
    id: 'frontend-engineering',
    code: '02',
    title: 'Frontend Engineering',
    summary: 'Component-driven interfaces, SSR rendering, and hardware-accelerated motion.',
    icon: 'layout-grid',
    stack: ['Angular', 'TypeScript', 'SCSS Tokens', 'GSAP', 'Three.js / WebGL']
  },
  {
    id: 'ai-engineering',
    code: '03',
    title: 'AI Engineering',
    summary: 'Retrieval-augmented workflows, structured inference, and automated evaluation.',
    icon: 'brain-circuit',
    stack: ['RAG Pipelines', 'Embeddings', 'Agent Orchestration', 'Guardrails', 'Eval Suites']
  },
  {
    id: 'cloud-infrastructure',
    code: '04',
    title: 'Cloud Infrastructure',
    summary: 'Reproducible multi-region cloud environments defined through declarative code.',
    icon: 'cloud',
    stack: ['Terraform / IaC', 'Containers', 'Zero-Trust VPC', 'Edge CDN', 'IAM']
  },
  {
    id: 'database-engineering',
    code: '05',
    title: 'Database Engineering',
    summary: 'Transactional reliability, hybrid vector search, and predictable query tuning.',
    icon: 'database',
    stack: ['PostgreSQL', 'Redis', 'Vector Stores', 'Time-Series', 'Migrations']
  },
  {
    id: 'devops',
    code: '06',
    title: 'DevOps',
    summary: 'Automated verification pipelines, immutable artifacts, and full-stack telemetry.',
    icon: 'terminal',
    stack: ['GitHub Actions', 'Docker', 'Kubernetes', 'OpenTelemetry', 'CI/CD']
  }
];
