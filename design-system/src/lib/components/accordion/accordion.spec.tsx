
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from './accordion';

describe('Accordion', () => {
    const items = [
        { id: 'general', title: 'General', content: 'General content' },
        { id: 'account', title: 'Account', content: 'Account content' },
        { id: 'billing', title: 'Billing', content: 'Billing content' },
    ];

    it('renders all accordion titles', () => {
        render(<Accordion items={items} />);

        expect(screen.getByRole('button', { name: /General/ })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Account/ })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Billing/ })).toBeInTheDocument();
    });

    it('keeps items collapsed by default', () => {
        render(<Accordion items={items} />);

        expect(screen.queryByText('General content')).not.toBeVisible();
        expect(screen.queryByText('Account content')).not.toBeVisible();
    });

    it('expands an item when clicked', async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.click(screen.getByRole('button', { name: /General/ }));

        expect(screen.getByText('General content')).toBeVisible();
    });

    it('collapses an expanded item when clicked again', async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        const trigger = screen.getByRole('button', { name: /General/ });

        await user.click(trigger);
        expect(screen.getByText('General content')).toBeVisible();

        await user.click(trigger);
        expect(screen.getByText('General content')).not.toBeVisible();
    });

    it('supports defaultExpandedKeys', () => {
        render(<Accordion items={items} defaultExpandedKeys={['account']} />);

        expect(screen.getByText('Account content')).toBeVisible();
        expect(screen.queryByText('General content')).not.toBeVisible();
    });

    it('supports multiple expanded items', async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} allowsMultipleExpanded />);

        await user.click(screen.getByRole('button', { name: /General/ }));
        await user.click(screen.getByRole('button', { name: /Account/ }));

        expect(screen.getByText('General content')).toBeVisible();
        expect(screen.getByText('Account content')).toBeVisible();
    });

    it('supports single expanded item by default', async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} />);

        await user.click(screen.getByRole('button', { name: /General/ }));
        await user.click(screen.getByRole('button', { name: /Account/ }));

        expect(screen.getByText('General content')).not.toBeVisible();
        expect(screen.getByText('Account content')).toBeVisible();
    });

    it('calls onExpandedChange when an item expands', async () => {
        const user = userEvent.setup();
        const onExpandedChange = vi.fn();

        render(<Accordion items={items} onExpandedChange={onExpandedChange} />);

        await user.click(screen.getByRole('button', { name: /General/ }));

        expect(onExpandedChange).toHaveBeenCalledWith(['general']);
    });

    it('supports controlled expandedKeys', async () => {
        const user = userEvent.setup();

        render(<Accordion items={items} expandedKeys={['general']} />);

        expect(screen.getByText('General content')).toBeVisible();

        await user.click(screen.getByRole('button', { name: /Account/ }));

        expect(screen.queryByText('Account content')).not.toBeVisible();
        expect(screen.getByText('General content')).toBeVisible();
    });

    it('supports disabled items', () => {
        render(
            <Accordion
                items={[
                    items[0],
                    { ...items[1], disabled: true },
                    items[2],
                ]}
            />
        );

        expect(screen.getByRole('button', { name: /Account/ })).toBeDisabled();
    });

    it('renders custom React content', async () => {
        const user = userEvent.setup();

        render(
            <Accordion
                items={[
                    {
                        id: 'custom',
                        title: <span>Custom title</span>,
                        content: <div>Custom panel content</div>,
                    },
                ]}
            />
        );

        await user.click(screen.getByRole('button', { name: /Custom title/ }));

        expect(screen.getByText('Custom panel content')).toBeVisible();
    });

    it('supports custom className', () => {
        const { container } = render(
            <Accordion items={items} className="custom-accordion" />
        );

        expect(container.querySelector('.custom-accordion')).toBeInTheDocument();
    });
});
