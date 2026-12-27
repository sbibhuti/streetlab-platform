import { describe, expect, it } from "vitest";

import {
  selectCartItems,
  selectCartCount,
  selectCartSubtotal,
  selectCartItemQuantity,
} from "./cart-selectors";

import type { CartState } from "../../types/cart-types";

interface TestRootState {
  cart: CartState;
}

const createState = (): TestRootState => ({
  cart: {
    items: [
      {
        id: "product-1",
        name: "French Fries",
        price: 4.99,
        image: "/images/fries.jpg",
        imageAlt: "Golden French fries",
        quantity: 2,
      },
      {
        id: "product-2",
        name: "Burger",
        price: 8.99,
        image: "/images/burger.jpg",
        imageAlt: "Fresh burger",
        quantity: 1,
      },
    ],
  },
});

describe("cart selectors", () => {
  describe("selectCartItems", () => {
    it("returns all cart items", () => {
      const state = createState();

      expect(selectCartItems(state)).toHaveLength(2);
      expect(selectCartItems(state)).toEqual(state.cart.items);
    });

    it("returns an empty array when cart is empty", () => {
      const state: TestRootState = {
        cart: { items: [] },
      };

      expect(selectCartItems(state)).toEqual([]);
    });
  });

  describe("selectCartCount", () => {
    it("returns total product quantity", () => {
      const state = createState();

      expect(selectCartCount(state)).toBe(3);
    });

    it("does not count only distinct products", () => {
      const state = createState();

      expect(selectCartCount(state)).not.toBe(2);
    });

    it("returns zero for an empty cart", () => {
      const state: TestRootState = {
        cart: { items: [] },
      };

      expect(selectCartCount(state)).toBe(0);
    });
  });

  describe("selectCartSubtotal", () => {
    it("calculates subtotal correctly", () => {
      const state = createState();

      // (4.99 × 2) + (8.99 × 1)
      expect(selectCartSubtotal(state)).toBeCloseTo(18.97);
    });

    it("returns zero for an empty cart", () => {
      const state: TestRootState = {
        cart: { items: [] },
      };

      expect(selectCartSubtotal(state)).toBe(0);
    });

    it("handles products with quantity greater than one", () => {
      const state: TestRootState = {
        cart: {
          items: [
            {
              id: "product-1",
              name: "French Fries",
              price: 5,
              image: "/images/fries.jpg",
              imageAlt: "Golden fries",
              quantity: 4,
            },
          ],
        },
      };

      expect(selectCartSubtotal(state)).toBe(20);
    });
  });

  describe("selectCartItemQuantity", () => {
    it("returns quantity for an existing product", () => {
      const state = createState();

      expect(selectCartItemQuantity(state, "product-1")).toBe(2);
    });

    it("returns zero for a product not in the cart", () => {
      const state = createState();

      expect(selectCartItemQuantity(state, "unknown-product")).toBe(0);
    });

    it("returns zero when the cart is empty", () => {
      const state: TestRootState = {
        cart: { items: [] },
      };

      expect(selectCartItemQuantity(state, "product-1")).toBe(0);
    });
  });
});
