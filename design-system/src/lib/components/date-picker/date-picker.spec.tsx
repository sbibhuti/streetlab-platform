
import { render, screen } from '@testing-library/react';
import { CalendarDate } from '@internationalized/date';
import { describe, expect, it, vi } from 'vitest';
import { DatePicker } from './date-picker';

describe('DatePicker', () => {
    it('renders the label', () => {
        render(<DatePicker label="Appointment date" />);

        expect(screen.getByText('Appointment date')).toBeInTheDocument();
    });

    it('renders helper text', () => {
        render(
            <DatePicker
                label="Date"
                helperText="Choose your preferred date"
            />
        );

        expect(
            screen.getByText('Choose your preferred date')
        ).toBeInTheDocument();
    });

    it('renders an error message', () => {
        render(
            <DatePicker
                label="Date"
                errorMessage="Please select a valid date"
                isInvalid
            />
        );

        expect(
            screen.getByText('Please select a valid date')
        ).toBeInTheDocument();
    });

    it('renders the calendar trigger', () => {
        render(<DatePicker label="Date" />);

        expect(
            screen.getByRole('button', { name: /Open calendar Date/ })
        ).toBeInTheDocument();
    });

    it('opens the calendar when the trigger is clicked', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();

        render(<DatePicker label="Date" />);

        await user.click(
            screen.getByRole('button', { name: /Open calendar Date/ })
        );

        expect(
            screen.getByRole('button', { name: 'Previous month' })
        ).toBeInTheDocument();
    });

    it('supports a default date', () => {
        render(
            <DatePicker
                label="Date"
                defaultValue={new CalendarDate(2026, 12, 25)}
            />
        );

        expect(screen.getByText('Date')).toBeInTheDocument();
    });

    it('supports a controlled date value', () => {
        render(
            <DatePicker
                label="Date"
                value={new CalendarDate(2026, 12, 25)}
                onChange={vi.fn()}
            />
        );

        expect(screen.getByText('Date')).toBeInTheDocument();
    });

    it('supports a disabled state', () => {
        render(<DatePicker label="Date" isDisabled />);

        expect(
            screen.getByRole('button', { name: /Open calendar Date/ })
        ).toBeDisabled();
    });

    it('supports a required state', () => {
        render(<DatePicker label="Date" isRequired />);

        expect(screen.getByText('Date')).toBeInTheDocument();
    });
});
