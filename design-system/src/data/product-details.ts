import { ProductDetailsType } from "../types/product-types";

export const productDetails: ProductDetailsType[] = [
  {
    id: "pizza-001",
    name: "Classic Cheese Pizza",
    category: "pizza",
    description: "Freshly baked pizza with mozzarella and tomato sauce.",
    price: 12.99,
    calories: 980,
    image: "/images/products/cheese-pizza.jpg",
    imageAlt: "Classic cheese pizza",
    badge: "Most Popular",

    customizationGroups: [
      {
        id: "remove-ingredients",
        title: "Remove Ingredients",
        type: "multiple",
        selectionType: "checkbox",
        items: [
          {
            id: "no-mozzarella",
            name: "Mozzarella",
            price: 0,
          },
          {
            id: "no-tomato-sauce",
            name: "Tomato Sauce",
            price: 0,
          },
        ],
      },
      {
        id: "add-ingredients",
        title: "Add Ingredients",
        type: "multiple",
        selectionType: "checkbox",
        items: [
          {
            id: "pepperoni",
            name: "Pepperoni",
            price: 1.89,
          },
          {
            id: "ham",
            name: "Ham",
            price: 2.19,
          },
          {
            id: "extra-cheese",
            name: "Extra Cheese",
            price: 1.49,
          },
          {
            id: "mushrooms",
            name: "Mushrooms",
            price: 0.99,
          },
        ],
      },
      {
        id: "upgrade",
        title: "Upgrade Your Item",
        type: "single",
        selectionType: "radio",
        items: [
          {
            id: "regular",
            name: "Regular",
            price: 0,
          },
          {
            id: "large",
            name: "Large",
            price: 3,
          },
        ],
      },
      {
        id: "crust",
        title: "Choose Your Crust",
        type: "single",
        selectionType: "radio",
        required: true,
        items: [
          {
            id: "classic-crust",
            name: "Classic Crust",
            price: 0,
          },
          {
            id: "thin-crust",
            name: "Thin Crust",
            price: 0,
          },
          {
            id: "stuffed-crust",
            name: "Stuffed Crust",
            price: 2.49,
          },
        ],
      },
    ],
  },
];
