'use client';

import type { ReactNode } from 'react';
import {
    Button,
    Disclosure,
    DisclosureGroup,
    DisclosurePanel,
    Heading,
} from 'react-aria-components';
import { DownArrowIcon } from '../../../icon/down-arrow';

export interface AccordionItem {
    id: string;
    title: ReactNode;
    content: ReactNode;
    disabled?: boolean;
}

export interface AccordionProps {
    items: AccordionItem[];
    allowsMultipleExpanded?: boolean;
    expandedKeys?: string[];
    defaultExpandedKeys?: string[];
    onExpandedChange?: (keys: string[]) => void;
    className?: string;
}

export function Accordion({
    items,
    allowsMultipleExpanded = false,
    expandedKeys,
    defaultExpandedKeys = [],
    onExpandedChange,
    className = '',
}: AccordionProps) {
    const isControlled = expandedKeys !== undefined;

    return (
        <DisclosureGroup
            allowsMultipleExpanded={allowsMultipleExpanded}
            expandedKeys={isControlled ? expandedKeys : undefined}
            defaultExpandedKeys={defaultExpandedKeys}
            onExpandedChange={(keys) =>
                onExpandedChange?.(Array.from(keys, String))
            }
            className={`divide-y divide-(--brand-border) rounded-lg border border-(--brand-border) ${className}`}
        >
            {items.map((item) => (
                <Disclosure
                    key={item.id}
                    id={item.id}
                    isDisabled={item.disabled}
                    className="group"
                >
                    <Heading>
                        <Button
                            slot="trigger"
                            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium text-(--brand-text) outline-none hover:bg-(--brand-background) focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-primary) disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <span>{item.title}</span>

                            <span
                                aria-hidden="true"
                                className="shrink-0 self-center text-lg text-(--brand-text-muted) transition-transform group-data-expanded:rotate-180"
                            >
                                <DownArrowIcon height={20} />
                            </span>
                        </Button>
                    </Heading>

                    <DisclosurePanel className="overflow-hidden px-4 text-sm text-(--brand-text-muted)">
                        {item.content}
                    </DisclosurePanel>
                </Disclosure>
            ))}
        </DisclosureGroup>
    );
}
