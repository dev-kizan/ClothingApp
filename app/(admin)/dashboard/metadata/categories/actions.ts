'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function deleteCategory(categoryId: number) {
    const supabase = await createClient();

    // Perform the delete operation on the 'categories' table.
    const { error } = await supabase.from('categories').delete().eq('category_id', categoryId);

    if (error) {
        // Log the error for debugging purposes.
        console.error('Error deleting category:', error.message);
        return { success: false, message: 'Failed to delete category.' };
    }

    // Revalidate the categories page to show the delete list.
    revalidatePath('/dashboard/metadata/categories');
    redirect('/dashboard/metadata/categories?status=delete&type=categories');
}