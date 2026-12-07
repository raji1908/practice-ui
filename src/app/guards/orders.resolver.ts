import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { EMPTY, switchMap, take } from 'rxjs';
import { isAuthenticatedSelector } from '../store/selectors/auth.selectors';
import { OrdersService } from '../services/orders.service';

@Injectable({
    providedIn: 'root'
})
export class OrdersResolver {
    store$ = inject(Store);
    router = inject(Router);
    ordersService = inject(OrdersService);

    resolve() {
        return this.store$.select(isAuthenticatedSelector).pipe(
            take(1),
            switchMap((isAuthenticated) => {
                if (!isAuthenticated) {
                    this.router.navigate(['/login']);
                    return EMPTY;
                }
                return this.ordersService.fetchOrders();
            })
        );
    }
}
