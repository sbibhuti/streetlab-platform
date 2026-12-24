import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from './input';

describe('Input', () => {
    it('renders an input with a label', () => {
        render(<Input label="Email" />);

        expect(screen.getByLabelText('Email')).toBeInTheDocument();
    });

    it('renders a placeholder', () => {
        render(<Input placeholder="Enter your email" />);

        expect(
            screen.getByPlaceholderText('Enter your email')
        ).toBeInTheDocument();
    });

    it('displays helper text', () => {
        render(<Input helperText="Use your registered email" />);

        expect(
            screen.getByText('Use your registered email')
        ).toBeInTheDocument();
    });

    it('displays an error message', () => {
        render(<Input label="Email" error="Invalid email" />);

        expect(screen.getByText('Invalid email')).toBeInTheDocument();
        expect(screen.getByLabelText('Email')).toHaveAttribute(
            'aria-invalid',
            'true'
        );
    });

    it('prioritizes error over helper text', () => {
        render(
            <Input
                helperText="Use your registered email"
                error="Invalid email"
            />
        );

        expect(screen.getByText('Invalid email')).toBeInTheDocument();
        expect(
            screen.queryByText('Use your registered email')
        ).not.toBeInTheDocument();
    });

    it('supports disabled state', () => {
        render(<Input label="Email" disabled />);

        expect(screen.getByLabelText('Email')).toBeDisabled();
    });

    it('forwards native input attributes', () => {
        render(<Input label="Email" type="email" name="email" />);

        const input = screen.getByLabelText('Email');

        expect(input).toHaveAttribute('type', 'email');
        expect(input).toHaveAttribute('name', 'email');
    });
});