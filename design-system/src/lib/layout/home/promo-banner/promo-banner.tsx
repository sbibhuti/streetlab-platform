'use client';
import Button from "../../../components/button/button";

export interface PromoBannerProps {
    eyebrow?: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    buttonLabel: string;
    buttonHref: string;
}

export function PromoBanner({
    eyebrow,
    title,
    description,
    image,
    imageAlt,
    buttonLabel,
    buttonHref,
}: PromoBannerProps) {
    return (
        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl overflow-hidden rounded-(--brand-radius-lg) bg-(--brand-primary) lg:grid-cols-2">
                <div className="flex flex-col justify-center p-8 text-white sm:p-12 lg:p-16">
                    {eyebrow && (
                        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-white/80">
                            {eyebrow}
                        </p>
                    )}

                    <h2 className="max-w-lg text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        {title}
                    </h2>

                    <p className="mt-5 max-w-lg text-base leading-7 text-white/85 sm:text-lg">
                        {description}
                    </p>

                    <div className="mt-8">
                        <Button
                            type="button"
                            onClick={() => {
                                window.location.href = buttonHref;
                            }}
                            className="bg-white! text-(--brand-primary)! hover:bg-white/90!"
                        >
                            {buttonLabel}
                        </Button>
                    </div>
                </div>

                <div className="relative min-h-72 lg:min-h-100">
                    <img
                        src={image}
                        alt={imageAlt}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}