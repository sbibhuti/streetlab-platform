
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { RadioGroup } from './radio-group';

const options = [
    { label: 'Pickup', value: 'pickup' },
    { label: 'Delivery', value: 'delivery' },
    { label: 'Dine-in', value: 'dine-in' },
];

describe('RadioGroup', () => {
    it('renders all radio options', () => {
        render(<RadioGroup options={options} />);

        expect(screen.getAllByRole('radio')).toHaveLength(3);
        expect(screen.getByLabelText('Pickup')).toBeInTheDocument();
        expect(screen.getByLabelText('Delivery')).toBeInTheDocument();
        expect(screen.getByLabelText('Dine-in')).toBeInTheDocument();
    });

    it('renders the group label', () => {
        render(<RadioGroup label="Order type" options={options} />);

        expect(
            screen.getByRole('group', { name: 'Order type' })
        ).toBeInTheDocument();
    });

    it('renders helper text', () => {
        render(
            <RadioGroup
                label="Order type"
                helperText="Choose how you want to receive your order."
                options={options}
            />
        );

        expect(
            screen.getByText('Choose how you want to receive your order.')
        ).toBeInTheDocument();
    });

    it('renders an error message', () => {
        render(
            <RadioGroup
                label="Order type"
                error="Please select an order type."
                options={options}
            />
        );

        expect(screen.getByRole('alert')).toHaveTextContent(
            'Please select an order type.'
        );

        expect(screen.getByRole('group')).toHaveAttribute(
            'aria-invalid',
            'true'
        );
    });

    it('shows the required indicator', () => {
        render(
            <RadioGroup
                label="Order type"
                options={options}
                required
            />
        );

        expect(screen.getByText('*')).toBeInTheDocument();
        expect(screen.getAllByRole('radio')[0]).toBeRequired();
    });

    it('can disable the entire group', () => {
        render(
            <RadioGroup
                label="Order type"
                options={options}
                disabled
            />
        );

        screen.getAllByRole('radio').forEach((radio) => {
            expect(radio).toBeDisabled();
        });
    });

    it('can disable an individual option', () => {
        const customOptions = [
            ...options,
            { label: 'Unavailable', value: 'unavailable', disabled: true },
        ];

        render(<RadioGroup options={customOptions} />);

        expect(screen.getByLabelText('Unavailable')).toBeDisabled();
        expect(screen.getByLabelText('Pickup')).toBeEnabled();
    });

    it('supports a default selected value', () => {
        render(
            <RadioGroup
                options={options}
                defaultValue="delivery"
            />
        );

        expect(screen.getByLabelText('Delivery')).toBeChecked();
        expect(screen.getByLabelText('Pickup')).not.toBeChecked();
    });

    it('supports a controlled selected value', () => {
        const handleChange = vi.fn();

        render(
            <RadioGroup
                options={options}
                value="pickup"
                onChange={handleChange}
            />
        );

        expect(screen.getByLabelText('Pickup')).toBeChecked();
        expect(screen.getByLabelText('Delivery')).not.toBeChecked();
    });

    it('calls onChange with the selected value', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <RadioGroup
                options={options}
                onChange={handleChange}
            />
        );

        await user.click(screen.getByLabelText('Delivery'));

        expect(handleChange).toHaveBeenCalledWith('delivery');
    });

    it('supports horizontal orientation', () => {
        render(
            <RadioGroup
                options={options}
                orientation="horizontal"
            />
        );

        const container = screen.getAllByRole('radio')[0].parentElement
            ?.parentElement;

        expect(container).toHaveClass('flex-row');
    });

    it('supports a custom group name', () => {
        render(
            <RadioGroup
                options={options}
                name="order-type"
            />
        );

        screen.getAllByRole('radio').forEach((radio) => {
            expect(radio).toHaveAttribute('name', 'order-type');
        });
    });
});
