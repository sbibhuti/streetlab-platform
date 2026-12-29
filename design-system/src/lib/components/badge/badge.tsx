
import type { HTMLAttributes } from 'react';

export type BadgeVariant =
    | 'default'
    | 'primary'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info';

export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
    pill?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
    default:
        'bg-(--brand-surface) text-(--brand-text) border-(--brand-border)',
    primary:
        'bg-(--brand-primary) text-white border-transparent',
    success:
        'bg-green-100 text-green-800 border-green-200',
    warning:
        'bg-amber-100 text-amber-800 border-amber-200',
    danger:
        'bg-red-100 text-red-800 border-red-200',
    info:
        'bg-(--brand-muted) text-(--brand-background) border-(--brand-muted)',
};

const sizeStyles: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-sm',
};

export function Badge({
    variant = 'default',
    size = 'md',
    pill = false,
    className = '',
    children,
    ...props
}: BadgeProps) {
    return (
        <span
            {...props}
            className={`
                inline-flex items-center justify-center
                border font-semibold whitespace-nowrap
                ${variantStyles[variant]}
                ${sizeStyles[size]}
                ${pill ? 'rounded-full' : 'rounded-(--brand-radius)'}
                ${className}
            `}
        >
            {children}
        </span>
    );
}
