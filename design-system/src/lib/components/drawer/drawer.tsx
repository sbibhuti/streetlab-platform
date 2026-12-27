'use client';

import type { ReactNode } from 'react';
import {
    Button as AriaButton,
    Dialog as AriaDialog,
    DialogTrigger,
    Heading,
    Modal,
    ModalOverlay,
} from 'react-aria-components';

export type DrawerPlacement = 'left' | 'right';

export interface DrawerProps {
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
    trigger?: ReactNode;
    title?: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    placement?: DrawerPlacement;
    closeButton?: boolean;
}

export function Drawer({
    isOpen,
    defaultOpen = false,
    onOpenChange,
    trigger,
    title,
    description,
    children,
    footer,
    placement = 'right',
    closeButton = true,
}: DrawerProps) {
    const isControlled = isOpen !== undefined;

    const positionClasses =
        placement === 'left'
            ? 'left-0 border-r'
            : 'right-0 border-l';

    const animationClasses =
        placement === 'left'
            ? 'data-[entering]:animate-in data-[exiting]:animate-out'
            : 'data-[entering]:animate-in data-[exiting]:animate-out';

    return (
        <DialogTrigger
            isOpen={isControlled ? isOpen : undefined}
            defaultOpen={defaultOpen}
            onOpenChange={onOpenChange}
        >
            {trigger && (
                <AriaButton className="rounded-md bg-(--brand-primary) px-4 py-2 text-sm font-medium text-white hover:bg-(--brand-primary-hover) focus-visible:outline-2 focus-visible:outline-offset-2">
                    {trigger}
                </AriaButton>
            )}

            <ModalOverlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
                <Modal
                    className={`fixed inset-y-0 ${positionClasses} w-full max-w-md outline-none`}
                >
                    <AriaDialog
                        aria-label={title ? undefined : 'Drawer'}
                        className={`flex h-full flex-col border-(--brand-border) bg-(--brand-surface) text-(--brand-text) shadow-xl outline-none ${animationClasses}`}
                    >
                        {({ close }) => (
                            <>
                                {(title || description || closeButton) && (
                                    <div className="flex items-start justify-between gap-4 border-b border-(--brand-border) px-6 py-4">
                                        <div>
                                            {title && (
                                                <Heading
                                                    slot="title"
                                                    className="text-lg font-semibold"
                                                >
                                                    {title}
                                                </Heading>
                                            )}

                                            {description && (
                                                <p className="mt-1 text-sm text-(--brand-text-muted)">
                                                    {description}
                                                </p>
                                            )}
                                        </div>

                                        {closeButton && (
                                            <AriaButton
                                                aria-label="Close drawer"
                                                onPress={close}
                                                className="rounded-md p-1 text-xl leading-none text-(--brand-text-muted) hover:bg-black/5 focus-visible:outline-2"
                                            >
                                                ×
                                            </AriaButton>
                                        )}
                                    </div>
                                )}

                                <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
                                    {children}
                                </div>

                                {footer && (
                                    <div className="border-t border-(--brand-border) px-6 py-4">
                                        {footer}
                                    </div>
                                )}
                            </>
                        )}
                    </AriaDialog>
                </Modal>
            </ModalOverlay>
        </DialogTrigger>
    );
}
