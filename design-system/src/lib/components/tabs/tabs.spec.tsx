
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs } from './tabs';

describe('Tabs', () => {
    const items = [
        { id: 'overview', label: 'Overview', content: 'Overview content' },
        { id: 'settings', label: 'Settings', content: 'Settings content' },
        { id: 'billing', label: 'Billing', content: 'Billing content' },
    ];

    it('renders all tab labels', () => {
        render(<Tabs items={items} />);

        expect(screen.getByRole('tab', { name: 'Overview' })).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: 'Settings' })).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: 'Billing' })).toBeInTheDocument();
    });

    it('selects the first tab by default', () => {
        render(<Tabs items={items} />);

        expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
            'aria-selected',
            'true'
        );
        expect(screen.getByText('Overview content')).toBeInTheDocument();
    });

    it('supports defaultValue', () => {
        render(<Tabs items={items} defaultValue="settings" />);

        expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute(
            'aria-selected',
            'true'
        );
        expect(screen.getByText('Settings content')).toBeInTheDocument();
    });

    it('switches tabs when clicked', async () => {
        const user = userEvent.setup();

        render(<Tabs items={items} />);

        await user.click(screen.getByRole('tab', { name: 'Settings' }));

        expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute(
            'aria-selected',
            'true'
        );
        expect(screen.getByText('Settings content')).toBeInTheDocument();
    });

    it('calls onChange when selection changes', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Tabs items={items} onChange={onChange} />);

        await user.click(screen.getByRole('tab', { name: 'Billing' }));

        expect(onChange).toHaveBeenCalledWith('billing');
    });

    it('supports controlled selection', async () => {
        const user = userEvent.setup();

        render(<Tabs items={items} value="overview" />);

        await user.click(screen.getByRole('tab', { name: 'Settings' }));

        expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
            'aria-selected',
            'true'
        );
        expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute(
            'aria-selected',
            'false'
        );
    });

    it('supports disabled tabs', async () => {
        const user = userEvent.setup();

        render(
            <Tabs
                items={[
                    items[0],
                    { ...items[1], disabled: true },
                    items[2],
                ]}
            />
        );

        const settingsTab = screen.getByRole('tab', { name: 'Settings' });

        expect(settingsTab).toHaveAttribute('aria-disabled', 'true');

        await user.click(settingsTab);

        expect(settingsTab).toHaveAttribute('aria-selected', 'false');
    });

    it('supports vertical orientation', () => {
        render(<Tabs items={items} orientation="vertical" />);

        expect(screen.getByRole('tablist')).toHaveAttribute(
            'aria-orientation',
            'vertical'
        );
    });

    it('supports a custom accessible label', () => {
        render(<Tabs items={items} aria-label="Account sections" />);

        expect(
            screen.getByRole('tablist', { name: 'Account sections' })
        ).toBeInTheDocument();
    });

    it('renders custom React content in tab labels and panels', () => {
        render(
            <Tabs
                items={[
                    {
                        id: 'profile',
                        label: <span>My Profile</span>,
                        content: <div>Custom profile panel</div>,
                    },
                ]}
            />
        );

        expect(screen.getByRole('tab', { name: 'My Profile' })).toBeInTheDocument();
        expect(screen.getByText('Custom profile panel')).toBeInTheDocument();
    });

    it('supports custom className', () => {
        const { container } = render(
            <Tabs items={items} className="custom-tabs" />
        );

        expect(container.querySelector('.custom-tabs')).toBeInTheDocument();
    });
});
