import { Routes } from '@angular/router';
import { Layout } from './Components/layout/layout';
import { Clientes } from './Components/pages/clientes/clientes';
import { Cuentas } from './Components/pages/cuentas/cuentas';
import { Movimientos } from './Components/pages/movimientos/movimientos';
import { Reportes } from './Components/pages/reportes/reportes';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'clientes' },
      { path: 'clientes', component: Clientes },
      { path: 'cuentas', component: Cuentas },
      { path: 'movimientos', component: Movimientos },
      { path: 'reportes', component: Reportes },
    ],
  },
  { path: '**', redirectTo: '' },
];
