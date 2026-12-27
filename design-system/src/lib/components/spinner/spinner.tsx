
import type { HTMLAttributes } from 'react';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
    size?: SpinnerSize;
    label?: string;
}

const sizeStyles: Record<SpinnerSize, string> = {
    sm: 'size-4 border-2',
    md: 'size-6 border-2',
    lg: 'size-10 border-[3px]',
};

export function Spinner({
    size = 'md',
    label = 'Loading',
    className = '',
    ...props
}: SpinnerProps) {
    return (
        <div
            {...props}
            role="status"
            aria-label={label}
            className={`inline-flex items-center gap-2 ${className}`}
        >
            <span
                aria-hidden="true"
                className={`
                    inline-block shrink-0 animate-spin rounded-full
                    border-solid border-(--brand-border)
                    border-t-(--brand-primary)
                    ${sizeStyles[size]}
                `}
            />

            <span className="sr-only">{label}</span>
        </div>
    );
}
