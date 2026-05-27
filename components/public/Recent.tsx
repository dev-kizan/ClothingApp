// components/public/RecentlyViewed.tsx
"use client";

import React, { useState, useEffect } from 'react';
import HorizontalProductList from './HorizontalProductList';

interface RecentlyViewedProps {
    currentProductId: number;
}

export default function RecentlyViewed({ currentProductId }: RecentlyViewedProps) {
    const [productIds, setProductIds] = useState<number[]>([]);

    useEffect(() => {
        try {
            const storedProducts = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');

            // Remove the current product from the list so it doesn't appear twice.
            // This is crucial for maintaining the intended order.
            const filteredProducts = storedProducts.filter((p: any) => p.product_id !== currentProductId);

            // Sort by timestamp and map to product IDs.
            const sortedProductIds = filteredProducts
                .sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((p: any) => p.product_id)
                .filter((id: any) => typeof id === 'number' && !isNaN(id));

            // Prepend the current product's ID to the list.
            const finalProductIds = [currentProductId, ...sortedProductIds];

            setProductIds(finalProductIds);
        } catch (error) {
            console.error("Failed to parse recently viewed products from localStorage", error);
            setProductIds([currentProductId]); // Fallback to current product on error.
        }
    }, [currentProductId]);

    if (productIds.length === 0) {
        // This condition should now be unreachable for any product page.
        return null;
    }

    return (
        <HorizontalProductList
            title="RECENTLY VIEWED"
            productIds={productIds}
        />
    );
}




// this is also like suggestion but only show the viewed one, after each product every product card needs to fetch here but first three products needs to be fetch in middle after 4th visible the scroll, order -1 like:

// if user viewed 3 products: 3 2 1

