// app/(admin)/dashboard/products/[id]/page.tsx

import { notFound } from 'next/navigation';
import React from 'react';

// Dummy data for a single product.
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

export default function AdminEditProductPage({ params }: { params: { id: string } }) {
    const product = products.find(p => p.id === params.id);

    if (!product) {
        notFound();
    }

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Edit Product</h1>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
                        <input type="text" id="name" name="name" defaultValue={product.name} className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
                    </div>
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price</label>
                        <input type="number" id="price" name="price" defaultValue={product.price} className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
                    </div>
                    <div>
                        <label htmlFor="stock" className="block text-sm font-medium text-gray-700">Stock</label>
                        <input type="number" id="stock" name="stock" defaultValue={product.stock} className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea id="description" name="description" defaultValue={product.details.description} rows={4} className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"></textarea>
                    </div>
                    <div className="flex justify-end">
                        <button type="submit" className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600">
                            Update Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}