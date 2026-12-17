export type EcosystemLogoId =
  | 'siemens'
  | 'microsoft'
  | 'aws'
  | 'google-cloud'
  | 'oracle'
  | 'nvidia'
  | 'adobe';

export interface EcosystemPlatform {
  readonly id: EcosystemLogoId;
  readonly name: string;
  readonly domain: string;
}

export interface TechnologyCategory {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly icon: string;
  readonly stack: readonly string[];
}
