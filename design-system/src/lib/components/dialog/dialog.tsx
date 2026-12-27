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

export interface DialogProps {
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
    trigger?: ReactNode;
    title?: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    closeButton?: boolean;
}

export function Dialog({
    isOpen,
    defaultOpen = false,
    onOpenChange,
    trigger,
    title,
    description,
    children,
    footer,
    closeButton = true,
}: DialogProps) {
    const isControlled = isOpen !== undefined;

    return (
        <DialogTrigger
            isOpen={isControlled ? isOpen : undefined}
            defaultOpen={defaultOpen}
            onOpenChange={onOpenChange}
        >
            {trigger && (
                <AriaButton
                    className="rounded-md bg-(--brand-primary) px-4 py-2 text-sm font-medium text-white hover:bg-(--brand-primary-hover) focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                    {trigger}
                </AriaButton>
            )}

            <ModalOverlay
                isDismissable
                className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
            >
                <Modal className="w-full max-w-lg outline-none">
                    <AriaDialog
                        aria-label={title ? undefined : 'Dialog'}
                        className="rounded-xl border border-(--brand-border) bg-(--brand-surface) text-(--brand-text) shadow-xl outline-none"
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
                                                aria-label="Close dialog"
                                                onPress={close}
                                                className="rounded-md p-1 text-xl leading-none text-(--brand-text-muted) hover:bg-black/5 focus-visible:outline-2"
                                            >
                                                ×
                                            </AriaButton>
                                        )}
                                    </div>
                                )}

                                <div className="px-6 py-5">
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
