import {
  CareerTrack,
  InsightArticle,
  ProductConcept,
  SolutionArea
} from '../core/models/domain.model';

export const SOLUTIONS: readonly SolutionArea[] = [
  {
    id: 'applied-ai-systems',
    code: '01',
    title: 'Applied Enterprise AI',
    domain: 'Knowledge & Workflow Automation',
    summary:
      'Controlled AI systems integrated directly into existing enterprise permissions, audit trails, and operational workflows.',
    capabilities: [
      'Document intelligence and cited semantic search',
      'Human-in-the-loop approval pipelines',
      'Automated quality evaluation and drift checks'
    ],
    icon: 'brain-circuit'
  },
  {
    id: 'platform-modernization',
    code: '02',
    title: 'Legacy Platform Modernization',
    domain: 'Core Systems Transformation',
    summary:
      'Incremental migration from brittle monolithic platforms to modular, observable, cloud-ready services.',
    capabilities: [
      'Strangler-fig service extraction without downtime',
      'API gateway consolidation and contract governance',
      'Automated regression safety nets before cutover'
    ],
    icon: 'layers'
  },
  {
    id: 'high-trust-digital-products',
    code: '03',
    title: 'High-Trust Digital Products',
    domain: 'Customer & Operator Platforms',
    summary:
      'Precision-crafted web and mobile applications built for clarity, accessibility, and sustained daily performance.',
    capabilities: [
      'Tokenized multi-brand design systems',
      'SSR and edge-cached global delivery',
      'Strict accessibility and keyboard-first UX'
    ],
    icon: 'globe'
  },
  {
    id: 'cloud-security-foundation',
    code: '04',
    title: 'Resilient Cloud Foundations',
    domain: 'Infrastructure & DevSecOps',
    summary:
      'Repeatable landing zones, zero-trust networking, and continuous deployment workflows built for regulated standards.',
    capabilities: [
      'Declarative Terraform environment provisioning',
      'Automated container scanning and signed releases',
      'Unified metrics, tracing, and incident readiness'
    ],
    icon: 'shield-check'
  }
];

export const PRODUCTS: readonly ProductConcept[] = [
  {
    id: 'valhalla-core-ui',
    code: 'VH-01',
    name: 'Valhalla Spatial Web Architecture',
    stage: 'Architecture Preview',
    tagline: 'Modular SSR + WebGL foundation for high-craft corporate digital experiences.',
    description:
      'An internal engineering blueprint combining Angular static prerendering, progressive Three.js scene lifecycle control, and reduced-motion accessibility.',
    focusAreas: ['SSR Safety', 'WebGL Lifecycle Disposal', 'Core Web Vitals']
  },
  {
    id: 'valhalla-eval-workbench',
    code: 'VH-02',
    name: 'Valhalla AI Evaluation Blueprint',
    stage: 'Concept Blueprint',
    tagline: 'Structured testing framework for enterprise retrieval and workflow agents.',
    description:
      'A conceptual architecture focused on deterministic regression benchmarks, citation fidelity, and latency profiling before AI systems reach production.',
    focusAreas: ['Benchmark Datasets', 'Citation Grounding', 'Cost Telemetry']
  }
];

export const INSIGHTS: readonly InsightArticle[] = [
  {
    id: 'engineering-webgl-with-ssr',
    slug: 'engineering-webgl-with-ssr',
    category: 'WEB ARCHITECTURE',
    title: 'Designing Cinematic 3D Web Experiences Without Sacrificing SSR or Core Web Vitals',
    excerpt:
      'How to isolate Three.js behind browser-only lifecycles, respect reduced-motion preferences, and keep initial JS payloads lean.',
    readTime: '5 MIN READ',
    statusLabel: 'EDITORIAL DRAFT',
    keyTakeaways: [
      'Never reference window, document, or WebGL contexts during server rendering.',
      'Lazy-load Three.js via dynamic import so non-3D routes pay zero bundle cost.',
      'Always provide a deliberate architectural CSS fallback when WebGL is unavailable.'
    ],
    sections: [
      {
        heading: 'Separation of Rendering Concerns',
        body: 'In modern Angular applications using static prerendering or SSR, the critical initial HTML and typography must render immediately without waiting for WebGL initialization. Isolating the 3D scene inside afterNextRender guarantees server builds stay deterministic.'
      },
      {
        heading: 'Lifecycle Discipline and Disposal',
        body: 'Every geometry, material, texture, and WebGLRenderer created for a route must be explicitly disposed on component destruction, alongside canceling animation frames and disconnecting resize observers.'
      }
    ]
  },
  {
    id: 'pragmatic-ai-systems',
    slug: 'pragmatic-ai-systems',
    category: 'ARTIFICIAL INTELLIGENCE',
    title: 'Beyond Demos: Engineering Reliable AI Systems for Enterprise Environments',
    excerpt:
      'Why production AI succeeds on data boundaries, deterministic guardrails, and continuous evaluation rather than prompt tricks.',
    readTime: '6 MIN READ',
    statusLabel: 'EDITORIAL DRAFT',
    keyTakeaways: [
      'Access control must be enforced at retrieval time, not only at presentation time.',
      'Automated evaluation suites catch regressions when prompts or models change.',
      'Fallback paths keep critical business workflows resilient when external providers degrade.'
    ],
    sections: [
      {
        heading: 'Security and Data Isolation',
        body: 'Enterprise knowledge bases carry strict permission boundaries. Any retrieval pipeline must respect document-level authorization before context ever reaches an inference call.'
      },
      {
        heading: 'Measurable Reliability',
        body: 'Treating AI behavior like testable software—with curated golden test sets, latency budgets, and structured schema validation—transforms experimental prototypes into dependable infrastructure.'
      }
    ]
  },
  {
    id: 'architecture-for-longevity',
    slug: 'architecture-for-longevity',
    category: 'SOFTWARE ENGINEERING',
    title: 'Architectural Simplicity: Building Systems That Remain Changeable Five Years Later',
    excerpt:
      'Pragmatic guidelines for avoiding premature complexity while keeping boundaries clean enough for future growth.',
    readTime: '4 MIN READ',
    statusLabel: 'EDITORIAL DRAFT',
    keyTakeaways: [
      'Keep domain models decoupled from delivery frameworks and temporary UI trends.',
      'Invest in strict typing and automated checks before introducing distributed microservices.',
      'Document architectural trade-offs where future engineers will look for them.'
    ],
    sections: [
      {
        heading: 'Boundaries Before Distribution',
        body: 'A well-structured modular monolith often outperforms a premature microservice sprawl in both reliability and iteration speed. Clear internal interfaces make future extraction straightforward when scale genuinely demands it.'
      }
    ]
  }
];

export const CAREER_TRACKS: readonly CareerTrack[] = [
  {
    id: 'principal-software-engineer',
    discipline: 'Full-Stack & Platform Engineering',
    focus: 'TypeScript, Angular, Distributed Backend Systems',
    summary:
      'For engineers who care deeply about clean domain modeling, resilient APIs, and end-to-end production quality.',
    status: 'Expressions of Interest'
  },
  {
    id: 'applied-ai-engineer',
    discipline: 'Applied AI & Data Systems',
    focus: 'Retrieval Pipelines, Evaluation, Python / Cloud Runtimes',
    summary:
      'For builders focused on turning modern AI capabilities into verifiable, secure, low-latency enterprise workflows.',
    status: 'Expressions of Interest'
  },
  {
    id: 'creative-frontend-engineer',
    discipline: 'Creative Frontend & Spatial Web',
    focus: 'Angular, Design Systems, GSAP, Three.js / WebGL',
    summary:
      'For engineers bridging visual precision, fluid motion design, accessibility, and strict performance budgets.',
    status: 'Expressions of Interest'
  }
];
