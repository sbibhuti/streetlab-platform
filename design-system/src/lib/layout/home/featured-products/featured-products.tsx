import { menuProducts } from "../../../../data/menu-products";
import { CartProductCard } from "../../menu/product-card/cart-product-card";

const featuredProducts = menuProducts.slice(0, 4);

export function FeaturedProducts() {
    return (
        <section
            aria-labelledby="featured-products-heading"
            className="bg-(--brand-background) px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section heading */}
                <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-(--brand-primary)">
                            Customer Favorites
                        </p>

                        <h2
                            id="featured-products-heading"
                            className="text-3xl font-bold tracking-tight text-(--brand-text) sm:text-4xl"
                        >
                            Our Featured Favorites
                        </h2>

                        <p className="mt-3 max-w-2xl text-(--brand-text-muted)">
                            Explore our most-loved dishes, freshly prepared
                            with quality ingredients.
                        </p>
                    </div>

                    <a
                        href="/menu"
                        className="font-semibold text-(--brand-primary) transition-opacity hover:opacity-75"
                    >
                        Explore Full Menu →
                    </a>
                </div>

                {/* Product grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {featuredProducts.map((product) => (
                        <CartProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}