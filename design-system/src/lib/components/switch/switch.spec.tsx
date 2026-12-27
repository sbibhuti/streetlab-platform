
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './switch';

describe('Switch', () => {
    it('renders with an accessible label', () => {
        render(<Switch label="Enable notifications" />);

        expect(
            screen.getByRole('switch', { name: 'Enable notifications' })
        ).toBeInTheDocument();
    });

    it('is off by default', () => {
        render(<Switch label="Enable notifications" />);

        expect(screen.getByRole('switch')).not.toBeChecked();
    });

    it('supports a default checked state', () => {
        render(<Switch label="Enable notifications" defaultChecked />);

        expect(screen.getByRole('switch')).toBeChecked();
    });

    it('toggles when clicked', async () => {
        const user = userEvent.setup();

        render(<Switch label="Enable notifications" />);

        const toggle = screen.getByRole('switch');

        await user.click(toggle);
        expect(toggle).toBeChecked();

        await user.click(toggle);
        expect(toggle).not.toBeChecked();
    });

    it('toggles with the space key', async () => {
        const user = userEvent.setup();

        render(<Switch label="Enable notifications" />);

        await user.tab();
        expect(screen.getByRole('switch')).toHaveFocus();

        await user.keyboard(' ');
        expect(screen.getByRole('switch')).toBeChecked();
    });

    it('calls onChange when toggled', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <Switch label="Enable notifications" onChange={handleChange} />
        );

        await user.click(screen.getByRole('switch'));

        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('supports a controlled checked state', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <Switch
                label="Enable notifications"
                checked={false}
                onChange={handleChange}
            />
        );

        const toggle = screen.getByRole('switch');

        await user.click(toggle);

        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(toggle).not.toBeChecked();
    });

    it('cannot be toggled when disabled', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <Switch
                label="Enable notifications"
                disabled
                onChange={handleChange}
            />
        );

        const toggle = screen.getByRole('switch');

        await user.click(toggle);

        expect(toggle).toBeDisabled();
        expect(toggle).not.toBeChecked();
        expect(handleChange).not.toHaveBeenCalled();
    });

    it('supports the required attribute', () => {
        render(<Switch label="Accept terms" required />);

        expect(screen.getByRole('switch')).toBeRequired();
    });

    it('connects helper text to the switch', () => {
        render(
            <Switch
                id="notifications"
                label="Enable notifications"
                helperText="Receive order updates."
            />
        );

        expect(screen.getByRole('switch')).toHaveAttribute(
            'aria-describedby',
            'notifications-helper'
        );
        expect(screen.getByText('Receive order updates.')).toBeInTheDocument();
    });

    it('shows an error instead of helper text', () => {
        render(
            <Switch
                id="terms"
                label="Accept terms"
                helperText="Review the terms first."
                error="You must accept the terms."
            />
        );

        const toggle = screen.getByRole('switch');

        expect(toggle).toHaveAttribute('aria-invalid', 'true');
        expect(toggle).toHaveAttribute('aria-describedby', 'terms-error');
        expect(screen.getByRole('alert')).toHaveTextContent(
            'You must accept the terms.'
        );
        expect(screen.queryByText('Review the terms first.')).not.toBeInTheDocument();
    });

    it('toggles when the visible label is clicked', async () => {
        const user = userEvent.setup();

        render(<Switch label="Enable notifications" />);

        const toggle = screen.getByRole('switch', {
            name: 'Enable notifications',
        });

        const label = screen.getByText('Enable notifications');

        expect(toggle).not.toBeChecked();

        await user.click(label);
        expect(toggle).toBeChecked();

        await user.click(label);
        expect(toggle).not.toBeChecked();
    });
});
