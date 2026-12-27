import { CartState } from "../../types/cart-types";
import { loadCart, saveCart } from "./cart-persistence";

const STORAGE_KEY = "streetlab:cart:v1";

const mockCart: CartState = {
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
};

describe("cart persistence", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  describe("saveCart", () => {
    it("saves cart data to localStorage", () => {
      saveCart(mockCart);

      expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(mockCart));
    });

    it("overwrites previously saved cart data", () => {
      saveCart(mockCart);

      const updatedCart: CartState = {
        items: [mockCart.items[0]],
      };

      saveCart(updatedCart);

      expect(loadCart()).toEqual(updatedCart);
    });

    it("does not throw when localStorage is unavailable", () => {
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new Error("Storage unavailable");
      });

      expect(() => saveCart(mockCart)).not.toThrow();
    });
  });

  describe("loadCart", () => {
    it("restores saved cart data", () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockCart));

      expect(loadCart()).toEqual(mockCart);
    });

    it("returns undefined when no saved cart exists", () => {
      expect(loadCart()).toBeUndefined();
    });

    it("returns undefined for invalid JSON", () => {
      localStorage.setItem(STORAGE_KEY, "{invalid json");

      expect(loadCart()).toBeUndefined();
    });

    it("returns undefined when stored data has no items array", () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ products: [] }));

      expect(loadCart()).toBeUndefined();
    });

    it("returns undefined when a cart item has invalid data", () => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          items: [
            {
              id: "product-1",
              name: "French Fries",
              price: -10,
              image: "/images/fries.jpg",
              imageAlt: "French fries",
              quantity: 2,
            },
          ],
        }),
      );

      expect(loadCart()).toBeUndefined();
    });

    it("returns undefined when quantity is not a positive integer", () => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          items: [
            {
              ...mockCart.items[0],
              quantity: 0,
            },
          ],
        }),
      );

      expect(loadCart()).toBeUndefined();
    });

    it("returns an empty cart when saved items is an empty array", () => {
      const emptyCart: CartState = { items: [] };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(emptyCart));

      expect(loadCart()).toEqual(emptyCart);
    });
  });
});
