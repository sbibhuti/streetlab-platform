'use client';

import { useState } from 'react';
import {
    Button as AriaButton,
    ComboBox,
    FieldError,
    Input as AriaInput,
    Label,
    ListBox,
    ListBoxItem,
    Popover,
    Select as AriaSelect,
    SelectValue,
    Text,
} from 'react-aria-components';

export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface SelectProps {
    label?: string;
    helperText?: string;
    error?: string;
    placeholder?: string;
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    required?: boolean;
    disabled?: boolean;
    name?: string;
    id?: string;
    className?: string;
    'aria-label'?: string;
    searchable?: boolean;
}

export function Select({
    label,
    helperText,
    error,
    placeholder = 'Select an option',
    options,
    value,
    defaultValue,
    onChange,
    required,
    disabled,
    name,
    id,
    className = '',
    'aria-label': ariaLabel,
    searchable = false,
}: SelectProps) {
    const selectedKey = value || null;
    const [filterText, setFilterText] = useState('');

    const filteredOptions = options.filter((option) =>
        option.label.toLowerCase().includes(filterText.toLowerCase())
    );

    if (searchable) {
        return (
            <div className={`flex w-full flex-col gap-1.5 ${className}`}>
                <ComboBox
                    id={id}
                    name={name}
                    aria-label={ariaLabel || (label ? undefined : 'Select an option')}
                    selectedKey={value !== undefined ? selectedKey : undefined}
                    defaultSelectedKey={defaultValue || null}
                    onSelectionChange={(key) => {
                        onChange?.(key === null ? '' : String(key));
                    }}
                    isRequired={required}
                    isDisabled={disabled}
                    isInvalid={Boolean(error)}
                    allowsCustomValue={false}
                    allowsEmptyCollection
                    menuTrigger="focus"
                    inputValue={filterText}
                    onInputChange={setFilterText}
                    items={filteredOptions}
                    className="group flex w-full flex-col gap-1.5"
                >
                    {label && (
                        <Label className="text-sm font-medium text-(--brand-text)">
                            {label}
                            {required && <span className="ml-1 text-red-600">*</span>}
                        </Label>
                    )}

                    <div className="flex w-full items-center gap-2 rounded-(--brand-radius) border border-(--brand-border) bg-(--brand-background) px-3 focus-within:border-(--brand-primary) focus-within:ring-2 focus-within:ring-(--brand-primary)/20">
                        <AriaInput
                            placeholder={placeholder}
                            className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-(--brand-text) outline-none placeholder:text-(--brand-text-muted)"
                        />

                        <AriaButton className="text-(--brand-text-muted) outline-none">
                            <span
                                aria-hidden="true"
                                className="inline-block transition-transform duration-150 group-data-open:rotate-180"
                            >
                                ▼
                            </span>
                        </AriaButton>
                    </div>

                    {helperText && !error && (
                        <Text
                            slot="description"
                            className="text-xs text-(--brand-text-muted)"
                        >
                            {helperText}
                        </Text>
                    )}

                    {error && (
                        <FieldError className="text-xs text-red-600">
                            {error}
                        </FieldError>
                    )}

                    <Popover
                        placement="bottom start"
                        className="max-h-64 w-[--trigger-width] overflow-auto rounded-(--brand-radius) border border-(--brand-border) bg-(--brand-background) p-1 shadow-lg"
                    >
                        <ListBox
                            aria-label={label || ariaLabel || 'Options'}
                            items={filteredOptions}
                            className="outline-none"
                            renderEmptyState={() => (
                                <div className="px-3 py-2 text-sm text-(--brand-text-muted)">
                                    No options found
                                </div>
                            )}
                        >
                            {(option) => (
                                <ListBoxItem
                                    id={option.value}
                                    textValue={option.label}
                                    isDisabled={option.disabled}
                                    className="cursor-pointer rounded-(--brand-radius) px-3 py-2 text-sm text-(--brand-text) outline-none transition-colors data-focused:bg-(--brand-secondary) data-selected:bg-(--brand-secondary) data-selected:font-semibold data-disabled:cursor-not-allowed data-disabled:opacity-40"
                                >
                                    {option.label}
                                </ListBoxItem>
                            )}
                        </ListBox>
                    </Popover>
                </ComboBox>
            </div>
        );
    }

    return (
        <div className={`flex w-full flex-col gap-1.5 ${className}`}>
            <AriaSelect
                id={id}
                name={name}
                selectedKey={value !== undefined ? selectedKey : undefined}
                defaultSelectedKey={defaultValue || null}
                onSelectionChange={(key) => {
                    onChange?.(key === null ? '' : String(key));
                }}
                isRequired={required}
                isDisabled={disabled}
                isInvalid={Boolean(error)}
                className="group flex w-full flex-col gap-1.5"
                aria-label={ariaLabel || (label ? undefined : 'Select an option')}
            >
                {label && (
                    <Label className="text-sm font-medium text-(--brand-text)">
                        {label}
                        {required && <span className="ml-1 text-red-600">*</span>}
                    </Label>
                )}

                <AriaButton
                    className="flex w-full items-center justify-between rounded-(--brand-radius) border border-(--brand-border) bg-(--brand-background) px-3 py-2.5 text-left text-(--brand-text) outline-none transition-colors focus-visible:border-(--brand-primary) focus-visible:ring-2 focus-visible:ring-(--brand-primary)/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <SelectValue>
                        {({ selectedText }) => selectedText || placeholder}
                    </SelectValue>

                    <span
                        aria-hidden="true"
                        className="inline-block text-(--brand-text-muted) transition-transform duration-150 group-data-open:rotate-180"
                    >
                        ▼
                    </span>
                </AriaButton>

                {helperText && !error && (
                    <Text
                        slot="description"
                        className="text-xs text-(--brand-text-muted)"
                    >
                        {helperText}
                    </Text>
                )}

                {error && (
                    <FieldError className="text-xs text-red-600">
                        {error}
                    </FieldError>
                )}

                <Popover
                    placement="bottom start"
                    className="max-h-64 w-[--trigger-width] overflow-auto rounded-(--brand-radius) border border-(--brand-border) bg-(--brand-background) p-1 shadow-lg"
                >
                    <ListBox
                        aria-label={label || 'Options'}
                        items={options}
                        className="outline-none"
                    >
                        {(option) => (
                            <ListBoxItem
                                id={option.value}
                                textValue={option.label}
                                isDisabled={option.disabled}
                                className="cursor-pointer rounded-(--brand-radius) px-3 py-2 text-sm text-(--brand-text) outline-none transition-colors data-focused:bg-(--brand-secondary) data-selected:bg-(--brand-secondary) data-selected:font-semibold data-disabled:cursor-not-allowed data-disabled:opacity-40"
                            >
                                {option.label}
                            </ListBoxItem>
                        )}
                    </ListBox>
                </Popover>
            </AriaSelect>
        </div>
    );
}

export default Select;
