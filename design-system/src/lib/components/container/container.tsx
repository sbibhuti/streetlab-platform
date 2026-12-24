import type { HTMLAttributes, ReactNode } from 'react';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
    size?: ContainerSize;
    children: ReactNode;
}

const sizeStyles: Record<ContainerSize, string> = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
};

export function Container({
    size = 'xl',
    children,
    className = '',
    ...props
}: ContainerProps) {
    return (
        <div
            className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizeStyles[size]} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export default Container;
