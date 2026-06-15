import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard';
import { TransactionDetailComponent } from './pages/transaction-detail';
import { AnalyticsComponent } from './pages/analytics';
import { SandboxComponent } from './pages/sandbox';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'transaction/:id', component: TransactionDetailComponent },
  { path: 'analytics', component: AnalyticsComponent },
  { path: 'sandbox', component: SandboxComponent },
  { path: '**', redirectTo: 'dashboard' }
];
