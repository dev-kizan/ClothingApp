'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function deleteFit(formData: FormData) {
    const supabase = await createClient();
    const fit_id = formData.get('fit_id');

    if (!fit_id) {
        console.error('Fit ID not provided for deletion.');
        return;
    }

    const { error } = await supabase
        .from('fits')
        .delete()
        .eq('fit_id', fit_id);

    if (error) {
        console.error('Error deleting fit:', error.message);
        redirect('/dashboard/metadata/fits?status=error&type=fits');
    }

    // Revalidate the current path to show the updated list.
    revalidatePath('/dashboard/metadata/fits');
    redirect('/dashboard/metadata/fits?status=delete&type=fits');
}