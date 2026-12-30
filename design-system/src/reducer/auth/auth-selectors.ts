import type { AuthState } from "./auth-slice";

export interface AuthSelectorState {
  auth: AuthState;
}

export const selectAuthUser = (state: AuthSelectorState): AuthState["user"] =>
  state.auth.user;

export const selectIsAuthenticated = (state: AuthSelectorState): boolean =>
  state.auth.isAuthenticated;
