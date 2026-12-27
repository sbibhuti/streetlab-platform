'use client';

import type { ReactNode } from 'react';
import {
    Button,
    Dialog,
    DialogTrigger as AriaDialogTrigger,
    Popover as AriaPopover,
} from 'react-aria-components';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface PopoverProps {
    trigger: ReactNode;
    children: ReactNode;
    placement?: PopoverPlacement;
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
    isDisabled?: boolean;
    className?: string;
}

export function Popover({
    trigger,
    children,
    placement = 'bottom',
    isOpen,
    defaultOpen,
    onOpenChange,
    isDisabled = false,
    className = '',
}: PopoverProps) {
    return (
        <AriaDialogTrigger
            isOpen={isOpen}
            defaultOpen={defaultOpen}
            onOpenChange={onOpenChange}
        >
            <Button
                isDisabled={isDisabled}
                className="inline-flex items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-(--brand-primary) disabled:cursor-not-allowed disabled:opacity-50"
            >
                {trigger}
            </Button>

            <AriaPopover
                placement={placement}
                offset={8}
                className={`z-50 rounded-lg border border-(--brand-border) bg-(--brand-surface) p-4 text-(--brand-text) shadow-lg outline-none ${className}`}
            >
                <Dialog className="outline-none">{children}</Dialog>
            </AriaPopover>
        </AriaDialogTrigger>
    );
}
