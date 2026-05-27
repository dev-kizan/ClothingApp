// app/(admin)/dashboard/metadata/fits/create/actions.ts

"use server";

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createFits(formData: FormData) {
    const name = formData.get('name') as string;

    const supabase = await createClient();

    const { error } = await supabase
        .from('fits')
        .insert([
            {
                fit_name: name
            }
        ]);

    if (error) {
        console.error('Error inserting category:', error);
        redirect('/dashboard/metadata/fits?status=error&type=fits');
    }

    // Revalidate the path to update the UI
    revalidatePath('/dashboard/metadata/fits');

    // Redirect with success status and type
    redirect('/dashboard/metadata/fits?status=success&type=fits');
}