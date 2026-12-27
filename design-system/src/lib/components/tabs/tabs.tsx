'use client';

import type { ReactNode } from 'react';
import {
    Tab,
    TabList,
    TabPanel,
    Tabs as AriaTabs,
} from 'react-aria-components';

export interface TabItem {
    id: string;
    label: ReactNode;
    content: ReactNode;
    disabled?: boolean;
}

export interface TabsProps {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    orientation?: 'horizontal' | 'vertical';
    'aria-label'?: string;
    className?: string;
}

export function Tabs({
    items,
    value,
    defaultValue,
    onChange,
    orientation = 'horizontal',
    'aria-label': ariaLabel = 'Tabs',
    className = '',
}: TabsProps) {
    const isControlled = value !== undefined;

    return (
        <AriaTabs
            selectedKey={isControlled ? value : undefined}
            defaultSelectedKey={defaultValue ?? items[0]?.id}
            onSelectionChange={(key) => onChange?.(String(key))}
            orientation={orientation}
            className={`flex gap-4 ${orientation === 'vertical' ? 'flex-row' : 'flex-col'
                } ${className}`}
        >
            <TabList
                aria-label={ariaLabel}
                className={`flex gap-1 border-(--brand-border) ${orientation === 'vertical'
                    ? 'flex-col border-r pr-3'
                    : 'flex-row border-b'
                    }`}
                items={items}
            >
                {(item) => (
                    <Tab
                        id={item.id}
                        isDisabled={item.disabled}
                        className="cursor-pointer border-b-2 border-transparent px-4 py-2 text-sm font-medium text-(--brand-text-muted) outline-none transition-colors hover:text-(--brand-text) focus-visible:ring-2 focus-visible:ring-(--brand-primary) selected:border-(--brand-primary) selected:text-(--brand-primary) disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {item.label}
                    </Tab>
                )}
            </TabList>

            {items.map((item) => (
                <TabPanel
                    key={item.id}
                    id={item.id}
                    className="min-w-0 flex-1 rounded-md text-(--brand-text) outline-none focus-visible:ring-2 focus-visible:ring-(--brand-primary)"
                >
                    {item.content}
                </TabPanel>
            ))}
        </AriaTabs>
    );
}
