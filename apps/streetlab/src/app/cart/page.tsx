'use client';

import Image from 'next/image';
import Link from 'next/link';

import {
    Button,
    clearCart,
    decrementQuantity,
    incrementQuantity,
    removeFromCart,
    selectCartItems,
    selectCartSubtotal,
    useAppDispatch,
    useAppSelector,
} from '@streetlab-platform/design-system';

// import { useAppDispatch, useAppSelector } from '../../store/hooks';

// import Button from '../../components/button/button';

function formatPrice(price: number) {
    return `$${price.toFixed(2)}`;
}

export default function CartPage() {
    const dispatch = useAppDispatch();

    const items = useAppSelector(selectCartItems);
    const subtotal = useAppSelector(selectCartSubtotal);

    const isEmpty = items.length === 0;

    if (isEmpty) {
        return (
            <main className="mx-auto max-w-5xl px-4 py-16">
                <div className="flex flex-col items-center gap-5 text-center">
                    <div className="rounded-full bg-(--brand-surface) p-6">
                        <span className="text-5xl" aria-hidden="true">
                            🛒
                        </span>
                    </div>

                    <h1 className="text-3xl font-bold text-(--brand-text)">
                        Your cart is empty
                    </h1>

                    <p className="max-w-md text-(--brand-text-muted)">
                        Looks like you haven&apos;t added anything to your cart yet.
                        Explore our menu and find something delicious.
                    </p>

                    <Link href="/menu">
                        <Button type="button">
                            Explore Menu
                        </Button>
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-6xl px-4 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-(--brand-text)">
                    Your Cart
                </h1>

                <p className="mt-2 text-(--brand-text-muted)">
                    {items.reduce((total, item) => total + item.quantity, 0)}{' '}
                    items in your cart
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
                {/* Cart Items */}
                <section aria-label="Cart items" className="space-y-5">
                    {items.map((item) => (
                        <article
                            key={item.id}
                            className="
                                flex flex-col gap-4
                                rounded-(--brand-radius-lg)
                                border border-(--brand-border)
                                bg-(--brand-background)
                                p-4
                                sm:flex-row
                            "
                        >
                            <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:w-32 sm:shrink-0">
                                <Image
                                    src={item.image}
                                    alt={item.imageAlt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 128px"
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex flex-1 flex-col justify-between gap-4">
                                <div>
                                    <h2 className="text-lg font-bold text-(--brand-text)">
                                        {item.name}
                                    </h2>

                                    <p className="mt-1 text-sm text-(--brand-text-muted)">
                                        {formatPrice(item.price)} each
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            aria-label={`Remove one ${item.name}`}
                                            onClick={() =>
                                                dispatch(decrementQuantity(item.id))
                                            }
                                        >
                                            −
                                        </Button>

                                        <span
                                            aria-live="polite"
                                            className="min-w-6 text-center font-semibold"
                                        >
                                            {item.quantity}
                                        </span>

                                        <Button
                                            type="button"
                                            aria-label={`Add one ${item.name}`}
                                            onClick={() =>
                                                dispatch(incrementQuantity(item.id))
                                            }
                                        >
                                            +
                                        </Button>
                                    </div>

                                    <p className="font-bold text-(--brand-text)">
                                        {formatPrice(item.price * item.quantity)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start sm:justify-end">
                                <Button
                                    type="button"
                                    variant="outline"
                                    aria-label={`Remove ${item.name} from cart`}
                                    onClick={() =>
                                        dispatch(removeFromCart(item.id))
                                    }
                                >
                                    Remove
                                </Button>
                            </div>
                        </article>
                    ))}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/menu"
                            className="font-medium text-(--brand-primary) hover:underline"
                        >
                            Continue Shopping
                        </Link>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => dispatch(clearCart())}
                        >
                            Clear Cart
                        </Button>
                    </div>
                </section>

                {/* Order Summary */}
                <aside
                    aria-label="Order summary"
                    className="
                        h-fit space-y-5
                        rounded-(--brand-radius-lg)
                        border border-(--brand-border)
                        bg-(--brand-background)
                        p-6
                    "
                >
                    <h2 className="text-xl font-bold text-(--brand-text)">
                        Order Summary
                    </h2>

                    <div className="flex justify-between gap-4 text-(--brand-text-muted)">
                        <span>Subtotal</span>
                        <span>{formatPrice(subtotal)}</span>
                    </div>

                    <div className="flex justify-between gap-4 text-(--brand-text-muted)">
                        <span>Delivery</span>
                        <span>Calculated at checkout</span>
                    </div>

                    <div className="border-t border-(--brand-border) pt-4">
                        <div className="flex justify-between gap-4">
                            <span className="font-bold text-(--brand-text)">
                                Total
                            </span>

                            <span className="text-xl font-bold text-(--brand-primary)">
                                {formatPrice(subtotal)}
                            </span>
                        </div>
                    </div>

                    <Button
                        type="button"
                        disabled
                    >
                        Checkout Coming Soon
                    </Button>

                    <p className="text-xs text-(--brand-text-muted)">
                        Delivery charges, taxes and final pricing will be
                        calculated during checkout.
                    </p>
                </aside>
            </div>
        </main>
    );
}