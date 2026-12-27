import { notFound } from 'next/navigation';

import { BrandProvider, CartProductCard, menuProducts, StorefrontHeader } from '@streetlab-platform/design-system';

import { menuCategories } from '../../../data/menu-categories';

interface MenuCategoryPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return menuCategories.map((category) => ({
        slug: category.slug,
    }));
}

export async function generateMetadata({
    params,
}: MenuCategoryPageProps) {
    const { slug } = await params;

    const category = menuCategories.find(
        (item) => item.slug === slug
    );

    return {
        title: category
            ? `${category.name} | StreetLab`
            : 'Menu | StreetLab',
    };
}

export default async function MenuCategoryPage({
    params,
}: MenuCategoryPageProps) {
    const { slug } = await params;

    const category = menuCategories.find(
        (item) => item.slug === slug
    );

    if (!category) {
        notFound();
    }

    const products = menuProducts.filter(
        (product) => product.category === slug
    );

    return (
        <>
            <StorefrontHeader brand="streetlab" />

            <BrandProvider brand="streetlab">
                <main className="min-h-screen bg-(--brand-surface)">
                    <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
                        <h1
                            className="
                                text-4xl font-extrabold
                                text-(--brand-text)
                                md:text-5xl
                            "
                        >
                            {category.name}
                        </h1>

                        <p
                            className="
                                mt-3 text-lg
                                text-(--brand-text-muted)
                            "
                        >
                            {category.description}
                        </p>

                        {products.length > 0 ? (
                            <div
                                className="
                                    mt-8 grid grid-cols-1 gap-6
                                    sm:grid-cols-2 lg:grid-cols-3
                                "
                            >
                                {products.map((product) => (
                                    <CartProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="mt-8">
                                No products available in this category yet.
                            </p>
                        )}
                    </section>
                </main>
            </BrandProvider>
        </>
    );
}