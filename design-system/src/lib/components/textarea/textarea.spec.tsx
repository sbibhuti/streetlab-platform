
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Textarea } from './textarea';

describe('Textarea', () => {
    it('renders a textarea', () => {
        render(<Textarea />);

        expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('renders its label', () => {
        render(<Textarea label="Delivery instructions" />);

        expect(
            screen.getByLabelText('Delivery instructions')
        ).toBeInTheDocument();
    });

    it('renders helper text', () => {
        render(
            <Textarea
                label="Comments"
                helperText="Add any additional information."
            />
        );

        expect(
            screen.getByText('Add any additional information.')
        ).toBeInTheDocument();
    });

    it('renders an error message', () => {
        render(<Textarea label="Comments" error="This field is required." />);

        expect(
            screen.getByRole('alert')
        ).toHaveTextContent('This field is required.');

        expect(screen.getByRole('textbox')).toHaveAttribute(
            'aria-invalid',
            'true'
        );
    });

    it('shows the required indicator', () => {
        render(<Textarea label="Comments" required />);

        expect(screen.getByText('*')).toBeInTheDocument();
        expect(screen.getByRole('textbox')).toBeRequired();
    });

    it('can be disabled', () => {
        render(<Textarea label="Comments" disabled />);

        expect(screen.getByRole('textbox')).toBeDisabled();
    });

    it('respects the maximum character limit', () => {
        render(<Textarea label="Comments" maxLength={100} />);

        expect(screen.getByRole('textbox')).toHaveAttribute(
            'maxLength',
            '100'
        );
        expect(screen.getByText('0/100')).toBeInTheDocument();
    });

    it('updates the character counter when typing', async () => {
        const user = userEvent.setup();

        render(<Textarea label="Comments" maxLength={100} />);

        await user.type(screen.getByRole('textbox'), 'Hello');

        expect(screen.getByText('5/100')).toBeInTheDocument();
    });

    it('uses the default value for the initial character count', () => {
        render(
            <Textarea
                label="Comments"
                defaultValue="Hello"
                maxLength={100}
            />
        );

        expect(screen.getByText('5/100')).toBeInTheDocument();
    });

    it('calls onChange when the value changes', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(<Textarea label="Comments" onChange={handleChange} />);

        await user.type(screen.getByRole('textbox'), 'Hello');

        expect(handleChange).toHaveBeenCalled();
    });

    it('supports a custom id', () => {
        render(<Textarea id="delivery-notes" label="Delivery notes" />);

        expect(screen.getByRole('textbox')).toHaveAttribute(
            'id',
            'delivery-notes'
        );
    });

    it('connects helper text to the textarea accessibly', () => {
        render(
            <Textarea
                id="comments"
                label="Comments"
                helperText="Maximum 100 characters."
            />
        );

        expect(screen.getByRole('textbox')).toHaveAttribute(
            'aria-describedby',
            'comments-helper'
        );
    });
});
