'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { loadCart, saveCart } from '../reducer/cart/cart-persistence';
import { AppStore, makeStore } from './store';
import { restoreCart } from '../reducer/cart/cart-slice';

interface ProvidersProps {
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    const [store] = useState<AppStore>(() => makeStore());

    useEffect(() => {
        const savedCart = loadCart();

        if (savedCart) {
            store.dispatch(restoreCart(savedCart));
        }

        const unsubscribe = store.subscribe(() => {
            const { cart } = store.getState();

            saveCart(cart);
        });

        return unsubscribe;
    }, [store]);

    return (
        <Provider store={store}>
            {children}
        </Provider>
    );
}