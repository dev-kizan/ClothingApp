// app/(admin)/dashboard/products/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

// Dummy data for products.
const products = [
    {
        id: '1',
        name: 'Cozy Cat Bed',
        category: 'Mens-tee',
        sizes: 5,
        colors: 5,
        stock: 15,
        price: 78.00,
        details: {
            description: `dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
            colors: [
                { colorName: 'Black', hexCode: '#000000', thumbnail: 'https://placehold.co/52x52/000000/white' },
                { colorName: 'White', hexCode: '#FFFFFF', thumbnail: 'https://placehold.co/52x52/FFFFFF/black' },
                { colorName: 'Blue', hexCode: '#0000FF', thumbnail: 'https://placehold.co/52x52/0000FF/white' },
                { colorName: 'Red', hexCode: '#FF0000', thumbnail: 'https://placehold.co/52x52/FF0000/white' },
                { colorName: 'Green', hexCode: '#00FF00', thumbnail: 'https://placehold.co/52x52/00FF00/black' },
            ],
        },
    },
    {
        id: '2',
        name: 'Feather Wand Toy',
        category: 'Mens-tee',
        sizes: 5,
        colors: 5,
        stock: 15,
        price: 78.00,
        details: {
            description: `dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
            colors: [
                { colorName: 'Black', hexCode: '#000000', thumbnail: 'https://placehold.co/52x52/000000/white' },
                { colorName: 'White', hexCode: '#FFFFFF', thumbnail: 'https://placehold.co/52x52/FFFFFF/black' },
                { colorName: 'Blue', hexCode: '#0000FF', thumbnail: 'https://placehold.co/52x52/0000FF/white' },
                { colorName: 'Red', hexCode: '#FF0000', thumbnail: 'https://placehold.co/52x52/FF0000/white' },
                { colorName: 'Green', hexCode: '#00FF00', thumbnail: 'https://placehold.co/52x52/00FF00/black' },
            ],
        },
    },
    {
        id: '3',
        name: 'Gourmet Tuna Treats',
        category: 'Mens-tee',
        sizes: 5,
        colors: 5,
        stock: 15,
        price: 78.00,
        details: {
            description: `dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
            colors: [
                { colorName: 'Black', hexCode: '#000000', thumbnail: 'https://placehold.co/52x52/000000/white' },
                { colorName: 'White', hexCode: '#FFFFFF', thumbnail: 'https://placehold.co/52x52/FFFFFF/black' },
                { colorName: 'Blue', hexCode: '#0000FF', thumbnail: 'https://placehold.co/52x52/0000FF/white' },
                { colorName: 'Red', hexCode: '#FF0000', thumbnail: 'https://placehold.co/52x52/FF0000/white' },
                { colorName: 'Green', hexCode: '#00FF00', thumbnail: 'https://placehold.co/52x52/00FF00/black' },
            ],
        },
    },
];

export default function AdminProductsPage() {
    const [openProductId, setOpenProductId] = useState<string | null>(null);

    const toggleDetails = (productId: string) => {
        setOpenProductId(openProductId === productId ? null : productId);
    };

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Manage Products</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl text-black">Product List</h2>
                <Link
                    href="/dashboard/products/create"
                    className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                >
                    Add New Product
                </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <table className="min-w-full table-auto">
                    <thead>
                        <tr className="bg-gray-200 text-black uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">Product Name</th>
                            <th className="py-3 px-6 text-left">Category</th>
                            <th className="py-3 px-6 text-left">Sizes</th>
                            <th className="py-3 px-6 text-left">Colors</th>
                            <th className="py-3 px-6 text-left">Stock</th>
                            <th className="py-3 px-6 text-left">Price</th>
                            <th className="py-3 px-6 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-black text-sm font-light">
                        {products.map((product) => (
                            <React.Fragment key={product.id}>
                                <tr className="border-b border-gray-200 hover:bg-gray-100">
                                    <td
                                        className="py-3 px-6 text-left whitespace-nowrap cursor-pointer"
                                        onClick={() => toggleDetails(product.id)}
                                    >
                                        <div className="flex items-center">
                                            <span className="mr-2 h-5 w-5">
                                                {openProductId === product.id ? <ChevronUpIcon /> : <ChevronDownIcon />}
                                            </span>
                                            {product.name}
                                        </div>
                                    </td>
                                    <td className="py-3 px-6 text-left">{product.category}</td>
                                    <td className="py-3 px-6 text-left">{product.sizes}</td>
                                    <td className="py-3 px-6 text-left">{product.colors}</td>
                                    <td className="py-3 px-6 text-left">{product.stock}</td>
                                    <td className="py-3 px-6 text-left">${product.price.toFixed(2)}</td>
                                    <td className="py-3 px-6 text-center">
                                        <Link
                                            href={`/dashboard/products/${product.id}`}
                                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                                        >
                                            Edit
                                        </Link>
                                        <button className="text-red-600 hover:text-red-900">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                                {openProductId === product.id && (
                                    <tr>
                                        <td colSpan={6} className="p-4 bg-gray-50 border-t border-b border-gray-300">
                                            <div className="pl-8 flex space-x-4">
                                                <div className="w-full">
                                                    <h3 className="font-bold text-lg mb-2 text-black">Description</h3>
                                                    <p className="text-sm text-gray-700 leading-relaxed">
                                                        {product.details.description}
                                                    </p>
                                                </div>
                                                {/* <div className="w-1/2">
                                                    <h3 className="font-bold text-lg mb-2 text-black">Images</h3>
                                                    <table className="min-w-full">
                                                        <thead>
                                                            <tr className="bg-white text-gray-600 text-xs uppercase leading-normal border-b border-gray-300">
                                                                <th className="py-2 px-4 text-left">Color</th>
                                                                <th className="py-2 px-4 text-left">Hex Code</th>
                                                                <th className="py-2 px-4 text-left">Thumbnail</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="text-black text-sm">
                                                            {product.details.colors.map((color, index) => (
                                                                <tr key={index} className="bg-gray-100 border-b border-gray-300">
                                                                    <td className="py-2 px-4">{color.colorName}</td>
                                                                    <td className="py-2 px-4">{color.hexCode}</td>
                                                                    <td className="py-2 px-4">
                                                                        <div className="w-12 h-12 relative overflow-hidden rounded">
                                                                            <Image
                                                                                src={color.thumbnail}
                                                                                alt={color.colorName}
                                                                                layout="fill"
                                                                                objectFit="cover"
                                                                            />
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div> */}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}