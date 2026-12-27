'use client';

import type { InputHTMLAttributes } from 'react';
import { useId } from 'react';

export interface InputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    helperText?: string;
    error?: string;
}

export function Input({
    label,
    helperText,
    error,
    id,
    className = '',
    ...props
}: InputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;

    const description = error || helperText;

    return (
        <div className="flex w-full flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-sm font-medium text-(--brand-text)"
                >
                    {label}
                    {props.required && (
                        <span className="ml-1 text-red-600">*</span>
                    )}
                </label>
            )}

            <input
                id={inputId}
                aria-invalid={Boolean(error)}
                aria-describedby={description ? descriptionId : undefined}
                className={`w-full rounded-(--brand-radius) border border-(--brand-border) bg-(--brand-background) px-3 py-2.5 text-(--brand-text) outline-none transition-colors placeholder:text-(--brand-text-muted) focus:border-(--brand-primary) focus:ring-2 focus:ring-(--brand-primary)/20 disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-red-500 focus:border-red-500' : ''
                    } ${className}`}
                {...props}
            />

            {description && (
                <p
                    id={descriptionId}
                    className={`text-xs ${error ? 'text-red-600' : 'text-(--brand-text-muted)'
                        }`}
                >
                    {description}
                </p>
            )}
        </div>
    );
}

export default Input;
