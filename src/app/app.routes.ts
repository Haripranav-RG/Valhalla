import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Valhalla | Software Technology', loadComponent: () => import('./features/home/home').then(m => m.Home) },
  { path: 'about', title: 'About | Valhalla', loadComponent: () => import('./features/about/about').then(m => m.About) },
  { path: 'services', title: 'Services | Valhalla', loadComponent: () => import('./features/services/services').then(m => m.Services) },
  { path: 'solutions', title: 'Solutions | Valhalla', loadComponent: () => import('./features/solutions/solutions').then(m => m.Solutions) },
  { path: 'products', title: 'Products | Valhalla', loadComponent: () => import('./features/products/products').then(m => m.Products) },
  { path: 'work', title: 'Our Work | Valhalla', loadComponent: () => import('./features/work/work').then(m => m.Work) },
  { path: 'insights', title: 'Insights | Valhalla', loadComponent: () => import('./features/insights/insights').then(m => m.Insights) },
  { path: 'careers', title: 'Careers | Valhalla', loadComponent: () => import('./features/careers/careers').then(m => m.Careers) },
  { path: 'contact', title: 'Contact | Valhalla', loadComponent: () => import('./features/contact/contact').then(m => m.Contact) },
  { path: '**', redirectTo: '' }
];
