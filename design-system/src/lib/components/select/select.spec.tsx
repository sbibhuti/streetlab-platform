import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Select } from './select';

const options = [
    { label: 'Burger House', value: 'burger-house' },
    { label: 'Green Bowl', value: 'green-bowl' },
    { label: 'StreetLab', value: 'streetlab' },
];

describe('Select', () => {
    it('renders with a label', () => {
        render(<Select label="Restaurant" options={options} />);

        expect(screen.getByLabelText('Restaurant')).toBeInTheDocument();
    });

    it('renders placeholder by default', () => {
        render(<Select options={options} />);

        expect(screen.getByText('Select an option')).toBeInTheDocument();
    });

    it('renders custom placeholder', () => {
        render(
            <Select
                options={options}
                placeholder="Choose a restaurant"
            />
        );

        expect(screen.getByText('Choose a restaurant')).toBeInTheDocument();
    });

    it('renders all options', async () => {
        render(<Select label="Restaurant" options={options} />);

        fireEvent.click(screen.getByRole('button'));

        const listbox = await screen.findByRole('listbox');

        expect(within(listbox).getByText('Burger House')).toBeInTheDocument();
        expect(within(listbox).getByText('Green Bowl')).toBeInTheDocument();
        expect(within(listbox).getByText('StreetLab')).toBeInTheDocument();
    });

    it('displays error message', () => {
        render(
            <Select
                label="Restaurant"
                options={options}
                error="Please select a restaurant"
            />
        );

        expect(
            screen.getByText('Please select a restaurant')
        ).toBeInTheDocument();

        expect(screen.getByRole('button')).toHaveAttribute(
            'aria-haspopup',
            'listbox'
        );

        expect(
            screen.getByText('Please select a restaurant').closest('[data-invalid]')
        ).not.toBeNull();
    });

    it('prioritizes error over helper text', () => {
        render(
            <Select
                options={options}
                helperText="Choose a restaurant"
                error="Selection is required"
            />
        );

        expect(screen.getByText('Selection is required')).toBeInTheDocument();
        expect(screen.queryByText('Choose a restaurant')).not.toBeInTheDocument();
    });

    it('supports disabled state', () => {
        render(<Select label="Restaurant" options={options} disabled />);

        expect(screen.getByLabelText('Restaurant')).toBeDisabled();
    });

    it('supports required state', () => {
        render(<Select label="Restaurant" options={options} required />);

        const select = screen.getByRole('button');

        expect(select).toHaveAttribute('aria-haspopup', 'listbox');
        expect(screen.getByText('*')).toBeInTheDocument();

        const hiddenSelect = screen
            .getByTestId('hidden-select-container')
            .querySelector('select');

        expect(hiddenSelect).toBeRequired();
    });

    it('supports disabled options', async () => {
        const customOptions = [
            { label: 'Available', value: 'available' },
            { label: 'Unavailable', value: 'unavailable', disabled: true },
        ];

        render(<Select label="Restaurant" options={customOptions} />);

        fireEvent.click(screen.getByRole('button'));

        const listbox = await screen.findByRole('listbox');

        expect(
            within(listbox).getByText('Unavailable').closest('[data-disabled]')
        ).not.toBeNull();
    });

    it('forwards native select attributes', () => {
        render(
            <Select
                label="Restaurant"
                options={options}
                name="restaurant"
            />
        );

        const hiddenSelect = screen
            .getByTestId('hidden-select-container')
            .querySelector('select');

        expect(hiddenSelect).toHaveAttribute('name', 'restaurant');
    });

    it('filters options when searchable', async () => {
        const user = userEvent.setup();

        render(
            <Select
                label="Restaurant"
                searchable
                options={options}
            />
        );

        const searchInput = screen.getByRole('combobox');

        await user.click(searchInput);
        await user.type(searchInput, 'burger');

        const listbox = await screen.findByRole('listbox');

        expect(
            within(listbox).getByText('Burger House')
        ).toBeInTheDocument();

        expect(
            within(listbox).queryByText('Green Bowl')
        ).not.toBeInTheDocument();

        expect(
            within(listbox).queryByText('StreetLab')
        ).not.toBeInTheDocument();
    });

    it('displays a message when no searchable options match', async () => {
        const user = userEvent.setup();

        render(
            <Select
                label="Restaurant"
                searchable
                options={options}
            />
        );

        const searchInput = screen.getByRole('combobox');

        await user.click(searchInput);
        await user.type(searchInput, 'pizza');

        expect(
            await screen.findByText('No options found')
        ).toBeInTheDocument();
    });
});