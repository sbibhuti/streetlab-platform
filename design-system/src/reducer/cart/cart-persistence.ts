import { CartState } from "../../types/cart-types";

const CART_STORAGE_KEY = "streetlab:cart:v1";

export function loadCart(): CartState | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) {
      return undefined;
    }

    const cart: unknown = JSON.parse(storedCart);

    if (
      typeof cart !== "object" ||
      cart === null ||
      !("items" in cart) ||
      !Array.isArray(cart.items)
    ) {
      return undefined;
    }

    const isValid = cart.items.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.price === "number" &&
        Number.isFinite(item.price) &&
        item.price >= 0 &&
        typeof item.image === "string" &&
        typeof item.imageAlt === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );

    return isValid ? (cart as CartState) : undefined;
  } catch {
    return undefined;
  }
}

export function saveCart(cart: CartState): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Cart remains usable if browser storage is unavailable.
  }
}
