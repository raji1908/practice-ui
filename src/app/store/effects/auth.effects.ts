import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { AuthActions } from '../actions/auth.actions';
import { LoginService } from '../../services/login.service';

export class AuthEffects {
    private actions$ = inject(Actions);
    private loginService = inject(LoginService);
    login$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.login),
            switchMap(({ username, password }) =>
                this.loginService.authenticate(username, password).pipe(
                    map((response) => {
                        const token = (response as any).token;
                        return AuthActions.loginSuccess({ token });
                    }),
                    catchError((error) => of(AuthActions.loginFailure({ error })))
                )
            )
        )
    );

    loginSuccess$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.loginSuccess),
            map(() => {
                // Perform any additional actions on successful login, e.g., navigation
                console.log('Login successful, navigating to dashboard...');
                // You can use Angular's Router to navigate if needed
                return { type: '[Auth] Navigate to Orders' }; // Placeholder action
            })
        )
    )
}