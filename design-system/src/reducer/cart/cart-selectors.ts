import type { CartState } from "../../types/cart-types";

interface StateWithCart {
  cart: CartState;
}

export const selectCartItems = (state: StateWithCart) => state.cart.items;

export const selectCartCount = (state: StateWithCart) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartSubtotal = (state: StateWithCart) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

export const selectCartItemQuantity = (
  state: StateWithCart,
  productId: string,
) => state.cart.items.find((item) => item.id === productId)?.quantity ?? 0;
