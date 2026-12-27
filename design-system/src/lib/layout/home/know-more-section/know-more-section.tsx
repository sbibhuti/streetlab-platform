import Image from 'next/image';

export interface KnowMoreSectionProps {
    eyebrow?: string;
    title?: string;
    description?: string;
    image: string;
    imageAlt: string;
    buttonLabel?: string;
    buttonHref?: string;
}

export function KnowMoreSection({
    eyebrow = 'Discover StreetLab',
    title = 'Good Food Brings People Together.',
    description = 'At StreetLab, we believe great food starts with quality ingredients, fresh preparation, and a passion for serving delicious meals. From familiar favorites to exciting new flavors, every meal is an opportunity to make someone’s day better.',
    image,
    imageAlt,
    buttonLabel = 'Discover Our Story',
    buttonHref = '/about',
}: KnowMoreSectionProps) {
    return (
        <section
            aria-labelledby="know-more-heading"
            className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="relative aspect-4/3 overflow-hidden rounded-(--brand-radius-lg) sm:rounded-r-none">
                    <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                </div>

                <div className="flex flex-col items-start">
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-(--brand-primary)">
                        {eyebrow}
                    </p>

                    <h2
                        id="know-more-heading"
                        className="max-w-xl text-3xl font-bold tracking-tight text-(--brand-text) sm:text-4xl lg:text-5xl"
                    >
                        {title}
                    </h2>

                    <p className="mt-6 max-w-xl text-base leading-8 text-(--brand-text-muted)">
                        {description}
                    </p>

                    <a
                        href={buttonHref}
                        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-(--brand-radius-md) bg-(--brand-primary) px-7 py-3 font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-primary)"
                    >
                        {buttonLabel}
                    </a>
                </div>
            </div>
        </section>
    );
}