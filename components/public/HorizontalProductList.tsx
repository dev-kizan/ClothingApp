// components/public/HorizontalProductList.tsx
// "use client";

// import React, { useState, useRef, useEffect } from 'react';
// import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
// import { createClient } from '@/lib/supabase/client';
// import ProductCard from './ProductCard';
// import { CleanedProduct } from '@/types/product';

// interface HorizontalProductListProps {
//     title: string;
//     currentProductId?: number;
//     categoryId?: number;
//     productIds?: number[];
// }

// export default function HorizontalProductList({ title, currentProductId, categoryId, productIds }: HorizontalProductListProps) {
//     const scrollContainerRef = useRef<HTMLDivElement>(null);
//     const [products, setProducts] = useState<CleanedProduct[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);
//     const [showLeftArrow, setShowLeftArrow] = useState(false);
//     const [showRightArrow, setShowRightArrow] = useState(true);

//     const supabase = createClient();

//     useEffect(() => {
//         const fetchProducts = async () => {
//             if (!categoryId && (!productIds || productIds.length === 0)) {
//                 setLoading(false);
//                 return;
//             }

//             setLoading(true);
//             try {
//                 let query = supabase.from('products_with_details')
//                     .select('product_id, product_name, price, main_image_url, product_slug, category_id, fit_name');

//                 if (categoryId) {
//                     // Removed the .neq() clause to allow the current product in the suggestions list
//                     query = query.eq('category_id', categoryId).limit(6);
//                 } else if (productIds && productIds.length > 0) {
//                     query = query.in('product_id', productIds);
//                 } else {
//                     setProducts([]);
//                     setLoading(false);
//                     return;
//                 }

//                 const { data: productsData, error: productsError } = await query;

//                 if (productsError) throw productsError;

//                 if (!productsData || productsData.length === 0) {
//                     setProducts([]);
//                     setLoading(false);
//                     return;
//                 }

//                 const productIdsToFetch = productsData.map(p => p.product_id);
//                 const { data: variantsData, error: variantsError } = await supabase
//                     .from('product_variants_with_details')
//                     .select('*')
//                     .in('product_id', productIdsToFetch);

//                 if (variantsError) throw variantsError;

//                 const { data: imagesData, error: imagesError } = await supabase
//                     .from('product_color_images')
//                     .select('*')
//                     .in('product_id', productIdsToFetch);

//                 if (imagesError) throw imagesError;

//                 const cleanedProducts = productsData.map((p: any) => {
//                     const productVariants = (variantsData || []).filter(v => v.product_id === p.product_id);
//                     const allProductImages = (imagesData || []).filter(i => i.product_id === p.product_id);
//                     const uniqueColors = new Set(productVariants.map(v => v.color_id));

//                     const cleanedProduct: CleanedProduct = {
//                         id: p.product_id,
//                         name: p.product_name,
//                         price: p.price,
//                         image: p.main_image_url,
//                         slug: p.product_slug,
//                         variantId: productVariants?.[0]?.variant_id || null,
//                         fitName: p.fit_name,
//                         color_count: uniqueColors.size,
//                         variants: productVariants.map((v: any) => ({
//                             id: v.variant_id,
//                             size_id: v.size_id,
//                             size_name: v.size_name,
//                             color_id: v.color_id,
//                             color_name: v.color_name,
//                             image_url: allProductImages.find(img => img.color_id === v.color_id)?.image_url || p.main_image_url,
//                             stock: v.stock,
//                         })),
//                         all_product_images: allProductImages,
//                     };
//                     return cleanedProduct;
//                 });

//                 if (productIds && productIds.length > 0) {
//                     const reorderedProducts = productIds
//                         .map(id => cleanedProducts.find(p => Number(p.id) === id))
//                         .filter(Boolean) as CleanedProduct[];
//                     setProducts(reorderedProducts.slice(0, 6));
//                 } else {
//                     setProducts(cleanedProducts);
//                 }

//             } catch (err: any) {
//                 console.error("Error fetching products:", err);
//                 setError(err.message || "An unknown error occurred.");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchProducts();
//     }, [currentProductId, categoryId, productIds, supabase]);

//     const handleScroll = () => {
//         if (scrollContainerRef.current) {
//             const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
//             setShowLeftArrow(scrollLeft > 0);
//             setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1);
//         }
//     };

//     const scrollLeft = () => {
//         if (scrollContainerRef.current) {
//             scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
//         }
//     };

//     const scrollRight = () => {
//         if (scrollContainerRef.current) {
//             scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
//         }
//     };

//     useEffect(() => {
//         handleScroll();
//     }, [products]);

//     if (loading) {
//         return <div className="text-center py-20">Loading...</div>;
//     }

//     if (error) {
//         return <div className="text-center py-20 text-red-500">Error: {error}</div>;
//     }

//     if (!products.length && !loading) {
//         return null;
//     }

//     const isScrollable = products.length > 3;

//     return (
//         <div className="mt-16 px-2">
//             <h1 className="text-xl md:text-2xl font-bold ml-4 mb-6">{title}</h1>
//             <div className="relative">
//                 {isScrollable && showLeftArrow && (
//                     <button onClick={scrollLeft} className="absolute left-0 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg z-10 transition-opacity duration-300 hover:opacity-100 opacity-70">
//                         <ChevronLeftIcon className="w-6 h-6 text-gray-800" />
//                     </button>
//                 )}
//                 {isScrollable && showRightArrow && (
//                     <button onClick={scrollRight} className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg z-10 transition-opacity duration-300 hover:opacity-100 opacity-70">
//                         <ChevronRightIcon className="w-6 h-6 text-gray-800" />
//                     </button>
//                 )}
//                 <div ref={scrollContainerRef} className="flex overflow-x-scroll no-scrollbar space-x-4 p-2 md:p-4 snap-x snap-mandatory" onScroll={handleScroll}>
//                     {products.map(product => (
//                         <div key={product.id} className="flex-none w-72 snap-center">
//                             <ProductCard product={product} />
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// }









"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { createClient } from '@/lib/supabase/client';
import ProductCard from './ProductCard';
import { CleanedProduct } from '@/types/product';

interface HorizontalProductListProps {
    title: string;
    currentProductId?: number;
    categoryId?: number;
    productIds?: number[];
}

export default function HorizontalProductList({ title, currentProductId, categoryId, productIds }: HorizontalProductListProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [products, setProducts] = useState<CleanedProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const supabase = createClient();

    useEffect(() => {
        const fetchProducts = async () => {
            if (!categoryId && (!productIds || productIds.length === 0)) {
                setLoading(false);
                return;
            }

            setLoading(true);
            try {
                let query = supabase.from('products_with_details')
                    .select('product_id, product_name, price, main_image_url, product_slug, category_id, fit_name');

                if (categoryId) {
                    query = query.eq('category_id', categoryId).limit(6);
                } else if (productIds && productIds.length > 0) {
                    query = query.in('product_id', productIds);
                } else {
                    setProducts([]);
                    setLoading(false);
                    return;
                }

                const { data: productsData, error: productsError } = await query;

                if (productsError) throw productsError;

                if (!productsData || productsData.length === 0) {
                    setProducts([]);
                    setLoading(false);
                    return;
                }

                const productIdsToFetch = productsData.map(p => p.product_id);
                const { data: variantsData, error: variantsError } = await supabase
                    .from('product_variants_with_details')
                    .select('*')
                    .in('product_id', productIdsToFetch);

                if (variantsError) throw variantsError;

                const { data: imagesData, error: imagesError } = await supabase
                    .from('product_color_images')
                    .select('*')
                    .in('product_id', productIdsToFetch);

                if (imagesError) throw imagesError;

                const cleanedProducts = productsData.map((p: any) => {
                    const productVariants = (variantsData || []).filter(v => v.product_id === p.product_id);
                    const allProductImages = (imagesData || []).filter(i => i.product_id === p.product_id);
                    const uniqueColors = new Set(productVariants.map(v => v.color_id));

                    const cleanedProduct: CleanedProduct = {
                        id: p.product_id,
                        name: p.product_name,
                        price: p.price,
                        image: p.main_image_url,
                        slug: p.product_slug,
                        variantId: productVariants?.[0]?.variant_id || null,
                        fitName: p.fit_name,
                        color_count: uniqueColors.size,
                        variants: productVariants.map((v: any) => ({
                            id: v.variant_id,
                            size_id: v.size_id,
                            size_name: v.size_name,
                            color_id: v.color_id,
                            color_name: v.color_name,
                            image_url: allProductImages.find(img => img.color_id === v.color_id)?.image_url || p.main_image_url,
                            stock: v.stock,
                        })),
                        all_product_images: allProductImages,
                    };
                    return cleanedProduct;
                });

                if (productIds && productIds.length > 0) {
                    const reorderedProducts = productIds
                        .map(id => cleanedProducts.find(p => Number(p.id) === id))
                        .filter(Boolean) as CleanedProduct[];
                    setProducts(reorderedProducts.slice(0, 6));
                } else {
                    setProducts(cleanedProducts);
                }

            } catch (err: any) {
                console.error("Error fetching products:", err);
                setError(err.message || "An unknown error occurred.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [currentProductId, categoryId, productIds, supabase]);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1);
        }
    };

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        handleScroll();
    }, [products]);

    if (loading) {
        return <div className="text-center py-20">Loading...</div>;
    }

    if (error) {
        return <div className="text-center py-20 text-red-500">Error: {error}</div>;
    }

    if (!products.length && !loading) {
        return null;
    }

    // Check if the list should be scrollable (more than 3 products)
    const isScrollable = products.length > 3;
    const isRecent = !!productIds; // Check if this is the Recently Viewed list

    return (
        <div className="mt-16 px-2">
            <h1 className="text-xl md:text-2xl font-bold ml-4 mb-6">{title}</h1>
            <div className="relative">
                {isScrollable && showLeftArrow && (
                    <button onClick={scrollLeft} className="absolute left-0 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg z-10 transition-opacity duration-300 hover:opacity-100 opacity-70">
                        <ChevronLeftIcon className="w-6 h-6 text-gray-800" />
                    </button>
                )}
                {isScrollable && showRightArrow && (
                    <button onClick={scrollRight} className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg z-10 transition-opacity duration-300 hover:opacity-100 opacity-70">
                        <ChevronRightIcon className="w-6 h-6 text-gray-800" />
                    </button>
                )}
                <div ref={scrollContainerRef}
                    className={`flex space-x-4 p-2 md:p-4 snap-x snap-mandatory ${isScrollable ? 'overflow-x-scroll no-scrollbar' : 'justify-center overflow-x-hidden'}`}
                    onScroll={handleScroll}>
                    {products.map((product, index) => (
                        <div key={product.id} className="flex-none w-72 snap-center">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}