
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Popover } from './popover';

describe('Popover', () => {
    it('renders the trigger', () => {
        render(
            <Popover trigger="Open details">
                Popover content
            </Popover>
        );

        expect(
            screen.getByRole('button', { name: 'Open details' })
        ).toBeInTheDocument();
    });

    it('does not show content by default', () => {
        render(
            <Popover trigger="Open details">
                Popover content
            </Popover>
        );

        expect(screen.queryByText('Popover content')).not.toBeInTheDocument();
    });

    it('opens when the trigger is clicked', async () => {
        const user = userEvent.setup();

        render(
            <Popover trigger="Open details">
                Popover content
            </Popover>
        );

        await user.click(screen.getByRole('button', { name: 'Open details' }));

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('Popover content')).toBeInTheDocument();
    });

    it('supports defaultOpen', () => {
        render(
            <Popover trigger="Open details" defaultOpen>
                Popover content
            </Popover>
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('supports controlled open state', () => {
        render(
            <Popover trigger="Open details" isOpen>
                Popover content
            </Popover>
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('calls onOpenChange when opened', async () => {
        const user = userEvent.setup();
        const onOpenChange = vi.fn();

        render(
            <Popover trigger="Open details" onOpenChange={onOpenChange}>
                Popover content
            </Popover>
        );

        await user.click(screen.getByRole('button', { name: 'Open details' }));

        expect(onOpenChange).toHaveBeenCalledWith(true);
    });

    it('disables the trigger when isDisabled is true', () => {
        render(
            <Popover trigger="Open details" isDisabled>
                Popover content
            </Popover>
        );

        expect(
            screen.getByRole('button', { name: 'Open details' })
        ).toBeDisabled();
    });

    it('supports custom className', async () => {
        const user = userEvent.setup();

        render(
            <Popover trigger="Open details" className="custom-popover">
                Popover content
            </Popover>
        );

        await user.click(screen.getByRole('button', { name: 'Open details' }));

        expect(screen.getByRole('dialog').parentElement).toHaveClass(
            'custom-popover'
        );
    });
});
