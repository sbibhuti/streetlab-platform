
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Dialog } from './dialog';

describe('Dialog', () => {
    it('renders the trigger', () => {
        render(
            <Dialog trigger="Open dialog">
                Dialog content
            </Dialog>
        );

        expect(screen.getByRole('button', { name: 'Open dialog' })).toBeInTheDocument();
    });

    it('opens when trigger is clicked', async () => {
        const user = userEvent.setup();

        render(
            <Dialog trigger="Open dialog">
                Dialog content
            </Dialog>
        );

        await user.click(screen.getByRole('button', { name: 'Open dialog' }));

        expect(await screen.findByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('Dialog content')).toBeInTheDocument();
    });

    it('renders title and description', async () => {
        const user = userEvent.setup();

        render(
            <Dialog trigger="Open dialog" title="Confirm action" description="Please confirm">
                Dialog content
            </Dialog>
        );

        await user.click(screen.getByRole('button', { name: 'Open dialog' }));

        expect(await screen.findByRole('heading', { name: 'Confirm action' })).toBeInTheDocument();
        expect(screen.getByText('Please confirm')).toBeInTheDocument();
    });

    it('renders custom footer', async () => {
        const user = userEvent.setup();

        render(
            <Dialog trigger="Open dialog" footer={<button>Save</button>}>
                Dialog content
            </Dialog>
        );

        await user.click(screen.getByRole('button', { name: 'Open dialog' }));

        expect(await screen.findByRole('button', { name: 'Save' })).toBeInTheDocument();
    });

    it('supports controlled open state', () => {
        render(
            <Dialog isOpen title="Controlled dialog">
                Dialog content
            </Dialog>
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('does not open when controlled state is false', () => {
        render(
            <Dialog isOpen={false} title="Hidden dialog">
                Dialog content
            </Dialog>
        );

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('supports defaultOpen', () => {
        render(
            <Dialog defaultOpen title="Initially open">
                Dialog content
            </Dialog>
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('calls onOpenChange when opened', async () => {
        const user = userEvent.setup();
        const onOpenChange = vi.fn();

        render(
            <Dialog trigger="Open dialog" onOpenChange={onOpenChange}>
                Dialog content
            </Dialog>
        );

        await user.click(screen.getByRole('button', { name: 'Open dialog' }));

        expect(onOpenChange).toHaveBeenCalledWith(true);
    });

    it('closes when the close button is clicked', async () => {
        const user = userEvent.setup();

        render(
            <Dialog trigger="Open dialog" title="Close me">
                Dialog content
            </Dialog>
        );

        await user.click(screen.getByRole('button', { name: 'Open dialog' }));
        await user.click(await screen.findByRole('button', { name: 'Close dialog' }));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('closes when Escape is pressed', async () => {
        const user = userEvent.setup();

        render(
            <Dialog trigger="Open dialog">
                Dialog content
            </Dialog>
        );

        await user.click(screen.getByRole('button', { name: 'Open dialog' }));
        expect(await screen.findByRole('dialog')).toBeInTheDocument();

        await user.keyboard('{Escape}');

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('supports hiding the close button', async () => {
        const user = userEvent.setup();

        render(
            <Dialog trigger="Open dialog" title="No close button" closeButton={false}>
                Dialog content
            </Dialog>
        );

        await user.click(screen.getByRole('button', { name: 'Open dialog' }));

        expect(await screen.findByRole('dialog')).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Close dialog' })).not.toBeInTheDocument();
    });
});
