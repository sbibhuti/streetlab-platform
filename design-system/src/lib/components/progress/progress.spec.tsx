
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Progress } from './progress';

describe('Progress', () => {
    it('defaults to zero progress', () => {
        render(<Progress />);

        const bar = screen.getByRole('progressbar');

        expect(bar).toHaveAttribute('aria-valuenow', '0');
        expect(bar).toHaveAttribute('aria-valuemin', '0');
        expect(bar).toHaveAttribute('aria-valuemax', '100');
    });

    it('reflects the provided value', () => {
        render(<Progress value={65} />);

        expect(screen.getByRole('progressbar'))
            .toHaveAttribute('aria-valuenow', '65');
    });

    it.each([
        [-10, '0'],
        [120, '100'],
        [NaN, '0'],
        [Infinity, '0'],
    ])('clamps or handles value %s', (value, expected) => {
        render(<Progress value={value} />);

        expect(screen.getByRole('progressbar'))
            .toHaveAttribute('aria-valuenow', expected);
    });

    it('uses the label as its accessible name', () => {
        render(<Progress label="Order preparation" />);

        expect(screen.getByRole('progressbar', {
            name: 'Order preparation',
        })).toBeInTheDocument();
    });

    it('supports an accessible label without visible text', () => {
        render(<Progress aria-label="Loading orders" />);

        expect(screen.getByRole('progressbar', {
            name: 'Loading orders',
        })).toBeInTheDocument();
    });

    it('displays the percentage when requested', () => {
        render(<Progress value={65} showValue />);

        expect(screen.getByText('65%')).toBeInTheDocument();
    });

    it('omits the percentage by default', () => {
        render(<Progress value={65} />);

        expect(screen.queryByText('65%')).not.toBeInTheDocument();
    });

    it('omits the current value in indeterminate mode', () => {
        render(<Progress indeterminate showValue />);

        expect(screen.getByRole('progressbar'))
            .not.toHaveAttribute('aria-valuenow');
        expect(screen.queryByText('0%')).not.toBeInTheDocument();
    });

    it('supports custom class names', () => {
        render(<Progress className="custom-progress" />);

        expect(screen.getByRole('progressbar'))
            .toHaveClass('custom-progress');
    });
});
