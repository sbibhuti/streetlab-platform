
export interface JoinRewardsCTAProps {
    eyebrow?: string;
    title?: string;
    description?: string;
    primaryButtonLabel?: string;
    primaryButtonHref?: string;
    secondaryButtonLabel?: string;
    secondaryButtonHref?: string;
}

export function JoinRewardsCTA({
    eyebrow = 'Your Next Favorite Meal Comes With Rewards',
    title = 'Good Food. Great Rewards. All Yours.',
    description = 'Join StreetLab Rewards to earn points on eligible orders, unlock exclusive food rewards, and enjoy more of what you love.',
    primaryButtonLabel = 'Create Your Account',
    primaryButtonHref = '/signup',
    secondaryButtonLabel = 'Already a Member? Sign In',
    secondaryButtonHref = '/signin',
}: JoinRewardsCTAProps) {
    return (
        <section
            aria-labelledby="join-rewards-heading"
            className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-(--brand-radius-lg) bg-(--brand-primary) px-6 py-14 text-center sm:px-12 sm:py-20">
                    {/* Decorative background circles */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border-40 border-white/10"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-32 -left-16 size-80 rounded-full border-45 border-white/10"
                    />

                    <div className="relative mx-auto max-w-3xl">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">
                            {eyebrow}
                        </p>

                        <h2
                            id="join-rewards-heading"
                            className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl"
                        >
                            {title}
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
                            {description}
                        </p>

                        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <a
                                href={primaryButtonHref}
                                className="inline-flex min-h-12 w-full items-center justify-center rounded-(--brand-radius-md) bg-white px-8 py-3 font-bold text-(--brand-primary) transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
                            >
                                {primaryButtonLabel}
                            </a>

                            <a
                                href={secondaryButtonHref}
                                className="inline-flex min-h-12 w-full items-center justify-center rounded-(--brand-radius-md) border border-white/70 px-8 py-3 font-bold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
                            >
                                {secondaryButtonLabel}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
