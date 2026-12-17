export interface SolutionArea {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly domain: string;
  readonly summary: string;
  readonly capabilities: readonly string[];
  readonly icon: string;
}

export interface ProductConcept {
  readonly id: string;
  readonly code: string;
  readonly name: string;
  readonly stage: 'Concept Blueprint' | 'Architecture Preview';
  readonly tagline: string;
  readonly description: string;
  readonly focusAreas: readonly string[];
}

export interface InsightArticle {
  readonly id: string;
  readonly slug: string;
  readonly category: string;
  readonly title: string;
  readonly excerpt: string;
  readonly readTime: string;
  readonly statusLabel: 'EDITORIAL DRAFT';
  readonly keyTakeaways: readonly string[];
  readonly sections: readonly { readonly heading: string; readonly body: string }[];
}

export interface CareerTrack {
  readonly id: string;
  readonly discipline: string;
  readonly focus: string;
  readonly summary: string;
  readonly status: 'Expressions of Interest';
}
