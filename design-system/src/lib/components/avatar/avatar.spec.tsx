
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './avatar';

describe('Avatar', () => {
    it('renders fallback initials from the name', () => {
        render(<Avatar alt="John Doe" name="John Doe" />);

        expect(screen.getByText('JD')).toBeInTheDocument();
    });

    it('renders custom fallback initials', () => {
        render(<Avatar alt="John Doe" fallback="ab" />);

        expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('renders question mark when no name or fallback is provided', () => {
        render(<Avatar alt="Unknown user" />);

        expect(screen.getByText('?')).toBeInTheDocument();
    });

    it('renders an image when src is provided', () => {
        const { container } = render(
            <Avatar
                alt="John Doe"
                src="https://example.com/avatar.png"
            />
        );

        expect(screen.getByRole('img', { name: 'John Doe' })).toBeInTheDocument();

        const image = container.querySelector('img');

        expect(image).toBeInTheDocument();
        expect(image).toHaveAttribute(
            'src',
            'https://example.com/avatar.png'
        );
    });

    it('uses medium size by default', () => {
        render(<Avatar alt="John Doe" name="John Doe" />);

        expect(screen.getByRole('img')).toHaveClass('size-10');
    });

    it.each([
        ['sm', 'size-8'],
        ['md', 'size-10'],
        ['lg', 'size-12'],
        ['xl', 'size-16'],
    ] as const)('supports %s size', (size, className) => {
        render(<Avatar alt="John Doe" size={size} />);

        expect(screen.getByRole('img')).toHaveClass(className);
    });

    it('uses circular shape by default', () => {
        render(<Avatar alt="John Doe" />);

        expect(screen.getByRole('img')).toHaveClass('rounded-full');
    });

    it('supports square shape', () => {
        render(<Avatar alt="John Doe" shape="square" />);

        expect(screen.getByRole('img')).toHaveClass(
            'rounded-(--brand-radius)'
        );
    });

    it.each([
        ['online', 'bg-green-500'],
        ['offline', 'bg-gray-400'],
        ['busy', 'bg-red-500'],
        ['away', 'bg-amber-500'],
    ] as const)('supports %s status', (status, className) => {
        const { container } = render(
            <Avatar alt="John Doe" status={status} />
        );

        expect(container.querySelector(`.${className}`)).toBeInTheDocument();
    });

    it('does not render a status indicator when status is omitted', () => {
        const { container } = render(<Avatar alt="John Doe" />);

        expect(container.querySelector('.bg-green-500')).not.toBeInTheDocument();
        expect(container.querySelector('.bg-red-500')).not.toBeInTheDocument();
    });
});
