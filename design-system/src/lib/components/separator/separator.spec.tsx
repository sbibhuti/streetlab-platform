
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Separator } from './separator';

describe('Separator', () => {
    it('renders a horizontal separator by default', () => {
        render(<Separator />);

        const separator = screen.getByRole('separator');

        expect(separator).toBeInTheDocument();
        expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
        expect(separator).toHaveClass('h-px', 'w-full');
    });

    it('renders a vertical separator', () => {
        render(<Separator orientation="vertical" />);

        const separator = screen.getByRole('separator');

        expect(separator).toHaveAttribute('aria-orientation', 'vertical');
        expect(separator).toHaveClass('h-full', 'w-px');
    });

    it('uses medium spacing by default', () => {
        render(<Separator />);

        expect(screen.getByRole('separator')).toHaveClass('my-4');
    });

    it.each([
        ['none', ''],
        ['sm', 'my-2'],
        ['md', 'my-4'],
        ['lg', 'my-6'],
    ] as const)('supports %s spacing', (spacing, className) => {
        render(<Separator spacing={spacing} />);

        const separator = screen.getByRole('separator');

        if (className) {
            expect(separator).toHaveClass(className);
        } else {
            expect(separator).not.toHaveClass('my-2', 'my-4', 'my-6');
        }
    });

    it('uses decorative semantics when decorative is true', () => {
        const { container } = render(<Separator decorative />);

        expect(screen.queryByRole('separator')).not.toBeInTheDocument();
        expect(container.querySelector('[role="none"]')).toBeInTheDocument();
    });

    it('does not set aria-orientation on decorative separators', () => {
        const { container } = render(
            <Separator decorative orientation="vertical" />
        );

        const separator = container.querySelector('[role="none"]');

        expect(separator).not.toHaveAttribute('aria-orientation');
    });

    it('supports custom className', () => {
        render(<Separator className="custom-separator" />);

        expect(screen.getByRole('separator')).toHaveClass(
            'custom-separator'
        );
    });

    it('forwards additional HTML attributes', () => {
        render(<Separator data-testid="my-separator" />);

        expect(screen.getByTestId('my-separator')).toBeInTheDocument();
    });
});
