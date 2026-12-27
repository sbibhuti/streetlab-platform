'use client';

import Link from 'next/link';
import { useState } from 'react';

import { BrandName, brands } from '../../theme/brands';
import { BrandProvider } from '../../theme/brand-provider';
import Button from '../../components/button/button';

interface StorefrontHeaderProps {
    brand: BrandName;
}

const navigation = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'Locations', href: '/locations' },
    { label: 'Rewards', href: '/rewards' },
    { label: 'Showcase', href: '/showcase' },
];

export function StorefrontHeader({
    brand,
}: StorefrontHeaderProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <BrandProvider brand={brand}>
            <header
                className="
                    sticky top-0 z-50
                    border-b border-(--brand-border)
                    bg-(--brand-background)
                    text-(--brand-text)
                    shadow-sm
                "
            >
                <div
                    className="
                        mx-auto flex max-w-7xl
                        items-center justify-between
                        px-4 py-4
                        md:px-8
                    "
                >
                    {/* Brand */}
                    <Link
                        href="/"
                        className="
                            text-2xl font-bold
                            tracking-tight
                            text-(--brand-primary)
                        "
                    >
                        {brands[brand].name}
                    </Link>

                    {/* Desktop navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="
                            hidden items-center gap-8
                            lg:flex
                        "
                    >
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="
                                    font-semibold
                                    transition-colors
                                    hover:text-(--brand-primary)
                                "
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop actions */}
                    <div className="hidden items-center gap-4 lg:flex">
                        <Link
                            href="/cart"
                            aria-label="Shopping cart"
                            className="
                                rounded-full p-2
                                hover:bg-(--brand-surface)
                            "
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M2 3h3l3 13h11l3-9H6" />
                                <circle cx="9" cy="20" r="1" />
                                <circle cx="18" cy="20" r="1" />
                            </svg>
                        </Link>

                        <Link
                            href="/menu"
                            className="
                                rounded-(--brand-radius-lg)
                                bg-(--brand-primary)
                                px-6 py-3
                                font-bold text-white
                                transition-colors
                                hover:bg-(--brand-primary-hover)
                            "
                        >
                            Order Now
                        </Link>
                    </div>

                    {/* Mobile menu toggle */}
                    <Button
                        variant="outline"
                        size="sm"
                        className="lg:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                    </Button>
                </div>

                {/* Mobile navigation */}
                {menuOpen && (
                    <nav
                        id="mobile-navigation"
                        aria-label="Mobile navigation"
                        className="
                            flex flex-col gap-2
                            border-t border-(--brand-border)
                            px-4 py-4
                            lg:hidden
                        "
                    >
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="
                                    rounded-(--brand-radius)
                                    px-3 py-3 font-semibold
                                    hover:bg-(--brand-surface)
                                "
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link
                            href="/cart"
                            onClick={() => setMenuOpen(false)}
                            className="px-3 py-3 font-semibold"
                        >
                            Cart
                        </Link>

                        <Link
                            href="/menu"
                            onClick={() => setMenuOpen(false)}
                            className="
                                rounded-(--brand-radius)
                                bg-(--brand-primary)
                                px-4 py-3 text-center
                                font-bold text-white
                            "
                        >
                            Order Now
                        </Link>
                    </nav>
                )}
            </header>
        </BrandProvider>
    );
}