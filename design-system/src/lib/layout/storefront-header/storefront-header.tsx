'use client';

import { AuthNavigation } from './auth-navigation';

import { SharedHeader } from './shared-header';

export function StorefrontHeader() {
    return (
        <SharedHeader
            brand="streetlab"
            accountActions={<AuthNavigation />}
        />
    );
}