import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { OrdersResolver } from './guards/orders.resolver';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  { path: 'admin-orders', 
    loadComponent: () => import('./components/admin-orders/admin-orders.component').then(m => m.AdminOrdersComponent),
    // canActivate: [AdminAuthGuard]
  },
  { path: 'customer-orders', 
    loadComponent: () => import('./components/customer-orders/customer-orders').then(m => m.CustomerOrders),
    // canActivate: [CustomerAuthGuard],
    resolve: { orders: () => inject(OrdersResolver).resolve() },
  },
  { path: '**', redirectTo: 'login' },
];
