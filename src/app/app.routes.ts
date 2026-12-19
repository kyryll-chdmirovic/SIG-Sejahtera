
import { Routes } from '@angular/router';

import { Layout } from './layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { PemetaanParsel } from './pages/pemetaan-parsel/pemetaan-parsel';

import { ZonaLayananGudang } from './pages/zona-layanan-gudang/zona-layanan-gudang';
import { TrenPeringkat } from './pages/tren-peringkat/tren-peringkat';
import { MutuDataSpasial } from './pages/mutu-data-spasial/mutu-data-spasial';
import { JejakAudit } from './pages/jejak-audit/jejak-audit';
import { KinerjaKurir } from './pages/kinerja-kurir/kinerja-kurir';
import { PenggunaHakAkses } from './pages/pengguna-hak-akses/pengguna-hak-akses';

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
        path: 'zona-layanan-gudang',
        component: ZonaLayananGudang
      },
      {
        path: 'pemetaan-parsel',
        component: PemetaanParsel
      },
      {
        path: 'tren-peringkat',
        component: TrenPeringkat
      },
      {
        path: 'mutu-data-spasial',
        component: MutuDataSpasial
      },
      {
        path: 'jejak-audit',
        component: JejakAudit
      },
      {
        path: 'kinerja-kurir',
        component: KinerjaKurir
      },
      {
        path: 'pengguna-hak-akses',
        component: PenggunaHakAkses
      }
    ]
  }
];
