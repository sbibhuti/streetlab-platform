'use client';

import {
    CustomizationGroup,
    type CustomizationGroupData,
} from './customization-group';
import { Accordion } from '../../../components/accordion/accordion';

export type Selections = Record<string, string[]>;

interface CustomizationGroupsProps {
    groups: CustomizationGroupData[];
    selections: Selections;
    expandedKeys: string[];
    onExpandedChange: (keys: string[]) => void;
    showValidation?: boolean;
    formatPrice: (price: number) => string;
    onSelectionChange: (selections: Selections) => void;
}

export function CustomizationGroups({
    groups,
    selections,
    expandedKeys,
    onExpandedChange,
    showValidation = false,
    formatPrice,
    onSelectionChange,
}: CustomizationGroupsProps) {
    const handleSelection = (
        group: CustomizationGroupData,
        itemId: string
    ) => {
        const current = selections[group.id] ?? [];
        const selectionType =
            group.selectionType ??
            (group.type === 'single' ? 'radio' : 'checkbox');
        const isSelected = current.includes(itemId);

        if (selectionType === 'radio') {
            onSelectionChange({
                ...selections,
                [group.id]: [itemId],
            });
            return;
        }

        if (
            !isSelected &&
            group.maxSelections !== undefined &&
            current.length >= group.maxSelections
        ) {
            return;
        }

        onSelectionChange({
            ...selections,
            [group.id]: isSelected
                ? current.filter((id) => id !== itemId)
                : [...current, itemId],
        });
    };

    return (
        <Accordion
            allowsMultipleExpanded
            expandedKeys={expandedKeys}
            onExpandedChange={onExpandedChange}
            className="mt-6 rounded-none! border-x-0! border-y! border-(--brand-border)!"
            items={groups.map((group) => ({
                id: group.id,
                title: (
                    <div>
                        <span className="block text-lg font-bold text-(--brand-text)">
                            {group.title}
                        </span>
                        {group.required && (
                            <span className="text-xs text-(--brand-text-muted)">
                                Required
                            </span>
                        )}
                    </div>
                ),
                content: (
                    <CustomizationGroup
                        group={group}
                        selections={selections}
                        showValidation={showValidation}
                        expandedKeys={expandedKeys}
                        onExpandedChange={onExpandedChange}
                        onSelectionChange={handleSelection}
                        formatPrice={formatPrice}
                    />
                ),
            }))}
        />
    );
}
