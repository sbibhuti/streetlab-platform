
import type { HTMLAttributes } from 'react';

export type SeparatorOrientation = 'horizontal' | 'vertical';

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
    orientation?: SeparatorOrientation;
    decorative?: boolean;
    spacing?: 'none' | 'sm' | 'md' | 'lg';
}

const spacingStyles = {
    none: '',
    sm: 'my-2',
    md: 'my-4',
    lg: 'my-6',
} as const;

export function Separator({
    orientation = 'horizontal',
    decorative = false,
    spacing = 'md',
    className = '',
    ...props
}: SeparatorProps) {
    const isHorizontal = orientation === 'horizontal';

    return (
        <div
            {...props}
            role={decorative ? 'none' : 'separator'}
            aria-orientation={decorative ? undefined : orientation}
            className={`
                shrink-0 bg-(--brand-border)
                ${isHorizontal ? 'h-px w-full' : 'h-full w-px'}
                ${isHorizontal ? spacingStyles[spacing] : 'mx-2'}
                ${className}
            `}
        />
    );
}
