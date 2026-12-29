import Image from 'next/image';

export interface RewardStep {
    id: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
}

export interface RewardsHowItWorksProps {
    title?: string;
    description?: string;
    steps: RewardStep[];
}

export function RewardsHowItWorks({
    title = 'How Rewards Work',
    description = 'Earn points, unlock rewards and enjoy your favorites.',
    steps,
}: RewardsHowItWorksProps) {
    return (
        <section
            aria-labelledby="rewards-how-it-works-heading"
            className="bg-neutral-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="text-center">
                    <h2
                        id="rewards-how-it-works-heading"
                        className="text-3xl font-extrabold uppercase text-(--brand-text) sm:text-4xl"
                    >
                        {title}
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-(--brand-text-muted)">
                        {description}
                    </p>
                </div>

                <ol className="mt-12 grid gap-8 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <li
                            key={step.id}
                            className="flex flex-col items-center rounded-(--brand-radius-lg) p-6 text-center shadow-sm"
                        >
                            <div className="relative size-32 bg-(--brand-primary) overflow-hidden rounded-full">
                                <Image
                                    src={step.image}
                                    alt={step.imageAlt}
                                    fill
                                    sizes="128px"
                                    className="object-cover p-6"
                                />
                            </div>

                            <span className="mt-5 flex size-8 items-center
                                             justify-center rounded-full
                                             bg-(--brand-primary)
                                             font-bold text-white">
                                {index + 1}
                            </span>

                            <h3 className="mt-3 text-xl font-bold text-(--brand-text)">
                                {step.title}
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-(--brand-text-muted)">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}