import Review from "../../../../icon/review";

export interface FeedbackSectionProps {
    eyebrow?: string;
    title?: string;
    description?: string;
    buttonLabel?: string;
    buttonHref?: string;
}

export function FeedbackSection({
    eyebrow = 'Your Voice Matters',
    title = 'Help Us Make Every Bite Better.',
    description = 'Your experience matters to us. Share your thoughts, suggestions, or feedback and help us serve you better.',
    buttonLabel = 'Share Your Feedback',
    buttonHref = '/feedback',
}: FeedbackSectionProps) {
    return (
        <section
            aria-labelledby="feedback-heading"
            className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="grid overflow-hidden rounded-(--brand-radius-lg) border border-(--brand-primary) bg-(--brand-background) md:grid-cols-2">
                    <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-(--brand-primary)">
                            {eyebrow}
                        </p>

                        <h2
                            id="feedback-heading"
                            className="text-3xl font-bold tracking-tight text-(--brand-text) sm:text-4xl"
                        >
                            {title}
                        </h2>

                        <p className="mt-5 max-w-lg leading-7 text-(--brand-text-muted)">
                            {description}
                        </p>

                        <div className="mt-8">
                            <a
                                href={buttonHref}
                                className="inline-flex min-h-12 items-center justify-center rounded-(--brand-radius-md) bg-(--brand-primary) px-7 py-3 font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-primary)"
                            >
                                {buttonLabel}
                            </a>
                        </div>
                    </div>

                    <div className="flex min-h-72 items-center justify-center bg-(--brand-surface) p-8 sm:p-12">
                        <div className="max-w-sm text-center">
                            <div
                                aria-hidden="true"
                                className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-(--brand-primary)/10 text-(--brand-primary)"
                            >
                                <Review />
                            </div>

                            <h3 className="text-xl font-bold text-(--brand-text)">
                                Every Opinion Counts
                            </h3>

                            <p className="mt-3 leading-7 text-(--brand-text-muted)">
                                Great experiences start with listening.
                                Thank you for being part of StreetLab.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}