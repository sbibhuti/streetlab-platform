'use client';

import type { DateValue } from '@internationalized/date';
import {
    Calendar,
    CalendarCell,
    CalendarGrid,
    DateInput,
    DatePicker as AriaDatePicker,
    DateSegment,
    Dialog,
    FieldError,
    Group,
    Heading,
    Label,
    Popover,
    Button,
} from 'react-aria-components';

export interface DatePickerProps {
    label?: string;
    value?: DateValue | null;
    defaultValue?: DateValue | null;
    onChange?: (value: DateValue | null) => void;
    minValue?: DateValue;
    maxValue?: DateValue;
    isDisabled?: boolean;
    isRequired?: boolean;
    isInvalid?: boolean;
    errorMessage?: string;
    helperText?: string;
    className?: string;
}

export function DatePicker({
    label,
    value,
    defaultValue,
    onChange,
    minValue,
    maxValue,
    isDisabled = false,
    isRequired = false,
    isInvalid = false,
    errorMessage,
    helperText,
    className = '',
}: DatePickerProps) {
    return (
        <AriaDatePicker
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            minValue={minValue}
            maxValue={maxValue}
            isDisabled={isDisabled}
            isRequired={isRequired}
            isInvalid={isInvalid}
            className={`flex flex-col gap-1.5 ${className}`}
        >
            {label && (
                <Label className="text-sm font-medium text-(--brand-text)">
                    {label}
                </Label>
            )}

            <Group className="flex h-10 items-center rounded-md border border-(--brand-border) bg-(--brand-surface) px-3 focus-within:ring-2 focus-within:ring-(--brand-primary)">
                <DateInput className="flex flex-1 items-center text-sm text-(--brand-text) outline-none">
                    {(segment) => (
                        <DateSegment
                            segment={segment}
                            className="rounded px-0.5 focus:bg-(--brand-primary) focus:text-white focus:outline-none"
                        />
                    )}
                </DateInput>

                <Button
                    aria-label="Open calendar"
                    className="ml-2 rounded px-2 py-1 text-(--brand-text-muted) hover:bg-(--brand-background)"
                >
                    <span aria-hidden="true">▦</span>
                </Button>
            </Group>

            {helperText && !errorMessage && (
                <p className="text-xs text-(--brand-text-muted)">
                    {helperText}
                </p>
            )}

            {errorMessage && (
                <FieldError className="text-xs text-red-600">
                    {errorMessage}
                </FieldError>
            )}

            <Popover
                offset={4}
                className="rounded-lg border border-(--brand-border) bg-(--brand-surface) p-3 shadow-lg"
            >
                <Dialog>
                    <Calendar className="w-full">
                        <header className="mb-3 flex items-center justify-between">
                            <Button
                                slot="previous"
                                aria-label="Previous month"
                                className="rounded px-2 py-1 hover:bg-(--brand-background)"
                            >
                                ‹
                            </Button>

                            <Heading className="text-sm font-semibold text-(--brand-text)" />

                            <Button
                                slot="next"
                                aria-label="Next month"
                                className="rounded px-2 py-1 hover:bg-(--brand-background)"
                            >
                                ›
                            </Button>
                        </header>

                        <CalendarGrid className="border-separate border-spacing-1">
                            {(date) => (
                                <CalendarCell
                                    date={date}
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-sm text-(--brand-text) outline-none hover:bg-(--brand-background) focus-visible:ring-2 focus-visible:ring-(--brand-primary) selected:bg-(--brand-primary) selected:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                />
                            )}
                        </CalendarGrid>
                    </Calendar>
                </Dialog>
            </Popover>
        </AriaDatePicker>
    );
}
