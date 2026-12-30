import { configureStore } from "@reduxjs/toolkit";

import { cartReducer } from "../reducer/cart/cart-slice";
import { authReducer } from "../reducer/auth/auth-slice";

export const makeStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
      auth: authReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
