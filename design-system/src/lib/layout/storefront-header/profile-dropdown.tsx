
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import { useAuth } from '../../../hooks/use-auth';

export function ProfileDropdown() {
    const [isOpen, setIsOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const { user, logout } = useAuth();

    useEffect(() => {
        if (!isOpen) return;

        const handleOutsideClick = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    const handleLogout = () => {
        setIsOpen(false);
        logout();
    };

    return (
        <div ref={dropdownRef} className="relative">
            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-expanded={isOpen}
                aria-haspopup="menu"
                aria-controls="profile-menu"
                className="
                    flex items-center gap-2
                    rounded-full
                    border border-(--brand-border)
                    px-3 py-2
                    text-sm font-medium
                    text-(--brand-text)
                    transition-colors
                    hover:bg-(--brand-surface)
                "
            >
                <span
                    className="
                        flex h-8 w-8 items-center justify-center
                        rounded-full
                        bg-(--brand-primary)
                        font-bold text-white
                    "
                >
                    {user?.fullName?.charAt(0).toUpperCase() ?? 'U'}
                </span>

                <span className="max-w-28 truncate">
                    {user?.fullName ?? 'My Account'}
                </span>

                <span aria-hidden="true">
                    {isOpen ? '▲' : '▼'}
                </span>
            </button>

            {isOpen && (
                <div
                    id="profile-menu"
                    role="menu"
                    aria-label="Profile menu"
                    className="
                        absolute right-0 z-50 mt-2 w-60
                        overflow-hidden rounded-xl
                        border border-(--brand-border)
                        bg-(--brand-background)
                        shadow-lg
                    "
                >
                    <div className="border-b border-(--brand-border) px-4 py-3">
                        <p className="font-semibold text-(--brand-text)">
                            {user?.fullName}
                        </p>

                        <p className="truncate text-sm text-gray-500">
                            {user?.email}
                        </p>
                    </div>

                    <div className="p-2">
                        <Link
                            href="/account"
                            role="menuitem"
                            onClick={() => setIsOpen(false)}
                            className="
                                block rounded-lg px-3 py-2
                                text-sm
                                hover:bg-(--brand-surface)
                            "
                        >
                            My Account
                        </Link>

                        <Link
                            href="/rewards"
                            role="menuitem"
                            onClick={() => setIsOpen(false)}
                            className="
                                block rounded-lg px-3 py-2
                                text-sm
                                hover:bg-(--brand-surface)
                            "
                        >
                            My Rewards
                        </Link>

                        <button
                            type="button"
                            role="menuitem"
                            onClick={handleLogout}
                            className="
                                block w-full rounded-lg
                                px-3 py-2 text-left text-sm
                                text-red-600
                                hover:bg-red-50
                            "
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
