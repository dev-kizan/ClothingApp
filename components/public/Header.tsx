"use client";

import React, { useState } from 'react';
import { useCartContext } from './CartContext';
import { useRouter } from 'next/navigation';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';

const Header = () => {
    // Destructure cartItems from the context
    const { toggleCart, cartItems } = useCartContext();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/collections" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    const handleNavigation = (href: string) => {
        router.push(href);
        setIsMenuOpen(false);
    };

    return (
        <header className="bg-white shadow-md font-inter">
            <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo and Mobile Menu Button */}
                <div className="flex items-center">
                    <button
                        className="lg:hidden text-gray-800 focus:outline-none mr-4"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {/* Hamburger icon */}
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path d="M4 6h16M4 12h16m-7 6h7"></path>
                        </svg>
                    </button>
                    <a href="/" className="flex items-center">
                        <span className="text-xl font-bold text-gray-800">StyleVault</span>
                    </a>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex flex-grow justify-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Icons - User and Cart */}
                <div className="flex items-center space-x-4">
                    <button className="text-gray-800">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </button>
                    <button onClick={toggleCart} className="relative text-gray-800">
                        <div className="p-1 m-0.5 rounded-full text-black transition-colors">
                            <ShoppingCartIcon className="w-6 h-6" />
                        </div>
                        {/* Conditional rendering for the item count badge */}
                        {cartItems.length >= 0 && (
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                                {cartItems.length}
                            </span>
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-y-0 left-0 w-64 bg-white z-50 transform lg:hidden transition-transform duration-300 ease-in-out shadow-lg
                ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="p-6">
                    <div className="flex justify-end">
                        <button
                            className="text-gray-800 focus:outline-none"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {/* Close icon */}
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    <div className="flex flex-col space-y-4 mt-6">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavigation(link.href)}
                                className="block text-lg text-gray-800 hover:text-gray-600 transition-colors duration-200 text-left"
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
