'use client';

import Image from 'next/image';

import type { MenuProduct } from '../../../../data/menu-products';
import Link from 'next/link';

export interface ProductCardProps {
    product: MenuProduct;
    quantity: number;
    onAdd: () => void;
    onIncrement: () => void;
    onDecrement: () => void;
}

export function ProductCard({
    product,
    quantity,
    onAdd,
    onIncrement,
    onDecrement,
}: ProductCardProps) {
    return (
        <Link
            href={`/menu/${product.category}/${product.id}`}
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

                {/* <p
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
                        onClick={onAdd}
                    >
                        Add to Cart
                    </Button>
                ) : (
                    <div className="flex items-center justify-between gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            aria-label={`Remove one ${product.name}`}
                            onClick={onDecrement}
                        >
                            −
                        </Button>

                        <span
                            aria-live="polite"
                            className="font-semibold"
                        >
                            {quantity}
                        </span>

                        <Button
                            type="button"
                            aria-label={`Add one ${product.name}`}
                            onClick={onIncrement}
                        >
                            +
                        </Button>
                    </div>
                )} */}
            </div>
        </Link>
    );
}