// app/(admin)/dashboard/metadata/categories/[id]/page.tsx

import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AdminEditForm from './form-client-component';

async function fetchCategory(id: string) {
    const supabase = await createClient();
    const { data: category, error } = await supabase
        .from('categories')
        .select('category_id, category_name, category_slug, category_imgUrl')
        .eq('category_id', id)
        .single();

    if (error || !category) {
        console.error('Error fetching category:', error?.message);
        notFound();
    }
    return category;
}

export default async function AdminEditCategoriesPage({ params }: { params: { id: string } }) {
    const category = await fetchCategory(params.id);

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Edit Category</h1>
            <AdminEditForm category={category} />
        </div>
    );
}