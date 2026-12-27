
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Alert } from './alert';

describe('Alert', () => {
    it('renders its children', () => {
        render(<Alert>Something happened</Alert>);

        expect(screen.getByText('Something happened')).toBeInTheDocument();
    });

    it('uses info variant by default', () => {
        render(<Alert>Information</Alert>);

        expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('renders an optional title', () => {
        render(<Alert title="Success">Saved successfully</Alert>);

        expect(screen.getByText('Success')).toBeInTheDocument();
    });

    it('supports success variant', () => {
        render(<Alert variant="success">Success message</Alert>);

        expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('supports error variant with alert role', () => {
        render(<Alert variant="error">Something went wrong</Alert>);

        expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('supports warning variant', () => {
        render(<Alert variant="warning">Warning message</Alert>);

        expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('supports info variant', () => {
        render(<Alert variant="info">Info message</Alert>);

        expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('does not render dismiss button by default', () => {
        render(<Alert>Message</Alert>);

        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('dismisses when dismiss button is clicked', () => {
        render(<Alert dismissible>Dismissible message</Alert>);

        fireEvent.click(screen.getByRole('button', { name: 'Dismiss alert' }));

        expect(screen.queryByText('Dismissible message')).not.toBeInTheDocument();
    });

    it('calls onDismiss when dismissed', () => {
        const onDismiss = vi.fn();

        render(
            <Alert dismissible onDismiss={onDismiss}>
                Dismissible message
            </Alert>
        );

        fireEvent.click(screen.getByRole('button', { name: 'Dismiss alert' }));

        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('supports custom className', () => {
        render(<Alert className="custom-alert">Custom styling</Alert>);

        expect(screen.getByRole('status')).toHaveClass('custom-alert');
    });
});
