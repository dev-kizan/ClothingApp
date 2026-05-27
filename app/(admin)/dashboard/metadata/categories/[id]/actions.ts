'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export type FormState = {
    error?: string | null;
    message?: string;
};

export async function updateCategory(previousState: FormState, formData: FormData): Promise<FormState> {
    const supabase = await createClient();

    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const slug = formData.get('slug') as string | null;
    const imageUrl = formData.get('imageUrl') as string | null;

    if (!id || !name || name.trim() === '') {
        return { error: 'Category ID or name cannot be empty.' };
    }

    const { error } = await supabase
        .from('categories')
        .update({
            category_name: name,
            category_slug: slug,
            category_imgUrl: imageUrl,
        })
        .eq('category_id', id);

    if (error) {
        console.error('Error updating category:', error);
        redirect(`/dashboard/metadata/categories?status=error&message=${error.message}`);
    }

    revalidatePath('/dashboard/metadata/categories');
    // Redirect with a success query parameter
    redirect('/dashboard/metadata/categories?status=update&type=categories');
}