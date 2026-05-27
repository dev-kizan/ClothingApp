// app/(admin)/dashboard/metadata/colors/actions.ts

"use server";

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createSizes(formData: FormData) {
    const name = formData.get('name') as string;

    const supabase = await createClient();

    const { error } = await supabase
        .from('sizes')
        .insert([
            {
                size_name: name
            }
        ]);

    if (error) {
        console.error('Error inserting category:', error);
        redirect('/dashboard/metadata/sizes?status=error&type=sizes');
    }

    // Revalidate the path to update the UI
    revalidatePath('/dashboard/metadata/sizes');

    // Redirect with success status and type
    redirect('/dashboard/metadata/sizes?status=success&type=sizes');
}