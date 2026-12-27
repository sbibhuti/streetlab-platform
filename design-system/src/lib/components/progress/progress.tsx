
import type { HTMLAttributes } from 'react';

export type ProgressSize = 'sm' | 'md' | 'lg';
export type ProgressVariant = 'primary' | 'success' | 'warning' | 'danger';

export interface ProgressProps
    extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    value?: number;
    size?: ProgressSize;
    variant?: ProgressVariant;
    indeterminate?: boolean;
    label?: string;
    showValue?: boolean;
}

const sizeStyles: Record<ProgressSize, string> = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
};

const variantStyles: Record<ProgressVariant, string> = {
    primary: 'bg-(--brand-primary)',
    success: 'bg-green-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
};

export function Progress({
    value = 0,
    size = 'md',
    variant = 'primary',
    indeterminate = false,
    label,
    showValue = false,
    className = '',
    ...props
}: ProgressProps) {
    const progress = Number.isFinite(value)
        ? Math.min(100, Math.max(0, value))
        : 0;

    return (
        <div
            {...props}
            role="progressbar"
            aria-label={label || props['aria-label'] || 'Progress'}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={indeterminate ? undefined : progress}
            className={`w-full ${className}`}
        >
            {(label || (showValue && !indeterminate)) && (
                <div className="mb-1 flex justify-between text-sm text-(--brand-text)">
                    <span>{label}</span>
                    {showValue && !indeterminate && <span>{progress}%</span>}
                </div>
            )}

            <div
                className={`
                    w-full overflow-hidden rounded-full
                    bg-(--brand-border) ${sizeStyles[size]}
                `}
            >
                <div
                    className={`
                        h-full rounded-full
                        ${variantStyles[variant]}
                        ${indeterminate
                            ? 'w-1/3 animate-pulse'
                            : 'transition-[width] duration-300'
                        }
                    `}
                    style={{
                        width: indeterminate ? undefined : `${progress}%`,
                    }}
                />
            </div>
        </div>
    );
}
