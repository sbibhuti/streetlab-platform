import Image from 'next/image';
import type { ReactNode } from 'react';

export interface AuthLayoutProps {
    brandName: string;
    logo?: ReactNode;
    image: string;
    imageAlt: string;
    headline: string;
    children: ReactNode;
}

export function AuthLayout({
    brandName,
    logo,
    image,
    imageAlt,
    headline,
    children,
}: AuthLayoutProps) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-(--brand-secondary) via-(--brand-surface) to-(--brand-secondary) p-4 sm:p-8 lg:p-12">
            <div className="grid w-full max-w-7xl overflow-hidden rounded-3xl shadow-2xl lg:grid-cols-[60%_40%]">

                {/* Brand panel */}
                <section className="relative hidden min-h-170 flex-col items-center overflow-hidden bg-(--brand-background) px-10 pt-8 text-(--brand-text) lg:flex">

                    <div className="flex items-center gap-3">
                        {logo ? (
                            logo
                        ) : (
                            <span className="text-3xl font-bold">
                                {brandName}
                            </span>
                        )}
                    </div>

                    <h2 className="relative z-10 mt-10 max-w-xl text-center text-4xl font-semibold leading-tight xl:text-5xl">
                        {headline}
                    </h2>

                    <div className="relative mt-auto h-85 w-full max-w-xl">
                        <Image
                            src={image}
                            alt={imageAlt}
                            fill
                            priority
                            sizes="(min-width: 1024px) 55vw, 100vw"
                            className="object-contain object-bottom"
                        />
                    </div>
                </section>

                {/* Form panel */}
                <section className="flex items-center justify-center bg-(--brand-primary)/85 px-6 py-10 sm:px-10 lg:px-10 xl:px-16">
                    <div className="w-full max-w-sm">
                        {children}
                    </div>
                </section>
            </div>
        </main>
    );
}