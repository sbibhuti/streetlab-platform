
'use client';

import { Card, useAuth } from '@streetlab-platform/design-system';
import Link from 'next/link';

const accountSections = [
    {
        title: 'My Orders',
        description: 'View and track your recent orders.',
        href: '/account/orders',
        icon: '🛍️',
    },
    {
        title: 'My Addresses',
        description: 'Manage your saved delivery addresses.',
        href: '/account/addresses',
        icon: '📍',
    },
    {
        title: 'My Rewards',
        description: 'Check your points and available rewards.',
        href: '/rewards',
        icon: '🎁',
    },
];

const recentOrders = [
    {
        id: 'SL-10245',
        date: 'December 28, 2026',
        items: '2 Items',
        total: 24.98,
        status: 'Delivered',
    },
    {
        id: 'SL-10231',
        date: 'December 24, 2026',
        items: '3 Items',
        total: 36.50,
        status: 'Delivered',
    },
];

export default function AccountPage() {
    const { user, isAuthenticated } = useAuth();

    if (!isAuthenticated || !user) {
        return (
            <main className="mx-auto max-w-7xl px-4 py-20 text-center">
                <h1 className="text-3xl font-bold">
                    Sign in to your account
                </h1>

                <p className="my-3 text-(--brand-text-muted)">
                    Sign in to manage your profile, orders,
                    addresses and rewards.
                </p>

                <Link
                    href="/signin"
                    className="
                        inline-flex items-center justify-center gap-2 font-semibold transition-colors 
                        focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50
                        bg-(--brand-primary) text-(--brand-background) hover:bg-(--brand-primary-hover) focus-visible:outline-(--brand-primary)
                        rounded-(--brand-radius-lg) px-7 py-3 text-lg
                    "
                >
                    Sign In
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
            {/* Page heading */}
            <div className="mb-8">
                <p className="text-sm font-semibold text-(--brand-primary)">
                    MY STREETLAB
                </p>

                <h1 className="mt-2 text-3xl font-bold md:text-4xl">
                    Welcome back, {user?.fullName}
                </h1>

                <p className="mt-2 text-(--brand-text-muted)">
                    Manage your account and explore your StreetLab activity.
                </p>
            </div>

            {/* Account overview */}
            <Card padding='lg'>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="
                        flex h-16 w-16 items-center justify-center
                        rounded-full bg-(--brand-primary)
                        text-2xl font-bold text-(--brand-background)
                    ">
                        {user?.fullName.charAt(0).toUpperCase()}
                    </div>

                    <div className="flex-1">
                        <h2 className="text-xl font-bold">
                            {user?.fullName}
                        </h2>

                        <p className="mt-1 text-sm text-(--brand-text-muted)">
                            {user?.email}
                        </p>
                    </div>

                    <Link
                        href="/account/profile"
                        className="
                            inline-flex items-center justify-center gap-2 font-semibold transition-colors 
                            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50
                            border border-(--brand-border) bg-transparent text-(--brand-text) 
                            hover:bg-(--brand-surface) focus-visible:outline-(--brand-primary)
                            rounded-(--brand-radius) px-3 py-2 text-sm
                        "
                    >
                        Edit Profile
                    </Link>
                </div>
            </Card>

            {/* Account navigation */}
            <section className="mt-8">
                <h2 className="mb-4 text-xl font-bold">
                    Account Overview
                </h2>

                <div className="grid gap-4 md:grid-cols-3">
                    {accountSections.map((section) => (
                        <Card
                            key={section.title}
                            padding='lg'
                        >
                            <Link
                                key={section.title}
                                href={section.href}
                            >
                                <span className="text-3xl">
                                    {section.icon}
                                </span>

                                <h3 className="mt-4 font-bold">
                                    {section.title}
                                </h3>

                                <p className="mt-2 text-sm text-(--brand-text-muted)">
                                    {section.description}
                                </p>

                                <span className="
                                mt-4 inline-block text-sm font-semibold
                                text-(--brand-primary)
                            ">
                                    View Details →
                                </span>
                            </Link>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Recent orders */}
            <section className="mt-10">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold">
                        Recent Orders
                    </h2>

                    <Link
                        href="/account/orders"
                        className="
                            text-sm font-semibold
                            text-(--brand-primary)
                        "
                    >
                        View All
                    </Link>
                </div>

                <Card>
                    {recentOrders.map((order) => (
                        <div
                            key={order.id}
                            className="
                                flex flex-col gap-3 border-b
                                border-(--brand-border) p-5
                                last:border-b-0 sm:flex-row
                                sm:items-center sm:justify-between
                            "
                        >
                            <div>
                                <p className="font-bold">
                                    Order #{order.id}
                                </p>

                                <p className="mt-1 text-sm text-(--brand-text-muted)">
                                    {order.date} · {order.items}
                                </p>
                            </div>

                            <div className="flex items-center justify-between gap-4 sm:justify-end">
                                <div>
                                    <p className="font-bold">
                                        ${order.total.toFixed(2)}
                                    </p>

                                    <p className="text-sm text-(--brand-text)">
                                        {order.status}
                                    </p>
                                </div>

                                <Link
                                    href={`/account/orders/${order.id}`}
                                    className="
                                        inline-flex items-center justify-center gap-2 font-semibold transition-colors 
                                        focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50
                                        border border-(--brand-border) bg-transparent text-(--brand-text) 
                                        hover:bg-(--brand-surface) focus-visible:outline-(--brand-primary)
                                        rounded-(--brand-radius) px-3 py-2 text-sm
                                    "
                                >
                                    Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </Card>
            </section>
        </main>
    );
}
