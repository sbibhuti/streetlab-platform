'use client';

// import { addToCart, decrementQuantity, incrementQuantity, ProductCard, selectCartItems, useAppDispatch, useAppSelector } from '@streetlab-platform/design-system';

import type { ComponentProps } from 'react';
import { ProductCard } from './product-card';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { selectCartItems } from '../../../../reducer/cart/cart-selectors';
import { addToCart, decrementQuantity, incrementQuantity } from '../../../../reducer/cart/cart-slice';

type CartProductCardProps = Pick<
    ComponentProps<typeof ProductCard>,
    'product'
>;

export function CartProductCard({
    product,
}: CartProductCardProps) {
    const dispatch = useAppDispatch();

    const quantity = useAppSelector((state) => {
        const item = selectCartItems(state).find(
            (item) => item.id === product.id
        );

        return item?.quantity ?? 0;
    });

    const handleAdd = () => {
        dispatch(
            addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                imageAlt: product.imageAlt,
            })
        );
    };

    const handleIncrement = () => {
        dispatch(incrementQuantity(product.id));
    };

    const handleDecrement = () => {
        dispatch(decrementQuantity(product.id));
    };

    return (
        <ProductCard
            product={product}
            quantity={quantity}
            onAdd={handleAdd}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
        />
    );
}