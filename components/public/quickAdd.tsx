// components/public/quickAdd.tsx
"use client";

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { useCartContext } from './CartContext';

interface Variant {
    id: string;
    size_id: number;
    size_name: string;
    color_id: number;
    color_name: string;
    image_url: string;
    stock: number;
}

interface QuickAddProduct {
    id: string;
    name: string;
    price: number;
    slug: string;
    fitName: string;
    variants: Variant[];
    image: string;
}

interface ProductColorImage {
    product_id: string;
    color_id: number;
    image_url: string;
    is_thumbnail: boolean;
}

interface QuickAddProps {
    product: QuickAddProduct;
    allProductImages: ProductColorImage[];
    onColorChange: (imageUrl: string) => void;
}

const QuickAdd: React.FC<QuickAddProps> = ({ product, allProductImages, onColorChange }) => {
    if (!product || !product.variants || !Array.isArray(product.variants)) {
        console.error("QuickAdd component received invalid product data:", product);
        return null;
    }

    const { addItemToCart } = useCartContext();

    const availableVariants = product.variants.filter(variant => variant.stock > 0);

    // Correct approach: First, get a unique set of available colors from the filtered variants.
    const uniqueAvailableColors = useMemo(() => {
        const colors = new Map<number, { id: number, name: string }>();
        availableVariants.forEach(v => {
            if (!colors.has(v.color_id)) {
                colors.set(v.color_id, { id: v.color_id, name: v.color_name });
            }
        });
        return Array.from(colors.values());
    }, [availableVariants]);

    // Then, create the final list of swatches by finding their images.
    const colors = useMemo(() => {
        return uniqueAvailableColors.map(color => {
            let thumbnailImage = allProductImages.find(img => img.color_id === color.id && img.is_thumbnail);
            if (!thumbnailImage) {
                thumbnailImage = allProductImages.find(img => img.color_id === color.id);
            }
            return {
                color_id: color.id,
                color_name: color.name,
                image_url: thumbnailImage?.image_url || "https://placehold.co/48x60/E5E7EB/4B5563?text=N/A",
                variant_id: availableVariants.find(v => v.color_id === color.id)?.id || '', // Find a variant ID for the first size
            };
        });
    }, [uniqueAvailableColors, allProductImages, availableVariants]);

    const [selectedColorId, setSelectedColorId] = useState<number | null>(colors.length > 0 ? colors[0].color_id : null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);

    const availableSizes = useMemo(() => {
        return product.variants
            .filter(v => v.color_id === selectedColorId && v.stock > 0)
            .map(v => v.size_name);
    }, [selectedColorId, product.variants]);

    useEffect(() => {
        if (availableSizes.length > 0) {
            setSelectedSize(availableSizes[0]);
        } else {
            setSelectedSize(null);
        }
    }, [availableSizes]);

    const handleColorSelection = (colorId: number) => {
        setSelectedColorId(colorId);
        const selectedImage = allProductImages.find(img => img.color_id === colorId && img.is_thumbnail);
        const imageUrl = selectedImage?.image_url || product.image;
        onColorChange(imageUrl);
    };

    const handleQuickAdd = () => {
        const variantToAdd = product.variants.find(
            v => v.color_id === selectedColorId && v.size_name === selectedSize
        );
        if (variantToAdd) {
            let cartImage = allProductImages.find(img => img.color_id === variantToAdd.color_id && img.is_thumbnail);
            if (!cartImage) {
                cartImage = allProductImages.find(img => img.color_id === variantToAdd.color_id);
            }
            const imageUrl = cartImage?.image_url || 'https://placehold.co/60x60';

            const newItem = {
                id: variantToAdd.id,
                name: product.name,
                price: product.price,
                image: imageUrl,
                colorName: variantToAdd.color_name,
                sizeName: variantToAdd.size_name,
            };

            addItemToCart(newItem, 1);
        } else {
            console.warn("Selected variant not found.");
        }
    };

    const containerRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const handleScroll = () => {
        if (containerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
        }
    };

    useEffect(() => {
        const container = containerRef.current;
        if (container) {
            container.addEventListener('scroll', handleScroll);
            handleScroll();
            return () => {
                container.removeEventListener('scroll', handleScroll);
            };
        }
    }, [colors]);

    const scrollThumbnails = (direction: 'left' | 'right') => {
        if (containerRef.current) {
            const scrollAmount = 60;
            containerRef.current.scrollLeft += direction === 'right' ? scrollAmount : -scrollAmount;
        }
    };

    return (
        <div className="absolute inset-x-2 bottom-0 transform -translate-y-5 group-hover:-translate-y-5 transition-transform duration-300 ease-in-out bg-white bg-opacity-95 p-2 rounded-2xl backdrop-blur-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-800">Quick Add</h3>
                <button
                    onClick={handleQuickAdd}
                    className="p-1 rounded-full text-white bg-black transition-colors"
                >
                    <ShoppingCartIcon className="w-4 h-4 text-white" />
                </button>
            </div>
            <div className='bg-gray-400 w-5/6 h-px m-auto flex items-center mb-2'></div>

            <div className="relative mb-4 flex h-20 justify-center md:px-2">
                {canScrollLeft && (
                    <div className="absolute inset-y-0 left-0 flex items-center z-10">
                        <button onClick={() => scrollThumbnails('left')} className="p-1 rounded-full bg-gray-100 bg-opacity-70 hover:bg-opacity-100">
                            <ChevronLeftIcon className="w-4 h-4 text-gray-800" />
                        </button>
                    </div>
                )}

                <div ref={containerRef} className="flex overflow-x-auto scroll-snap-type-x-mandatory gap-3 p-1 m-1 hide-scrollbar">
                    {colors.map((color) => (
                        <button
                            key={color.variant_id}
                            onClick={() => handleColorSelection(color.color_id)}
                            className={`min-w-[52px] h-16 rounded-md border-1 transition-all duration-200 focus:outline-none ${selectedColorId === color.color_id ? 'ring-2 ring-blue-500' : 'border-transparent'}`}
                            aria-label={`Select color ${color.color_name}`}
                        >
                            <Image
                                src={color.image_url}
                                alt={color.color_name}
                                width={52}
                                height={52}
                                className="object-cover rounded-md"
                                unoptimized
                            />
                        </button>
                    ))}
                </div>

                {canScrollRight && (
                    <div className="absolute inset-y-0 right-0 flex items-center z-10">
                        <button onClick={() => scrollThumbnails('right')} className="p-1 rounded-full bg-gray-100 bg-opacity-70 hover:bg-opacity-100">
                            <ChevronRightIcon className="w-4 h-4 text-gray-800" />
                        </button>
                    </div>
                )}
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
                {availableSizes.map((size) => (
                    <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${selectedSize === size
                            ? 'bg-blue-600 text-white shadow-lg'
                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                            }`}
                    >
                        {size}
                    </button>
                ))}
            </div>

            <style jsx>{`
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default QuickAdd;