'use client';

import { Checkbox } from "../../../components/checkbox/checkbox";
import { RadioGroup } from "../../../components/radio-group/radio-group";
import { Switch } from "../../../components/switch/switch";
import type { ProductSelectionType } from "../../../../types/product-types";

export type SelectionType = ProductSelectionType;

export interface SelectionOption {
    id: string;
    name: string;
    price: number;
    image?: string;
}

interface SelectionControlProps {
    type: SelectionType;
    name: string;
    options: SelectionOption[];
    selected: string[];
    onChange: (itemId: string) => void;
    formatPrice: (price: number) => string;
    disabled?: boolean;
}

export function SelectionControl({
    type,
    name,
    options,
    selected,
    onChange,
    formatPrice,
    disabled = false,
}: SelectionControlProps) {
    // Radio group
    if (type === 'radio') {
        return (
            <RadioGroup
                name={name}
                value={selected[0] ?? ''}
                disabled={disabled}
                orientation="vertical"
                options={options.map((item) => ({
                    label:
                        item.price > 0
                            ? `${item.name} (+${formatPrice(item.price)})`
                            : item.name,
                    value: item.id,
                }))}
                onChange={onChange}
            />
        );
    }

    // Checkbox and Switch
    return (
        <div className="flex flex-col gap-4">
            {options.map((item) => {
                const checked = selected.includes(item.id);

                return (
                    <div
                        key={item.id}
                        className="flex items-center justify-between gap-4"
                    >
                        {/* <span className="text-sm text-(--brand-text)">
                            {item.name}
                            {item.price > 0 && (
                                <span className="ml-1 text-(--brand-text-muted)">
                                    +{formatPrice(item.price)}
                                </span>
                            )}
                        </span> */}

                        {type === 'checkbox' ? (
                            <Checkbox
                                name={name}
                                value={item.id}
                                checked={checked}
                                disabled={disabled}
                                aria-label={item.name}
                                onChange={() => onChange(item.id)}
                            />
                        ) : (
                            <Switch
                                name={name}
                                checked={checked}
                                disabled={disabled}
                                aria-label={item.name}
                                onChange={() => onChange(item.id)}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
