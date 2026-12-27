export interface SignupSectionProps {
    eyebrow?: string;
    title?: string;
    description?: string;
    buttonLabel?: string;
    buttonHref?: string;
}

export function SignupSection({
    eyebrow = 'Join StreetLab',
    title = 'Your Next Favorite Meal Starts Here.',
    description = 'Create your StreetLab account to enjoy a smoother ordering experience and keep track of your favorite meals.',
    buttonLabel = 'Create Your Account',
    buttonHref = '/signup',
}: SignupSectionProps) {
    return (
        <section
            aria-labelledby="signup-heading"
            className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="overflow-hidden h-80 rounded-(--brand-radius-lg) bg-(--brand-primary) px-6 py-14 text-center sm:px-12 sm:py-12">
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-white/80">
                        {eyebrow}
                    </p>

                    <h2
                        id="signup-heading"
                        className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
                    >
                        {title}
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-white/85">
                        {description}
                    </p>

                    <a
                        href={buttonHref}
                        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-(--brand-radius-md) bg-white px-8 py-3 font-semibold text-(--brand-primary) transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        {buttonLabel}
                    </a>
                </div>
            </div>
        </section>
    );
}