import { createReducer, on } from '@ngrx/store';
import { AuthActions } from '../actions/auth.actions';

export interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    error: any;
}

const initialState: AuthState = {
    isAuthenticated: false,
    token: sessionStorage.getItem('authToken') || null,
    error: null
};

export const authReducer = createReducer(
    initialState,
    on(AuthActions.login, (state) => ({
        ...state,
        isAuthenticated: false,
        token: null,
        error: null
    })),
    on(AuthActions.loginSuccess, (state, { token }) => {
        sessionStorage.setItem('authToken', token);
        return {
            ...state,
            isAuthenticated: true,
            token,
            error: null
        };
    }),
    on(AuthActions.loginFailure, (state, { error }) => ({
        ...state,
        isAuthenticated: false,
        token: null,
        error
    }))
);