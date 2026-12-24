
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './badge';

describe('Badge', () => {
    it('renders its children', () => {
        render(<Badge>New</Badge>);

        expect(screen.getByText('New')).toBeInTheDocument();
    });

    it('uses default variant', () => {
        render(<Badge>Default</Badge>);

        expect(screen.getByText('Default')).toHaveClass(
            'bg-(--brand-surface)'
        );
    });

    it('supports all variants', () => {
        const { rerender } = render(
            <Badge variant="primary">Primary</Badge>
        );

        expect(screen.getByText('Primary')).toHaveClass(
            'bg-(--brand-primary)'
        );

        rerender(<Badge variant="success">Success</Badge>);
        expect(screen.getByText('Success')).toHaveClass('bg-green-100');

        rerender(<Badge variant="warning">Warning</Badge>);
        expect(screen.getByText('Warning')).toHaveClass('bg-amber-100');

        rerender(<Badge variant="danger">Danger</Badge>);
        expect(screen.getByText('Danger')).toHaveClass('bg-red-100');

        rerender(<Badge variant="info">Info</Badge>);
        expect(screen.getByText('Info')).toHaveClass('bg-blue-100');
    });

    it('supports all sizes', () => {
        const { rerender } = render(<Badge size="sm">Small</Badge>);

        expect(screen.getByText('Small')).toHaveClass('text-xs');

        rerender(<Badge size="md">Medium</Badge>);
        expect(screen.getByText('Medium')).toHaveClass('text-sm');

        rerender(<Badge size="lg">Large</Badge>);
        expect(screen.getByText('Large')).toHaveClass('px-3');
    });

    it('supports pill shape', () => {
        render(<Badge pill>Rounded</Badge>);

        expect(screen.getByText('Rounded')).toHaveClass('rounded-full');
    });

    it('uses brand radius by default', () => {
        render(<Badge>Rounded</Badge>);

        expect(screen.getByText('Rounded')).toHaveClass(
            'rounded-(--brand-radius)'
        );
    });

    it('supports custom className', () => {
        render(<Badge className="custom-class">Custom</Badge>);

        expect(screen.getByText('Custom')).toHaveClass('custom-class');
    });

    it('supports native span attributes', () => {
        render(
            <Badge data-testid="status-badge" title="Order status">
                Ready
            </Badge>
        );

        expect(screen.getByTestId('status-badge')).toHaveAttribute(
            'title',
            'Order status'
        );
    });

    it('supports custom id', () => {
        render(<Badge id="order-status">Ready</Badge>);

        expect(screen.getByText('Ready')).toHaveAttribute(
            'id',
            'order-status'
        );
    });
});
