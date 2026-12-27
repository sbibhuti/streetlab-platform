
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Card } from './card';

describe('Card', () => {
    it('renders its children', () => {
        render(<Card>Card content</Card>);

        expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('renders an optional title', () => {
        render(<Card title="Card title">Content</Card>);

        expect(screen.getByRole('heading', { name: 'Card title' })).toBeInTheDocument();
    });

    it('renders an optional description', () => {
        render(
            <Card title="Card title" description="Card description">
                Content
            </Card>
        );

        expect(screen.getByText('Card description')).toBeInTheDocument();
    });

    it('renders custom header content', () => {
        render(
            <Card header={<span>Custom header</span>}>
                Content
            </Card>
        );

        expect(screen.getByText('Custom header')).toBeInTheDocument();
    });

    it('prefers custom header over title and description', () => {
        render(
            <Card
                header={<span>Custom header</span>}
                title="Card title"
                description="Card description"
            >
                Content
            </Card>
        );

        expect(screen.getByText('Custom header')).toBeInTheDocument();
        expect(screen.queryByText('Card title')).not.toBeInTheDocument();
        expect(screen.queryByText('Card description')).not.toBeInTheDocument();
    });

    it('renders an optional footer', () => {
        render(<Card footer={<span>Card footer</span>}>Content</Card>);

        expect(screen.getByText('Card footer')).toBeInTheDocument();
    });

    it('uses medium padding by default', () => {
        const { container } = render(<Card>Content</Card>);

        expect(container.querySelector('.p-4')).toBeInTheDocument();
    });

    it.each([
        ['none', 'p-0'],
        ['sm', 'p-3'],
        ['md', 'p-4'],
        ['lg', 'p-6'],
    ] as const)('supports %s padding', (padding, className) => {
        const { container } = render(<Card padding={padding}>Content</Card>);

        expect(container.querySelector(`.${className}`)).toBeInTheDocument();
    });

    it('supports custom className', () => {
        const { container } = render(
            <Card className="custom-card">Content</Card>
        );

        expect(container.querySelector('.custom-card')).toBeInTheDocument();
    });
    it('supports native div attributes', () => {
        render(
            <Card id="test-card" aria-label="Test card" data-testid="card">
                Content
            </Card>
        );

        expect(screen.getByTestId('card')).toHaveAttribute('id', 'test-card');
        expect(screen.getByTestId('card')).toHaveAttribute('aria-label', 'Test card');
    });

    it('supports click handlers', () => {
        const onClick = vi.fn();

        render(
            <Card onClick={onClick} data-testid="card">
                Content
            </Card>
        );

        screen.getByTestId('card').click();

        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
