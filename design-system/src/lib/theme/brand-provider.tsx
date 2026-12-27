'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { BrandName } from './brands';

interface BrandProviderProps extends HTMLAttributes<HTMLDivElement> {
    brand: BrandName;
    children: ReactNode;
}

export function BrandProvider({
    brand,
    children,
    ...props
}: BrandProviderProps) {
    return (
        <div
            data-brand={brand}
            style={{
                fontFamily: 'var(--brand-font-family)',
                ...props.style,
            }}
            {...props}
        >
            {children}
        </div>
    );
}