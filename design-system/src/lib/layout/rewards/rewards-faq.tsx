'use client';

import { useState } from 'react';

export interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

export interface RewardsFAQProps {
    title?: string;
    items: FAQItem[];
}

export function RewardsFAQ({
    title = 'Frequently Asked Questions',
    items,
}: RewardsFAQProps) {
    const [openId, setOpenId] = useState<string | null>(null);

    return (
        <section
            aria-labelledby="rewards-faq-heading"
            className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-4xl">
                <h2
                    id="rewards-faq-heading"
                    className="text-center text-3xl font-extrabold
                               uppercase text-(--brand-text)
                               sm:text-4xl"
                >
                    {title}
                </h2>

                <div className="mt-10 divide-y divide-neutral-200
                                border-y border-neutral-200">
                    {items.map((item) => {
                        const isOpen = openId === item.id;

                        return (
                            <div key={item.id}>
                                <h3>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-${item.id}`}
                                        onClick={() =>
                                            setOpenId(
                                                isOpen ? null : item.id
                                            )
                                        }
                                        className="flex w-full items-center
                                                   justify-between gap-4 py-5
                                                   text-left font-semibold
                                                   text-(--brand-text)"
                                    >
                                        {item.question}

                                        <span
                                            aria-hidden="true"
                                            className="flex size-8 shrink-0
                                                       items-center justify-center
                                                       rounded-full
                                                       bg-(--brand-primary)
                                                       text-xl text-white"
                                        >
                                            {isOpen ? '−' : '+'}
                                        </span>
                                    </button>
                                </h3>

                                <div
                                    id={`faq-${item.id}`}
                                    hidden={!isOpen}
                                    className="pb-5 leading-7
                                               text-(--brand-text-muted)"
                                >
                                    {item.answer}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}