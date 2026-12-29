import Image from 'next/image';

export interface RewardsHeroProps {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    buttonLabel?: string;
    buttonHref?: string;
}

export function RewardsHero({
    title,
    description,
    image,
    imageAlt,
    buttonLabel = 'Join Rewards',
    buttonHref = '/signup',
}: RewardsHeroProps) {
    return (
        <section className="overflow-hidden bg-(--brand-primary)">
            <div className="mx-auto grid items-center lg:grid-cols-2">
                <div className="px-6 py-12 sm:px-10 lg:px-12 lg:py-20">
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-white/80">
                        StreetLab Signature Food Rewards
                    </p>

                    <h1 className="text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>

                    <p className="mt-5 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
                        {description}
                    </p>

                    <a
                        href={buttonHref}
                        className="
                            mt-8 inline-flex min-h-12 items-center
                            justify-center rounded-(--brand-radius) bg-(--brand-secondary)
                            px-8 py-3 font-bold
                            text-(--brand-primary)
                            transition hover:opacity-90
                        "
                    >
                        {buttonLabel}
                    </a>
                </div>

                <div className="relative isolate overflow-hidden min-h-72 lg:min-h-120">
                    <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                </div>
            </div>
        </section>
    );
}