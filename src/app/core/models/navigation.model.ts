export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly exact?: boolean;
}

export interface FooterLinkGroup {
  readonly heading: string;
  readonly links: readonly NavItem[];
}
