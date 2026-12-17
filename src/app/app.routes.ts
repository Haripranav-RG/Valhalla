import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Valhalla Software Technology | Engineering the Future',
    loadComponent: () => import('./features/home/home').then((m) => m.Home)
  },
  {
    path: 'about',
    title: 'About | Valhalla Software Technology',
    loadComponent: () => import('./features/about/about').then((m) => m.About)
  },
  {
    path: 'services',
    title: 'Services | Valhalla Software Technology',
    loadComponent: () => import('./features/services/services').then((m) => m.Services)
  },
  {
    path: 'services/:slug',
    title: 'Capability | Valhalla Software Technology',
    loadComponent: () =>
      import('./features/services/service-detail').then((m) => m.ServiceDetail)
  },
  {
    path: 'solutions',
    title: 'Solutions | Valhalla Software Technology',
    loadComponent: () => import('./features/solutions/solutions').then((m) => m.Solutions)
  },
  {
    path: 'products',
    title: 'Products | Valhalla Software Technology',
    loadComponent: () => import('./features/products/products').then((m) => m.Products)
  },
  {
    path: 'work',
    title: 'Work | Valhalla Software Technology',
    loadComponent: () => import('./features/work/work').then((m) => m.Work)
  },
  {
    path: 'work/:slug',
    title: 'Case Study | Valhalla Software Technology',
    loadComponent: () => import('./features/work/work-detail').then((m) => m.WorkDetail)
  },
  {
    path: 'insights',
    title: 'Insights | Valhalla Software Technology',
    loadComponent: () => import('./features/insights/insights').then((m) => m.Insights)
  },
  {
    path: 'insights/:slug',
    title: 'Article | Valhalla Software Technology',
    loadComponent: () =>
      import('./features/insights/insight-detail').then((m) => m.InsightDetail)
  },
  {
    path: 'careers',
    title: 'Careers | Valhalla Software Technology',
    loadComponent: () => import('./features/careers/careers').then((m) => m.Careers)
  },
  {
    path: 'contact',
    title: 'Contact | Valhalla Software Technology',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact)
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Valhalla Software Technology',
    loadComponent: () =>
      import('./features/legal/privacy-policy').then((m) => m.PrivacyPolicy)
  },
  {
    path: 'terms-and-conditions',
    title: 'Terms & Conditions | Valhalla Software Technology',
    loadComponent: () =>
      import('./features/legal/terms-and-conditions').then((m) => m.TermsAndConditions)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
