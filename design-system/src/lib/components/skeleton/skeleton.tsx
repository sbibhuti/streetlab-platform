
import type { HTMLAttributes } from 'react';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';
export type SkeletonAnimation = 'pulse' | 'none';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    variant?: SkeletonVariant;
    animation?: SkeletonAnimation;
    width?: string | number;
    height?: string | number;
}

const variantStyles: Record<SkeletonVariant, string> = {
    text: 'rounded-md',
    circular: 'rounded-full',
    rectangular: 'rounded-(--brand-radius)',
};

function toCssSize(value?: string | number) {
    if (typeof value === 'number') return `${value}px`;
    return value;
}

export function Skeleton({
    variant = 'text',
    animation = 'pulse',
    width,
    height,
    className = '',
    style,
    ...props
}: SkeletonProps) {
    return (
        <div
            {...props}
            aria-hidden="true"
            className={`
                bg-(--brand-border)
                ${variantStyles[variant]}
                ${animation === 'pulse' ? 'animate-pulse' : ''}
                ${className}
            `}
            style={{
                width: toCssSize(width),
                height: toCssSize(height) ?? (variant === 'text' ? '1em' : undefined),
                ...style,
            }}
        />
    );
}
