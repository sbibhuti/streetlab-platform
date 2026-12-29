import Image from 'next/image';
import Link from 'next/link';

export interface MenuCategory {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    imageAlt: string;
}

interface MenuCategoriesProps {
    categories: MenuCategory[];
}

export function MenuCategories({
    categories,
}: MenuCategoriesProps) {
    return (
        <section
            aria-labelledby="menu-categories-heading"
            className="
                bg-(--brand-surface)
                py-12 md:py-16 lg:py-20
            "
        >
            <div className="mx-auto max-w-7xl px-4 md:px-8">
                <div className="mb-10 text-center">
                    <h2
                        id="menu-categories-heading"
                        className="
                            text-3xl font-extrabold
                            text-(--brand-text)
                            md:text-4xl lg:text-5xl
                        "
                    >
                        Explore Our Menu
                    </h2>

                    <p
                        className="
                            mt-3 text-base
                            text-(--brand-text-muted)
                            md:text-lg
                        "
                    >
                        Find your next favorite meal.
                    </p>
                </div>

                <div
                    className="
                        grid grid-cols-1 gap-6
                        sm:grid-cols-2
                        lg:grid-cols-3
                    "
                >
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/menu/${category.slug}`}
                            className="
                                group flex flex-col overflow-hidden
                                rounded-(--brand-radius-lg)
                                border border-(--brand-border)
                                bg-(--brand-background)
                                shadow-sm
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:shadow-lg
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-(--brand-primary)
                            "
                        >
                            <div
                                className="
                                    relative aspect-4/3
                                    overflow-hidden
                                "
                            >
                                <Image
                                    src={category.image}
                                    alt={category.imageAlt}
                                    fill
                                    sizes="
                                        (max-width: 640px) 100vw,
                                        (max-width: 1024px) 50vw,
                                        33vw
                                    "
                                    className="
                                        object-cover
                                        transition-transform
                                        duration-300
                                        group-hover:scale-105
                                    "
                                />
                            </div>

                            <div className="flex flex-1 flex-col p-5 md:p-6">
                                <h3
                                    className="
                                        text-xl font-bold
                                        text-(--brand-text)
                                        md:text-2xl
                                    "
                                >
                                    {category.name}
                                </h3>

                                <p
                                    className="
                                        mt-2 text-sm
                                        text-(--brand-text-muted)
                                        md:text-base
                                    "
                                >
                                    {category.description}
                                </p>
                                <span
                                    className="
                                        mt-auto mr-auto pt-6
                                        flex items-center justify-start gap-2
                                        font-semibold
                                        text-(--brand-primary)
                                    "
                                >
                                    View Menu

                                    <span
                                        aria-hidden="true"
                                        className="
                                            transition-transform duration-200
                                            group-hover:translate-x-1
                                        "
                                    >
                                        →
                                    </span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}