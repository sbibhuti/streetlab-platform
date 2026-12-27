import Image from 'next/image';
import Link from 'next/link';

interface HomeHeroProps {
    image: string;
    imageAlt: string;
    title: string;
    description: string;
}

export function HomeHero({
    image,
    imageAlt,
    title,
    description,
}: HomeHeroProps) {
    return (
        <section
            aria-labelledby="hero-heading"
            className="
                relative isolate overflow-hidden
                min-h-120 md:min-h-145
                bg-(--brand-text)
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
                    mx-auto flex min-h-120
                    max-w-7xl items-center
                    px-6 py-16
                    md:min-h-145 md:px-8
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

                    <div
                        className="
                            mt-8 flex flex-col gap-4
                            sm:flex-row
                        "
                    >
                        <Link
                            href="/menu"
                            className="
                                inline-flex items-center
                                justify-center
                                rounded-(--brand-radius-lg)
                                bg-(--brand-primary)
                                px-8 py-4 font-bold text-white
                                transition-colors
                                hover:bg-(--brand-primary-hover)
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                            "
                        >
                            Order Now
                        </Link>

                        <Link
                            href="/menu"
                            className="
                                inline-flex items-center
                                justify-center
                                rounded-(--brand-radius-lg)
                                border-2 border-white
                                px-8 py-4 font-bold text-white
                                transition-colors
                                hover:bg-white hover:text-black
                            "
                        >
                            Explore Menu
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}