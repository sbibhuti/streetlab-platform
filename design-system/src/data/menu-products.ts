export interface MenuProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
}

export const menuProducts: MenuProduct[] = [
  {
    id: "sandwich-001",
    name: "Signature Toasted Sandwich",
    category: "sandwiches",
    description: "Toasted bread with melted cheese and fresh vegetables.",
    price: 8.99,
    image: "/images/products/toasted-sandwich.jpg",
    imageAlt: "Signature toasted sandwich",
  },
  {
    id: "sandwich-002",
    name: "Grilled Chicken Sandwich",
    category: "sandwiches",
    description: "Grilled chicken, lettuce and house dressing.",
    price: 10.99,
    image: "/images/products/chicken-sandwich.jpg",
    imageAlt: "Grilled chicken sandwich",
  },
  {
    id: "pizza-001",
    name: "Classic Cheese Pizza",
    category: "pizza",
    description: "Freshly baked pizza with mozzarella and tomato sauce.",
    price: 12.99,
    image: "/images/products/cheese-pizza.jpg",
    imageAlt: "Classic cheese pizza",
  },
  {
    id: "soup-001",
    name: "Loaded Potato Soup",
    category: "soup",
    description: "Creamy potato soup topped with cheese and herbs.",
    price: 6.99,
    image: "/images/products/potato-soup.jpg",
    imageAlt: "Loaded potato soup",
  },
  {
    id: "side-001",
    name: "French Fries",
    category: "sides",
    description: "Golden, crispy seasoned fries.",
    price: 3.99,
    image: "/images/products/french-fries.jpg",
    imageAlt: "Golden french fries",
  },
  {
    id: "drink-001",
    name: "Fresh Lemonade",
    category: "drinks",
    description: "Refreshing lemonade served chilled.",
    price: 2.99,
    image: "/images/products/lemonade.jpg",
    imageAlt: "Fresh lemonade",
  },
  {
    id: "dessert-001",
    name: "Chocolate Chip Cookie",
    category: "desserts",
    description: "Freshly baked chocolate chip cookie.",
    price: 2.49,
    image: "/images/products/chocolate-cookie.jpg",
    imageAlt: "Chocolate chip cookie",
  },
];
