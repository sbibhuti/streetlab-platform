'use client';

import {
    useId,
    type InputHTMLAttributes,
} from 'react';

export interface SwitchProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> {
    label?: string;
    helperText?: string;
    error?: string;
}

export function Switch({
    id,
    label,
    helperText,
    error,
    disabled,
    required,
    className = '',
    'aria-describedby': ariaDescribedBy,
    ...props
}: SwitchProps) {
    const generatedId = useId();
    const switchId = id ?? generatedId;

    const helperId = helperText && !error
        ? `${switchId}-helper`
        : undefined;

    const errorId = error
        ? `${switchId}-error`
        : undefined;

    const describedBy = [ariaDescribedBy, helperId, errorId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3">
                <input
                    {...props}
                    id={switchId}
                    type="checkbox"
                    role="switch"
                    disabled={disabled}
                    required={required}
                    aria-describedby={describedBy}
                    aria-invalid={error ? true : undefined}
                    className={`peer sr-only ${className}`}
                />

                <label
                    htmlFor={switchId}
                    className={`
                        relative inline-flex h-6 w-11 shrink-0
                        items-center rounded-full
                        bg-(--brand-border)
                        transition-colors duration-200

                        peer-checked:bg-(--brand-primary)

                        peer-focus-visible:outline-2
                        peer-focus-visible:outline-offset-2
                        peer-focus-visible:outline-(--brand-primary)

                        after:absolute
                        after:left-0.5
                        after:size-5
                        after:rounded-full
                        after:bg-white
                        after:shadow-sm
                        after:transition-transform
                        after:duration-200

                        peer-checked:after:translate-x-5

                        ${disabled
                            ? 'cursor-not-allowed opacity-50'
                            : 'cursor-pointer'}
                    `}
                />

                {label && (
                    <label
                        htmlFor={switchId}
                        className={`
                            text-sm text-(--brand-text)
                            ${disabled
                                ? 'cursor-not-allowed opacity-50'
                                : 'cursor-pointer'}
                        `}
                    >
                        {label}

                        {required && (
                            <span
                                aria-hidden="true"
                                className="ml-1 text-(--brand-primary)"
                            >
                                *
                            </span>
                        )}
                    </label>
                )}
            </div>

            {error ? (
                <p
                    id={errorId}
                    role="alert"
                    className="text-xs text-red-600"
                >
                    {error}
                </p>
            ) : helperText ? (
                <p
                    id={helperId}
                    className="text-xs text-(--brand-text-muted)"
                >
                    {helperText}
                </p>
            ) : null}
        </div>
    );
}
