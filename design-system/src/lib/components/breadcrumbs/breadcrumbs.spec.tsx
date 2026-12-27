
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Breadcrumbs } from './breadcrumbs';

describe('Breadcrumbs', () => {
    const items = [
        { id: 'home', label: 'Home', href: '/' },
        { id: 'products', label: 'Products', href: '/products' },
        { id: 'details', label: 'Product Details' },
    ];

    it('renders all breadcrumb items', () => {
        render(<Breadcrumbs items={items} />);

        expect(screen.getByText('Home')).toBeInTheDocument();
        expect(screen.getByText('Products')).toBeInTheDocument();
        expect(screen.getByText('Product Details')).toBeInTheDocument();
    });

    it('renders navigation links for non-current items', () => {
        render(<Breadcrumbs items={items} />);

        expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
        expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute(
            'href',
            '/products'
        );
    });

    it('marks the last item as the current page', () => {
        render(<Breadcrumbs items={items} />);

        expect(screen.getByText('Product Details')).toHaveAttribute(
            'aria-current',
            'page'
        );

        expect(screen.queryByRole('link', { name: 'Product Details' })).not.toBeInTheDocument();
    });

    it('renders the default separator', () => {
        render(<Breadcrumbs items={items} />);

        expect(screen.getAllByText('/')).toHaveLength(2);
    });

    it('supports a custom separator', () => {
        render(<Breadcrumbs items={items} separator=">" />);

        expect(screen.getAllByText('>')).toHaveLength(2);
    });

    it('supports custom React separators', () => {
        render(
            <Breadcrumbs
                items={items}
                separator={<span data-testid="custom-separator">→</span>}
            />
        );

        expect(screen.getAllByTestId('custom-separator')).toHaveLength(2);
    });

    it('supports a custom accessible label', () => {
        render(<Breadcrumbs items={items} aria-label="Product navigation" />);

        expect(
            screen.getByRole('list', { name: 'Product navigation' })
        ).toBeInTheDocument();
    });

    it('calls onAction when a breadcrumb link is pressed', async () => {
        const user = userEvent.setup();
        const onAction = vi.fn();

        render(
            <Breadcrumbs
                items={[
                    { id: 'home', label: 'Home', href: '/', onAction },
                    { id: 'current', label: 'Current' },
                ]}
            />
        );

        await user.click(screen.getByRole('link', { name: 'Home' }));

        expect(onAction).toHaveBeenCalledTimes(1);
    });

    it('supports custom React labels', () => {
        render(
            <Breadcrumbs
                items={[
                    { id: 'home', label: <span>My Home</span>, href: '/' },
                    { id: 'current', label: <strong>Current Page</strong> },
                ]}
            />
        );

        expect(screen.getByText('My Home')).toBeInTheDocument();
        expect(screen.getByText('Current Page')).toBeInTheDocument();
    });

    it('supports custom className', () => {
        const { container } = render(
            <Breadcrumbs items={items} className="custom-breadcrumbs" />
        );

        expect(container.querySelector('.custom-breadcrumbs')).toBeInTheDocument();
    });
});
