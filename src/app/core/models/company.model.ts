export interface EngineeringPrinciple {
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly icon: string;
}

export interface CompanyInfo {
  readonly name: string;
  readonly wordmarkDisplay: string;
  readonly subtitle: string;
  readonly philosophy: string;
  readonly heroStatement: string;
  readonly heroDescription: string;
  readonly footerTagline: string;
  readonly heroPillars: readonly string[];
  readonly engineeringPrinciples: readonly EngineeringPrinciple[];
  readonly contactPlaceholderNote: string;
  readonly socialPlaceholders: readonly { readonly label: string; readonly status: string }[];
}
