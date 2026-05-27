// components/public/ProductCard.tsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import QuickAdd from '@/components/public/quickAdd';
import { CleanedProduct, ProductColorImage } from '@/types/product';

interface ProductCardProps {
    product: CleanedProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const [currentImage, setCurrentImage] = useState(product.image);

    return (
        <div
            className="group relative bg-gray-100 rounded-xl shadow-md overflow-hidden transform transition-transform hover:scale-105"
        >
            <Link href={`/collections/${product.slug}/products/${product.slug}?variant=${product.variantId}`}>
                <Image
                    src={currentImage || "https://placehold.co/400x500/E5E7EB/4B5563?text=Image+Missing"}
                    alt={product.name}
                    width={400}
                    height={500}
                    className="w-full h-auto object-cover"
                    unoptimized
                />
                <div className="p-4">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-gray-800 font-bold mt-2">${product.price.toFixed(2)}</p>
                    <p className="text-sm text-gray-500 mt-1">{product.fitName}</p>
                    <p className="text-sm text-gray-500 mt-1">{product.color_count} Colors</p>
                </div>
            </Link>
            <QuickAdd
                product={product}
                allProductImages={product.all_product_images}
                onColorChange={setCurrentImage}
            />
        </div>
    );
};

export default ProductCard;