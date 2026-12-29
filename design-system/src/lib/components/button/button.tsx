
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    children: ReactNode;
}

const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
    primary:
        'bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-primary-hover)] focus-visible:outline-[var(--brand-primary)]',

    secondary:
        'bg-[var(--brand-secondary)] text-[var(--brand-text)] hover:opacity-80 focus-visible:outline-[var(--brand-text)]',

    outline:
        'border border-[var(--brand-border)] bg-transparent text-[var(--brand-text)] hover:bg-[var(--brand-surface)] focus-visible:outline-[var(--brand-primary)]',

    link:
        'border-none text-(--brand-background)'
};

const sizes: Record<ButtonSize, string> = {
    sm: 'rounded-[var(--brand-radius)] px-3 py-2 text-sm',
    md: 'rounded-[var(--brand-radius)] px-5 py-2.5 text-base',
    lg: 'rounded-[var(--brand-radius-lg)] px-7 py-3 text-lg',
};

export function Button({
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled,
    children,
    className = '',
    ...props
}: ButtonProps) {
    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || loading}
            aria-busy={loading}
            {...props}
        >
            {loading ? 'Loading...' : children}
        </button>
    );
}

export default Button;
