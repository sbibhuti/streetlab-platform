'use client';

import type { ReactNode } from 'react';
import {
    Button,
    Menu,
    MenuItem,
    MenuTrigger,
    Popover,
} from 'react-aria-components';

export interface DropdownMenuItem {
    id: string;
    label: ReactNode;
    onAction?: () => void;
    disabled?: boolean;
    icon?: ReactNode;
    separatorAfter?: boolean;
}

export interface DropdownMenuProps {
    trigger: ReactNode;
    items: DropdownMenuItem[];
    placement?:
    | 'bottom'
    | 'bottom start'
    | 'bottom end'
    | 'top'
    | 'top start'
    | 'top end';
    disabled?: boolean;
    'aria-label'?: string;
}

export function DropdownMenu({
    trigger,
    items,
    placement = 'bottom end',
    disabled = false,
    'aria-label': ariaLabel = 'Menu',
}: DropdownMenuProps) {
    return (
        <MenuTrigger>
            <Button
                aria-label={ariaLabel !== 'Menu' ? ariaLabel : undefined}
                isDisabled={disabled}
                className="inline-flex items-center gap-2 rounded-md border border-(--brand-border) bg-(--brand-surface) px-3 py-2 text-sm font-medium text-(--brand-text) outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-(--brand-primary) disabled:cursor-not-allowed disabled:opacity-50"
            >
                {trigger}
                <span aria-hidden="true" className="text-xs">▾</span>
            </Button>

            <Popover
                placement={placement}
                offset={4}
                className="min-w-48 rounded-lg border border-(--brand-border) bg-(--brand-surface) p-1 shadow-lg outline-none"
            >
                <Menu
                    aria-label={ariaLabel}
                    className="outline-none"
                >
                    {items.map((item) => (
                        <MenuItem
                            key={item.id}
                            id={item.id}
                            textValue={typeof item.label === 'string' ? item.label : item.id}
                            isDisabled={item.disabled}
                            onAction={item.onAction}
                            className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm text-(--brand-text) outline-none focus:bg-(--brand-background) data-disabled:cursor-not-allowed data-disabled:opacity-50"
                        >
                            {item.icon && (
                                <span aria-hidden="true" className="flex shrink-0">
                                    {item.icon}
                                </span>
                            )}

                            <span className="flex-1">{item.label}</span>

                            {item.separatorAfter && (
                                <span className="sr-only">Separator follows</span>
                            )}
                        </MenuItem>
                    ))}

                    {items.length === 0 && (
                        <MenuItem id="empty" isDisabled>
                            No options available
                        </MenuItem>
                    )}
                </Menu>
            </Popover>
        </MenuTrigger>
    );
}
