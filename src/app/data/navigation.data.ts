import { FooterLinkGroup, NavItem } from '../core/models/navigation.model';

export const MAIN_NAVIGATION: readonly NavItem[] = [
  { label: 'HOME', path: '/', exact: true },
  { label: 'ABOUT', path: '/about' },
  { label: 'SERVICES', path: '/services' },
  { label: 'SOLUTIONS', path: '/solutions' },
  { label: 'WORK', path: '/work' },
  { label: 'INSIGHTS', path: '/insights' },
  { label: 'CAREERS', path: '/careers' },
  { label: 'CONTACT', path: '/contact' }
];

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    heading: 'Navigation',
    links: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Solutions', path: '/solutions' },
      { label: 'Products', path: '/products' },
      { label: 'Work', path: '/work' },
      { label: 'Insights', path: '/insights' },
      { label: 'Careers', path: '/careers' },
      { label: 'Contact', path: '/contact' }
    ]
  },
  {
    heading: 'Capabilities',
    links: [
      { label: 'Software Engineering', path: '/services/software-engineering' },
      { label: 'Artificial Intelligence', path: '/services/artificial-intelligence' },
      { label: 'Web Application Development', path: '/services/web-application-development' },
      { label: 'Mobile Application Development', path: '/services/mobile-application-development' },
      { label: 'Cloud Engineering', path: '/services/cloud-engineering' },
      { label: 'DevOps & Automation', path: '/services/devops-and-automation' },
      { label: 'Enterprise Solutions', path: '/services/enterprise-solutions' },
      { label: 'Technology Consulting', path: '/services/technology-consulting' }
    ]
  }
];
