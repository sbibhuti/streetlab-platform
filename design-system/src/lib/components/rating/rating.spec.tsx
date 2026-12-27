import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Rating } from './rating';

describe('Rating', () => {
    it('renders five stars by default', () => {
        render(<Rating />);

        expect(screen.getAllByRole('button')).toHaveLength(5);
    });

    it('supports a custom maximum rating', () => {
        render(<Rating max={10} />);

        expect(screen.getAllByRole('button')).toHaveLength(10);
    });

    it('supports a custom accessible label', () => {
        render(<Rating label="Product quality" />);

        expect(screen.getByRole('group', { name: 'Product quality' })).toBeInTheDocument();
    });

    it('supports an initial default value', () => {
        render(<Rating defaultValue={3} />);

        expect(screen.getByRole('button', { name: '3 stars' })).toHaveAttribute(
            'aria-pressed',
            'true'
        );
    });

    it('supports a controlled value', () => {
        render(<Rating value={4} />);

        expect(screen.getByRole('button', { name: '4 stars' })).toHaveAttribute(
            'aria-pressed',
            'true'
        );
    });

    it('calls onChange when a star is clicked', () => {
        const onChange = vi.fn();

        render(<Rating onChange={onChange} />);

        fireEvent.click(screen.getByRole('button', { name: '3 stars' }));

        expect(onChange).toHaveBeenCalledWith(3);
    });

    it('updates its internal value when uncontrolled', () => {
        render(<Rating />);

        fireEvent.click(screen.getByRole('button', { name: '4 stars' }));

        expect(screen.getByRole('button', { name: '4 stars' })).toHaveAttribute(
            'aria-pressed',
            'true'
        );
    });

    it('does not change when read-only', () => {
        const onChange = vi.fn();

        render(<Rating readOnly onChange={onChange} />);

        expect(screen.getAllByRole('button').every((button) => (button as HTMLButtonElement).disabled)).toBe(true);

        fireEvent.click(screen.getByRole('button', { name: '3 stars' }));

        expect(onChange).not.toHaveBeenCalled();
    });

    it('does not change when disabled', () => {
        const onChange = vi.fn();

        render(<Rating disabled onChange={onChange} />);

        expect(screen.getAllByRole('button').every((button) => (button as HTMLButtonElement).disabled)).toBe(true);

        fireEvent.click(screen.getByRole('button', { name: '2 stars' }));

        expect(onChange).not.toHaveBeenCalled();
    });

    it('supports half-star precision', () => {
        const onChange = vi.fn();

        render(<Rating precision={0.5} onChange={onChange} />);

        fireEvent.click(screen.getByRole('button', { name: '3 stars' }));

        expect(onChange).toHaveBeenCalledWith(2.5);
    });

    it('clamps values to the maximum', () => {
        render(<Rating value={8} max={5} />);

        expect(screen.getByRole('button', { name: '5 stars' })).toHaveAttribute(
            'aria-pressed',
            'true'
        );
    });

    it('supports a custom class name', () => {
        render(<Rating className="custom-rating" />);

        expect(screen.getByRole('group')).toHaveClass('custom-rating');
    });
});