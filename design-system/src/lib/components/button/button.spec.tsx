
import { fireEvent, render, screen } from '@testing-library/react';

import { Button } from './button';

describe('Button', () => {
    it('renders its children', () => {
        render(<Button>Order Now</Button>);

        expect(
            screen.getByRole('button', { name: 'Order Now' })
        ).toBeTruthy();
    });

    it('uses primary variant by default', () => {
        render(<Button>Primary</Button>);

        expect(screen.getByRole('button').className).toContain(
            'var(--brand-primary)'
        );
    });

    it('supports secondary and outline variants', () => {
        const { rerender } = render(
            <Button variant="secondary">Secondary</Button>
        );

        expect(screen.getByRole('button').className).toContain(
            'var(--brand-secondary)'
        );

        rerender(<Button variant="outline">Outline</Button>);

        expect(screen.getByRole('button').className).toContain(
            'var(--brand-border)'
        );
    });

    it('supports different sizes', () => {
        const { rerender } = render(<Button size="sm">Small</Button>);

        expect(screen.getByRole('button').className).toContain('px-3');

        rerender(<Button size="lg">Large</Button>);

        expect(screen.getByRole('button').className).toContain('px-7');
    });

    it('supports the disabled state', () => {
        render(<Button disabled>Disabled</Button>);

        expect(screen.getByRole('button').hasAttribute('disabled')).toBe(true);
    });

    it('supports the loading state', () => {
        render(<Button loading>Submit</Button>);

        const button = screen.getByRole('button', { name: 'Loading...' });

        expect(button.hasAttribute('disabled')).toBe(true);
        expect(button.getAttribute('aria-busy')).toBe('true');
    });

    it('calls the onClick handler', () => {
        const handleClick = vi.fn();

        render(<Button onClick={handleClick}>Click Me</Button>);

        fireEvent.click(screen.getByRole('button', { name: 'Click Me' }));

        expect(handleClick).toHaveBeenCalledTimes(1);
    });
});
