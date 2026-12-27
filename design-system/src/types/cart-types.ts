export interface CartProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
}

export interface CartItem extends CartProduct {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}
