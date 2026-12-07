import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {createEffect, ofType, Actions} from '@ngrx/effects';
import { tap } from 'rxjs/internal/operators/tap';

@Injectable()
export class RoutingEffects {
  private actions$ = inject(Actions);
  private router = inject(Router);

  navigateToOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType('[Auth] Navigate to Orders'),
      tap(() => {
        // Perform navigation logic here, e.g., using Angular's Router
        console.log('Navigating to customer orders...');
        // You can use Angular's Router to navigate if needed
        this.router.navigate(['/customer-orders']);
      })
    ),
    { dispatch: false } // This effect does not dispatch any new actions
  );
}