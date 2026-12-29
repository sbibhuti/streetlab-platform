export interface CustomizationItem {
  id: string;
  name: string;
  price: number;
  image?: string;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  layout?: ProductCustomizationLayout;
  type?: "single" | "multiple";
  selectionType?: ProductSelectionType;
  required?: boolean;
  minSelections?: number;
  maxSelections?: number;
  items?: CustomizationItem[];
  children?: CustomizationGroup[];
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

export type ProductSelectionType = "checkbox" | "radio" | "switch";
export type ProductCustomizationLayout = "default" | "accordion";

export interface ProductOptionGroup {
  id: string;
  title: string;
  layout?: ProductCustomizationLayout;
  type?: "single" | "multiple";
  selectionType?: ProductSelectionType;
  required?: boolean;
  minSelections?: number;
  maxSelections?: number;
  items?: ProductOption[];
  children?: ProductOptionGroup[];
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
