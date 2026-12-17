export interface ProjectCaseStudy {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly industry: string;
  readonly classification: 'DEMONSTRATION CASE STUDY';
  readonly shortDescription: string;
  readonly challenge: string;
  readonly architectureApproach: string;
  readonly outcomeNote: string;
  readonly technologies: readonly string[];
  readonly visualVariant: 'monolith' | 'orbital' | 'lattice' | 'horizon';
  readonly featured: boolean;
  readonly route: string;
}
