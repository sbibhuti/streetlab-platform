
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DropdownMenu } from './dropdown-menu';

describe('DropdownMenu', () => {
    const items = [
        { id: 'edit', label: 'Edit' },
        { id: 'duplicate', label: 'Duplicate' },
        { id: 'delete', label: 'Delete' },
    ];

    it('renders its trigger', () => {
        render(<DropdownMenu trigger="Actions" items={items} />);

        expect(screen.getByRole('button', { name: /Actions/ })).toBeInTheDocument();
    });

    it('opens the menu when trigger is clicked', async () => {
        const user = userEvent.setup();

        render(<DropdownMenu trigger="Actions" items={items} />);

        await user.click(screen.getByRole('button', { name: /Actions/ }));

        expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    it('renders all menu items when opened', async () => {
        const user = userEvent.setup();

        render(<DropdownMenu trigger="Actions" items={items} />);

        await user.click(screen.getByRole('button', { name: /Actions/ }));

        expect(screen.getByRole('menuitem', { name: 'Edit' })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: 'Delete' })).toBeInTheDocument();
    });

    it('calls onAction when an item is selected', async () => {
        const user = userEvent.setup();
        const onAction = vi.fn();

        render(
            <DropdownMenu
                trigger="Actions"
                items={[{ id: 'edit', label: 'Edit', onAction }]}
            />
        );

        await user.click(screen.getByRole('button', { name: /Actions/ }));
        await user.click(screen.getByRole('menuitem', { name: 'Edit' }));

        expect(onAction).toHaveBeenCalledTimes(1);
    });

    it('supports disabled menu items', async () => {
        const user = userEvent.setup();

        render(
            <DropdownMenu
                trigger="Actions"
                items={[{ id: 'edit', label: 'Edit', disabled: true }]}
            />
        );

        await user.click(screen.getByRole('button', { name: /Actions/ }));

        expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveAttribute(
            'aria-disabled',
            'true'
        );
    });

    it('does not open when the trigger is disabled', async () => {
        const user = userEvent.setup();

        render(<DropdownMenu trigger="Actions" items={items} disabled />);

        await user.click(screen.getByRole('button', { name: /Actions/ }));

        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    it('closes when Escape is pressed', async () => {
        const user = userEvent.setup();

        render(<DropdownMenu trigger="Actions" items={items} />);

        await user.click(screen.getByRole('button', { name: /Actions/ }));
        await user.keyboard('{Escape}');

        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    it('supports a custom accessible menu label', async () => {
        const user = userEvent.setup();

        render(
            <DropdownMenu
                trigger="Actions"
                items={items}
                aria-label="Account actions"
            />
        );

        await user.click(
            screen.getByRole('button', { name: 'Account actions' })
        );

        expect(screen.getByRole('menu', { name: 'Account actions' })).toBeInTheDocument();
    });

    it('renders an empty state when no items are provided', async () => {
        const user = userEvent.setup();

        render(<DropdownMenu trigger="Actions" items={[]} />);

        await user.click(screen.getByRole('button', { name: /Actions/ }));

        expect(screen.getByText('No options available')).toBeInTheDocument();
    });

    it('supports custom trigger content', () => {
        render(
            <DropdownMenu
                trigger={<span>Profile menu</span>}
                items={items}
            />
        );

        expect(screen.getByRole('button', { name: /Profile menu/ })).toBeInTheDocument();
    });
});
