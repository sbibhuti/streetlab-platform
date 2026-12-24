import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Typography } from './typography';

describe('Typography', () => {
    it('renders children', () => {
        render(<Typography>Hello StreetLab</Typography>);

        expect(screen.getByText('Hello StreetLab')).toBeInTheDocument();
    });

    it('renders h1 as a heading', () => {
        render(<Typography variant="h1">Main Heading</Typography>);

        expect(
            screen.getByRole('heading', { level: 1 })
        ).toBeInTheDocument();
    });

    it('renders h2 as a heading', () => {
        render(<Typography variant="h2">Section Heading</Typography>);

        expect(
            screen.getByRole('heading', { level: 2 })
        ).toBeInTheDocument();
    });

    it('renders body as a paragraph by default', () => {
        render(<Typography>Body text</Typography>);

        expect(screen.getByText('Body text').tagName).toBe('P');
    });

    it('renders small variant as span', () => {
        render(<Typography variant="small">Small text</Typography>);

        expect(screen.getByText('Small text').tagName).toBe('SPAN');
    });

    it('supports custom className', () => {
        render(
            <Typography className="custom-heading" variant="h1">
                Custom Heading
            </Typography>
        );

        expect(screen.getByText('Custom Heading')).toHaveClass('custom-heading');
    });

    it('renders h3 as a heading', () => {
        render(<Typography variant="h3">Subsection Heading</Typography>);

        expect(
            screen.getByRole('heading', { level: 3 })
        ).toBeInTheDocument();
    });

    it('renders h4 as a heading', () => {
        render(<Typography variant="h4">Minor Heading</Typography>);

        expect(
            screen.getByRole('heading', { level: 4 })
        ).toBeInTheDocument();
    });
});