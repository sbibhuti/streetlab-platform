
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Drawer } from './drawer';

describe('Drawer', () => {
    it('renders its trigger', () => {
        render(<Drawer trigger="Open drawer">Drawer content</Drawer>);

        expect(screen.getByRole('button', { name: 'Open drawer' })).toBeInTheDocument();
    });

    it('opens when the trigger is clicked', async () => {
        const user = userEvent.setup();

        render(<Drawer trigger="Open drawer">Drawer content</Drawer>);

        await user.click(screen.getByRole('button', { name: 'Open drawer' }));

        expect(screen.getByText('Drawer content')).toBeInTheDocument();
    });

    it('renders its title and description', async () => {
        const user = userEvent.setup();

        render(
            <Drawer trigger="Open drawer" title="Settings" description="Manage preferences">
                Drawer content
            </Drawer>
        );

        await user.click(screen.getByRole('button', { name: 'Open drawer' }));

        expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
        expect(screen.getByText('Manage preferences')).toBeInTheDocument();
    });

    it('renders footer content', async () => {
        const user = userEvent.setup();

        render(
            <Drawer trigger="Open drawer" footer={<button>Save</button>}>
                Drawer content
            </Drawer>
        );

        await user.click(screen.getByRole('button', { name: 'Open drawer' }));

        expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    });

    it('supports controlled open state', () => {
        render(<Drawer isOpen title="Controlled drawer">Drawer content</Drawer>);

        expect(screen.getByText('Drawer content')).toBeInTheDocument();
    });

    it('does not render when controlled closed', () => {
        render(<Drawer isOpen={false}>Drawer content</Drawer>);

        expect(screen.queryByText('Drawer content')).not.toBeInTheDocument();
    });

    it('supports defaultOpen', () => {
        render(<Drawer defaultOpen title="Default drawer">Drawer content</Drawer>);

        expect(screen.getByText('Drawer content')).toBeInTheDocument();
    });

    it('calls onOpenChange when opened', async () => {
        const user = userEvent.setup();
        const onOpenChange = vi.fn();

        render(
            <Drawer trigger="Open drawer" onOpenChange={onOpenChange}>
                Drawer content
            </Drawer>
        );

        await user.click(screen.getByRole('button', { name: 'Open drawer' }));

        expect(onOpenChange).toHaveBeenCalledWith(true);
    });

    it('closes when the close button is clicked', async () => {
        const user = userEvent.setup();

        render(
            <Drawer trigger="Open drawer" title="Settings">
                Drawer content
            </Drawer>
        );

        await user.click(screen.getByRole('button', { name: 'Open drawer' }));
        await user.click(screen.getByRole('button', { name: 'Close drawer' }));

        expect(screen.queryByText('Drawer content')).not.toBeInTheDocument();
    });

    it('closes when Escape is pressed', async () => {
        const user = userEvent.setup();

        render(<Drawer trigger="Open drawer">Drawer content</Drawer>);

        await user.click(screen.getByRole('button', { name: 'Open drawer' }));
        await user.keyboard('{Escape}');

        expect(screen.queryByText('Drawer content')).not.toBeInTheDocument();
    });

    it('supports hiding the close button', async () => {
        const user = userEvent.setup();

        render(
            <Drawer trigger="Open drawer" closeButton={false}>
                Drawer content
            </Drawer>
        );

        await user.click(screen.getByRole('button', { name: 'Open drawer' }));

        expect(screen.queryByRole('button', { name: 'Close drawer' })).not.toBeInTheDocument();
    });

    it('supports left placement', () => {
        render(
            <Drawer isOpen placement="left" title="Left drawer">
                Drawer content
            </Drawer>
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('supports right placement by default', () => {
        render(
            <Drawer isOpen title="Right drawer">
                Drawer content
            </Drawer>
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
});
