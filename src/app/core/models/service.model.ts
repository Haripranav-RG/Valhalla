export interface Service {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly category: string;
  readonly featured: boolean;
  readonly route: string;
  readonly technologies: readonly string[];
}
