// app/(public)/collections/[slug]/products/[product_slug]/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Newsletter from '@/components/public/Newsletter';
import ProductVariants from '@/components/public/ProductVariants';
import { createClient } from '@/lib/supabase/client';
import Suggestion from '@/components/public/Suggestion';
import { ProductDetails } from '@/types/product';
import RecentlyViewed from '@/components/public/Recent';

export default function ProductPage({ params, searchParams }: { params: { slug: string; product_slug: string }; searchParams: { variant?: string }; }) {
    const [product, setProduct] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();
    const router = useRouter();

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                if (!params.product_slug) {
                    setLoading(false);
                    return;
                }

                // 1. Fetch product details
                const { data: products, error: productError } = await supabase
                    .from('products_with_details')
                    .select('*')
                    .eq('product_slug', params.product_slug)
                    .limit(1);

                if (productError) throw productError;
                const fetchedProduct = products?.[0];
                if (!fetchedProduct) {
                    setLoading(false);
                    return;
                }

                // 2. Fetch all variants for the product
                const { data: variants, error: variantsError } = await supabase
                    .from('product_variants_with_details')
                    .select('*')
                    .eq('product_id', fetchedProduct.product_id)
                    .order('variant_id', { ascending: true });

                if (variantsError) throw variantsError;

                // 3. Fetch all images for the product
                const { data: productImages, error: imagesError } = await supabase
                    .from('product_color_images')
                    .select('product_id, color_id, image_url, is_thumbnail')
                    .eq('product_id', fetchedProduct.product_id);

                if (imagesError) console.error("Error fetching product images:", imagesError);
                const allImages = productImages || [];

                // 4. Fetch color swatch images
                const { data: swatchesData, error: swatchesError } = await supabase
                    .from('product_color_swatches')
                    .select('color_id, color_name, swatch_image_url')
                    .eq('product_id', fetchedProduct.product_id);

                if (swatchesError) console.error("Error fetching color swatches:", swatchesError);

                // 5. Construct the final product object
                const finalProduct: any = {
                    ...fetchedProduct,
                    Category: { category_name: fetchedProduct.category_name },
                    Fit: { fit_name: fetchedProduct.fit_name },
                    product_variants: variants.map(variant => ({
                        variant_id: variant.variant_id.toString(),
                        stock: variant.stock,
                        sku: variant.sku,
                        sizes: [{ size_id: variant.size_id.toString(), size_name: variant.size_name }],
                        colors: [{ color_id: variant.color_id.toString(), color_name: variant.color_name }],
                        product_variant_images: [{
                            images: [{
                                image_url: variant.image_url,
                            }]
                        }]
                    })),
                    all_product_images: allImages,
                    swatches: swatchesData || [],
                };

                // 6. Update recently viewed products in local storage
                const viewedProducts = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
                const newViewedProducts = [fetchedProduct.product_id, ...viewedProducts.filter((id: number) => id !== fetchedProduct.product_id)];
                // Limit the list to a reasonable number, e.g., 20, to prevent it from growing indefinitely
                localStorage.setItem('recentlyViewed', JSON.stringify(newViewedProducts.slice(0, 20)));

                finalProduct.product_id = Number(finalProduct.product_id);
                finalProduct.category_id = Number(finalProduct.category_id);

                console.log("Fetched Product Data:", finalProduct);
                console.log("Category ID to be passed:", finalProduct.category_id);

                setProduct(finalProduct);

            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("An unknown error occurred.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
    }, [params.product_slug, supabase]);

    if (loading) {
        return <div className="text-center py-20">Loading...</div>;
    }

    if (error) {
        return <div className="text-center py-20 text-red-500">An error occurred: {error}</div>;
    }

    if (!product) {
        return <div className="text-center py-20">Product not found.</div>;
    }

    console.log('Product is valid, rendering page content');

    const initialVariantId = searchParams.variant || product.product_variants?.[0]?.variant_id || "";

    const numericCategoryId = Number(product.category_id);
    const isValidCategoryId = !isNaN(numericCategoryId);

    return (
        <div className='p-0.5'>
            <ProductVariants product={product} initialVariantId={initialVariantId} />

            {/* Pass the product data needed by Suggestion for fetching */}
            {isValidCategoryId && (
                <Suggestion currentProductId={product.product_id} categoryId={numericCategoryId} />
            )}

            <RecentlyViewed currentProductId={product.product_id} />

            <Newsletter />
        </div>
    );
}