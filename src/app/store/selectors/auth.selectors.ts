import { createSelector } from "@ngrx/store";

export const authStateSelector = (state: any) => state.AuthState;

export const isAuthenticatedSelector = createSelector(
    authStateSelector,
    (authState: any) => authState.isAuthenticated
);

export const authTokenSelector = createSelector(
    authStateSelector,
    (authState: any) => authState.token
);

export const authErrorSelector = createSelector(
    authStateSelector,
    (authState: any) => authState.error
);