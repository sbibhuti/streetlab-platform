import type { HTMLAttributes, ReactNode } from 'react';

export type TypographyVariant =
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'body'
    | 'small';

interface TypographyProps extends HTMLAttributes<HTMLElement> {
    variant?: TypographyVariant;
    children: ReactNode;
}

const variantStyles: Record<TypographyVariant, string> = {
    h1: 'text-[length:var(--brand-text-4xl)] font-[number:var(--brand-font-bold)]',
    h2: 'text-[length:var(--brand-text-3xl)] font-[number:var(--brand-font-bold)]',
    h3: 'text-[length:var(--brand-text-2xl)] font-[number:var(--brand-font-semibold)]',
    h4: 'text-[length:var(--brand-text-xl)] font-[number:var(--brand-font-semibold)]',
    body: 'text-[length:var(--brand-text-base)] font-[number:var(--brand-font-normal)]',
    small: 'text-[length:var(--brand-text-sm)] font-[number:var(--brand-font-normal)]',
};

const variantElements: Record<
    TypographyVariant,
    'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    body: 'p',
    small: 'span',
};

export function Typography({
    variant = 'body',
    children,
    className = '',
    ...props
}: TypographyProps) {
    const Component = variantElements[variant];

    return (
        <Component
            className={`${variantStyles[variant]} ${className}`}
            {...props}
        >
            {children}
        </Component>
    );
}