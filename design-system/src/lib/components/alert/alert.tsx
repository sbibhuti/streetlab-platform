'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';

export type AlertVariant = 'success' | 'error' | 'warning' | 'info';

export interface AlertProps {
    variant?: AlertVariant;
    title?: string;
    children: ReactNode;
    dismissible?: boolean;
    onDismiss?: () => void;
    className?: string;
}

const variantStyles: Record<AlertVariant, string> = {
    success:
        'border-green-500/30 bg-green-500/10 text-green-800 dark:text-green-300',
    error:
        'border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-300',
    warning:
        'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300',
    info:
        'border-blue-500/30 bg-blue-500/10 text-blue-800 dark:text-blue-300',
};

const variantIcons: Record<AlertVariant, string> = {
    success: '✓',
    error: '!',
    warning: '⚠',
    info: 'ⓘ',
};

export function Alert({
    variant = 'info',
    title,
    children,
    dismissible = false,
    onDismiss,
    className = '',
}: AlertProps) {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    const handleDismiss = () => {
        setVisible(false);
        onDismiss?.();
    };

    return (
        <div
            role={variant === 'error' ? 'alert' : 'status'}
            className={`
                flex items-start gap-3 rounded-lg border p-4
                ${variantStyles[variant]}
                ${className}
            `}
        >
            <span
                aria-hidden="true"
                className="flex h-5 w-5 shrink-0 items-center justify-center font-bold"
            >
                {variantIcons[variant]}
            </span>

            <div className="min-w-0 flex-1">
                {title && (
                    <h3 className="mb-1 font-semibold">
                        {title}
                    </h3>
                )}

                <div className="text-sm leading-relaxed">
                    {children}
                </div>
            </div>

            {dismissible && (
                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Dismiss alert"
                    className="shrink-0 rounded p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                    ×
                </button>
            )}
        </div>
    );
}
