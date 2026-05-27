// // app/(public)/collections/page.tsx

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/server';

// This is a Server Component, so we can fetch data directly here.
export default async function CollectionsLandingPage() {
    // Corrected: Use 'await' to get the resolved Supabase client instance.
    const supabase = await createClient();

    // Fetch top-level categories where parent_category_id is null
    const { data: categories, error } = await supabase
        .from('categories')
        .select('category_name, category_slug, category_imgUrl')
    // .is('parent_category_id', null);

    if (error) {
        console.error('Error fetching categories:', error.message);
        // You could return an error message to the user here.
        return <div>Error loading collections. Please try again later.</div>;
    }

    // Since the discount is not in the database, we'll add some simple logic
    // or hardcode a placeholder for demonstration. For now, we will add a placeholder.
    const collectionsWithData = categories.map((collection, index) => ({
        ...collection,
        discount: `${(index + 1) * 5}% off`, // Example placeholder discount
    }));


    return (
        <div className="flex flex-col items-center p-8 min-h-screen">
            {/* Top-Middle Heading */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 m-8 p-2 text-center tracking-wider">
                Collections
            </h1>

            {/* Grid of Collection Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-8 gap-6 max-w-7xl">
                {collectionsWithData.length > 0 ? (
                    collectionsWithData.map((collection) => (
                        <div
                            key={collection.category_slug}
                            className="relative w-full border border-2 border-white rounded overflow-hidden shadow-lg group transform transition-transform duration-300 hover:scale-105"
                        >
                            {/* Background Image */}
                            <Image
                                src={collection.category_imgUrl || "https://placehold.co/800x800/222222/FFFFFF?text=Image+Missing"}
                                alt={collection.category_name}
                                width={600}
                                height={600}
                                className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                                unoptimized
                            />
                            {/* Overlay and Text */}
                            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white p-4 opacity-100 transition-opacity duration-300 group-hover:opacity-100">
                                <span className="text-3xl font-bold mb-4 drop-shadow-md">{collection.category_name}</span>
                                <Link href={`/collections/${collection.category_slug}`}>
                                    <div className="bg-white text-gray-800 font-semibold px-6 py-2 rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-200 uppercase tracking-wide cursor-pointer">
                                        View Products
                                    </div>
                                </Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center col-span-full text-gray-500">
                        No collections available at this time.
                    </div>
                )}
            </div>
        </div>
    );
}