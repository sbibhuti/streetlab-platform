
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './spinner';

describe('Spinner', () => {
    it('renders with status role', () => {
        render(<Spinner />);

        expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('uses Loading as the default accessible label', () => {
        render(<Spinner />);

        expect(screen.getByRole('status')).toHaveAttribute(
            'aria-label',
            'Loading'
        );
    });

    it('supports a custom accessible label', () => {
        render(<Spinner label="Loading orders" />);

        expect(screen.getByRole('status', {
            name: 'Loading orders',
        })).toBeInTheDocument();
    });

    it('renders a visually hidden label', () => {
        render(<Spinner label="Please wait" />);

        expect(screen.getByText('Please wait')).toHaveClass('sr-only');
    });

    it('uses medium size by default', () => {
        const { container } = render(<Spinner />);

        expect(container.querySelector('[aria-hidden="true"]'))
            .toHaveClass('size-6', 'border-2');
    });

    it.each([
        ['sm', 'size-4', 'border-2'],
        ['md', 'size-6', 'border-2'],
        ['lg', 'size-10', 'border-[3px]'],
    ] as const)('supports %s size', (size, sizeClass, borderClass) => {
        const { container } = render(<Spinner size={size} />);

        const spinner = container.querySelector('[aria-hidden="true"]');

        expect(spinner).toHaveClass(sizeClass, borderClass);
    });

    it('uses the spin animation', () => {
        const { container } = render(<Spinner />);

        expect(container.querySelector('[aria-hidden="true"]'))
            .toHaveClass('animate-spin');
    });

    it('hides the visual spinner from screen readers', () => {
        const { container } = render(<Spinner />);

        expect(container.querySelector('[aria-hidden="true"]'))
            .toBeInTheDocument();
    });

    it('supports custom className', () => {
        render(<Spinner className="custom-spinner" />);

        expect(screen.getByRole('status'))
            .toHaveClass('custom-spinner');
    });

    it('forwards additional HTML attributes', () => {
        render(<Spinner data-testid="loading-spinner" />);

        expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    });
});
