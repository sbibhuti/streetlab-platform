
import type { HTMLAttributes, ReactNode } from 'react';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps
    extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    title?: ReactNode;
    description?: ReactNode;
    header?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
    padding?: CardPadding;
}

const paddingStyles: Record<CardPadding, string> = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
};

export function Card({
    title,
    description,
    header,
    footer,
    children,
    padding = 'md',
    className = '',
    ...props
}: CardProps) {
    const hasHeader = header || title || description;

    return (
        <div
            className={`
                overflow-hidden rounded-lg border
                border-(--brand-border)
                bg-(--brand-surface)
                text-(--brand-text)
                shadow-sm
                ${className}
            `}
            {...props}
        >
            {hasHeader && (
                <div className="border-b border-(--brand-border) px-4 py-3">
                    {header ?? (
                        <>
                            {title && (
                                <h3 className="font-semibold">
                                    {title}
                                </h3>
                            )}

                            {description && (
                                <p className="mt-1 text-sm text-(--brand-text-muted)">
                                    {description}
                                </p>
                            )}
                        </>
                    )}
                </div>
            )}

            <div className={paddingStyles[padding]}>
                {children}
            </div>

            {footer && (
                <div className="border-t border-(--brand-border) px-4 py-3">
                    {footer}
                </div>
            )}
        </div>
    );
}
