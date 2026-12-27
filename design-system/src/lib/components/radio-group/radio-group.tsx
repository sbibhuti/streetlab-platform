'use client';

import { useId } from 'react';

export interface RadioOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface RadioGroupProps {
    label?: string;
    helperText?: string;
    error?: string;
    options: RadioOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    orientation?: 'vertical' | 'horizontal';
    className?: string;
}

export function RadioGroup({
    label,
    helperText,
    error,
    options,
    value,
    defaultValue,
    onChange,
    name,
    required,
    disabled,
    orientation = 'vertical',
    className = '',
}: RadioGroupProps) {
    const generatedId = useId();
    const groupName = name ?? generatedId;

    const helperId = helperText
        ? `${groupName}-helper`
        : undefined;

    const errorId = error
        ? `${groupName}-error`
        : undefined;

    const describedBy = [helperId, errorId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
        <fieldset
            disabled={disabled}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            className={`flex flex-col gap-2 ${className}`}
        >
            {label && (
                <legend className="text-sm font-medium text-(--brand-text)">
                    {label}
                    {required && (
                        <span
                            className="ml-1 text-(--brand-primary)"
                            aria-hidden="true"
                        >
                            *
                        </span>
                    )}
                </legend>
            )}

            <div
                className={`flex gap-3 ${orientation === 'horizontal'
                    ? 'flex-row flex-wrap'
                    : 'flex-col'
                    }`}
            >
                {options.map((option, index) => {
                    const optionId = `${groupName}-${index}`;

                    return (
                        <div
                            key={option.value}
                            className="flex items-center gap-2"
                        >
                            <input
                                id={optionId}
                                type="radio"
                                name={groupName}
                                value={option.value}
                                checked={
                                    value !== undefined
                                        ? value === option.value
                                        : undefined
                                }
                                defaultChecked={
                                    value === undefined
                                        ? defaultValue === option.value
                                        : undefined
                                }
                                required={required}
                                disabled={disabled || option.disabled}
                                aria-describedby={describedBy}
                                onChange={(event) => {
                                    onChange?.(event.target.value);
                                }}
                                className="
                                    size-4 shrink-0 cursor-pointer
                                    accent-(--brand-primary)
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-2
                                    focus-visible:outline-(--brand-primary)
                                    disabled:cursor-not-allowed
                                    disabled:opacity-50
                                "
                            />

                            <label
                                htmlFor={optionId}
                                className={`
                                    text-sm text-(--brand-text)
                                    ${disabled || option.disabled
                                        ? 'cursor-not-allowed opacity-50'
                                        : 'cursor-pointer'
                                    }
                                `}
                            >
                                {option.label}
                            </label>
                        </div>
                    );
                })}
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
        </fieldset>
    );
}
