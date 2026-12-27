'use client';

import { useState } from 'react';

export interface RatingProps {
    value?: number;
    defaultValue?: number;
    max?: number;
    precision?: 0.5 | 1;
    readOnly?: boolean;
    disabled?: boolean;
    onChange?: (value: number) => void;
    label?: string;
    className?: string;
}

export function Rating({
    value,
    defaultValue = 0,
    max = 5,
    precision = 1,
    readOnly = false,
    disabled = false,
    onChange,
    label = 'Rating',
    className = '',
}: RatingProps) {
    const [internalValue, setInternalValue] = useState(defaultValue);

    const isControlled = value !== undefined;
    const currentValue = Math.min(max, Math.max(0, isControlled ? value : internalValue));

    const handleChange = (nextValue: number) => {
        if (readOnly || disabled) return;

        const normalizedValue = Math.min(
            max,
            Math.max(0, Math.round(nextValue / precision) * precision)
        );

        if (!isControlled) {
            setInternalValue(normalizedValue);
        }

        onChange?.(normalizedValue);
    };

    return (
        <div
            role="group"
            aria-label={label}
            className={`inline-flex items-center gap-1 ${className}`}
        >
            {Array.from({ length: max }, (_, index) => {
                const starValue = index + 1;
                const fillPercentage = Math.min(
                    100,
                    Math.max(0, (currentValue - index) * 100)
                );

                return (
                    <button
                        key={starValue}
                        type="button"
                        disabled={disabled || readOnly}
                        aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'}`}
                        aria-pressed={currentValue >= starValue}
                        onClick={() =>
                            handleChange(
                                precision === 0.5 && currentValue < starValue
                                    ? starValue - 0.5
                                    : starValue
                            )
                        }
                        className="relative text-2xl leading-none text-(--brand-border) disabled:cursor-default"
                    >
                        <span aria-hidden="true">★</span>

                        <span
                            aria-hidden="true"
                            className="absolute inset-0 overflow-hidden text-(--brand-primary)"
                            style={{ width: `${fillPercentage}%` }}
                        >
                            ★
                        </span>
                    </button>
                );
            })}
        </div>
    );
}