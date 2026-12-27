'use client';

import { useMemo, useState } from 'react';
import {
    Dialog,
    DialogTrigger,
    Input,
    Modal,
    ModalOverlay,
    SearchField,
} from 'react-aria-components';

export interface CommandItem {
    id: string;
    label: string;
    description?: string;
    group?: string;
    disabled?: boolean;
    onSelect: () => void;
}

export interface CommandPaletteProps {
    commands: CommandItem[];
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    placeholder?: string;
    emptyMessage?: string;
    className?: string;
}

export function CommandPalette({
    commands,
    isOpen,
    onOpenChange,
    placeholder = 'Search commands...',
    emptyMessage = 'No commands found.',
    className = '',
}: CommandPaletteProps) {
    const [query, setQuery] = useState('');

    const filteredCommands = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        return commands.filter(
            (command) =>
                command.label.toLowerCase().includes(normalizedQuery) ||
                command.description?.toLowerCase().includes(normalizedQuery)
        );
    }, [commands, query]);

    const groups = useMemo(() => {
        return filteredCommands.reduce<Record<string, CommandItem[]>>(
            (result, command) => {
                const group = command.group || 'Commands';
                result[group] ??= [];
                result[group].push(command);
                return result;
            },
            {}
        );
    }, [filteredCommands]);

    const handleSelect = (command: CommandItem) => {
        if (command.disabled) return;

        command.onSelect();
        onOpenChange(false);
        setQuery('');
    };

    return (
        <DialogTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
            <ModalOverlay
                isDismissable
                className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[15vh] outline-none"
            >
                <Modal className="w-full max-w-lg outline-none">
                    <Dialog
                        aria-label="Command palette"
                        className={`overflow-hidden rounded-xl border border-(--brand-border) bg-(--brand-surface) text-(--brand-text) shadow-2xl outline-none ${className}`}
                    >
                        <SearchField
                            aria-label="Search commands"
                            value={query}
                            onChange={setQuery}
                            className="border-b border-(--brand-border) p-4"
                        >
                            <Input
                                autoFocus
                                placeholder={placeholder}
                                className="w-full bg-transparent text-sm outline-none placeholder:text-(--brand-text-muted)"
                            />
                        </SearchField>

                        <div className="max-h-80 overflow-y-auto p-2">
                            {Object.entries(groups).length === 0 ? (
                                <p className="px-3 py-6 text-center text-sm text-(--brand-text-muted)">
                                    {emptyMessage}
                                </p>
                            ) : (
                                Object.entries(groups).map(([group, items]) => (
                                    <div key={group} className="mb-2 last:mb-0">
                                        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-(--brand-text-muted)">
                                            {group}
                                        </p>

                                        {items.map((command) => (
                                            <button
                                                key={command.id}
                                                type="button"
                                                disabled={command.disabled}
                                                onClick={() => handleSelect(command)}
                                                className="flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors hover:bg-(--brand-background) focus-visible:bg-(--brand-background) focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
                                            >
                                                <span className="text-sm font-medium">
                                                    {command.label}
                                                </span>

                                                {command.description && (
                                                    <span className="mt-0.5 text-xs text-(--brand-text-muted)">
                                                        {command.description}
                                                    </span>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                ))
                            )}
                        </div>
                    </Dialog>
                </Modal>
            </ModalOverlay>
        </DialogTrigger>
    );
}
