export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsRequired: number;
  image: string;
  imageAlt: string;
}

export const rewards: Reward[] = [
  {
    id: "free-fries",
    name: "Free French Fries",
    description: "Enjoy a side of golden, crispy fries.",
    pointsRequired: 100,
    image: "/images/products/french-fries.jpg",
    imageAlt: "Golden french fries",
  },
  {
    id: "free-cookie",
    name: "Free Chocolate Chip Cookie",
    description: "A freshly baked sweet treat.",
    pointsRequired: 200,
    image: "/images/products/chocolate-cookies.jpg",
    imageAlt: "Chocolate chip cookie",
  },
  {
    id: "free-soup",
    name: "Free Loaded Potato Soup",
    description: "A bowl of our signature creamy soup.",
    pointsRequired: 400,
    image: "/images/products/potato-soup.jpg",
    imageAlt: "Loaded potato soup",
  },
  {
    id: "free-pizza",
    name: "Free Classic Cheese Pizza",
    description: "Enjoy a freshly baked cheese pizza.",
    pointsRequired: 600,
    image: "/images/products/cheese-pizza.jpg",
    imageAlt: "Classic cheese pizza",
  },
];
