
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './tooltip';

describe('Tooltip', () => {
    it('renders its trigger content', () => {
        render(
            <Tooltip content="Helpful information">
                <span>Hover me</span>
            </Tooltip>
        );

        expect(screen.getByRole('button', { name: 'Hover me' }))
            .toBeInTheDocument();
    });

    it('displays the tooltip on hover', async () => {
        const user = userEvent.setup();

        render(
            <Tooltip content="Helpful information" delay={0}>
                <span>Hover me</span>
            </Tooltip>
        );

        fireEvent.pointerMove(document.body);
        await user.hover(screen.getByRole('button', { name: 'Hover me' }));

        expect(await screen.findByRole('tooltip'))
            .toHaveTextContent('Helpful information');
    });

    it('displays the tooltip on keyboard focus', async () => {
        const user = userEvent.setup();

        render(
            <Tooltip content="Keyboard information" delay={0}>
                <span>Focus me</span>
            </Tooltip>
        );

        await user.tab();

        expect(await screen.findByRole('tooltip'))
            .toHaveTextContent('Keyboard information');
    });

    it('supports custom tooltip content', async () => {
        const user = userEvent.setup();

        render(
            <Tooltip
                content={<span>Custom tooltip content</span>}
                delay={0}
            >
                <span>Hover me</span>
            </Tooltip>
        );

        fireEvent.pointerMove(document.body);
        await user.hover(screen.getByRole('button', { name: 'Hover me' }));

        expect(await screen.findByText('Custom tooltip content'))
            .toBeInTheDocument();
    });

    it.each(['top', 'bottom', 'left', 'right'] as const)(
        'supports %s placement',
        async (placement) => {
            const user = userEvent.setup();

            render(
                <Tooltip content="Placement information" placement={placement} delay={0}>
                    <span>Hover me</span>
                </Tooltip>
            );

            await user.hover(screen.getByRole('button', { name: 'Hover me' }));

            expect(await screen.findByRole('tooltip'))
                .toBeInTheDocument();
        }
    );

    it('does not display the tooltip when disabled', async () => {
        const user = userEvent.setup();

        render(
            <Tooltip content="Disabled information" disabled delay={0}>
                <span>Disabled trigger</span>
            </Tooltip>
        );

        const trigger = screen.getByRole('button', {
            name: 'Disabled trigger',
        });

        expect(trigger).toBeDisabled();

        await user.hover(trigger);

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('supports a custom delay', () => {
        render(
            <Tooltip content="Delayed information" delay={500}>
                <span>Hover me</span>
            </Tooltip>
        );

        expect(screen.getByRole('button', { name: 'Hover me' }))
            .toBeInTheDocument();
    });
});
