'use client';

import Link from 'next/link';

import { useAuth } from '../../../hooks/use-auth';
import { ProfileDropdown } from './profile-dropdown';

export function AuthNavigation() {
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return <ProfileDropdown />;
    }

    return (
        <div className="flex items-center gap-3">
            <Link
                href="/signin"
                className="
                    inline-flex items-center justify-center gap-2 font-semibold 
                    border-none text-(--brand-text) rounded-(--brand-radius)
                    px-5 py-2.5 text-lg transition-colors
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    disabled:cursor-not-allowed disabled:opacity-50
                "
            >
                Sign In
            </Link>

            <Link
                href="/rewards"
                className="inline-flex items-center justify-center gap-2 font-semibold 
                    bg-(--brand-primary) text-(--brand-background) rounded-(--brand-radius)
                    px-5 py-2.5 text-base hover:bg-(--brand-primary-hover) transition-colors
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-primary)
                    disabled:cursor-not-allowed disabled:opacity-50
                "
            >
                Join Rewards
            </Link>
        </div>
    );
}