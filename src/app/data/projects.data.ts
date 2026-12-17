import { ProjectCaseStudy } from '../core/models/project.model';

// Clearly marked demonstration case studies until verified production engagements are supplied.
export const PROJECTS: readonly ProjectCaseStudy[] = [
  {
    id: 'aegis-intelligence-fabric',
    slug: 'aegis-intelligence-fabric',
    name: 'Aegis Intelligence Fabric',
    industry: 'Industrial Operations & AI',
    classification: 'DEMONSTRATION CASE STUDY',
    shortDescription:
      'Demonstration blueprint for an enterprise retrieval and telemetry synthesis platform uniting operational documents and real-time diagnostics.',
    challenge:
      'Large engineering organizations often struggle with fragmented technical manuals, sensor logs, and incident histories across isolated repositories.',
    architectureApproach:
      'Designed as a modular event ingestion layer paired with permission-aware vector retrieval, deterministic citation tracking, and an Angular operator console.',
    outcomeNote:
      'Illustrative reference architecture demonstrating Valhalla AI engineering patterns. Replace with verified client outcomes prior to launch.',
    technologies: ['Angular', 'Python', 'PostgreSQL + pgvector', 'OpenTelemetry', 'Cloud Containers'],
    visualVariant: 'monolith',
    featured: true,
    route: '/work/aegis-intelligence-fabric'
  },
  {
    id: 'nordic-cloud-control-plane',
    slug: 'nordic-cloud-control-plane',
    name: 'Helios Multi-Region Control Plane',
    industry: 'Cloud Infrastructure & FinOps',
    classification: 'DEMONSTRATION CASE STUDY',
    shortDescription:
      'Demonstration architecture for an internal developer portal standardizing Kubernetes provisioning, policy checks, and environment observability.',
    challenge:
      'Platform teams need self-service environment provisioning without compromising security boundaries, compliance baselines, or budget visibility.',
    architectureApproach:
      'Built around declarative Infrastructure-as-Code templates, automated policy-as-code gates in CI/CD, and a role-aware telemetry web dashboard.',
    outcomeNote:
      'Illustrative reference architecture demonstrating Valhalla cloud and DevOps patterns.',
    technologies: ['Terraform', 'Kubernetes', 'TypeScript', 'GitHub Actions', 'Zero-Trust IAM'],
    visualVariant: 'orbital',
    featured: true,
    route: '/work/nordic-cloud-control-plane'
  },
  {
    id: 'vanguard-digital-flagship',
    slug: 'vanguard-digital-flagship',
    name: 'Vanguard Spatial Web Flagship',
    industry: 'Enterprise Digital Experience',
    classification: 'DEMONSTRATION CASE STUDY',
    shortDescription:
      'Demonstration showcase combining statically prerendered Angular SSR with progressive WebGL visual storytelling and strict Core Web Vitals.',
    challenge:
      'High-impact brand experiences frequently suffer from heavy runtime bundles, broken SEO crawlability, and poor mobile responsiveness.',
    architectureApproach:
      'Isolated Three.js initialization to post-render browser lifecycles, lazy-loaded heavy modules, and provided clean static fallbacks and reduced-motion support.',
    outcomeNote:
      'Illustrative reference architecture demonstrating Valhalla web and 3D engineering discipline.',
    technologies: ['Angular SSR', 'Three.js', 'GSAP ScrollTrigger', 'SCSS Design System'],
    visualVariant: 'lattice',
    featured: true,
    route: '/work/vanguard-digital-flagship'
  }
];
