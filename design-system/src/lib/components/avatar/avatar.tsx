import type { ImgHTMLAttributes } from 'react';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'square';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

export interface AvatarProps
    extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
    src?: string;
    alt: string;
    name?: string;
    fallback?: string;
    size?: AvatarSize;
    shape?: AvatarShape;
    status?: AvatarStatus;
}

const sizeStyles: Record<AvatarSize, string> = {
    sm: 'size-8 text-xs',
    md: 'size-10 text-sm',
    lg: 'size-12 text-base',
    xl: 'size-16 text-lg',
};

const statusStyles: Record<AvatarStatus, string> = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    busy: 'bg-red-500',
    away: 'bg-amber-500',
};

function getInitials(name?: string, fallback?: string) {
    if (fallback) return fallback.slice(0, 2).toUpperCase();

    if (!name) return '?';

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
}

export function Avatar({
    src,
    alt,
    name,
    fallback,
    size = 'md',
    shape = 'circle',
    status,
    className = '',
    ...props
}: AvatarProps) {
    const initials = getInitials(name, fallback);

    const shapeStyle = shape === 'circle'
        ? 'rounded-full'
        : 'rounded-(--brand-radius)';

    return (
        <span
            className={`
                relative inline-flex shrink-0
                overflow-visible
                ${sizeStyles[size]}
                ${shapeStyle}
                ${className}
            `}
            role="img"
            aria-label={alt}
        >
            {/* Avatar body */}
            <span
                className={`
                    absolute inset-0
                    inline-flex items-center justify-center
                    overflow-hidden
                    bg-(--brand-primary)
                    text-white font-semibold
                    ${shapeStyle}
                `}
            >
                {src ? (
                    <img
                        src={src}
                        alt=""
                        className="size-full object-cover"
                        onError={(event) => {
                            event.currentTarget.style.display = 'none';
                        }}
                        {...props}
                    />
                ) : (
                    <span aria-hidden="true">{initials}</span>
                )}
            </span>

            {/* Status indicator */}
            {status && (
                <span
                    aria-hidden="true"
                    className={`
                        absolute bottom-0 right-0
                        z-10 size-3
                        translate-x-1/4 translate-y-1/4
                        rounded-full
                        border-2 border-(--brand-surface)
                        ${statusStyles[status]}
                    `}
                />
            )}
        </span>
    );
}
