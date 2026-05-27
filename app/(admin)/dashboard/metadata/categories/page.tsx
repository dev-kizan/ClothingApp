// app/(admin)/dashboard/metadata/categories/page.tsx

import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/server';
import { DeleteCategoryForm } from './category-form';

// Define the type for a Category based on your database table.
type Category = {
    category_id: number;
    category_name: string;
    category_slug: string | null;
    category_imgUrl: string | null;
};

export default async function AdminCategoriesPage() {
    const supabase = await createClient();
    // Fetch data from the 'categories' table using the Supabase client.
    const { data: categories, error } = await supabase
        .from('categories')
        .select('category_id, category_name, category_slug, category_imgUrl');

    if (error) {
        // Handle the error appropriately, e.g., show an error message.
        console.error('Error fetching categories:', error.message);
        return <div>Failed to load categories.</div>;
    }

    // Ensure categories is not null for a type-safe map.
    const categoriesList: Category[] = categories || [];

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Manage Categories</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl text-black">Categories List</h2>
                <Link href="/dashboard/metadata/categories/create/" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                    Add New Category
                </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <table className="min-w-full table-auto">
                    <thead>
                        <tr className="bg-gray-200 text-black uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">Category Name</th>
                            <th className="py-3 px-6 text-left">Slug</th>
                            <th className="py-3 px-6 text-left">Category Image</th>
                            <th className="py-3 px-6 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-black text-sm font-light">
                        {categoriesList.map((category) => (
                            <tr key={category.category_id} className="border-b border-gray-200 hover:bg-gray-100">
                                <td className="py-3 px-6 text-left whitespace-nowrap">{category.category_name}</td>
                                <td className="py-3 px-6 text-left">{category.category_slug}</td>
                                <td className="py-3 px-6 text-left">
                                    {category.category_imgUrl && (
                                        <Image
                                            src={category.category_imgUrl.trim()}
                                            alt={category.category_name}
                                            width={20}
                                            height={20}
                                            className="rounded-full"
                                        />
                                    )}
                                </td>
                                <td className="py-3 px-6 text-center">
                                    <Link href={`/dashboard/metadata/categories/${category.category_id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                        Edit
                                    </Link>
                                    <DeleteCategoryForm categoryId={category.category_id} categoryName={category.category_name} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}