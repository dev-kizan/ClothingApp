// app/(admin)/dashboard/metadata/fits/[id]/action.ts

'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function updateFit(formData: FormData) {
    const supabase = await createClient();
    const id = formData.get('fit_id');
    const fit_name = formData.get('fit_name');

    // Update the fit name in the Supabase table
    const { error } = await supabase
        .from('fits')
        .update({ fit_name: fit_name })
        .eq('fit_id', id);

    if (error) {
        // Handle the error appropriately, e.g., log it or return a message.
        console.error('Error updating fit:', error);

        redirect(`/dashboard/metadata/fits?status=error&message=${error.message}`);
    }

    // Revalidate the cache for the fits list page to reflect the change.
    revalidatePath('/dashboard/metadata/fits');

    // Redirect the user back to the list of fits.
    redirect('/dashboard/metadata/fits?status=update&type=fits');
}