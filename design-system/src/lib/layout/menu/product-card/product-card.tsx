'use client';

import { useState } from 'react';
import Image from 'next/image';

import Button from '../../../components/button/button';

import type { MenuProduct } from '../../../../data/menu-products';

interface ProductCardProps {
    product: MenuProduct;
}

export function ProductCard({ product }: ProductCardProps) {
    const [quantity, setQuantity] = useState(0);

    return (
        <article
            className="
                overflow-hidden
                rounded-(--brand-radius-lg)
                border border-(--brand-border)
                bg-(--brand-background)
                shadow-sm
                transition-shadow hover:shadow-lg
            "
        >
            <div className="relative aspect-4/3">
                <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                />
            </div>

            <div className="flex flex-col gap-3 p-5">
                <h2
                    className="
                        text-xl font-bold
                        text-(--brand-text)
                    "
                >
                    {product.name}
                </h2>

                <p className="text-(--brand-text-muted)">
                    {product.description}
                </p>

                <p
                    className="
                        text-xl font-bold
                        text-(--brand-primary)
                    "
                >
                    ${product.price.toFixed(2)}
                </p>

                {quantity === 0 ? (
                    <Button
                        type="button"
                        onClick={() => setQuantity(1)}
                    >
                        Add to Cart
                    </Button>
                ) : (
                    <div className="flex items-center justify-between gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            aria-label={`Remove one ${product.name}`}
                            onClick={() =>
                                setQuantity((current) => Math.max(0, current - 1))
                            }
                        >
                            −
                        </Button>

                        <span aria-live="polite" className="font-semibold">
                            {quantity}
                        </span>

                        <Button
                            type="button"
                            aria-label={`Add one ${product.name}`}
                            onClick={() => setQuantity((current) => current + 1)}
                        >
                            +
                        </Button>
                    </div>
                )}
            </div>
        </article>
    );
}