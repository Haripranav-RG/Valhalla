export interface Service {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly extendedOverview: string;
  readonly icon: string;
  readonly category: string;
  readonly featured: boolean;
  readonly route: string;
  readonly technologies: readonly string[];
  readonly deliverables: readonly string[];
  readonly architectureFocus: readonly string[];
}
