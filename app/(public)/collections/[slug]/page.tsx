// app/(public)/collections/[slug]/page.tsx
import React from 'react';
import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/public/ProductCard'; // Import the new Client Component

// Define the types for the fetched data to ensure type safety.
interface ProductDetails {
    product_id: string;
    product_name: string;
    price: number;
    main_image_url: string;
    product_slug: string;
    fit_name: string;
    category_slug: string;
}

interface VariantDetails {
    variant_id: string;
    product_id: string;
    size_id: number;
    size_name: string;
    color_id: number;
    color_name: string;
    stock: number;
}

interface ProductColorImage {
    product_id: string;
    color_id: number;
    image_url: string;
    is_thumbnail: boolean;
}

interface CleanedProduct {
    id: string;
    name: string;
    price: number;
    image: string;
    slug: string;
    variantId: string | null;
    fitName: string;
    color_count: number;
    variants: {
        id: string;
        size_id: number;
        size_name: string;
        color_id: number;
        color_name: string;
        image_url: string;
        stock: number;
    }[];
    all_product_images: ProductColorImage[];
}

export default async function CollectionProductsPage({ params }: { params: { slug: string } }) {
    let collectionName = '';
    try {
        collectionName = decodeURIComponent(params.slug)
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    } catch (e) {
        collectionName = 'Products';
    }

    const supabase = await createClient();

    const { data: products, error } = await supabase
        .from('products_with_details')
        .select('*')
        .eq('category_slug', params.slug)
        .order('product_name');

    if (error) {
        console.error('Error fetching products:', error);
        return <div>Error loading products. Please try again later.</div>;
    }

    const { data: variants, error: variantsError } = await supabase
        .from('product_variants_with_details')
        .select('*')
        .in('product_id', products.map(p => p.product_id));

    if (variantsError) {
        console.error('Error fetching variants:', variantsError);
        return <div>Error loading product variants. Please try again later.</div>;
    }

    const { data: allImages, error: imagesError } = await supabase
        .from('product_color_images')
        .select('*')
        .in('product_id', products.map(p => p.product_id));

    if (imagesError) {
        console.error('Error fetching images:', imagesError);
        return <div>Error loading product images. Please try again later.</div>;
    }

    const productData: CleanedProduct[] = products.map((product: ProductDetails) => {
        const productVariants = (variants as VariantDetails[]).filter(v => v.product_id === product.product_id);

        // --- NEW LOGIC ADDED HERE ---
        // Create a set of color IDs for variants that are in stock
        const availableColorIds = new Set(
            productVariants
                .filter(v => v.stock > 0)
                .map(v => v.color_id)
        );

        // Filter the images to only include those for available colors
        const availableProductImages = (allImages as ProductColorImage[])
            .filter(img => img.product_id === product.product_id && availableColorIds.has(img.color_id));
        // --- END OF NEW LOGIC ---

        const uniqueColors = new Set(productVariants.map(v => v.color_id));
        const firstVariantId = productVariants.length > 0 ? productVariants[0].variant_id : null;

        return {
            id: product.product_id,
            name: product.product_name,
            price: product.price,
            image: product.main_image_url,
            slug: product.product_slug,
            variantId: firstVariantId,
            fitName: product.fit_name,
            color_count: uniqueColors.size,
            variants: productVariants.map(v => {
                let variantImage = availableProductImages.find(img => img.color_id === v.color_id && img.is_thumbnail);
                if (!variantImage) {
                    variantImage = availableProductImages.find(img => img.color_id === v.color_id);
                }
                return {
                    id: v.variant_id,
                    size_id: v.size_id,
                    size_name: v.size_name,
                    color_id: v.color_id,
                    color_name: v.color_name,
                    image_url: variantImage?.image_url || 'https://placehold.co/60x60',
                    stock: v.stock,
                };
            }),
            // Pass the newly filtered image array to the QuickAdd component
            all_product_images: availableProductImages,
        };
    });

    return (
        <div className="flex flex-col md:flex-row min-h-screen pt-4 md:pt-8">
            <div className="w-1/5 ml-4 pxl-4 md:px-2 py-2 sticky top-0 self-start">
                <h2 className="text-2xl font-bold mb-4">Filters</h2>
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="font-semibold text-lg mb-2">Categories</h3>
                        <ul className="space-y-1 text-sm">
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Jackets</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Jeans</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">T-Shirts</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-gray-900">Dresses</a></li>
                        </ul>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="font-semibold text-lg mb-2">Price</h3>
                        <p className="text-sm text-gray-500">Coming soon...</p>
                    </div>
                </div>
            </div>

            <div className="w-4/5 px-2 pb-4 md:px-4 overflow-y-auto">
                <h1 className="text-2xl md:text-3xl font-bold mb-8 capitalize">{collectionName} Products</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6s">
                    {productData.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
}