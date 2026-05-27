'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function updateSize(formData: FormData) {
    const supabase = await createClient();
    const size_id = formData.get('size_id');
    const size_name = formData.get('size_name');

    if (!size_id || !size_name) {
        console.error('Missing size ID or name for update.');
        return;
    }

    const { error } = await supabase
        .from('sizes')
        .update({ size_name: size_name })
        .eq('size_id', size_id);

    if (error) {
        console.error('Error updating size:', error);
        redirect(`/dashboard/metadata/sizes?status=error&message=${error.message}`);
    }

    // Revalidate the cache for the sizes list page.
    revalidatePath('/dashboard/metadata/sizes');

    // Redirect the user back to the sizes list page.
    redirect('/dashboard/metadata/sizes?status=update&type=sizes');
}