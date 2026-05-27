"use client"

import React from 'react';
import { CartProvider, useCartContext } from '@/components/public/CartContext';
import Header from '@/components/public/Header';
import Cart from '@/components/public/Cart';
import Footer from '@/components/public/Footer';

// The nested layout for all public pages.
export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <CartProvider>
            <PublicLayoutContent>
                {children}
            </PublicLayoutContent>
        </CartProvider>
    );
}

// A new component to use the context and separate concerns
function PublicLayoutContent({ children }: { children: React.ReactNode; }) {
    const { isCartOpen, closeCartOnEmpty } = useCartContext();

    return (
        <div className="flex flex-col min-h-screen font-inter bg-gray-100">
            <Header />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
            <Cart />

            {/*
                This is the new dimming overlay.
                It's only rendered when the cart is open.
                The onClick handler closes the cart only if it's empty.
            */}
            {isCartOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
                    onClick={closeCartOnEmpty}
                />
            )}
        </div>
    )
}