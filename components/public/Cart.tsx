"use client";

import React from 'react';
import Image from 'next/image';
import { ShoppingCartIcon, XMarkIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useCartContext } from './CartContext'; // Import the context hook

const Cart: React.FC = () => {
    // Get all necessary state and functions from the context.
    // NOTE: setIsCartOpen is no longer here. We use closeCart instead.
    const { isCartOpen, closeCart, cartItems, updateItemQuantity, removeItemFromCart } = useCartContext();

    // Calculate total price
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div
            className={`mt-2 mb-2 fixed inset-y-0 right-0 w-full md:w-2/6 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50
            ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
            <div className="flex flex-col h-full">
                {/* Cart Header */}
                <div className="flex items-center justify-between p-2 border-b border-gray-200">
                    <button onClick={closeCart} className="p-1 rounded-full border border-black hover:bg-gray-100">
                        <XMarkIcon className="w-4 h-4 text-gray-600" />
                    </button>
                    <h2 className="text-lg font-bold text-gray-800">My Cart</h2>
                    <div className="flex items-center">
                        <ShoppingCartIcon className="w-6 h-6 text-gray-600" />
                        <span className="ml-2 text-sm font-bold text-gray-800">
                            {cartItems.length}
                        </span>
                    </div>
                </div>

                {/* Cart Body */}
                <div className="flex-grow p-3 overflow-y-auto">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                            <p>YOUR CART IS CURRENTLY EMPTY.</p>
                            <button
                                onClick={closeCart}
                                className="mt-4 px-6 py-2 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors"
                            >
                                SHOP
                            </button>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="flex gap-4 mb-4 rounded-lg">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={120}
                                    height={120}
                                    className="rounded-lg object-cover"
                                    unoptimized
                                />

                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                                            <p className="text-sm font-medium text-gray-600 mb-2">Color: {item.colorName}</p>
                                            <p className="text-sm font-medium text-gray-600 mb-2">Size: {item.sizeName}</p>
                                            <p className="font-bold text-blue-600 mt-1">$ {item.price.toFixed(2)}</p>
                                        </div>
                                        <button
                                            onClick={() => removeItemFromCart(item.id)}
                                            className="p-1 text-black hover:text-red-500"
                                        >
                                            <XMarkIcon className="w-5 h-5 border border-black rounded-full" />
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-3 mt-4">
                                        <button
                                            onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                            className="p-1 rounded-full text-black hover:bg-gray-200"
                                        >
                                            <MinusIcon className="w-5 h-5 border border-black rounded-full" />
                                        </button>
                                        <span className="text-sm font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                            className="p-1 rounded-full text-black hover:bg-gray-200"
                                        >
                                            <PlusIcon className="w-5 h-5 border border-black rounded-full" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Cart Footer */}
                {cartItems.length > 0 && (
                    <div className="p-4 mb-10 border-t border-gray-200">
                        <div className="flex justify-between font-bold text-lg mb-4">
                            <span>TOTAL:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-full uppercase mb-2 hover:bg-blue-700 transition-colors">
                            CHECK OUT
                        </button>
                        <button
                            onClick={closeCart}
                            className="w-full text-blue-600 border border-blue-600 font-bold py-3 rounded-full uppercase hover:bg-blue-50 transition-colors"
                        >
                            CONTINUE SHOPPING
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;