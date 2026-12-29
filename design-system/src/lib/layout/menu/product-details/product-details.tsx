'use client';

import { useState } from 'react';
import Image from 'next/image';
import type {
    ProductDetailsProps,
    ProductOptionGroup,
    ProductSelections,
} from '../../../../types/product-types';
import Button from '../../../components/button/button';
import { CustomizationGroups } from './customization-groups';

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export function ProductDetails({
    product,
    onAddToCart,
}: ProductDetailsProps) {
    const [openGroups, setOpenGroups] = useState<string[]>([]);
    const [selections, setSelections] = useState<ProductSelections>({});

    const [showValidation, setShowValidation] = useState(false);

    const getInvalidGroupIds = (
        group: ProductOptionGroup
    ): string[] => {
        if (group.layout === 'accordion') {
            const invalidChildren = (group.children ?? []).flatMap(
                getInvalidGroupIds
            );
            return invalidChildren.length > 0
                ? [group.id, ...invalidChildren]
                : [];
        }

        const minimum =
            group.minSelections ?? (group.required ? 1 : 0);

        return (selections[group.id]?.length ?? 0) < minimum
            ? [group.id]
            : [];
    };

    const getCustomizationPrice = (
        groups: ProductOptionGroup[]
    ): number =>
        groups.reduce((total, group) => {
            if (group.layout === 'accordion') {
                return total + getCustomizationPrice(group.children ?? []);
            }

            const selected = selections[group.id] ?? [];
            return total + (group.items ?? [])
                .filter((item) => selected.includes(item.id))
                .reduce((sum, item) => sum + item.price, 0);
        }, 0);

    const customizationPrice = getCustomizationPrice(
        product.customizationGroups
    );
    const totalPrice = product.price + customizationPrice;

    const handleAddToCart = () => {
        const invalidGroupIds = product.customizationGroups.flatMap(
            getInvalidGroupIds
        );

        if (invalidGroupIds.length > 0) {
            setShowValidation(true);

            setOpenGroups((previous) => [
                ...new Set([
                    ...previous,
                    ...invalidGroupIds,
                ]),
            ]);

            return;
        }

        setShowValidation(false);
        onAddToCart(product, selections, totalPrice);
    };

    return (
        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">

                {/* Product image */}
                <div className="relative aspect-16/10 overflow-hidden rounded-(--brand-radius-md) bg-neutral-100">
                    <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover"
                    />

                    {product.badge && (
                        <span className="absolute left-4 top-4 rounded-sm bg-(--brand-secondary) px-3 py-1 text-sm font-bold text-black">
                            {product.badge}
                        </span>
                    )}
                </div>

                {/* Product information */}
                <div className="flex min-w-0 flex-col">
                    <h1 className="text-3xl font-extrabold uppercase tracking-tight text-(--brand-text) lg:text-4xl">
                        {product.name}
                    </h1>

                    <p className="mt-2 text-lg text-(--brand-text-muted)">
                        {formatPrice(product.price)}
                        {' · '}
                        {product.calories} cal
                    </p>

                    <p className="mt-3 text-sm text-(--brand-text-muted)">
                        {product.description}
                    </p>

                    {/* Dynamic customization groups */}
                    <CustomizationGroups
                        groups={product.customizationGroups}
                        selections={selections}
                        expandedKeys={openGroups}
                        onExpandedChange={setOpenGroups}
                        showValidation={showValidation}
                        formatPrice={formatPrice}
                        onSelectionChange={setSelections}
                    />

                    {/* Add to cart */}
                    <div className="sticky bottom-0 z-10 py-4">
                        <Button
                            variant='primary'
                            onClick={handleAddToCart}
                            className='w-full'
                        >
                            <span>Add to Cart</span>
                            <span>{formatPrice(totalPrice)}</span>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}