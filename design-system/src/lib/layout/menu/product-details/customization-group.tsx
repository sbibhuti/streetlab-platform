
'use client';

import Image from 'next/image';
import type { ProductOptionGroup } from '../../../../types/product-types';

import { SelectionControl } from './selection-control';
import { Accordion } from '../../../components/accordion/accordion';

export type CustomizationGroupData = ProductOptionGroup;

interface CustomizationGroupProps {
    group: CustomizationGroupData;

    selections: Record<string, string[]>;

    showValidation: boolean;

    expandedKeys: string[];
    onExpandedChange: (keys: string[]) => void;

    onSelectionChange: (
        group: CustomizationGroupData,
        itemId: string
    ) => void;

    formatPrice: (price: number) => string;
}

export function CustomizationGroup({
    group,
    selections,
    showValidation,
    expandedKeys,
    onExpandedChange,
    onSelectionChange,
    formatPrice,
}: CustomizationGroupProps) {
    const selected = selections[group.id] ?? [];

    const minimum =
        group.minSelections ??
        (group.required ? 1 : 0);

    const invalid =
        showValidation &&
        selected.length < minimum;

    // Accordion layout
    if (group.layout === 'accordion') {
        return (
            <Accordion
                allowsMultipleExpanded
                expandedKeys={expandedKeys}
                onExpandedChange={onExpandedChange}
                className="divide-y divide-neutral-300 border-y border-x-0 rounded-none! border-neutral-300!"
                items={(group.children ?? []).map((child) => ({
                    id: child.id,

                    title: (
                        <div>
                            <span className="block text-lg font-bold text-(--brand-text)">
                                {child.title}
                            </span>

                            {child.required && (
                                <span className="text-xs text-(--brand-text-muted)">
                                    Required
                                </span>
                            )}
                        </div>
                    ),

                    content: (
                        <CustomizationGroup
                            group={child}
                            selections={selections}
                            showValidation={showValidation}
                            expandedKeys={expandedKeys}
                            onExpandedChange={onExpandedChange}
                            onSelectionChange={onSelectionChange}
                            formatPrice={formatPrice}
                        />
                    ),
                }))}
            />
        );
    }

    // Regular selection layout
    const items = group.items ?? [];
    const selectionType =
        group.selectionType ??
        (group.type === 'single' ? 'radio' : 'checkbox');

    return (
        <div className="py-4">
            {invalid && (
                <p
                    role="alert"
                    className="pb-3 text-sm text-red-600"
                >
                    Select at least {minimum} option(s).
                </p>
            )}

            {selectionType === 'radio' ? (
                <SelectionControl
                    type="radio"
                    name={group.id}
                    options={items}
                    selected={selected}
                    onChange={(itemId) =>
                        onSelectionChange(group, itemId)
                    }
                    formatPrice={formatPrice}
                />
            ) : (
                <div className="flex flex-col">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 border-b border-neutral-200 py-5 last:border-b-0"
                        >
                            {item.image && (
                                <span className="relative size-14 shrink-0">
                                    <Image
                                        src={item.image}
                                        alt=""
                                        fill
                                        sizes="56px"
                                        className="object-contain"
                                    />
                                </span>
                            )}

                            <span className="flex-1">
                                <span className="block font-medium text-(--brand-text)">
                                    {item.name}
                                </span>

                                {item.price > 0 && (
                                    <span className="text-sm text-(--brand-text-muted)">
                                        +{formatPrice(item.price)}
                                    </span>
                                )}
                            </span>

                            <SelectionControl
                                type={selectionType}
                                name={group.id}
                                options={[item]}
                                selected={selected}
                                onChange={(itemId) =>
                                    onSelectionChange(group, itemId)
                                }
                                formatPrice={formatPrice}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
