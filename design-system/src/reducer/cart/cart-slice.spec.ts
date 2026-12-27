import { describe, expect, it } from "vitest";

import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
  restoreCart,
  cartReducer,
} from "./cart-slice";

import type { CartProduct, CartState } from "../../types/cart-types";

const createProduct = (overrides: Partial<CartProduct> = {}): CartProduct => ({
  id: "product-1",
  name: "French Fries",
  price: 4.99,
  image: "/images/fries.jpg",
  imageAlt: "Golden French fries",
  ...overrides,
});

const createInitialState = (): CartState => ({
  items: [],
});

describe("cartReducer", () => {
  describe("initial state", () => {
    it("returns an empty cart when initialized", () => {
      expect(cartReducer(undefined, { type: "unknown" })).toEqual({
        items: [],
      });
    });
  });

  describe("addToCart", () => {
    it("adds a new product with quantity one", () => {
      const product = createProduct();

      const state = cartReducer(createInitialState(), addToCart(product));

      expect(state.items).toHaveLength(1);
      expect(state.items[0]).toEqual({
        ...product,
        quantity: 1,
      });
    });

    it("increments quantity when the product already exists", () => {
      const product = createProduct();

      const state = cartReducer(
        {
          items: [{ ...product, quantity: 1 }],
        },
        addToCart(product),
      );

      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(2);
    });

    it("does not create duplicate entries for the same product", () => {
      const product = createProduct();

      const state = cartReducer(
        {
          items: [{ ...product, quantity: 3 }],
        },
        addToCart(product),
      );

      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(4);
    });

    it("preserves existing product details when adding it again", () => {
      const originalProduct = createProduct();
      const updatedProduct = createProduct({
        name: "Updated French Fries",
        price: 5.99,
      });

      const state = cartReducer(
        {
          items: [{ ...originalProduct, quantity: 1 }],
        },
        addToCart(updatedProduct),
      );

      expect(state.items[0].name).toBe("French Fries");
      expect(state.items[0].price).toBe(4.99);
      expect(state.items[0].quantity).toBe(2);
    });

    it("supports multiple different products", () => {
      const fries = createProduct();

      const burger = createProduct({
        id: "product-2",
        name: "Burger",
        price: 8.99,
      });

      const state = cartReducer(createInitialState(), addToCart(fries));

      const updatedState = cartReducer(state, addToCart(burger));

      expect(updatedState.items).toHaveLength(2);
    });
  });

  describe("incrementQuantity", () => {
    it("increments an existing product quantity", () => {
      const product = createProduct();

      const state = cartReducer(
        {
          items: [{ ...product, quantity: 2 }],
        },
        incrementQuantity(product.id),
      );

      expect(state.items[0].quantity).toBe(3);
    });

    it("does nothing when the product does not exist", () => {
      const state = cartReducer(
        createInitialState(),
        incrementQuantity("unknown-product"),
      );

      expect(state.items).toEqual([]);
    });
  });

  describe("decrementQuantity", () => {
    it("decrements quantity when more than one unit exists", () => {
      const product = createProduct();

      const state = cartReducer(
        {
          items: [{ ...product, quantity: 3 }],
        },
        decrementQuantity(product.id),
      );

      expect(state.items[0].quantity).toBe(2);
    });

    it("removes the product when quantity reaches zero", () => {
      const product = createProduct();

      const state = cartReducer(
        {
          items: [{ ...product, quantity: 1 }],
        },
        decrementQuantity(product.id),
      );

      expect(state.items).toHaveLength(0);
    });

    it("does nothing when the product does not exist", () => {
      const product = createProduct();

      const initialState = {
        items: [{ ...product, quantity: 2 }],
      };

      const state = cartReducer(
        initialState,
        decrementQuantity("unknown-product"),
      );

      expect(state).toEqual(initialState);
    });
  });

  describe("removeFromCart", () => {
    it("removes the specified product", () => {
      const fries = createProduct();

      const burger = createProduct({
        id: "product-2",
        name: "Burger",
      });

      const state = cartReducer(
        {
          items: [
            { ...fries, quantity: 2 },
            { ...burger, quantity: 1 },
          ],
        },
        removeFromCart(fries.id),
      );

      expect(state.items).toHaveLength(1);
      expect(state.items[0].id).toBe(burger.id);
    });

    it("does nothing when the product does not exist", () => {
      const product = createProduct();

      const initialState = {
        items: [{ ...product, quantity: 1 }],
      };

      const state = cartReducer(
        initialState,
        removeFromCart("unknown-product"),
      );

      expect(state).toEqual(initialState);
    });
  });

  describe("clearCart", () => {
    it("removes all products from the cart", () => {
      const product = createProduct();

      const state = cartReducer(
        {
          items: [{ ...product, quantity: 2 }],
        },
        clearCart(),
      );

      expect(state.items).toEqual([]);
    });
  });

  describe("restoreCart", () => {
    it("restores previously saved cart items", () => {
      const product = createProduct();

      const savedCart: CartState = {
        items: [{ ...product, quantity: 3 }],
      };

      const state = cartReducer(createInitialState(), restoreCart(savedCart));

      expect(state).toEqual(savedCart);
    });

    it("replaces existing cart items with restored items", () => {
      const oldProduct = createProduct();

      const newProduct = createProduct({
        id: "product-2",
        name: "Burger",
      });

      const state = cartReducer(
        {
          items: [{ ...oldProduct, quantity: 2 }],
        },
        restoreCart({
          items: [{ ...newProduct, quantity: 1 }],
        }),
      );

      expect(state.items).toHaveLength(1);
      expect(state.items[0].id).toBe(newProduct.id);
    });
  });
});
