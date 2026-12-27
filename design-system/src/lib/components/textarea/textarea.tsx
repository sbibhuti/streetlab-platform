'use client';

import {
    useId,
    useState,
    type TextareaHTMLAttributes,
} from 'react';

export interface TextareaProps
    extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    helperText?: string;
    error?: string;
}

export function Textarea({
    id,
    label,
    helperText,
    error,
    required,
    disabled,
    maxLength,
    value,
    defaultValue,
    onChange,
    className = '',
    'aria-describedby': ariaDescribedBy,
    ...props
}: TextareaProps) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    const [currentLength, setCurrentLength] = useState(
        String(value ?? defaultValue ?? '').length
    );

    const helperId = helperText ? `${textareaId}-helper` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;

    const describedBy = [
        ariaDescribedBy,
        helperId,
        errorId,
    ]
        .filter(Boolean)
        .join(' ') || undefined;

    const displayedLength =
        value !== undefined
            ? String(value ?? '').length
            : currentLength;

    return (
        <div className="flex w-full flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={textareaId}
                    className="text-sm font-medium text-(--brand-text)"
                >
                    {label}
                    {required && (
                        <span className="ml-1 text-(--brand-primary)" aria-hidden="true">
                            *
                        </span>
                    )}
                </label>
            )}

            <textarea
                id={textareaId}
                required={required}
                disabled={disabled}
                maxLength={maxLength}
                value={value}
                defaultValue={defaultValue}
                onChange={(event) => {
                    setCurrentLength(event.target.value.length);
                    onChange?.(event);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy}
                className={`
                    min-h-24 w-full resize-y rounded-(--brand-radius)
                    border bg-(--brand-background) px-3 py-2.5
                    text-sm text-(--brand-text) outline-none
                    placeholder:text-(--brand-text-muted)
                    transition-colors
                    focus:border-(--brand-primary)
                    focus:ring-2 focus:ring-(--brand-primary)/20
                    disabled:cursor-not-allowed disabled:opacity-50
                    ${error ? 'border-red-500' : 'border-(--brand-border)'}
                    ${className}
                `}
                {...props}
            />

            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    {error ? (
                        <p
                            id={errorId}
                            className="text-xs text-red-600"
                            role="alert"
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

                {maxLength !== undefined && (
                    <span
                        className="shrink-0 text-xs text-(--brand-text-muted)"
                        aria-live="polite"
                    >
                        {displayedLength}/{maxLength}
                    </span>
                )}
            </div>
        </div>
    );
}
