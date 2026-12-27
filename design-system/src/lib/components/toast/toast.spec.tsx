
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { Toast } from './toast';

describe('Toast', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders the title', () => {
        render(<Toast title="Order placed" onClose={vi.fn()} />);

        expect(screen.getByText('Order placed')).toBeInTheDocument();
    });

    it('renders the description', () => {
        render(
            <Toast
                title="Order placed"
                description="Your order has been confirmed."
                onClose={vi.fn()}
            />
        );

        expect(
            screen.getByText('Your order has been confirmed.')
        ).toBeInTheDocument();
    });

    it('uses the status role by default', () => {
        render(<Toast title="Information" onClose={vi.fn()} />);

        expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('uses the alert role for errors', () => {
        render(
            <Toast title="Something went wrong" variant="error" onClose={vi.fn()} />
        );

        expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it.each(['success', 'warning', 'info'] as const)(
        'supports the %s variant',
        (variant) => {
            render(
                <Toast title="Notification" variant={variant} onClose={vi.fn()} />
            );

            expect(screen.getByText('Notification')).toBeInTheDocument();
        }
    );

    it('calls onClose when the dismiss button is clicked', async () => {
        const onClose = vi.fn();
        const user = userEvent.setup();

        render(<Toast title="Notification" onClose={onClose} />);

        await user.click(
            screen.getByRole('button', { name: 'Dismiss notification' })
        );

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('automatically dismisses after the configured duration', () => {
        vi.useFakeTimers();

        const onClose = vi.fn();

        render(
            <Toast title="Notification" duration={3000} onClose={onClose} />
        );

        act(() => {
            vi.advanceTimersByTime(3000);
        });

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not automatically dismiss when duration is zero', () => {
        vi.useFakeTimers();

        const onClose = vi.fn();

        render(
            <Toast title="Notification" duration={0} onClose={onClose} />
        );

        act(() => {
            vi.advanceTimersByTime(10000);
        });

        expect(onClose).not.toHaveBeenCalled();
    });

    it('supports a custom className', () => {
        const { container } = render(
            <Toast
                title="Notification"
                onClose={vi.fn()}
                className="custom-toast"
            />
        );

        expect(container.querySelector('.custom-toast')).toBeInTheDocument();
    });
});
