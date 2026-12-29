export interface CustomizationItem {
  id: string;
  name: string;
  price: number;
  image?: string;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  type: "single" | "multiple";
  required?: boolean;
  minSelections?: number;
  maxSelections?: number;
  items: CustomizationItem[];
}

export interface ProductDetailsType {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  calories: number;
  image: string;
  imageAlt: string;
  badge?: string;
  customizationGroups: CustomizationGroup[];
}

export interface ProductOption {
  id: string;
  name: string;
  price: number;
  image?: string;
}

export interface ProductOptionGroup {
  id: string;
  title: string;
  type: "single" | "multiple";
  required?: boolean;
  minSelections?: number;
  maxSelections?: number;
  items: ProductOption[];
}

export interface ProductDetailsData {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  image: string;
  imageAlt: string;
  badge?: string;
  customizationGroups: ProductOptionGroup[];
}

export type ProductSelections = Record<string, string[]>;

export interface ProductDetailsProps {
  product: ProductDetailsData;
  onAddToCart: (
    product: ProductDetailsData,
    selections: ProductSelections,
    totalPrice: number,
  ) => void;
}
