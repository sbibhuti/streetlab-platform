export const brands = {
  streetlab: {
    name: "StreetLab",
  },
  "burger-house": {
    name: "Burger House",
  },
  "green-bowl": {
    name: "Green Bowl",
  },
} as const;

export type BrandName = keyof typeof brands;
