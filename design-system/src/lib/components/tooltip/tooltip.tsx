'use client';

import type { ReactNode } from 'react';
import {
    OverlayArrow,
    Tooltip as AriaTooltip,
    TooltipTrigger,
    Button as AriaButton,
    type TooltipProps as AriaTooltipProps,
} from 'react-aria-components';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipComponentProps {
    children: ReactNode;
    content: ReactNode;
    placement?: TooltipPlacement;
    delay?: number;
    disabled?: boolean;
}

const placementStyles: Record<TooltipPlacement, string> = {
    top: 'mb-2',
    bottom: 'mt-2',
    left: 'mr-2',
    right: 'ml-2',
};

export function Tooltip({
    children,
    content,
    placement = 'top',
    delay = 300,
    disabled = false,
}: TooltipComponentProps) {
    return (
        <TooltipTrigger trigger="hover" delay={delay} closeDelay={0}>
            <AriaButton
                className="inline-flex cursor-pointer border-0 bg-transparent p-0 outline-none"
                isDisabled={disabled}
            >
                {children}
            </AriaButton>

            <AriaTooltip
                placement={placement as AriaTooltipProps['placement']}
                offset={6}
                className={`
                    z-50 max-w-xs rounded-md px-3 py-2
                    bg-(--brand-text) text-sm text-white shadow-lg
                    outline-none
                `}
            >
                <OverlayArrow>
                    <svg
                        width={12}
                        height={12}
                        viewBox="0 0 12 12"
                        className="fill-(--brand-text)"
                    >
                        <path d="M0 0 L6 6 L12 0" />
                    </svg>
                </OverlayArrow>

                <span className={placementStyles[placement]}>{content}</span>
            </AriaTooltip>
        </TooltipTrigger>
    );
}
