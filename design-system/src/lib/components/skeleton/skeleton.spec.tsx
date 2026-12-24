
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './skeleton';

describe('Skeleton', () => {
    it('renders a text skeleton by default', () => {
        const { container } = render(<Skeleton />);

        const skeleton = container.firstElementChild;

        expect(skeleton).toHaveClass('rounded-md', 'animate-pulse');
        expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    });

    it('supports circular variant', () => {
        const { container } = render(<Skeleton variant="circular" />);

        expect(container.firstElementChild).toHaveClass('rounded-full');
    });

    it('supports rectangular variant', () => {
        const { container } = render(<Skeleton variant="rectangular" />);

        expect(container.firstElementChild).toHaveClass(
            'rounded-(--brand-radius)'
        );
    });

    it('uses pulse animation by default', () => {
        const { container } = render(<Skeleton />);

        expect(container.firstElementChild).toHaveClass('animate-pulse');
    });

    it('supports no animation', () => {
        const { container } = render(<Skeleton animation="none" />);

        expect(container.firstElementChild).not.toHaveClass('animate-pulse');
    });

    it('supports numeric width and height', () => {
        const { container } = render(
            <Skeleton width={120} height={40} />
        );

        expect(container.firstElementChild).toHaveStyle({
            width: '120px',
            height: '40px',
        });
    });

    it('supports string width and height', () => {
        const { container } = render(
            <Skeleton width="100%" height="2rem" />
        );

        expect(container.firstElementChild).toHaveStyle({
            width: '100%',
            height: '2rem',
        });
    });

    it('uses 1em height for text variant by default', () => {
        const { container } = render(<Skeleton variant="text" />);

        expect(container.firstElementChild).toHaveStyle({
            height: '1em',
        });
    });

    it('does not set a default height for non-text variants', () => {
        const { container } = render(<Skeleton variant="circular" />);

        expect(container.firstElementChild).not.toHaveStyle({
            height: '1em',
        });
    });

    it('supports custom className', () => {
        const { container } = render(
            <Skeleton className="custom-skeleton" />
        );

        expect(container.firstElementChild).toHaveClass('custom-skeleton');
    });

    it('supports custom inline styles', () => {
        const { container } = render(
            <Skeleton style={{ marginTop: '12px' }} />
        );

        expect(container.firstElementChild).toHaveStyle({
            marginTop: '12px',
        });
    });

    it('forwards additional HTML attributes', () => {
        const { getByTestId } = render(
            <Skeleton data-testid="loading-placeholder" />
        );

        expect(getByTestId('loading-placeholder')).toBeInTheDocument();
    });
});
