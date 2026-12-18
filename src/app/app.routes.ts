import { Routes } from '@angular/router';

import { Layout } from './layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { PemetaanParsel } from './pages/pemetaan-parsel/pemetaan-parsel';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Dashboard
      },
      {
        path: 'pemetaan-parsel',
        component: PemetaanParsel
      }
    ]
  }
];
