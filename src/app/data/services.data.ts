import { Service } from '../core/models/service.model';

// Illustrative capability definitions. Update descriptions and deliverables with approved company scope.
export const SERVICES: readonly Service[] = [
  {
    id: 'software-engineering',
    slug: 'software-engineering',
    title: 'Software Engineering',
    description:
      'End-to-end architecture and implementation of resilient, maintainable software platforms built for critical workloads.',
    extendedOverview:
      'We design clean domain boundaries, strongly typed APIs, and testable core systems that remain dependable as business complexity scales.',
    icon: 'code-2',
    category: 'CORE ENGINEERING',
    featured: true,
    route: '/services/software-engineering',
    technologies: ['TypeScript', 'Node.js', 'Python', '.NET / Java', 'REST & GraphQL'],
    deliverables: [
      'Domain-driven system architecture & technical specifications',
      'Production-hardened backend services and API contracts',
      'Automated test suites and maintainability baselines'
    ],
    architectureFocus: [
      'Modular service boundaries',
      'Zero-downtime release readiness',
      'Strict observability and error tracing'
    ]
  },
  {
    id: 'artificial-intelligence',
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    description:
      'Practical applied AI systems, retrieval workflows, and intelligent automation grounded in verifiable data pipelines.',
    extendedOverview:
      'From structured knowledge retrieval to agentic decision support, we build AI systems with clear evaluation benchmarks, guardrails, and human oversight.',
    icon: 'brain-circuit',
    category: 'INTELLIGENCE',
    featured: true,
    route: '/services/artificial-intelligence',
    technologies: ['LLM Orchestration', 'RAG Pipelines', 'Python', 'Vector Indexing', 'Evaluation Harnesses'],
    deliverables: [
      'AI readiness and use-case feasibility assessments',
      'Grounded document retrieval and workflow automation engines',
      'Latency, accuracy, and safety monitoring instrumentation'
    ],
    architectureFocus: [
      'Deterministic guardrails around probabilistic models',
      'Private data isolation and access control',
      'Cost-aware model routing and caching'
    ]
  },
  {
    id: 'web-application-development',
    slug: 'web-application-development',
    title: 'Web Application Development',
    description:
      'High-performance web applications, SSR platforms, and interactive digital experiences engineered with strict UX craft.',
    extendedOverview:
      'We combine modern Angular architectures, server-side rendering, accessible semantics, and refined motion design to deliver fast, memorable web products.',
    icon: 'globe',
    category: 'EXPERIENCE',
    featured: true,
    route: '/services/web-application-development',
    technologies: ['Angular', 'TypeScript', 'SSR / Prerendering', 'GSAP', 'WebGL / Three.js'],
    deliverables: [
      'Component design systems and tokenized SCSS foundations',
      'SEO-ready SSR & statically prerendered web applications',
      'WCAG-conscious accessibility and Core Web Vitals tuning'
    ],
    architectureFocus: [
      'Lazy-loaded route boundaries',
      'Sub-2.5s LCP performance targets',
      'Progressive enhancement for 3D and motion'
    ]
  },
  {
    id: 'mobile-application-development',
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    description:
      'Responsive native and cross-platform mobile experiences engineered for reliability, offline resilience, and fluid UX.',
    extendedOverview:
      'Designed around real-world connectivity constraints, responsive gesture ergonomics, and secure API synchronization across iOS and Android.',
    icon: 'smartphone',
    category: 'MOBILITY',
    featured: true,
    route: '/services/mobile-application-development',
    technologies: ['iOS / Android', 'Cross-Platform UI', 'Offline Sync', 'Biometric Auth'],
    deliverables: [
      'Mobile architecture and synchronized state layer',
      'Adaptive UI tuned for diverse device form factors',
      'Automated release pipelines and telemetry instrumentation'
    ],
    architectureFocus: [
      'Low-memory footprint and battery efficiency',
      'Secure local storage and token lifecycle',
      'Graceful degraded-network behavior'
    ]
  },
  {
    id: 'cloud-engineering',
    slug: 'cloud-engineering',
    title: 'Cloud Engineering',
    description:
      'Secure, multi-environment cloud foundations engineered for high availability, predictable cost, and operational clarity.',
    extendedOverview:
      'We architect cloud topologies using infrastructure-as-code so environments remain reproducible, auditable, and resilient across workloads.',
    icon: 'cloud',
    category: 'INFRASTRUCTURE',
    featured: true,
    route: '/services/cloud-engineering',
    technologies: ['AWS / Azure / GCP', 'Terraform / IaC', 'Containers', 'Zero-Trust Networking'],
    deliverables: [
      'Infrastructure-as-code blueprints and environment isolation',
      'Identity, secrets management, and network segmentation',
      'Disaster recovery and backup verification architecture'
    ],
    architectureFocus: [
      'Least-privilege IAM posture',
      'Automated horizontal scaling',
      'Clear cost attribution per workload'
    ]
  },
  {
    id: 'devops-and-automation',
    slug: 'devops-and-automation',
    title: 'DevOps and Automation',
    description:
      'Continuous delivery pipelines, automated quality gates, and observability stacks that accelerate safe engineering velocity.',
    extendedOverview:
      'We eliminate manual deployment friction through deterministic CI/CD pipelines, automated security checks, and unified runtime telemetry.',
    icon: 'workflow',
    category: 'DELIVERY',
    featured: true,
    route: '/services/devops-and-automation',
    technologies: ['GitHub Actions', 'Docker', 'Kubernetes', 'OpenTelemetry', 'CI/CD'],
    deliverables: [
      'Automated build, lint, test, and security scanning pipelines',
      'Containerized deployment workflows with rollback safeguards',
      'Structured logging, metrics, and alerting baselines'
    ],
    architectureFocus: [
      'Reproducible build artifacts',
      'Fast feedback loops for engineering teams',
      'Mean-time-to-recovery reduction'
    ]
  },
  {
    id: 'enterprise-solutions',
    slug: 'enterprise-solutions',
    title: 'Enterprise Solutions',
    description:
      'Integrated business platforms, legacy modernization, and data-interchange architectures tailored for complex organizations.',
    extendedOverview:
      'We bridge fragmented operational tools into cohesive, auditable enterprise systems without disrupting mission-critical continuity.',
    icon: 'building-2',
    category: 'ENTERPRISE',
    featured: true,
    route: '/services/enterprise-solutions',
    technologies: ['System Integration', 'Event Streams', 'SSO / RBAC', 'PostgreSQL'],
    deliverables: [
      'Legacy system modernization roadmaps and strangler-fig migrations',
      'Role-based access control and audit-trail compliance layers',
      'Reliable ERP, CRM, and data warehouse integrations'
    ],
    architectureFocus: [
      'Strict data integrity and auditability',
      'Phased low-risk rollout strategies',
      'Long-term vendor neutrality'
    ]
  },
  {
    id: 'technology-consulting',
    slug: 'technology-consulting',
    title: 'Technology Consulting',
    description:
      'Principal-level architectural reviews, technical due diligence, and pragmatic roadmaps for high-stakes technology decisions.',
    extendedOverview:
      'When teams face critical build-versus-buy choices, scaling bottlenecks, or AI adoption strategy, we provide clear, unbiased engineering guidance.',
    icon: 'compass',
    category: 'ADVISORY',
    featured: true,
    route: '/services/technology-consulting',
    technologies: ['Architecture Audit', 'AI Strategy', 'Performance Profiling', 'Technical Roadmaps'],
    deliverables: [
      'Comprehensive codebase, security, and performance audits',
      'System architecture blueprints and team topology recommendations',
      'Phased execution plans with clear risk mitigation'
    ],
    architectureFocus: [
      'Evidence-based engineering trade-offs',
      'Alignment between technology and business outcomes',
      'Pragmatic simplification over unnecessary complexity'
    ]
  }
];
