'use client';

import {
    useId,
    type InputHTMLAttributes,
} from 'react';

export interface CheckboxProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: string;
    helperText?: string;
    error?: string;
    indeterminate?: boolean;
}

export function Checkbox({
    id,
    label,
    helperText,
    error,
    required,
    disabled,
    indeterminate = false,
    className = '',
    'aria-describedby': ariaDescribedBy,
    ...props
}: CheckboxProps) {
    const generatedId = useId();
    const checkboxId = id ?? generatedId;

    const helperId = helperText
        ? `${checkboxId}-helper`
        : undefined;

    const errorId = error
        ? `${checkboxId}-error`
        : undefined;

    const describedBy = [
        ariaDescribedBy,
        helperId,
        errorId,
    ]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-start gap-2">
                <input
                    {...props}
                    id={checkboxId}
                    type="checkbox"
                    required={required}
                    disabled={disabled}
                    ref={(element) => {
                        if (element) {
                            element.indeterminate = indeterminate;
                        }
                    }}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy}
                    className={`
                        mt-0.5 size-4 shrink-0 cursor-pointer
                        rounded border-(--brand-border)
                        accent-(--brand-primary)
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-(--brand-primary)
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                        ${className}
                    `}
                />

                {label && (
                    <label
                        htmlFor={checkboxId}
                        className={`
                            text-sm text-(--brand-text)
                            ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
                        `}
                    >
                        {label}
                        {required && (
                            <span
                                className="ml-1 text-(--brand-primary)"
                                aria-hidden="true"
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
