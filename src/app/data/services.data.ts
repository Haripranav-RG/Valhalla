import { Service } from '../core/models/service.model';

// Draft positioning only. Validate these offerings against the actual company portfolio.
export const SERVICES: readonly Service[] = [
  { id: 'software-engineering', title: 'Software Engineering', description: 'Reliable, scalable digital products engineered around real business needs.', icon: 'code', category: 'Engineering', featured: true, route: '/services', technologies: ['Web', 'Backend', 'Integration'] },
  { id: 'artificial-intelligence', title: 'Artificial Intelligence', description: 'Practical intelligent systems that turn complex workflows into useful outcomes.', icon: 'brain-circuit', category: 'Intelligence', featured: true, route: '/services', technologies: ['AI', 'Automation', 'Data'] },
  { id: 'cloud-platforms', title: 'Cloud & Platforms', description: 'Secure, observable and resilient foundations for modern applications.', icon: 'cloud', category: 'Infrastructure', featured: true, route: '/services', technologies: ['Cloud', 'DevOps', 'Security'] },
  { id: 'digital-experiences', title: 'Digital Experiences', description: 'Thoughtful web and mobile experiences designed around people.', icon: 'monitor-smartphone', category: 'Experience', featured: true, route: '/services', technologies: ['Web', 'Mobile', 'UX'] }
];
