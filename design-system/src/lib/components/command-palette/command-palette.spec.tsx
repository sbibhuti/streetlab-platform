
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CommandPalette } from './command-palette';
import type { CommandItem } from './command-palette';

const createCommands = (): CommandItem[] => [
    {
        id: 'dashboard',
        label: 'Dashboard',
        description: 'Open dashboard',
        group: 'Navigation',
        onSelect: vi.fn(),
    },
    {
        id: 'settings',
        label: 'Settings',
        description: 'Manage preferences',
        group: 'Navigation',
        onSelect: vi.fn(),
    },
    {
        id: 'logout',
        label: 'Logout',
        group: 'Account',
        onSelect: vi.fn(),
    },
    {
        id: 'disabled',
        label: 'Disabled command',
        disabled: true,
        onSelect: vi.fn(),
    },
];

describe('CommandPalette', () => {
    it('renders commands when open', () => {
        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
            />
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.getByText('Settings')).toBeInTheDocument();
    });

    it('does not render when closed', () => {
        render(
            <CommandPalette
                commands={createCommands()}
                isOpen={false}
                onOpenChange={vi.fn()}
            />
        );

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders the search input', () => {
        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
            />
        );

        expect(
            screen.getByRole('searchbox', { name: 'Search commands' })
        ).toBeInTheDocument();
    });

    it('supports a custom placeholder', () => {
        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
                placeholder="Find something..."
            />
        );

        expect(
            screen.getByPlaceholderText('Find something...')
        ).toBeInTheDocument();
    });

    it('filters commands by label', async () => {
        const user = userEvent.setup();

        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
            />
        );

        await user.type(
            screen.getByRole('searchbox', { name: 'Search commands' }),
            'dashboard'
        );

        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.queryByText('Settings')).not.toBeInTheDocument();
    });

    it('filters commands by description', async () => {
        const user = userEvent.setup();

        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
            />
        );

        await user.type(
            screen.getByRole('searchbox', { name: 'Search commands' }),
            'preferences'
        );

        expect(screen.getByText('Settings')).toBeInTheDocument();
        expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    });

    it('displays grouped commands', () => {
        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
            />
        );

        expect(screen.getByText('Navigation')).toBeInTheDocument();
        expect(screen.getByText('Account')).toBeInTheDocument();
    });

    it('displays an empty message when no commands match', async () => {
        const user = userEvent.setup();

        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
                emptyMessage="Nothing found"
            />
        );

        await user.type(
            screen.getByRole('searchbox', { name: 'Search commands' }),
            'unknown'
        );

        expect(screen.getByText('Nothing found')).toBeInTheDocument();
    });

    it('executes a selected command and closes the palette', async () => {
        const user = userEvent.setup();
        const commands = createCommands();
        const onOpenChange = vi.fn();

        render(
            <CommandPalette
                commands={commands}
                isOpen
                onOpenChange={onOpenChange}
            />
        );

        await user.click(screen.getByRole('button', { name: /Dashboard/ }));

        expect(commands[0].onSelect).toHaveBeenCalledOnce();
        expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('does not execute a disabled command', async () => {
        const user = userEvent.setup();
        const commands = createCommands();

        render(
            <CommandPalette
                commands={commands}
                isOpen
                onOpenChange={vi.fn()}
            />
        );

        expect(
            screen.getByRole('button', { name: /Disabled command/ })
        ).toBeDisabled();

        await user.click(
            screen.getByRole('button', { name: /Disabled command/ })
        );

        expect(commands[3].onSelect).not.toHaveBeenCalled();
    });

    it('closes on Escape', async () => {
        const user = userEvent.setup();
        const onOpenChange = vi.fn();

        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={onOpenChange}
            />
        );

        await user.keyboard('{Escape}');

        expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('supports custom className', () => {
        render(
            <CommandPalette
                commands={createCommands()}
                isOpen
                onOpenChange={vi.fn()}
                className="custom-palette"
            />
        );

        expect(screen.getByRole('dialog')).toHaveClass('custom-palette');
    });
});
