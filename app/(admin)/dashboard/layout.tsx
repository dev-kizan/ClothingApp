// app/(admin)/dashboard/layout.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Toaster } from 'sonner';
import { ToastHandler } from '@/components/ToastHandler';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [isMetadataOpen, setIsMetadataOpen] = useState(false);

    useEffect(() => {
        // Open the metadata submenu if the current path is within it
        if (pathname.startsWith('/dashboard/metadata')) {
            setIsMetadataOpen(true);
        }
    }, [pathname]);

    const toggleMetadata = () => {
        setIsMetadataOpen(!isMetadataOpen);
    };

    const isActive = (path: string) => {
        // Check if the current path matches or starts with the link's path
        return pathname === path || (path !== '/dashboard' && pathname.startsWith(path));
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar for Admin Navigation */}
            <aside className="w-64 bg-gray-800 text-white p-4">
                <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
                <nav>
                    <ul>
                        <li className="mb-2">
                            <Link href="/dashboard" className={`relative block p-2 rounded hover:bg-gray-700 ${isActive('/dashboard') ? 'bg-gray-700 font-semibold' : ''}`}>
                                Dashboard
                                {isActive('/dashboard') && <span className="absolute right-0 top-0 h-full w-1 bg-white" />}
                            </Link>
                        </li>
                        <li className="mb-2">
                            <Link href="/dashboard/products" className={`relative block p-2 rounded hover:bg-gray-700 ${isActive('/dashboard/products') ? 'bg-gray-700 font-semibold' : ''}`}>
                                Products
                                {isActive('/dashboard/products') && <span className="absolute right-0 top-0 h-full w-1 bg-white" />}
                            </Link>
                        </li>
                        <li className="mb-2">
                            <Link href="/dashboard/products/create" className={`relative block p-2 rounded hover:bg-gray-700 ${isActive('/dashboard/products/create') ? 'bg-gray-700 font-semibold' : ''}`}>
                                New Product
                                {isActive('/dashboard/products/create') && <span className="absolute right-0 top-0 h-full w-1 bg-white" />}
                            </Link>
                        </li>
                        <li className="mb-2">
                            <div
                                onClick={toggleMetadata}
                                className="relative cursor-pointer block p-2 rounded hover:bg-gray-700"
                            >
                                Metadata Forms
                                <span className="ml-2">{isMetadataOpen ? '▲' : '▼'}</span>
                            </div>
                            {isMetadataOpen && (
                                <ul className="pl-4 mt-2">
                                    <li className="mb-2">
                                        <Link href="/dashboard/metadata/categories" className={`relative block p-2 rounded hover:bg-gray-700 ${isActive('/dashboard/metadata/categories') ? 'bg-gray-700 font-semibold' : ''}`}>
                                            Categories
                                            {isActive('/dashboard/metadata/categories') && <span className="absolute right-0 top-0 h-full w-1 bg-white" />}
                                        </Link>
                                    </li>
                                    <li className="mb-2">
                                        <Link href="/dashboard/metadata/colors" className={`relative block p-2 rounded hover:bg-gray-700 ${isActive('/dashboard/metadata/colors') ? 'bg-gray-700 font-semibold' : ''}`}>
                                            Colors
                                            {isActive('/dashboard/metadata/colors') && <span className="absolute right-0 top-0 h-full w-1 bg-white" />}
                                        </Link>
                                    </li>
                                    <li className="mb-2">
                                        <Link href="/dashboard/metadata/fits" className={`relative block p-2 rounded hover:bg-gray-700 ${isActive('/dashboard/metadata/fits') ? 'bg-gray-700 font-semibold' : ''}`}>
                                            Fits
                                            {isActive('/dashboard/metadata/fits') && <span className="absolute right-0 top-0 h-full w-1 bg-white" />}
                                        </Link>
                                    </li>
                                    <li className="mb-2">
                                        <Link href="/dashboard/metadata/sizes" className={`relative block p-2 rounded hover:bg-gray-700 ${isActive('/dashboard/metadata/sizes') ? 'bg-gray-700 font-semibold' : ''}`}>
                                            Sizes
                                            {isActive('/dashboard/metadata/sizes') && <span className="absolute right-0 top-0 h-full w-1 bg-white" />}
                                        </Link>
                                    </li>
                                </ul>
                            )}
                        </li>
                    </ul>
                </nav>
            </aside>


            <Toaster position="top-right" richColors />
            <ToastHandler />

            {/* Main Content Area */}
            <main className="flex-1 p-4">
                {children}
            </main>
        </div>
    );
}