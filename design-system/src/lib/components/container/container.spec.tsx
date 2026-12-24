import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Container } from './container';

describe('Container', () => {
    it('renders its children', () => {
        render(
            <Container>
                <p>StreetLab content</p>
            </Container>
        );

        expect(screen.getByText('StreetLab content')).toBeInTheDocument();
    });

    it('uses xl size by default', () => {
        render(<Container>Default container</Container>);

        expect(screen.getByText('Default container')).toHaveClass('max-w-7xl');
    });

    it.each([
        ['sm', 'max-w-2xl'],
        ['md', 'max-w-4xl'],
        ['lg', 'max-w-6xl'],
        ['xl', 'max-w-7xl'],
        ['full', 'max-w-full'],
    ] as const)('supports %s size', (size, expectedClass) => {
        render(<Container size={size}>Container content</Container>);

        expect(screen.getByText('Container content')).toHaveClass(expectedClass);
    });

    it('supports custom className', () => {
        render(
            <Container className="custom-container">
                Custom content
            </Container>
        );

        expect(screen.getByText('Custom content')).toHaveClass('custom-container');
    });

    it('forwards HTML attributes', () => {
        render(
            <Container id="main-container" data-testid="container">
                Content
            </Container>
        );

        expect(screen.getByTestId('container')).toHaveAttribute(
            'id',
            'main-container'
        );
    });

    it('applies responsive horizontal padding', () => {
        render(<Container>Responsive content</Container>);

        expect(screen.getByText('Responsive content')).toHaveClass(
            'px-4',
            'sm:px-6',
            'lg:px-8'
        );
    });
});