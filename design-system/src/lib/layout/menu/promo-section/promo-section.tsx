import Image from 'next/image';

interface HomeHeroProps {
    image: string;
    imageAlt: string;
    title: string;
    description: string;
}

export function MenuPromo({
    image,
    imageAlt,
    title,
    description,
}: HomeHeroProps) {
    return (
        <section
            aria-labelledby="hero-heading"
            className="
                mx-auto mt-6 relative isolate overflow-hidden
                max-w-7xl
                bg-(--brand-text) rounded-(--brand-radius-lg)
                text-white
            "
        >
            <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />

            {/* Dark overlay for text readability */}
            <div
                aria-hidden="true"
                className="
                    absolute inset-0
                    bg-linear-to-r
                    from-black/85 via-black/50 to-black/10
                "
            />

            <div
                className="
                    relative z-10
                    mx-auto flex
                    max-w-7xl items-center
                    px-6 py-16
                    md:px-8
                "
            >
                <div className="max-w-xl">
                    <h1
                        id="hero-heading"
                        className="
                            text-4xl font-extrabold
                            leading-tight tracking-tight
                            sm:text-5xl lg:text-7xl
                        "
                    >
                        {title}
                    </h1>

                    <p
                        className="
                            mt-5 max-w-lg
                            text-base leading-relaxed
                            text-white/90 md:text-xl
                        "
                    >
                        {description}
                    </p>
                </div>
            </div>
        </section>
    );
}