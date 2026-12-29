'use client';

import { ProductDetailsData, ProductSelections } from "../../../../types/product-types";
import { ProductDetails } from "./product-details";


interface ProductDetailsViewProps {
    product: ProductDetailsData;
}

export function ProductDetailsView({
    product,
}: ProductDetailsViewProps) {
    const handleAddToCart = (
        selectedProduct: ProductDetailsData,
        selections: ProductSelections,
        totalPrice: number
    ) => {
        // Connect to the existing Redux cart in the next step.
        console.log({
            product: selectedProduct,
            selections,
            totalPrice,
        });
    };

    return (
        <ProductDetails
            product={product}
            onAddToCart={handleAddToCart}
        />
    );
}