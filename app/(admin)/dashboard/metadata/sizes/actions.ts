'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function deleteSize(formData: FormData) {
    const supabase = await createClient();
    const size_id = formData.get('size_id');

    if (!size_id) {
        console.error('Size ID not provided for deletion.');
        return;
    }

    const { error } = await supabase
        .from('sizes')
        .delete()
        .eq('size_id', size_id);

    if (error) {
        console.error('Error deleting size:', error.message);
        return;
    }

    // Revalidate the current page to show the updated list.
    revalidatePath('/dashboard/metadata/sizes');
    redirect('/dashboard/metadata/sizes?status=delete&type=sizes');
}