"use client";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logout } from "../reducer/auth/auth-slice";
import {
  selectAuthUser,
  selectIsAuthenticated,
} from "../reducer/auth/auth-selectors";

export function useAuth() {
  const dispatch = useAppDispatch();

  const user = useAppSelector(selectAuthUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const handleLogout = () => {
    dispatch(logout());
  };

  return {
    user,
    isAuthenticated,
    logout: handleLogout,
  };
}
