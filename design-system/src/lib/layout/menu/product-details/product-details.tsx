'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ProductDetailsProps, ProductOptionGroup, ProductSelections } from '../../../../types/product-types';
import Button from '../../../components/button/button';
import { Accordion } from '../../../components/accordion/accordion';

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export function ProductDetails({
    product,
    onAddToCart,
}: ProductDetailsProps) {
    const [openGroups, setOpenGroups] = useState<string[]>([]);
    const [selections, setSelections] = useState<ProductSelections>({});

    const [showValidation, setShowValidation] = useState(false);

    // const toggleGroup = (groupId: string) => {
    //     setOpenGroups((previous) =>
    //         previous.includes(groupId)
    //             ? previous.filter((id) => id !== groupId)
    //             : [...previous, groupId]
    //     );
    // };

    const handleSelection = (
        group: ProductOptionGroup,
        itemId: string
    ) => {
        setSelections((previous) => {
            const selected = previous[group.id] ?? [];

            if (group.type === 'single') {
                return {
                    ...previous,
                    [group.id]: [itemId],
                };
            }

            const isSelected = selected.includes(itemId);

            if (
                !isSelected &&
                group.maxSelections !== undefined &&
                selected.length >= group.maxSelections
            ) {
                return previous;
            }

            return {
                ...previous,
                [group.id]: isSelected
                    ? selected.filter((id) => id !== itemId)
                    : [...selected, itemId],
            };
        });
    };

    const customizationPrice = product.customizationGroups.reduce(
        (total, group) => {
            const selected = selections[group.id] ?? [];

            const groupPrice = group.items
                .filter((item) => selected.includes(item.id))
                .reduce((sum, item) => sum + item.price, 0);

            return total + groupPrice;
        },
        0
    );

    const totalPrice = product.price + customizationPrice;

    const handleAddToCart = () => {
        const invalidGroups = product.customizationGroups.filter(
            (group) => {
                const minimum =
                    group.minSelections ?? (group.required ? 1 : 0);

                return (selections[group.id]?.length ?? 0) < minimum;
            }
        );

        if (invalidGroups.length > 0) {
            setShowValidation(true);

            setOpenGroups((previous) => [
                ...new Set([
                    ...previous,
                    ...invalidGroups.map((group) => group.id),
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
                    <Accordion
                        allowsMultipleExpanded
                        expandedKeys={openGroups}
                        onExpandedChange={setOpenGroups}
                        className="mt-6 rounded-none! border-x-0! border-y! border-(--brand-border)!"
                        items={product.customizationGroups.map((group) => {
                            const selected = selections[group.id] ?? [];

                            const minimum =
                                group.minSelections ??
                                (group.required ? 1 : 0);

                            const invalid =
                                showValidation &&
                                selected.length < minimum;

                            return {
                                id: group.id,

                                title: (
                                    <div>
                                        <span className="block text-lg font-bold text-(--brand-text)">
                                            {group.title}
                                        </span>

                                        {group.required && (
                                            <span className="text-xs text-(--brand-text-muted)">
                                                Required
                                            </span>
                                        )}
                                    </div>
                                ),

                                content: (
                                    <div>
                                        {invalid && (
                                            <p
                                                role="alert"
                                                className="pb-3 text-sm text-red-600"
                                            >
                                                Select at least {minimum} option(s).
                                            </p>
                                        )}

                                        {group.items.map((item) => (
                                            <label
                                                key={item.id}
                                                className="flex cursor-pointer items-center gap-4 border-b border-neutral-200 py-5 last:border-b-0"
                                            >
                                                {item.image && (
                                                    <span className="relative size-14 shrink-0">
                                                        <Image
                                                            src={item.image}
                                                            alt=""
                                                            fill
                                                            sizes="56px"
                                                            className="object-contain"
                                                        />
                                                    </span>
                                                )}

                                                <span className="flex-1">
                                                    <span className="block font-medium text-(--brand-text)">
                                                        {item.name}
                                                    </span>

                                                    {item.price > 0 && (
                                                        <span className="text-sm text-(--brand-text-muted)">
                                                            +{formatPrice(item.price)}
                                                        </span>
                                                    )}
                                                </span>

                                                <input
                                                    type={
                                                        group.type === 'single'
                                                            ? 'radio'
                                                            : 'checkbox'
                                                    }
                                                    name={group.id}
                                                    checked={selected.includes(item.id)}
                                                    onChange={() =>
                                                        handleSelection(group, item.id)
                                                    }
                                                    className="size-6 accent-(--brand-primary)"
                                                />
                                            </label>
                                        ))}
                                    </div>
                                ),
                            };
                        })}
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