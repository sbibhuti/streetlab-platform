'use client';

import type { ReactNode } from 'react';
import {
    Breadcrumb,
    Breadcrumbs as AriaBreadcrumbs,
    Link,
} from 'react-aria-components';

export interface BreadcrumbItem {
    id: string;
    label: ReactNode;
    href?: string;
    onAction?: () => void;
}

export interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    separator?: ReactNode;
    'aria-label'?: string;
    className?: string;
}

export function Breadcrumbs({
    items,
    separator = '/',
    'aria-label': ariaLabel = 'Breadcrumbs',
    className = '',
}: BreadcrumbsProps) {
    return (
        <AriaBreadcrumbs
            aria-label={ariaLabel}
            className={`flex flex-wrap items-center gap-2 text-sm ${className}`}
        >
            {items.map((item, index) => {
                const isCurrent = index === items.length - 1;

                return (
                    <Breadcrumb key={item.id} className="flex items-center gap-2">
                        {isCurrent ? (
                            <span
                                aria-current="page"
                                className="font-medium text-(--brand-text)"
                            >
                                {item.label}
                            </span>
                        ) : (
                            <Link
                                href={item.href}
                                onPress={item.onAction}
                                className="text-(--brand-text-muted) outline-none hover:text-(--brand-primary) focus-visible:underline"
                            >
                                {item.label}
                            </Link>
                        )}

                        {!isCurrent && (
                            <span
                                aria-hidden="true"
                                className="select-none text-(--brand-text-muted)"
                            >
                                {separator}
                            </span>
                        )}
                    </Breadcrumb>
                );
            })}
        </AriaBreadcrumbs>
    );
}
