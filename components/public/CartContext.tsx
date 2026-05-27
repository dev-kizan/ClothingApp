"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define the cart item structure
export interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    colorName: string;
    sizeName: string;
    quantity: number;
}

// Define the context value type
interface CartContextType {
    isCartOpen: boolean;
    toggleCart: () => void;
    closeCart: () => void;
    closeCartOnEmpty: () => void;
    cartItems: CartItem[];
    addItemToCart: (item: Omit<CartItem, 'quantity'>, quantity: number) => void;
    removeItemFromCart: (itemId: string) => void;
    updateItemQuantity: (itemId: string, newQuantity: number) => void;
}

// Create the context with a default value
const CartContext = createContext<CartContextType | undefined>(undefined);

// Define the provider component
export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    // Toggles the cart's open/close state.
    const toggleCart = () => {
        setIsCartOpen(prev => !prev);
    };

    // Always closes the cart. This is used for the close button.
    const closeCart = () => {
        setIsCartOpen(false);
    };

    // Closes the cart only if it is empty. Used for outside clicks.
    const closeCartOnEmpty = () => {
        if (cartItems.length === 0) {
            setIsCartOpen(false);
        }
    };

    const addItemToCart = (item: Omit<CartItem, 'quantity'>, quantity: number) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(i => i.id === item.id);
            if (existingItem) {
                return prevItems.map(i =>
                    i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
                );
            } else {
                return [...prevItems, { ...item, quantity }];
            }
        });
        // Open the cart after an item is added
        setIsCartOpen(true);
    };

    const removeItemFromCart = (itemId: string) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const updateItemQuantity = (itemId: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            removeItemFromCart(itemId);
        } else {
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.id === itemId ? { ...item, quantity: newQuantity } : item
                )
            );
        }
    };

    const value = {
        isCartOpen,
        toggleCart,
        closeCart,
        closeCartOnEmpty,
        cartItems,
        addItemToCart,
        removeItemFromCart,
        updateItemQuantity,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Custom hook to use the cart context
export const useCartContext = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCartContext must be used within a CartProvider');
    }
    return context;
};
