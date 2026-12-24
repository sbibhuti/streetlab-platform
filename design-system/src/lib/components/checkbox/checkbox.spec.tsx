
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './checkbox';

describe('Checkbox', () => {
    it('renders a checkbox', () => {
        render(<Checkbox />);

        expect(screen.getByRole('checkbox')).toBeInTheDocument();
    });

    it('renders its label', () => {
        render(<Checkbox label="Accept terms" />);

        expect(
            screen.getByLabelText('Accept terms')
        ).toBeInTheDocument();
    });

    it('renders helper text', () => {
        render(
            <Checkbox
                label="Newsletter"
                helperText="Receive product updates."
            />
        );

        expect(
            screen.getByText('Receive product updates.')
        ).toBeInTheDocument();
    });

    it('renders an error message', () => {
        render(
            <Checkbox
                label="Accept terms"
                error="You must accept the terms."
            />
        );

        expect(screen.getByRole('alert')).toHaveTextContent(
            'You must accept the terms.'
        );

        expect(screen.getByRole('checkbox')).toHaveAttribute(
            'aria-invalid',
            'true'
        );
    });

    it('shows the required indicator', () => {
        render(<Checkbox label="Accept terms" required />);

        expect(screen.getByText('*')).toBeInTheDocument();
        expect(screen.getByRole('checkbox')).toBeRequired();
    });

    it('can be disabled', () => {
        render(<Checkbox label="Accept terms" disabled />);

        expect(screen.getByRole('checkbox')).toBeDisabled();
    });

    it('supports a checked state', () => {
        render(<Checkbox label="Accept terms" defaultChecked />);

        expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('supports an indeterminate state', () => {
        render(<Checkbox label="Select all" indeterminate />);

        expect(screen.getByRole('checkbox')).toHaveProperty(
            'indeterminate',
            true
        );
    });

    it('calls onChange when clicked', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <Checkbox
                label="Accept terms"
                onChange={handleChange}
            />
        );

        await user.click(screen.getByRole('checkbox'));

        expect(handleChange).toHaveBeenCalled();
        expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('supports a custom id', () => {
        render(
            <Checkbox id="newsletter" label="Subscribe" />
        );

        expect(screen.getByRole('checkbox')).toHaveAttribute(
            'id',
            'newsletter'
        );
    });

    it('connects helper text accessibly', () => {
        render(
            <Checkbox
                id="newsletter"
                label="Subscribe"
                helperText="Get updates by email."
            />
        );

        expect(screen.getByRole('checkbox')).toHaveAttribute(
            'aria-describedby',
            'newsletter-helper'
        );
    });

    it('supports controlled checked state', () => {
        const handleChange = vi.fn();

        render(
            <Checkbox
                label="Accept terms"
                checked={true}
                onChange={handleChange}
            />
        );

        expect(screen.getByRole('checkbox')).toBeChecked();
    });
});
