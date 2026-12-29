import { ReactNode } from "react";
import { LogoName } from "../../../icon/logo-name";

export interface FooterLink {
    label: string;
    href: string;
    external?: boolean;
}

export interface SocialLink {
    label: string;
    href: string;
    icon: ReactNode;
}

export interface StorefrontFooterProps {
    brandName: string;
    socialLinks?: SocialLink[];
    navigationLinks?: FooterLink[];
    legalLinks?: FooterLink[];
    orderTitle?: string;
    orderDescription?: string;
    orderButtonLabel?: string;
    orderButtonHref?: string;
}

const defaultNavigationLinks: FooterLink[] = [
    { label: 'Menu', href: '/menu' },
    { label: 'About Us', href: '/about' },
    { label: 'Feedback', href: '/feedback' },
    { label: 'Contact Us', href: '/contact' },
];

const defaultLegalLinks: FooterLink[] = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
];

export function StorefrontFooter({
    brandName,
    socialLinks = [],
    navigationLinks = defaultNavigationLinks,
    legalLinks = defaultLegalLinks,
    orderTitle = 'Ready to order?',
    orderDescription = 'Discover fresh favorites and find something delicious.',
    orderButtonLabel = 'Explore Menu',
    orderButtonHref = '/menu',
}: StorefrontFooterProps) {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full">
            {/* Social and ordering section */}
            <div className="bg-(--brand-secondary) px-4 py-14 sm:px-6 lg:px-12">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-start">
                    <div>
                        <h2 className="text-lg font-extrabold uppercase tracking-wide text-(--brand-text)">
                            Stay Connected
                        </h2>

                        {socialLinks.length > 0 && (
                            <div className="mt-6 flex flex-wrap gap-3">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={social.label}
                                        className="flex size-14 items-center justify-center rounded-full bg-(--brand-primary) text-lg font-bold text-white transition hover:-translate-y-1 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-primary)"
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="max-w-md md:text-right">
                        <h2 className="text-lg font-extrabold uppercase tracking-wide text-(--brand-text)">
                            {orderTitle}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-(--brand-text-muted)">
                            {orderDescription}
                        </p>

                        <a
                            href={orderButtonHref}
                            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-(--brand-radius) bg-(--brand-primary) px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-primary)"
                        >
                            {orderButtonLabel}
                        </a>
                    </div>
                </div>
            </div>

            {/* Brand and navigation section */}
            <div className="bg-(--brand-primary) px-4 py-10 text-(--brand-secondary) sm:px-6 lg:px-12">
                <div className="mx-auto max-w-7xl text-center">
                    <p className="flex justify-center">
                        <LogoName />
                    </p>

                    <nav
                        aria-label="Footer navigation"
                        className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-4"
                    >
                        {navigationLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noreferrer' : undefined}
                                className="text-sm font-medium transition hover:underline focus-visible:underline"
                            >
                                {link.label}
                                {link.external && (
                                    <span className="ml-1" aria-hidden="true">↗</span>
                                )}
                            </a>
                        ))}
                    </nav>

                    <nav
                        aria-label="Legal navigation"
                        className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-4"
                    >
                        {legalLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noreferrer' : undefined}
                                className="text-xs font-medium transition hover:underline focus-visible:underline"
                            >
                                {link.label}
                                {link.external && (
                                    <span className="ml-1" aria-hidden="true">↗</span>
                                )}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Copyright section */}
            <div className="border-t border-white/20 bg-(--brand-primary) px-4 py-5 text-(--brand-secondary) sm:px-6 lg:px-12">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-xs sm:flex-row sm:text-left">
                    <p>
                        Freshly prepared food, made with care and served with a passion for great taste.
                    </p>

                    <p>
                        © {currentYear} {brandName}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
