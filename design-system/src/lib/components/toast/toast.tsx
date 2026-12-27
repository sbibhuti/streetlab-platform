
'use client';

import { useEffect } from 'react';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
    title: string;
    description?: string;
    variant?: ToastVariant;
    duration?: number;
    onClose: () => void;
    className?: string;
}

const variantStyles: Record<ToastVariant, string> = {
    success: 'border-green-500 bg-green-50 text-green-900',
    error: 'border-red-500 bg-red-50 text-red-900',
    warning: 'border-yellow-500 bg-yellow-50 text-yellow-900',
    info: 'border-blue-500 bg-blue-50 text-blue-900',
};

export function Toast({
    title,
    description,
    variant = 'info',
    duration = 5000,
    onClose,
    className = '',
}: ToastProps) {
    useEffect(() => {
        if (duration <= 0) return;

        const timeout = window.setTimeout(onClose, duration);

        return () => window.clearTimeout(timeout);
    }, [duration, onClose]);

    return (
        <div
            role={variant === 'error' ? 'alert' : 'status'}
            className={`flex w-full max-w-sm items-start justify-between gap-4 rounded-lg border-l-4 p-4 shadow-md ${variantStyles[variant]} ${className}`}
        >
            <div className="min-w-0">
                <p className="text-sm font-semibold">{title}</p>

                {description && (
                    <p className="mt-1 text-sm opacity-80">{description}</p>
                )}
            </div>

            <button
                type="button"
                aria-label="Dismiss notification"
                onClick={onClose}
                className="shrink-0 rounded p-1 opacity-70 hover:opacity-100 focus-visible:outline-2"
            >
                <span aria-hidden="true">×</span>
            </button>
        </div>
    );
}
