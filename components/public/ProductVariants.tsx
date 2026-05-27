// components/public/ProductVariants.tsx:
"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import ImageSlider from './ImageSlider';
import Accordion from './Accordion';
import { useCartContext } from './CartContext';

interface SwatchType {
    color_id: string;
    color_name: string;
    swatch_image_url: string;
}

// Define the cart item structure
interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    colorName: string;
    sizeName: string;
    quantity: number;
}

interface VariantImage {
    image_url: string;
}

interface ProductVariant {
    variant_id: string;
    stock: number;
    sizes: { size_id: string; size_name: string }[];
    colors: { color_id: string; color_name: string }[];
    product_variant_images: {
        images: VariantImage[];
    }[];
}

// Updated type for product images
interface ProductColorImage {
    product_id: number;
    color_id: string;
    image_url: string;
    is_thumbnail: boolean;
}

interface Product {
    product_name: string;
    price: number;
    description: string;
    Category: {
        category_name: string;
    };
    Fit: {
        fit_name: string;
    };
    product_variants: ProductVariant[];
    // New prop to hold all product images from the database
    all_product_images: ProductColorImage[];
    // Add the swatches property to the Product interface
    swatches: SwatchType[];
}

interface ProductVariantsProps {
    product: Product;
    initialVariantId: string;
}

const faqItems = [
    {
        title: "Product Details",
        content: `
        CLASSIC SEAMLESS TEE
        Designed & Developed for the everyday athlete, To win the sport of life.
        Lets Learn about the product you are about to Buy..
        We have developed the Relentless collection By Combining two Inner and Outer Yarns with Nylon and Polyester. 70% Nylon & 30% Spandex.
        For inner yarn, We have used Nylon. Nylon helps to absorb Sweat while maintaining a touch of coolness and makes you feel comfortable. 
        For the outer Yarn We have used Nylon Blended with Polyester to evaporate the Sweat and keep the Fabric Steady.
        `
    }
];

const ProductVariants: React.FC<ProductVariantsProps> = ({ product, initialVariantId }) => {
    const router = useRouter();
    const { addItemToCart } = useCartContext();

    // Find the initial variant based on the URL parameter
    const initialVariant = product.product_variants.find(variant => variant.variant_id === initialVariantId) || product.product_variants[0];

    const [selectedColorName, setSelectedColorName] = useState<string>(initialVariant?.colors[0]?.color_name || '');
    const [selectedSizeName, setSelectedSizeName] = useState<string>(initialVariant?.sizes[0]?.size_name || '');

    const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(initialVariant);

    useEffect(() => {
        const variantFromUrl = product.product_variants.find(v => v.variant_id === initialVariantId);
        if (variantFromUrl) {
            setSelectedVariant(variantFromUrl);
            setSelectedColorName(variantFromUrl.colors[0]?.color_name || '');
            setSelectedSizeName(variantFromUrl.sizes[0]?.size_name || '');
        }
    }, [initialVariantId, product.product_variants]);

    useEffect(() => {
        const newVariant = product.product_variants.find(
            v => v.colors[0]?.color_name === selectedColorName && v.sizes[0]?.size_name === selectedSizeName
        );
        if (newVariant) {
            setSelectedVariant(newVariant);
            router.replace(`?variant=${newVariant.variant_id}`, { scroll: false });
        }
    }, [selectedColorName, selectedSizeName, product.product_variants, router]);

    // Use a memoized list of images for the ImageSlider, filtered by the selected color's ID.
    const sliderImages = useMemo(() => {
        const selectedColorId = selectedVariant?.colors[0]?.color_id;

        if (!selectedColorId) {
            console.log("No color selected, returning empty array.");
            return [];
        }

        // Filter the all_product_images array directly using the selected color_id.
        // const imagesForColor = product.all_product_images.filter(img => img.color_id === selectedColorId);

        const imagesForColor = product.all_product_images.filter(img => {
            // You need to convert the color_id to a string for a proper comparison
            const colorIdMatch = img.color_id.toString() === selectedColorId;
            return colorIdMatch;
        });

        console.log("Filtered images:", imagesForColor);
        console.log("Selected color ID:", selectedColorId);

        // Remove duplicates if any, based on image_url
        const uniqueImageUrls = Array.from(new Set(imagesForColor.map(img => img.image_url)));

        // Format the result for the ImageSlider.
        return uniqueImageUrls.map(url => ({ image_url: url }));
    }, [selectedVariant, product.all_product_images]);

    const uniqueColors = useMemo(() => {
        const uniqueSwatches = new Map();
        product.swatches.forEach(swatch => {
            uniqueSwatches.set(swatch.color_id, swatch);
        });
        return Array.from(uniqueSwatches.values());
    }, [product.swatches]);

    const uniqueSizes = useMemo(() => {
        const sizes = new Map();
        product.product_variants.forEach(variant => {
            const size = variant.sizes[0];
            if (size && !sizes.has(size.size_id)) {
                sizes.set(size.size_id, {
                    size_id: size.size_id,
                    size_name: size.size_name,
                });
            }
        });
        return Array.from(sizes.values());
    }, [product.product_variants]);

    const handleColorSelect = (colorName: string) => {
        setSelectedColorName(colorName);
    };

    const handleSizeSelect = (sizeName: string) => {
        setSelectedSizeName(sizeName);
    };

    const handleAddToCart = () => {
        if (!selectedVariant) {
            console.error('Please select a valid variant.');
            return;
        }

        // Find the image for the selected color from the `all_product_images` array.
        // This uses the same logic as the ImageSlider to ensure consistency.
        const selectedColorId = selectedVariant.colors[0]?.color_id;
        const variantImage = product.all_product_images.find(img => img.color_id.toString() === selectedColorId);

        // Get the URL from the found image, or use a placeholder if not found.
        const image = variantImage?.image_url || 'https://placehold.co/60x60';

        const newItem: Omit<CartItem, 'quantity'> = {
            id: selectedVariant.variant_id,
            name: product.product_name,
            price: product.price,
            image: image, // Use the image from the `all_product_images` array
            colorName: selectedVariant.colors[0]?.color_name || '',
            sizeName: selectedVariant.sizes[0]?.size_name || '',
        };

        addItemToCart(newItem, 1);
    };

    const availableSizesForColor = useMemo(() => {
        if (!selectedVariant) return [];
        return product.product_variants
            .filter(v => v.colors[0]?.color_name === selectedColorName)
            .map(v => v.sizes[0]?.size_name);
    }, [selectedColorName, product.product_variants]);

    const formattedPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'LKR' }).format(product.price);

    return (
        <div className="flex flex-col lg:flex-row gap-6 p-4 m-4">
            {/* Product Image Gallery */}
            <div className="lg:w-2/4 p-4 sticky top-0 self-start ml-20 items-center">
                {sliderImages && sliderImages.length > 0 ? (
                    <ImageSlider images={sliderImages.map(img => ({ image_url: img.image_url, is_thumbnail: false }))} altText={product.product_name} />
                ) : (
                    <div className="w-full bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">No images available for this color.</p>
                    </div>
                )}
            </div>

            {/* Product Details */}
            <div className="lg:w-2/4 flex flex-col p-2 m-2 ml-20">
                <p className="text-sm text-black mb-2 mt-2">
                    Home / {product.Category?.category_name || 'N/A'} / {product.product_name}
                </p>
                <div>
                    <div className='flex items-baseline gap-2'>
                        <h1 className="text-2xl text-black font-bold mb-4">{product.product_name}</h1>
                        <p className="text-lg font-bold text-blue-600 ml-6 mb-4">{formattedPrice}</p>
                    </div>
                    <div className='w-fit'>
                        <p className="text-sm text-black p-1 border border-black mb-2">{product.Fit?.fit_name || 'N/A'}</p>
                    </div>
                    <p className="text-sm text-black mb-2">or with 3 installments of LKR 1,550.00</p>
                    <div className='flex gap-2 mb-4'>
                        <Image width={40} height={30} src="https://static.mintpay.lk/static/base/logo/mintpay-pill.png" alt="Mintpay" unoptimized />
                        <Image width={40} height={30} src="https://paykoko.com/img/logo1.7ff549c0.png" alt="Paykoko" unoptimized />
                    </div>
                </div>
                <div className="space-y-4 text-black mb-4">
                    {/* Selectable Colors with Images */}
                    {uniqueColors.length > 0 && (
                        <div>
                            <p>
                                <strong className="font-semibold">Available Color:</strong> {selectedColorName || 'N/A'}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {uniqueColors.map((color) => {
                                    return (
                                        <button
                                            key={color.color_id}
                                            onClick={() => handleColorSelect(color.color_name)}
                                            className={`p-0.5 border-2 transition-all duration-50 focus:outline-none ${selectedColorName === color.color_name ? 'border-blue-600' : 'border-transparent hover:border-gray-300'}`}
                                        >
                                            <Image
                                                src={color.swatch_image_url}
                                                alt={color.color_name}
                                                width={50}
                                                height={50}
                                                className="object-cover"
                                                unoptimized
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Selectable Sizes */}
                    {uniqueSizes.length > 0 && (
                        <div>
                            <p>
                                <strong className="font-semibold">Available Sizes:</strong> {selectedSizeName || 'N/A'}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {uniqueSizes.map((size) => {
                                    const isSizeAvailable = availableSizesForColor.includes(size.size_name);
                                    return (
                                        <button
                                            key={size.size_id}
                                            onClick={() => isSizeAvailable && handleSizeSelect(size.size_name)}
                                            disabled={!isSizeAvailable}
                                            className={`relative px-4 py-2 border-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500
                                                ${selectedSizeName === size.size_name ? 'bg-blue-600 text-white border-blue-600' : 'bg-transparent text-black border-gray-300 hover:bg-gray-200'}
                                                ${!isSizeAvailable ? 'btn-crossed bg-white-500 text-gray-500 font-bold rounded-xl opacity-50 cursor-not-allowed' : ''}
                                            `}
                                        >
                                            {size.size_name}
                                            {!isSizeAvailable && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-gray-500 rotate-45"></span>}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Add to Cart button */}
                <button
                    onClick={handleAddToCart}
                    className="w-full bg-blue-600 text-white py-3 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors duration-200 mt-6"
                >
                    Add to Cart
                </button>
                <div className='mt-8 bg-gray-200'>
                    <div className='bg-gray-200'>
                        <div className='flex items-center p-2 gap-2'>
                            <Image
                                src={'https://incarnage.com/cdn/shop/files/Icons-01_100x.png?v=1716805528'}
                                alt={'free shipping'}
                                width={40}
                                height={40}
                                className=""
                                unoptimized
                            />
                            <p className='ml-4'>
                                Free shipping on orders over $20
                            </p>
                        </div>
                    </div>
                    <div className='bg-gray-400 w-5/6 h-px m-auto flex items-center'></div>
                    <div className='bg-gray-200'>
                        <div className='flex items-center p-2 gap-2'>
                            <Image
                                src={'https://incarnage.com/cdn/shop/files/Icons-02_100x.png?v=1716805525'}
                                alt={'free shipping'}
                                width={40}
                                height={40}
                                className=""
                                unoptimized
                            />
                            <p className='ml-4'>
                                Free Exchange & Returns
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-8">
                    <Accordion items={faqItems} />
                </div>
            </div>
        </div>
    );
};

export default ProductVariants;